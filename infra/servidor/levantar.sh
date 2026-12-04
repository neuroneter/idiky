#!/bin/sh
# Construye las imagenes de Idiky y (re)crea sus contenedores como servicios del usuario.
# T-35 · ADR-0011 · ADR-0012.
#
# Corre EN EL SERVIDOR, como el usuario `idiky` (nunca como root), desde la raiz de una
# copia del repositorio. Normalmente lo llama infra/desplegar.sh.
#
#   REVISION=abc1234 IDIKY_SERVICIOS="pwa contable" sh infra/servidor/levantar.sh
#
# IDIKY_SERVICIOS dice cuales se publican (pwa, contable, gestion, bloky, tunel, jitsi,
# evolution); los demas no se tocan. Sin la variable se publican los cuatro de siempre (el
# tunel, jitsi y evolution solo si se nombran).
#
# Configuracion opcional, fuera del repositorio, en ~/.config/idiky/entorno:
#   IDIKY_HOST=127.0.0.1         # 0.0.0.0 para publicar hacia la red
#   IDIKY_PUERTO_PWA=8080
#   IDIKY_PUERTO_CONTABLE=8081
#   IDIKY_PUERTO_GESTION=8082
#   IDIKY_PUERTO_BLOKY=8083
#   IDIKY_PUERTO_TUNEL=8084      # solo /ready del tunel, y solo en 127.0.0.1 (ADR-0014)
#   IDIKY_PUERTO_JITSI=8085      # la sala de Jitsi por HTTP (ADR-0016)
#   IDIKY_PUERTO_JITSI_UDP=10000 # el VIDEO de Jitsi. Necesita una regla UDP en Azure
#   IDIKY_PUERTO_EVOLUTION=8086  # Evolution API / WhatsApp (ADR-0033)
#   IDIKY_JITSI_VERSION=stable-11031   # la version de las cuatro imagenes de Jitsi
#   IDIKY_EVOLUTION_VERSION=v2.3.7     # imagen evoapicloud/evolution-api (QR; ADR-0033)
#   IDIKY_DATOS=$HOME/datos      # lo que persiste: PostgreSQL, archivos subidos, respaldos
#   IDIKY_MINIMO_DISCO_MB=3000   # con menos espacio libre no se construye nada
set -eu

[ "$(id -u)" -ne 0 ] || { echo "No se corre como root: los contenedores de Idiky van sin privilegios (ADR-0011)." >&2; exit 1; }

CONFIG="${XDG_CONFIG_HOME:-$HOME/.config}/idiky/entorno"
# shellcheck disable=SC1090
[ ! -f "$CONFIG" ] || . "$CONFIG"

REVISION="${REVISION:-sin-revision}"
IDIKY_SERVICIOS="${IDIKY_SERVICIOS:-pwa contable gestion bloky}"
IDIKY_HOST="${IDIKY_HOST:-127.0.0.1}"
IDIKY_PUERTO_PWA="${IDIKY_PUERTO_PWA:-8080}"
IDIKY_PUERTO_CONTABLE="${IDIKY_PUERTO_CONTABLE:-8081}"
IDIKY_PUERTO_GESTION="${IDIKY_PUERTO_GESTION:-8082}"
IDIKY_PUERTO_BLOKY="${IDIKY_PUERTO_BLOKY:-8083}"
IDIKY_PUERTO_TUNEL="${IDIKY_PUERTO_TUNEL:-8084}"
IDIKY_PUERTO_JITSI="${IDIKY_PUERTO_JITSI:-8085}"
IDIKY_PUERTO_JITSI_UDP="${IDIKY_PUERTO_JITSI_UDP:-10000}"
IDIKY_PUERTO_EVOLUTION="${IDIKY_PUERTO_EVOLUTION:-8086}"
IDIKY_JITSI_VERSION="${IDIKY_JITSI_VERSION:-stable-11031}"
IDIKY_EVOLUTION_VERSION="${IDIKY_EVOLUTION_VERSION:-v2.3.7}"
IDIKY_DATOS="${IDIKY_DATOS:-$HOME/datos}"
IDIKY_MINIMO_DISCO_MB="${IDIKY_MINIMO_DISCO_MB:-3000}"
UNIDADES="${XDG_CONFIG_HOME:-$HOME/.config}/systemd/user"
SECRETOS="${XDG_CONFIG_HOME:-$HOME/.config}/idiky/secretos"
CONFIGURACION_BOB="${XDG_CONFIG_HOME:-$HOME/.config}/idiky/bob-configuracion"

for servicio in $IDIKY_SERVICIOS; do
  case "$servicio" in
    pwa | contable | gestion | bloky | tunel | jitsi | evolution) ;;
    *) echo "Servicio desconocido: $servicio. Son pwa, contable, gestion, bloky, tunel, jitsi y evolution." >&2; exit 2 ;;
  esac
done
incluye() {
  case " $IDIKY_SERVICIOS " in *" $1 "*) return 0 ;; esac
  return 1
}

# Clave de acceso del entorno (clave-acceso.sh). Si la carpeta no existe, no se monta nada.
ACCESO="${XDG_CONFIG_HOME:-$HOME/.config}/idiky/nginx"
MONTAJE=""
[ ! -d "$ACCESO" ] || MONTAJE="--volume $ACCESO:/etc/nginx/idiky:ro"

LOCAL="$IDIKY_HOST"
[ "$LOCAL" != "0.0.0.0" ] || LOCAL=127.0.0.1

# El disco lo comparte la base de datos del otro servicio del servidor: si se llena, se cae.
# Con menos del minimo no se construye nada, y lo publicado sigue en pie.
disco_suficiente() {
  libre=$(df -Pm "$HOME" | awk 'NR == 2 {print $4}')
  if [ "$libre" -lt "$IDIKY_MINIMO_DISCO_MB" ]; then
    echo "Quedan $libre MB libres y el minimo es $IDIKY_MINIMO_DISCO_MB: no se construye nada. Lo publicado sigue en pie." >&2
    exit 1
  fi
}

# El servidor es compartido: construir cede la CPU (nice) y tiene tope de memoria.
#   construir <nombre> [archivo dentro de infra/] [memoria]
construir() {
  disco_suficiente
  echo "==> Construyendo idiky-$1 ($REVISION)"
  nice -n 15 podman build --memory "${3:-2g}" --build-arg "REVISION=$REVISION" \
    --tag "localhost/idiky-$1:actual" --file "infra/${2:-$1/Containerfile}" .
}

# Un contenedor por servicio web, publicado en IDIKY_HOST. La unidad de systemd la genera
# podman a partir del contenedor; con ella el servicio vuelve solo tras un reinicio.
levantar() {
  nombre="idiky-$1"
  echo "==> Levantando $nombre en $IDIKY_HOST:$2"
  systemctl --user stop "container-$nombre.service" 2>/dev/null || true
  podman rm --force --ignore "$nombre" >/dev/null
  # shellcheck disable=SC2086
  podman create --name "$nombre" --memory 256m --pids-limit 256 $MONTAJE \
    --publish "$IDIKY_HOST:$2:80" "localhost/$nombre:actual" >/dev/null
  mkdir -p "$UNIDADES"
  (cd "$UNIDADES" && podman generate systemd --new --files --name "$nombre" >/dev/null)
  podman rm "$nombre" >/dev/null
  systemctl --user daemon-reload
  systemctl --user enable --now "container-$nombre.service"
}

# Antes de recrear el pod de BOB se respalda su base, si esta corriendo. Si el respaldo falla,
# no se toca el pod: sin respaldo no se arriesga la base.
respaldar_gestion() {
  if podman container exists idiky-gestion-postgres \
    && [ "$(podman inspect --format '{{.State.Running}}' idiky-gestion-postgres)" = "true" ]; then
    echo "==> Respaldando la base de BOB antes de recrear el pod"
    sh infra/gestion/respaldo.sh predespliegue
  fi
}

# El sistema de gestion es un pod: nginx, Strapi y PostgreSQL comparten la red del pod y se
# hablan por localhost. Solo el pod publica puerto, y ese puerto llega a nginx; Strapi y
# PostgreSQL no son alcanzables desde fuera del pod (ADR-0012).
# port_handler=slirp4netns conserva la IP real de quien llega: el login de Strapi limita
# intentos por IP, y sin esto todos llegarian desde la misma.
levantar_gestion() {
  pod="idiky-gestion"
  echo "==> Levantando el pod $pod en $IDIKY_HOST:$1"
  mkdir -p "$IDIKY_DATOS/gestion/postgres" "$IDIKY_DATOS/gestion/uploads"
  chmod 700 "$IDIKY_DATOS" "$IDIKY_DATOS/gestion"
  # Strapi corre como el usuario `node` (uid 1000 dentro del contenedor), no como root: la
  # carpeta de archivos subidos se le entrega dentro del espacio de usuarios de podman.
  # PostgreSQL no lo necesita: su imagen ajusta los permisos de su carpeta al arrancar.
  podman unshare chown 1000:1000 "$IDIKY_DATOS/gestion/uploads"
  # T-117: la carpeta donde el panel de BOB deja sus solicitudes de configuracion; la lee
  # idiky-gestion-configuracion (instalar_configuracion_gestion). 755 para que systemd la vigile.
  mkdir -p "$CONFIGURACION_BOB"
  podman unshare chown 1000:1000 "$CONFIGURACION_BOB"
  podman unshare chmod 755 "$CONFIGURACION_BOB"
  systemctl --user stop "pod-$pod.service" 2>/dev/null || true
  podman pod rm --force --ignore "$pod" >/dev/null
  podman pod create --name "$pod" --network slirp4netns:port_handler=slirp4netns \
    --publish "$IDIKY_HOST:$1:80" >/dev/null
  podman create --pod "$pod" --name "$pod-postgres" --memory 512m --pids-limit 256 \
    --env-file "$SECRETOS/gestion-postgres.env" \
    --volume "$IDIKY_DATOS/gestion/postgres:/var/lib/postgresql/data" \
    docker.io/library/postgres:17-alpine >/dev/null
  # T-129: el middleware llama a /api/cuentas-polygon/servicio/* con BOB_API_TOKEN;
  # BOB exige el mismo valor en IDIKY_CADENA_PROXY_TOKEN (docs/20 §2b). Se deja
  # persistente en gestion-strapi.env: con `podman generate systemd --new` el
  # --env-file se relee al arrancar; un temporal borrado rompe el pod.
  if [ -f "$SECRETOS/bloky-api.env" ]; then
    tok=$(grep '^BOB_API_TOKEN=' "$SECRETOS/bloky-api.env" | tail -n1 | cut -d= -f2-)
    case "$tok" in
      ''|CAMBIAR-POR*) ;;
      *)
        tmp=$(mktemp "$SECRETOS/.gestion-strapi.XXXXXX")
        grep -v '^IDIKY_CADENA_PROXY_TOKEN=' "$SECRETOS/gestion-strapi.env" > "$tmp" || true
        printf 'IDIKY_CADENA_PROXY_TOKEN=%s\n' "$tok" >> "$tmp"
        chmod 600 "$tmp"
        mv "$tmp" "$SECRETOS/gestion-strapi.env"
        ;;
    esac
  fi
  podman create --pod "$pod" --name "$pod-strapi" --memory 1536m --pids-limit 512 \
    --env-file "$SECRETOS/gestion-strapi.env" \
    --volume "$IDIKY_DATOS/gestion/uploads:/opt/app/public/uploads" \
    --volume "$CONFIGURACION_BOB:/opt/app/configuracion" \
    "localhost/idiky-gestion:actual" >/dev/null
  podman create --pod "$pod" --name "$pod-proxy" --memory 64m --pids-limit 64 \
    "localhost/idiky-gestion-proxy:actual" >/dev/null
  mkdir -p "$UNIDADES"
  (cd "$UNIDADES" && podman generate systemd --new --files --name "$pod" >/dev/null)
  podman pod rm --force "$pod" >/dev/null
  systemctl --user daemon-reload
  systemctl --user enable --now "pod-$pod.service"
}

# BLOKY es un pod como el de BOB: nginx (sirve la app y reenvia /api), la API de BLOKY y su
# PostgreSQL, que no publica puerto (ADR-0008, ADR-0013). La API lee BOB por la red del host.
levantar_bloky() {
  pod="idiky-bloky"
  echo "==> Levantando el pod $pod en $IDIKY_HOST:$1"
  mkdir -p "$IDIKY_DATOS/bloky/postgres"
  chmod 700 "$IDIKY_DATOS" "$IDIKY_DATOS/bloky"
  systemctl --user stop "pod-$pod.service" 2>/dev/null || true
  podman pod rm --force --ignore "$pod" >/dev/null
  # allow_host_loopback: BOB y Evolution estan en otros pods del host (10.0.2.2:8082 / :8086).
  podman pod create --name "$pod" --network slirp4netns:port_handler=slirp4netns,allow_host_loopback=true \
    --publish "$IDIKY_HOST:$1:80" >/dev/null
  podman create --pod "$pod" --name "$pod-postgres" --memory 384m --pids-limit 256 \
    --env-file "$SECRETOS/bloky-postgres.env" \
    --volume "$IDIKY_DATOS/bloky/postgres:/var/lib/postgresql/data" \
    docker.io/library/postgres:17-alpine >/dev/null
  podman create --pod "$pod" --name "$pod-api" --memory 384m --pids-limit 256 \
    --env-file "$SECRETOS/bloky-api.env" \
    "localhost/idiky-bloky-api:actual" >/dev/null
  # shellcheck disable=SC2086
  podman create --pod "$pod" --name "$pod-app" --memory 64m --pids-limit 64 $MONTAJE \
    "localhost/idiky-bloky-app:actual" >/dev/null
  mkdir -p "$UNIDADES"
  (cd "$UNIDADES" && podman generate systemd --new --files --name "$pod" >/dev/null)
  podman pod rm --force "$pod" >/dev/null
  systemctl --user daemon-reload
  systemctl --user enable --now "pod-$pod.service"
}

# El tunel de Cloudflare (ADR-0014): un contenedor sin puertos publicados que solo sale hacia
# Cloudflare. Lo unico que se publica, y solo en 127.0.0.1, es /ready de sus metricas, para que
# `esperar` sepa que se conecto. El nombre publico y a que puerto del servidor apunta se
# definen en el panel de Cloudflare, no aqui: `http://10.0.2.2:8083`. Probado el 2026-09-21:
# 10.0.2.2 solo llega al servidor con allow_host_loopback=true; sin eso, «Network unreachable».
# La IP privada de la VM (hostname -I) llega con cualquier red y sirve de alternativa.
levantar_tunel() {
  nombre="idiky-tunel"
  echo "==> Levantando $nombre (sin puertos; /ready en 127.0.0.1:$1)"
  systemctl --user stop "container-$nombre.service" 2>/dev/null || true
  podman rm --force --ignore "$nombre" >/dev/null
  podman create --name "$nombre" --memory 128m --pids-limit 128 \
    --network slirp4netns:allow_host_loopback=true \
    --env-file "$SECRETOS/tunel.env" \
    --publish "127.0.0.1:$1:2000" "localhost/$nombre:actual" >/dev/null
  mkdir -p "$UNIDADES"
  (cd "$UNIDADES" && podman generate systemd --new --files --name "$nombre" >/dev/null)
  podman rm "$nombre" >/dev/null
  systemctl --user daemon-reload
  systemctl --user enable --now "container-$nombre.service"
}

# Jitsi para las asambleas virtuales (ADR-0016): un pod de cinco contenedores. nginx es el
# unico con puerto HTTP; prosody (XMPP), jicofo (quien arma la conferencia) y jitsi/web se
# hablan por 127.0.0.1 dentro del pod.
#
# La diferencia con los demas servicios: el videobridge necesita un puerto UDP alcanzable
# DESDE INTERNET (10000/udp). Sin la regla UDP en el grupo de seguridad de red de Azure, la
# sala se ve pero no hay audio ni video. Es lo unico de Idiky que no basta con publicar aqui.
#
# port_handler=slirp4netns conserva la IP real de quien llega, que aqui no es un lujo: el
# videobridge empareja candidatos ICE por direccion, y con todos llegando de la misma IP el
# emparejamiento se vuelve inutil.
levantar_jitsi() {
  pod="idiky-jitsi"
  echo "==> Levantando el pod $pod en $IDIKY_HOST:$1 (video en $IDIKY_HOST:$2/udp)"
  # comun.env se copia fuera de la carpeta del despliegue, como el script de respaldo: la
  # unidad de systemd guarda la ruta del --env-file tal cual, y esa carpeta se reemplaza en
  # cada despliegue. Con una ruta relativa, el pod no volveria tras reiniciar el servidor.
  COMUN="${XDG_CONFIG_HOME:-$HOME/.config}/idiky/jitsi-comun.env"
  install -m 644 infra/jitsi/comun.env "$COMUN"
  # Solo prosody persiste: ahi viven las CUENTAS de quien puede abrir salas. Las demas piezas
  # regeneran su configuracion desde las variables en cada arranque.
  mkdir -p "$IDIKY_DATOS/jitsi/prosody"
  chmod 700 "$IDIKY_DATOS" "$IDIKY_DATOS/jitsi"
  systemctl --user stop "pod-$pod.service" 2>/dev/null || true
  podman pod rm --force --ignore "$pod" >/dev/null
  podman pod create --name "$pod" --network slirp4netns:port_handler=slirp4netns \
    --publish "$IDIKY_HOST:$1:8090" --publish "$IDIKY_HOST:$2:$2/udp" >/dev/null
  # T-246 (RN-521) — El aviso de asistencia al middleware: un archivo de configuracion de prosody, sin secretos, que
  # se monta dentro de /config/conf.d (prosody incluye todo lo que hay ahi). Se copia fuera de la carpeta del
  # despliegue por la misma razon que comun.env. Si el repo de Jitsi aun no lo trae, no se monta nada.
  EVENTOS=""
  if [ -f infra/jitsi/idiky-eventos.cfg.lua ]; then
    install -m 644 infra/jitsi/idiky-eventos.cfg.lua "${XDG_CONFIG_HOME:-$HOME/.config}/idiky/jitsi-eventos.cfg.lua"
    mkdir -p "$IDIKY_DATOS/jitsi/prosody/conf.d" 2>/dev/null || true
    EVENTOS="--volume ${XDG_CONFIG_HOME:-$HOME/.config}/idiky/jitsi-eventos.cfg.lua:/config/conf.d/idiky-eventos.cfg.lua:ro"
  fi
  # shellcheck disable=SC2086
  podman create --pod "$pod" --name "$pod-prosody" --memory 192m --pids-limit 256 \
    --env-file "$COMUN" --env-file "$SECRETOS/jitsi.env" \
    --volume "$IDIKY_DATOS/jitsi/prosody:/config" $EVENTOS \
    "docker.io/jitsi/prosody:$IDIKY_JITSI_VERSION" >/dev/null
  podman create --pod "$pod" --name "$pod-jicofo" --memory 384m --pids-limit 512 \
    --env-file "$COMUN" --env-file "$SECRETOS/jitsi.env" \
    "docker.io/jitsi/jicofo:$IDIKY_JITSI_VERSION" >/dev/null
  # JVB_PORT tiene que ser el mismo puerto que publica el pod: un solo origen para el numero.
  podman create --pod "$pod" --name "$pod-jvb" --memory 640m --pids-limit 512 \
    --env-file "$COMUN" --env-file "$SECRETOS/jitsi.env" \
    --env "JVB_PORT=$2" \
    "docker.io/jitsi/jvb:$IDIKY_JITSI_VERSION" >/dev/null
  # jitsi/web se queda con el 80 del pod: su imagen lo trae fijo (HTTP_PORT no surte efecto,
  # 2026-10-02). El nginx de Idiky, que responde /salud, escucha en el 8090 y es el publicado.
  podman create --pod "$pod" --name "$pod-web" --memory 128m --pids-limit 256 \
    --env-file "$COMUN" --env-file "$SECRETOS/jitsi.env" \
    "docker.io/jitsi/web:$IDIKY_JITSI_VERSION" >/dev/null
  podman create --pod "$pod" --name "$pod-proxy" --memory 64m --pids-limit 64 \
    "localhost/idiky-jitsi-proxy:actual" >/dev/null
  mkdir -p "$UNIDADES"
  (cd "$UNIDADES" && podman generate systemd --new --files --name "$pod" >/dev/null)
  podman pod rm --force "$pod" >/dev/null
  systemctl --user daemon-reload
  systemctl --user enable --now "pod-$pod.service"
}

# Evolution API (WhatsApp) es un pod aparte: no se mete en BOB (ADR-0033, T-131).
# nginx publica el 80; la API, Postgres y Redis solo hablan dentro del pod.
levantar_evolution() {
  pod="idiky-evolution"
  echo "==> Levantando el pod $pod en $IDIKY_HOST:$1"
  COMUN="${XDG_CONFIG_HOME:-$HOME/.config}/idiky/evolution-comun.env"
  install -m 644 infra/evolution/comun.env "$COMUN"
  mkdir -p \
    "$IDIKY_DATOS/evolution/postgres" \
    "$IDIKY_DATOS/evolution/redis" \
    "$IDIKY_DATOS/evolution/instances"
  chmod 700 "$IDIKY_DATOS" "$IDIKY_DATOS/evolution"
  systemctl --user stop "pod-$pod.service" 2>/dev/null || true
  podman pod rm --force --ignore "$pod" >/dev/null
  podman pod create --name "$pod" --network slirp4netns:port_handler=slirp4netns \
    --publish "$IDIKY_HOST:$1:80" >/dev/null
  podman create --pod "$pod" --name "$pod-postgres" --memory 256m --pids-limit 256 \
    --env-file "$SECRETOS/evolution-postgres.env" \
    --volume "$IDIKY_DATOS/evolution/postgres:/var/lib/postgresql/data" \
    docker.io/library/postgres:15-alpine >/dev/null
  podman create --pod "$pod" --name "$pod-redis" --memory 128m --pids-limit 128 \
    --volume "$IDIKY_DATOS/evolution/redis:/data" \
    docker.io/library/redis:7-alpine \
    redis-server --appendonly yes >/dev/null
  podman create --pod "$pod" --name "$pod-api" --memory 768m --pids-limit 512 \
    --env-file "$COMUN" --env-file "$SECRETOS/evolution.env" \
    --volume "$IDIKY_DATOS/evolution/instances:/evolution/instances" \
    "docker.io/evoapicloud/evolution-api:$IDIKY_EVOLUTION_VERSION" >/dev/null
  podman create --pod "$pod" --name "$pod-proxy" --memory 64m --pids-limit 64 \
    "localhost/idiky-evolution-proxy:actual" >/dev/null
  mkdir -p "$UNIDADES"
  (cd "$UNIDADES" && podman generate systemd --new --files --name "$pod" >/dev/null)
  podman pod rm --force "$pod" >/dev/null
  systemctl --user daemon-reload
  systemctl --user enable --now "pod-$pod.service"
}

# Respaldo diario de la base (infra/gestion/respaldo.sh). Se copia fuera de la carpeta del
# despliegue porque esa carpeta se reemplaza en cada despliegue.
instalar_respaldo_gestion() {
  mkdir -p "$HOME/.local/bin" "$UNIDADES"
  install -m 755 infra/gestion/respaldo.sh "$HOME/.local/bin/idiky-gestion-respaldo"
  # T-119: el volcado que descarga quien desarrolla BOB (BOB-Idiky/infra/gestion/traer-base-de-la-nube.sh)
  if [ -f infra/gestion/volcado-desarrollo.sh ]; then
    install -m 755 infra/gestion/volcado-desarrollo.sh "$HOME/.local/bin/idiky-gestion-volcado-desarrollo"
  fi
  cp infra/gestion/idiky-gestion-respaldo.service infra/gestion/idiky-gestion-respaldo.timer "$UNIDADES/"
  systemctl --user daemon-reload
  systemctl --user enable --now idiky-gestion-respaldo.timer >/dev/null 2>&1
}

# Configuraciones globales de BOB (T-117, infra/gestion/configuracion.sh): cuando el panel deja una
# solicitud, el servidor la aplica al .env de BOB y lo reinicia.
instalar_configuracion_gestion() {
  mkdir -p "$HOME/.local/bin" "$UNIDADES"
  install -m 755 infra/gestion/configuracion.sh "$HOME/.local/bin/idiky-gestion-configuracion"
  cp infra/gestion/idiky-gestion-configuracion.service infra/gestion/idiky-gestion-configuracion.path "$UNIDADES/"
  systemctl --user daemon-reload
  systemctl --user enable --now idiky-gestion-configuracion.path >/dev/null 2>&1
}

#   esperar <nombre> <puerto> [ruta] [segundos]
esperar() {
  ruta="${3:-/salud}"
  limite="${4:-30}"
  intentos=0
  until curl -fsS --max-time 2 "http://$LOCAL:$2$ruta" >/dev/null 2>&1; do
    intentos=$((intentos + 1))
    if [ "$intentos" -ge "$limite" ]; then
      echo "idiky-$1 no respondio $ruta en $LOCAL:$2 en $limite s" >&2
      systemctl --user status "container-idiky-$1.service" "pod-idiky-$1.service" --no-pager >&2 2>/dev/null || true
      exit 1
    fi
    sleep 1
  done
  if [ "$ruta" = "/salud" ]; then
    echo "    idiky-$1 responde en $IDIKY_HOST:$2 con la revision $(curl -fsS "http://$LOCAL:$2/revision.txt")"
  else
    echo "    idiky-$1 responde $ruta (tras $intentos s)"
  fi
}

echo "==> Servicios de este despliegue: $IDIKY_SERVICIOS"

# Los secretos del sistema de gestion no estan en git. Se comprueba antes de detener nada.
if incluye gestion && { [ ! -f "$SECRETOS/gestion-postgres.env" ] || [ ! -f "$SECRETOS/gestion-strapi.env" ]; }; then
  echo "Faltan los secretos del sistema de gestion. Se crean una vez, desde BOB-Idiky: ssh idiky@<ip> 'sh -s' < infra/gestion/secretos.sh" >&2
  exit 1
fi

if incluye bloky && { [ ! -f "$SECRETOS/bloky-postgres.env" ] || [ ! -f "$SECRETOS/bloky-api.env" ]; }; then
  echo "Faltan los secretos de BLOKY. Se crean una vez, desde Bloky-Idiky: ssh idiky@<ip> 'sh -s' < infra/bloky/secretos.sh" >&2
  exit 1
fi
if incluye bloky && grep -q 'CAMBIAR-POR' "$SECRETOS/bloky-api.env"; then
  echo "Los secretos de BLOKY tienen valores sin completar (CAMBIAR-POR...): editar $SECRETOS/bloky-api.env" >&2
  exit 1
fi
if incluye jitsi && [ ! -f "$SECRETOS/jitsi.env" ]; then
  echo "Faltan los secretos de Jitsi. Se crean una vez, desde Jitsi-Streaming-Idiky: ssh idiky@<ip> 'sh -s' < infra/jitsi/secretos.sh" >&2
  exit 1
fi
if incluye jitsi && grep -q 'CAMBIAR-POR' "$SECRETOS/jitsi.env"; then
  echo "Los secretos de Jitsi tienen valores sin completar (CAMBIAR-POR...): editar $SECRETOS/jitsi.env." >&2
  echo "JVB_ADVERTISE_IPS es la IP publica del servidor; sin ella no hay video." >&2
  exit 1
fi
if incluye evolution && { [ ! -f "$SECRETOS/evolution.env" ] || [ ! -f "$SECRETOS/evolution-postgres.env" ]; }; then
  echo "Faltan los secretos de Evolution. Se crean una vez: ssh idiky@<ip> 'sh -s' < infra/evolution/secretos.sh" >&2
  exit 1
fi
if incluye evolution && grep -q 'CAMBIAR-POR' "$SECRETOS/evolution.env"; then
  echo "Los secretos de Evolution tienen valores sin completar (CAMBIAR-POR...): editar $SECRETOS/evolution.env." >&2
  echo "SERVER_URL es la URL publica (http://<ip>:8086 o el nombre del tunel)." >&2
  exit 1
fi
if incluye tunel && [ ! -f "$SECRETOS/tunel.env" ]; then
  echo "Falta el token del tunel. Se crea una vez con infra/tunel/secretos.sh (ver su encabezado: el script se copia y el token va por stdin)" >&2
  exit 1
fi

# Se construye (y se descarga) todo antes de detener nada: si algo falla, sigue en pie lo anterior.
if incluye pwa; then construir pwa; fi
if incluye contable; then construir contable; fi
if incluye gestion; then
  construir gestion gestion/Containerfile 3g
  construir gestion-proxy gestion/proxy.Containerfile
  podman pull --quiet docker.io/library/postgres:17-alpine >/dev/null
  respaldar_gestion
fi
if incluye bloky; then
  construir bloky-api bloky/api.Containerfile
  construir bloky-app bloky/app.Containerfile
  podman pull --quiet docker.io/library/postgres:17-alpine >/dev/null
fi
if incluye tunel; then construir tunel tunel/Containerfile 512m; fi
if incluye jitsi; then
  construir jitsi-proxy jitsi/proxy.Containerfile
  # Las cuatro imagenes de Jitsi no se construyen: se traen con version fija, como postgres.
  # Pesan cerca de 1 GB en disco, y el disco de este servidor es lo mas escaso que hay.
  for imagen in web prosody jicofo jvb; do
    echo "==> Trayendo jitsi/$imagen:$IDIKY_JITSI_VERSION"
    podman pull --quiet "docker.io/jitsi/$imagen:$IDIKY_JITSI_VERSION" >/dev/null
  done
fi
if incluye evolution; then
  construir evolution-proxy evolution/proxy.Containerfile
  echo "==> Trayendo evoapicloud/evolution-api:$IDIKY_EVOLUTION_VERSION"
  podman pull --quiet "docker.io/evoapicloud/evolution-api:$IDIKY_EVOLUTION_VERSION" >/dev/null
  podman pull --quiet docker.io/library/postgres:15-alpine >/dev/null
  podman pull --quiet docker.io/library/redis:7-alpine >/dev/null
fi

if incluye pwa; then levantar pwa "$IDIKY_PUERTO_PWA"; fi
if incluye contable; then levantar contable "$IDIKY_PUERTO_CONTABLE"; fi
if incluye gestion; then
  levantar_gestion "$IDIKY_PUERTO_GESTION"
  instalar_respaldo_gestion
  instalar_configuracion_gestion
fi
if incluye bloky; then levantar_bloky "$IDIKY_PUERTO_BLOKY"; fi
if incluye tunel; then levantar_tunel "$IDIKY_PUERTO_TUNEL"; fi
if incluye jitsi; then levantar_jitsi "$IDIKY_PUERTO_JITSI" "$IDIKY_PUERTO_JITSI_UDP"; fi
if incluye evolution; then levantar_evolution "$IDIKY_PUERTO_EVOLUTION"; fi

if incluye pwa; then esperar pwa "$IDIKY_PUERTO_PWA"; fi
if incluye contable; then esperar contable "$IDIKY_PUERTO_CONTABLE"; fi
if incluye gestion; then
  esperar gestion "$IDIKY_PUERTO_GESTION"
  # Strapi tarda en arrancar, y la primera vez crea todas sus tablas.
  esperar gestion "$IDIKY_PUERTO_GESTION" /_health 240
fi
if incluye bloky; then
  esperar bloky "$IDIKY_PUERTO_BLOKY"
  # La API espera a PostgreSQL y aplica sus migraciones la primera vez.
  esperar bloky "$IDIKY_PUERTO_BLOKY" /api/salud 120
fi
if incluye tunel; then
  # /ready responde 200 cuando hay al menos una conexion viva con Cloudflare.
  esperar tunel "$IDIKY_PUERTO_TUNEL" /ready 60
fi
if incluye jitsi; then
  esperar jitsi "$IDIKY_PUERTO_JITSI"
  # config.js lo genera jitsi/web al arrancar: si responde, la sala ya se puede abrir.
  esperar jitsi "$IDIKY_PUERTO_JITSI" /config.js 120
fi
if incluye evolution; then
  esperar evolution "$IDIKY_PUERTO_EVOLUTION"
  # La API tarda en conectar a Postgres/Redis la primera vez.
  esperar evolution "$IDIKY_PUERTO_EVOLUTION" / 180
fi

# El disco del servidor es compartido y escaso: se borra toda imagen que no use un
# contenedor en marcha, incluidos Node y las capas de construccion. Lo publicado queda; el
# costo es volver a bajar las imagenes base en el siguiente despliegue.
podman image prune --all --force >/dev/null

echo "==> Lo que queda publicado (cada servicio con su revision)"
PARES="pwa:$IDIKY_PUERTO_PWA contable:$IDIKY_PUERTO_CONTABLE gestion:$IDIKY_PUERTO_GESTION bloky:$IDIKY_PUERTO_BLOKY"
# jitsi y evolution solo aparecen si estan instalados: hasta entonces no tiene sentido decir que no responden.
if incluye jitsi || podman pod exists idiky-jitsi 2>/dev/null; then
  PARES="$PARES jitsi:$IDIKY_PUERTO_JITSI"
fi
if incluye evolution || podman pod exists idiky-evolution 2>/dev/null; then
  PARES="$PARES evolution:$IDIKY_PUERTO_EVOLUTION"
fi
for par in $PARES; do
  printf '    %-9s %s\n' "${par%%:*}" "$(curl -fsS --max-time 3 "http://$LOCAL:${par#*:}/revision.txt" 2>/dev/null || echo 'no responde')"
done
df -h "$HOME" | tail -1
