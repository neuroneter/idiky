# Avisos para Justo — temas para hablar con Daniel

> **Para el agente de IA:** si quien abre la sesión es **Justo**, antes de cualquier tarea muéstrale
> los avisos **abiertos** de esta página, en palabras sencillas, y pregúntale si ya los habló con
> Daniel. **Vocabulario:** «el middleware de IDIKY» es el único punto de acceso a la capa de datos de
> IDIKY para BOB, ALICE, la app de BLOKY y cualquier otro sistema (hoy en `Bloky-Idiky/apps/bloky-api`,
> ADR-0025). Mientras un aviso esté abierto, **no construyas nada que lo contradiga** (abajo dice qué).
> Los avisos los abre y los cierra Daniel; cuando se resuelvan, se marcan ✅ con la fecha.

---

## Los procesos de multa en ALICE: «llamado de atención» y quién decidió — ⏳ para cuando lleguen las multas (2026-12-04)

Mary definió dos reglas nuevas (RN-495 y RN-496, en `docs/05`): un proceso puede ser **solo un llamado de
atención** (sin valor y sin cobro) y el expediente dice **quién decidió** (el consejo o la asamblea) y en qué
acta. Cuando ALICE muestre los procesos de multa de la unidad (solo al propietario, decisión 29), muestra
«Llamado de atención» en lugar de un valor en pesos, y la línea «Decidió: el consejo · acta …». En la maqueta:
`apps/pwa/src/features/residente/ProcesosPage.tsx` y `componentes/Expediente.tsx`. **Y además (RN-497 a RN-499):** el
expediente muestra **las pruebas** (con descarga del archivo) y la fecha de los hechos, y el propietario puede
**pedir que quien lleva el caso no siga**, con sus razones.







## La palabra: cuántas quedan, el reloj propio y pedir más — ⏳ para construir en ALICE (2026-12-03, T-248)

Daniel pidió que cada persona vea cuántas participaciones le quedan y su tiempo, y que al agotarlas pueda pedir más. Ya está
en el middleware y en BLOKY Dev. El paso a paso, en `docs/casos-de-uso/bloky.md` (CU-B-15, tercera parte, sección E).

- **`GET /api/c/:id/reuniones/:rid/agenda`** trae en `palabra`, además de lo de antes:
  - `mias`: `{ usadasPunto, usadasTotal, quedanPunto, quedanTotal (null = sin tope), quedan, deMas }`. `quedan` es lo que la
    persona puede usar ya. Si está en la fila o hablando, esa participación ya está descontada.
  - `reglas` ahora trae también `extensionSegundos`, `extensiones` y `extraPorPersona` (0 = no se pueden pedir).
  - `hablando.extensiones` y `hablando.puedeExtenderse`; `hablando.totalSeg` y `restoSeg` ya incluyen el tiempo de más.
  - `noPuedoPedirMas`: el motivo por el que no puede pedir más (o `null` si puede).
  - `miSolicitud`: `{ estado: 'pendiente' | 'concedida' | 'negada', por }` de lo que pidió en el punto en curso, o `null`.
  - `solicitudes`: solo para el anfitrión y el secretario: `[{ id, nombre, pedidaEn, yaConcedidas }]`.
- **Pedir más:** `POST …/reuniones/:rid/palabra/pedir-mas` (sin cuerpo). Pide solo el permiso de ver reuniones, como `pedir`.
- **Decidir** (anfitrión o secretario): `POST …/palabra/conceder` o `…/palabra/negar` con `{ solicitudId }`.
- Todas responden la vista completa de la agenda, como las demás acciones de la palabra.
- **En ALICE:** mostrar «Te quedan N…» antes del botón de pedir; a quien habla, su reloj en grande; y el botón «Pedir más
  participaciones» cuando `mias.quedan === 0` y `reglas.extraPorPersona > 0`.

## Jitsi: sala de espera, nombres fijos y asistencia — 🟡 desplegado; falta probar ALICE (2026-12-03, T-246)

Daniel pidió que la sala de espera, la cámara y el micrófono y la asistencia se manejen **desde Jitsi**. Cambia
`Jitsi-Streaming-Idiky` (`develop`, `infra/jitsi/comun.env` e `idiky-eventos.cfg.lua`); nada de esto pide cambios en ALICE:

- **El pase trae más cosas** en `context.user`: `lobby_bypass` (verdadero para todos menos los invitados), `copropiedad` y
  `reunion`; y `context.room.lobby_autostart`. ALICE no tiene que leerlas: son para Jitsi.
- **Toda sala nace con la sala de espera encendida.** Quien entra desde ALICE con su pase pasa directo. Solo esperan los
  invitados externos, y los admite quien modera, en Jitsi.
- **El nombre no se cambia dentro de la sala** (es el del pase) y **todos entran con el micrófono apagado**.
- **Jitsi le avisa al middleware quién entra y quién sale** (módulo `event_sync`); BLOKY muestra esa asistencia.
- **Para probar contigo:** que ALICE entre igual que antes después del despliegue de Jitsi.

## La agenda de la reunión, para mostrarla en ALICE — ⏳ para construir en ALICE (2026-12-02)

Las reuniones y asambleas ya tienen **agenda con tiempos** en el middleware (T-198, RN-423 a RN-425, en BLOKY Dev). BLOKY ya la
muestra; falta ALICE. Nada de lo que ALICE usa hoy cambia.

- **Lo nuevo en `GET /api/c/:id/reuniones`:** cada reunión trae `clase` (`reunion`, `asamblea_ordinaria` o
  `asamblea_extraordinaria`) y `agenda` (los puntos, con `titulo`, `minutos`, `estado`, `seVota` y `fijo`).
- **El tablero:** `GET /api/c/:id/reuniones/:rid/agenda` devuelve `agenda`, `tablero` (puntos cumplidos, el punto que va con lo
  que lleva y lo que tenía, lo que falta, `finEstimado`, `finPrevisto`, `retrasoMin`) y `ahora` (la hora del middleware: los
  relojes se calculan con esa, no con la del celular). BLOKY lo pide cada 5 segundos.
- **Qué mostrar:** los puntos cumplidos, el reloj del punto que va (en rojo si se pasó) y la hora estimada de terminar. En
  ALICE es solo para ver: conducir la agenda se hace desde BLOKY.
- **El quórum y las votaciones (T-240, RN-429 a RN-434):** en una asamblea la misma respuesta trae `asamblea`: `quorum`
  (`porcentaje`, `exigido`, `hay`, `motivo`), `instalada`, `misUnidades` (con `presente`) y `votaciones` (con `estado`,
  `opciones`, `votaron`, `presentes`, `misVotos` y, cerrada, `resultado`). Registrar la llegada:
  `POST …/reuniones/:rid/asistencia/llegar`. Votar: `POST …/reuniones/:rid/votaciones/:vid/votar` con `{opcion, unidadId?}`;
  si la unidad ya votó responde 409 con quién lo hizo. Las dos piden solo el permiso de ver reuniones. **No se ha probado con
  un propietario de verdad:** si falla desde ALICE, avisa.
- **El acta, para ALICE (T-244, RN-444 a RN-447):** `GET /api/c/:id/reuniones/:rid/acta` devuelve `acta` (número, estado,
  presidente, secretario, convocatoria, `aprobada`) y `contenido` (quórum, `asistentes`, `poderes`, y `orden` con el
  desarrollo y las `votaciones` de cada punto). A un propietario le responde solo cuando el acta está **aprobada**; antes,
  403. Pide el permiso de ver reuniones. **Sin probar con un propietario de verdad.** Con comisión verificadora (T-245),
  a quien es miembro también le responde en borrador: `acta.comision` trae `soyVerificador`, `puedoRevisar` y `limite`, y
  deja su revisión con `POST …/acta/revisar` y `{observacion?}`.
- **Los poderes, para ALICE (T-243, RN-440 a RN-443):** `GET …/reuniones/:rid/agenda` trae en `asamblea.poderes` el plazo
  (`plazo`, `ultimoDia`, `cerrado`: el motivo si ya no se puede) y `mios`: los poderes que la persona dio o le dieron
  (`id`, `unidad`, `apoderado`, `estado`, `vigente`, `porAceptar`, `porRecibir`, `soyApoderado`). El propietario da el
  poder con `POST …/reuniones/:rid/poderes/otorgar` y `{unidadId, apoderadoPersonaId}` (alguien del edificio: sale de
  `GET …/reuniones/personas`) o `{unidadId, apoderadoNombre}` (alguien de fuera: no usa la app, vota en el salón). El
  apoderado responde con `POST …/poderes/:pid/aceptar` o `…/declinar` (`{motivo?}`); el propietario lo quita con
  `…/revocar` y `{motivo}`. Todas piden solo el permiso de ver reuniones y devuelven la vista de la agenda. Con poder
  vigente, `misUnidades` trae la unidad con `calidad: "apoderado"`, y `llegar`, `votar` y `votaciones-activas` ya la
  incluyen; al propietario que dio el poder no. **Sin probar con un propietario de verdad:** si falla, avisa.
  Todavía no están el poder en foto, el apoderado permanente ni «dar poder con un toque».
- **La votación abierta, para mostrarla en ALICE (T-241, RN-435 a RN-437):** `GET /api/c/:id/reuniones/votaciones-activas`
  devuelve las votaciones abiertas en las que la persona es propietaria: `reunionId`, `tema`, `punto`, `id`, `pregunta`,
  `opciones`, `venceEn`, `restoSeg`, `misVotos` (por unidad: `opcion` y `por` si ya votó) y `sinRegistrar` (unidades suyas que
  no han registrado la llegada) y `sector` (el nombre, si la pregunta es solo de un sector; a quien no tiene unidades ahí no
  le llega: T-242). Cada votación tiene tiempo y se cierra sola. **Daniel quiere además un aviso al celular**
  cuando se abre una pregunta: el middleware todavía no tiene con qué enviarlo (`docs/26` §4.5). Para hablarlo con él: el
  servicio de avisos y cómo registra ALICE el celular. Mientras tanto, ALICE puede consultar esa ruta cada pocos segundos
  durante la asamblea.
- **La palabra (T-199, RN-426 a RN-428):** la misma respuesta trae `palabra`: `hablando` (quién, `restoSeg`, `totalSeg`),
  `fila`, `usadasEnPunto`, `reglas` y `noPuedoPedir` (el motivo, o null). Para pedirla: `POST …/reuniones/:rid/palabra/pedir`;
  para salir de la fila: `…/palabra/desistir`. Las dos piden solo el permiso de ver reuniones. A los 5 segundos del final la app
  debería sonar; al llegar a cero, el middleware ya da la palabra por perdida.
- La idea completa (la palabra, el salón, las votaciones) está en [`docs/26`](../26-asamblea-con-agenda-y-tiempos.md).

## Que la sesión de la app se renueve sola — ⏳ para construir en ALICE (2026-12-02)

Hoy ALICE no llama a `POST /api/app/sesion/renovar`, así que a los 30 días la persona tiene que volver a entrar con código.
La ruta ya estaba; el 2026-12-02 se cambió para que sea segura con mala señal (T-196, en BLOKY Dev):

- **Qué hace ahora:** devuelve `{ token, venceEn }`. Es **la misma sesión** con otros 30 días desde hoy. El token anterior **ya
  no se cierra**: sigue sirviendo hasta su propia fecha. Antes se cerraba, y si la respuesta se perdía la persona quedaba afuera.
- **Qué falta en ALICE:** al abrir la app, si al token guardado le quedan **menos de 15 días**, llamar la ruta y guardar el
  token nuevo. Si falla por la red, seguir con el que había y reintentar la próxima vez. Si responde **401**, pedir el código.
- No cambia nada más: «mis dispositivos» sigue mostrando una sola sesión por teléfono, y salir apaga todos sus tokens.
- Contrato: [`docs/20`](../20-alta-e-ingreso-desde-alice.md) §2 y §3.

## Vehículos de la unidad y «Residentes» de la portería con búsqueda por placa — ⏳ para construir en ALICE (2026-12-02)

T-192, RN-421 (RN-488 de Mary). Ya está en el middleware de BLOKY Dev; contrato en `docs/20` §5b bis.

- **Mi unidad:** una sección «Vehículos» para registrar (tipo, placa, color, marca opcional) y retirar. La administración
  también los registra desde BLOKY, así que pueden aparecer algunos que el residente no creó.
- **Portería:** `GET …/porteria/residentes?texto=` trae por unidad las personas (con su tipo y su marca), las mascotas y los
  vehículos. Busca por unidad, nombre o placa.
- **No lo probé con una sesión real** de residente ni de portería: avísame lo que encuentres.

## Paquetes: recibir a satisfacción, corregir la unidad y «no aparece» — ⏳ para construir en ALICE (2026-12-02)

T-189, RN-419 y RN-420 (definido por Daniel). Ya está en el middleware de BLOKY Dev; contrato en `docs/20` §5c.

- **Residente, al recibir:** «Recibido» ahora puede llevar `{ conforme, nota }`. Ofrece dos botones: «Llegó bien» y «Llegó
  con un problema» (pide la nota: dañado, abierto, incompleto). Sin cuerpo sigue funcionando como hoy.
- **Residente, «Fui por mi paquete y no aparece»:** deja la novedad y ve lo que responde la portería. Si la portería cierra
  sin encontrarlo, llega `siguientePaso`: llévalo a crear una PQRS.
- **Portería:** «Cambiar de unidad» en un paquete que sigue en portería; ver la nota de quien lo recibió; ver y responder
  la novedad, y cerrarla como «apareció» o «no apareció».
- **No lo probé con una sesión real:** avísame lo que encuentres.

## El pase sin app: la lista ya dice si salió y si lo vieron — ⏳ opcional en ALICE (2026-12-02)

En la lista de la unidad, cada invitación sin app trae `paseSinApp: { enviadoA, enviado, visto, bloqueado }`. Sirve para
mostrar «Enviado», «Ya lo abrió» o «Se bloqueó: reenvíalo» junto al botón Reenviar.

## Las multas del edificio: una pantalla nueva de solo lectura — ⏳ para mostrar en ALICE (2026-12-02)

Daniel pidió que los residentes vean en ALICE las multas de su edificio y entiendan por qué se imponen y cómo se calculan
(RN-416, T-187; ya está en BLOKY Dev).

- `GET /api/app/c/:copropiedadId/multas`. Contrato en `docs/20` §5.
- Muestra de cada una: el nombre, `conducta` y `comoSeCalcula` (ya viene escrita; no la armes en la app).
- Si la multa trae `enPesosHoy`, muéstralo debajo: dice cuánto vale hoy en pesos y con qué salario mínimo.
- Muestra también los textos `tope` y `antes` (el tope de la ley y el derecho a defenderse) y, si vienen, quién las
  impone y si generan intereses.
- Es información del edificio, no las multas de una unidad. Todavía no hay multas impuestas ni valores en pesos.
- **Dónde va** (Mary, 2026-12-02): **junto al manual de convivencia**, en «Tu edificio».
- **Quién la ve** (Mary, 2026-12-02, decisión 29): la lista, **todos**. Cuando lleguen las multas impuestas a una
  unidad, esas las ve **solo el propietario**.

## Los nombres por dentro (decisión 26 de Mary) — ⏳ para acordar la fecha contigo (2026-12-02)

Mary pidió que los nombres del sistema sean los de su tabla: `invitado` → **`visitante`**, `seguridad` → **`porteria`**,
`secretaria` → **`auxiliar_administrativo`**. **No se ha cambiado nada.** Este es el inventario y la propuesta de Daniel
para hacerlo sin dañar ALICE.

**Dónde están hoy** (conteo del 2026-12-02):

| Dónde | `invitado` | `seguridad` | `secretaria` |
|---|---|---|---|
| Middleware (`bloky-api/src`) | 95 veces en 19 archivos | 8 en 4 | 9 en 4 |
| Sus pruebas | 34 | 6 | 9 |
| BLOKY (`bloky/src`) | 29 en 6 archivos | 3 | 6 |
| BOB | 1 | 0 | 0 |
| ALICE (`develop` del 2026-11-24) | 20 líneas en 3 archivos, y la ruta `/invitados` | 2 | 0 |
| Base de datos | el rol de cada visita en `residencia` (una por copropiedad) y su restricción; el catálogo de roles, los permisos (2 + 5 + 7 filas) y los roles asignados en el directorio | | |

**Ojo con dos palabras que no son el rol:** `secretaria` es también un **cargo del equipo** y `seguridad` una **categoría
de PQRS**. Esas dos no se tocan; por eso no sirve un «buscar y reemplazar».

**Cómo se propone hacerlo, en tres pasos:**

1. **El middleware entiende los dos nombres** (como ya se hizo con `conviviente` → `familiar`): acepta el viejo y el nuevo
   al recibir, la base pasa al nombre nuevo con una migración, y agrega las rutas nuevas (`…/visitantes`) sin quitar
   `…/invitados`. Sigue **respondiendo con el nombre viejo**. ALICE no nota nada.
2. **ALICE cambia cuando puedas:** lee y envía los nombres nuevos. Un interruptor en el middleware (por versión de la
   app) decide con cuál nombre responde.
3. **Se retira el nombre viejo** cuando no quede ninguna versión de ALICE que lo use.

**Lo que hay que acordar contigo:** si te sirve este orden, cuándo puedes hacer el paso 2, y si ALICE ya usa los ids de
rol `seguridad` o `secretaria` en algún lado que no vimos.

## El pase sin app ahora llega por WhatsApp: ya está en el middleware — ⏳ para construir en ALICE (2026-12-02)

T-180, RN-418. Mary dio el visto bueno y ya está en BLOKY Dev. **Ya puedes construir la pantalla**, con este cambio frente
a lo que tenías de T-179:

- **Al invitar sin app se pide el celular** de la visita (`celular`, además de nombre y documento).
- **ALICE ya no dibuja ni comparte el QR.** La respuesta trae `paseSinApp: { residenciaId, enviadoA, whatsapp }`: muestra
  «Le enviamos el pase por WhatsApp al celular `enviadoA`». Si `whatsapp` es `fallo`, ofrece **Reenviar**.
- **Reenviar:** `POST …/residencias/:rid/pase-sin-app/reenviar`. Ya **no existe** `GET …/pase-sin-app`.
- **Lo demás no cambia:** `conApp: true`, `409 pide_app`, y en la portería el mismo `validar` con el veredicto `pase_usado`.
- La visita abre el enlace, escribe su documento y ve el QR en una página de IDIKY (hoy vive en BLOKY).
- Contrato completo en `docs/20` §5.
- **No lo probé de punta a punta** (no hay pantalla que invite todavía): cuando lo conectes, avísame lo que encuentres.
- **Para hablar contigo:** el mensaje sale hoy por Evolution, desde tu número. Para producción hace falta el servicio
  oficial de WhatsApp.

## (Anterior) El pase QR sin app ya está en el middleware — ✅ reemplazado en parte por el aviso de arriba (2026-12-02)

T-179, RN-409: lo último de tu propuesta (caso E). Daniel lo definió así: **un día y una entrada**, se cuenta **por
documento en toda la copropiedad**, y **a las 10 entradas no se genera** el QR. En BLOKY Dev:

- Invitar con `sinApp: true`, nombre y documento (sin celular). Responde `paseSinApp` con el texto del QR: tú lo dibujas y
  lo dejas compartir. Si la persona ya tiene ALICE llega `conApp: true`; si ya entró 10 veces, `409 pide_app`.
- `GET …/residencias/:rid/pase-sin-app` para volver a compartirlo.
- En la app de portería: mismo `validar`; veredicto nuevo `pase_usado`. Contrato en `docs/20` §5.
- **No lo probé de punta a punta:** cuando lo conectes, avísame lo que encuentres.

## Comunicados dirigidos a una torre o a un piso — ⏳ opcional en ALICE (2026-12-02)

T-177, RN-407. **No tienes que cambiar nada para que funcione:** el middleware ya filtra la cartelera. Si quieres, usa el
campo nuevo `para` de cada comunicado (`null` o `{ estructuraId, piso }`) para mostrar «para tu torre» o «para tu piso».

## La inmobiliaria ve la asamblea; inmobiliaria y operador en la portería — ⏳ para mostrar en ALICE (2026-12-02)

T-176, RN-406 (decisiones 23 y 25 de Mary), en BLOKY Dev:

- La `inmobiliaria` trae `asambleas: ver`: muéstrale la asamblea como al propietario (sin votar, salvo con poder).
- Con la unidad ocupada, el pase de la inmobiliaria o del operador responde `403 unidad_ocupada`: muestra el mensaje. En
  la app de portería aparece un veredicto nuevo, **`como_visitante`**: trátalo como «no entra por su cuenta».
- Contrato en `docs/20` §5.

## El empleado del hogar ya existe en el middleware — ⏳ para construir en ALICE (2026-12-02)

Tercera parte de tu propuesta (T-175, RN-405; decisión 20 de Mary). En BLOKY Dev:

- **Rol nuevo de la unidad: `empleado_hogar`.** Lo crean el propietario o el arrendatario con `POST …/empleados`: los datos
  de persona y, opcionales, fechas, días de la semana y franja de horas. `PUT …/residencias/:rid/horario` para cambiarlos.
- **Lo inactiva quien lo creó o el propietario** (`403 solo_quien_lo_creo`).
- **La vista del empleado:** su pase (solo en sus días y horas: `403 fuera_de_horario`), los paquetes por recoger, la
  cartelera y el calendario para leer, y los teléfonos útiles. Nada más.
- «Pedir ayuda a la portería» **no está todavía** en el middleware: no lo construyas contra nada. Contrato en `docs/20` §5.

## Con la unidad arrendada, los visitantes son del arrendatario — ⏳ para mostrar en ALICE (2026-12-02)

Segunda parte de tu propuesta, ya en el middleware y en BLOKY Dev (T-174, RN-404; decisiones 21 y 24 de Mary):

- `GET …/residencias` trae `visitantesDelArrendatario`. Si es `true`, **oculta «Invitar» y la sección de visitantes**: la
  lista ya llega sin ellos. Si se llama igual, `403 arriendo_vigente` con el mensaje.
- **La marca del visitante sale de las fechas:** quita el selector de marca al invitar; un día es No Residente y varios
  días, Residente Temporal. `PUT …/marca` de un visitante responde `422`.
- El arrendatario ya crea visitantes de varios días. Contrato en `docs/20` §5.

## Los dúplex: un dato nuevo en «mis unidades» — ⏳ para mostrar en ALICE (2026-12-01)

Mary reportó los apartamentos dúplex (ocupan dos o más pisos) y Daniel lo definió como **RN-403**. Ya está en el
middleware y en BLOKY Dev. Para ALICE:

- Cada unidad de «mis unidades» trae ahora `piso`, `otrosPisos` y `otraEntrada` (`docs/20` §5). Los campos son nuevos:
  **nada de lo que ya usas cambia**.
- Daniel pide que **el propietario lo entienda**: si `otrosPisos` no está vacío, muestra algo como «Dúplex · pisos 5 y 6»
  y, si `otraEntrada` viene, «también entra por el piso 6».
- Es solo información: no afecta cartera, coeficiente ni voto, y ALICE no lo edita.

## 1. Las personas ya no viven en BOB — ✅ hecho (2026-10-21)

**Qué se decidió:** [ADR-0025](../adr/0025-directorio-unico-y-mapa-de-ubicaciones.md). Todas las
personas de IDIKY (también el Administrador y el Delegado) viven **solo en el directorio de BLOKY**.
BOB las gestiona con un módulo **«Personas del cliente»** que lee y escribe ese directorio por la
entrada de administración del **middleware de IDIKY**, y **no guarda copia**. En BOB queda solo el trámite (`solicitud`), con el
id de la persona. `persona` y `asignacion` **se van de BOB** al final de T-89 (primero se pasan los
datos al directorio y se verifican). **Hecho el 2026-10-20:** las 6 asignaciones y tu persona de prueba (Justo Soto, sin
asignaciones) ya están en el directorio, gestionadas por IDIKY, y **la copia desde BOB está apagada**: lo que se cree en
`persona` o `asignacion` de BOB ya no da acceso a BLOKY.

**Actualización del 2026-10-20:** Daniel decidió quitar **`asignacion`** de BOB (ya está fuera: nada tuyo la usaba).
**`persona` se queda** hasta que hablen, porque la usa `cuentas-polygon`; solo perdió su campo de asignaciones.

**Mientras se habla:** no construir nada nuevo sobre `persona` de BOB, y no quitarla
todavía (Strapi borra solas las tablas que su código ya no tiene). Daniel decidió (2026-10-20) **no ocultarlas ni
borrarlas hasta hablarlo contigo**: tu plugin `cuentas-polygon` usa `persona`, así que el retiro se hace cuando tú
hagas tus cambios. Mientras tanto, la gestión real ya está en BOB: el panel «Personas del cliente» de la ficha de
cada copropiedad y la página «Personas de IDIKY» del menú, con permisos «Ver» y «Gestionar» por rol (RN-270).

**Para hablar:** si el módulo «Personas del cliente» lo hace Justo o el equipo de BLOKY.

## 2. El plugin `cuentas-polygon` y los datos de la cadena — 🟡 adaptado; queda cómo se identifica la app (2026-10-21)

Hoy la `persona` de BOB guarda los datos del login con contratos inteligentes (`tipoAutenticador`,
`cuentaDia`, `hashCorreo`, `cuentaFinanciera`, `estadoCadena`…) y el plugin `cuentas-polygon` atiende
sus cinco acciones desde BOB (T-81, T-87). Con ADR-0025 esos datos pasan al **directorio de BLOKY**, y
la persona de ALICE se identifica ante el **middleware de IDIKY**, no ante los usuarios de Strapi.

**Para hablar:** ¿el plugin se queda en BOB (atendiendo sin guardar personas) o pasa al middleware
de IDIKY? Esto resuelve también T-87.

**Mientras se habla:** no agregar más campos de la cadena a la `persona` de BOB.

**Decidido por Daniel el 2026-10-21** (RN-298, RN-299, ya en el directorio de BLOKY Dev):
- La persona se identifica en la cadena con **`hash_identidad`**: HMAC-SHA256 con una clave secreta
  de IDIKY sobre **«TIPO:NUMERO»** del documento (`CC:52100200`). **Ya no con el hash del correo**,
  porque el correo cambia. Lo calcula **solo el middleware**: el teléfono no lo puede calcular. Los
  contratos no cambian (reciben un `bytes32`), pero el plugin y ALICE dejan de usar `hashCorreo`.
- Las dos cuentas son **`billetera_transaccional`** (tu `cuentaDia`: votaciones, ingresos,
  documentos) y **`billetera_financiera`** (tu `cuentaFinanciera`), como **columnas de la persona**
  del directorio.
- **No pasan** al directorio `telefonoX`, `telefonoY`, `tipoAutenticador`, `estadoCadena` ni
  `errorCadena`.
- Las personas de prueba de BOB **no se migran**: las billeteras se crean de nuevo desde el directorio.

**Sigue para hablar:** si el plugin pasa al middleware, y cómo se identifica la app (T-87).

**Hecho por Daniel con la IA el 2026-10-21 (lee esto antes de tocar ALICE o el plugin):** el plugin
`cuentas-polygon` **ya no usa la persona de BOB**, y **`persona` se quitó de BOB** (aviso 1 cerrado).
Publicado en BOB Dev (`9d9fd77.gestion-e91e8f0`) y en el middleware (`9d9fd77.bloky-b1c232c`).

| Antes | Ahora |
|---|---|
| La persona en `api::persona.persona` de BOB | En el **directorio del middleware**; el plugin la lee y escribe por su entrada de administración (`server/src/directorio.ts`, con `BLOKY_URL` y `BLOKY_ADMIN_TOKEN`) |
| Identidad en la cadena = hash del correo | **`hashIdentidad`** (RN-298), que calcula el middleware. Se pasa a `registrar(hashIdentidad, x, y, tipo)`. Los contratos siguen recibiendo un `bytes32`; **2026-10-23** Justo renombró en Solidity `hashCorreo` → `hashIdentidad` (y `cuentaPorIdentidad`). Amoy del 17-oct hay que redeployar (ver [`daniel.md`](./daniel.md) §1) |
| `cuentaDia`, `cuentaFinanciera` | **`billeteraTransaccional`**, **`billeteraFinanciera`** en la persona del directorio (RN-299). Las respuestas traen **también** los nombres de antes |
| `telefonoX/Y`, `tipoAutenticador`, `estadoCadena`, `errorCadena` guardados | No se guardan: la passkey viaja en la firma del alta, y `estadoCadena` se deduce (`registrada` si tiene las dos billeteras) |
| Reto del alta `idiky.alta.v1:<op>:<hashCorreo>` | **`idiky.alta.v2:<op>:<hashIdentidad>`** (lo arma el servidor; el teléfono firma el que recibe) |
| `GET /api/cuentas-polygon/cuentas?correo=…` y alta por QR por correo | **`?tipoDocumento=CC&numeroDocumento=…`** (por correo responde 400) |
| Transferir a `correoDestino` | **`tipoDocumentoDestino` + `numeroDocumentoDestino`** |
| `personaDocumentId` = documentId de BOB | El **id de la persona en el directorio** |
| Al crear la persona, un *lifecycle* abría las cuentas | `registrar.abrirBilleteras()` al firmar el alta (o al crear con la passkey conocida) |

**Para ALICE (tú):** si la app consultaba cuentas o transfería **por correo**, tiene que pasar a **tipo y
número de documento**. El resto de las respuestas conserva los nombres de antes.

**No probado:** la firma real con un teléfono (no había uno). Sí se probó en el servidor: el plugin
habla con el directorio, encuentra a la persona por documento, trae su `hashIdentidad` y responde con
los dos juegos de nombres.

**Sigue para hablar (T-87 / A1):** si el plugin `cuentas-polygon` **se muda** al middleware. Mientras,
**A2 hecho en código (2026-11-16, T-129):** ALICE crea billeteras en el primer login solo por el
middleware (`/api/app/cadena/alta*`); BOB expone rutas de servicio con `IDIKY_CADENA_PROXY_TOKEN`.
Ya no hace falta `ALTA_QR_JWT` ni el QR en el ingreso. Detalle: [`daniel.md`](./daniel.md) §9b.

**Diagnóstico listo (2026-11-05):** Justo dejó el mapa completo —login doc+SMS como BLOKY, sesión vs
passkey, y si la firma Polygon puede pasar primero por el middleware— en
[`19-diagnostico-alice-sesion-y-polygon.md`](../19-diagnostico-alice-sesion-y-polygon.md). Usen ese
documento en la conversación; no construir otro login ni ampliar `ALTA_QR_JWT` hasta decidir.

## 3. Las reuniones con video son de BLOKY, no de BOB — 🟡 Jitsi ya en modo de pases; queda el resto (2026-11-04)

Sobre tu propuesta de pasar Jitsi a pases (JWT): el plan técnico está bien (modo `jwt`, sala de espera,
cierre a tiempo, prueba con dos personas), pero **cambia quién hace cada cosa**:

| En tu propuesta | Va en |
|---|---|
| El endpoint que entrega el enlace | **El middleware de IDIKY** (las reuniones son de BLOKY) |
| Firmar el pase (la clave se comparte entre Jitsi y **el middleware**) | **El middleware** |
| Responder la duración de la sala (Prosody pregunta) | **El middleware** — Jitsi necesita llegar a él |
| Revisar quién puede abrir la reunión | **El middleware** |
| — | **BOB:** solo si el cliente **puede** usar reuniones y **cuántas al mes** (falta ese campo en el plan o un servicio adicional) |

**Mientras se habla:** no crear en BOB el endpoint ni la firma de los pases.

**Hecho el 2026-10-20 (CU-B-15):** el derecho y el cupo ya están en BOB («Reuniones con video al mes» en el plan y en
el servicio adicional, copiado en la contratación), y BLOKY ya programa y cancela reuniones dentro del cupo, cada una con
su sala. **Falta lo tuyo (T-106):** Jitsi en modo `jwt`, que el middleware firme los pases y que la sala se cierre a tiempo.

**Actualización del 2026-11-03 ([ADR-0030](../adr/0030-autorizacion-de-las-reuniones-con-video.md), RN-302 a RN-316):**
Daniel definió quién entra y cómo se conduce. Lo que te toca en Jitsi: **modo `jwt` con la llave pública** (el
middleware firma con la privada), **sin entradas sin pase**, **el rol del pase manda** (anfitrión y secretario son
moderadores), **la sala espera al anfitrión**, **cámara y micrófono por permiso** del secretario, y **avisar al
middleware quién entra y sale**. **Cambia una cosa de tu plan:** la sala **no se cierra por horario**; la cierran el
anfitrión o el secretario (solo hay avisos). En ALICE: «Entrar a la reunión», «Enviarme el enlace al correo» y la
votación durante la reunión. Antes de construir, confirma qué de eso trae `stable-11031`.

**Hecho el 2026-11-03:** el middleware ya firma los pases con ese formato (RS256, `kid` `idiky-reuniones-1`) y sirve la
llave pública en `https://bloky-dev.idiky.com/api/jitsi/llaves/<sha256 del kid>.pem`, que es como la pide el servidor de
llaves ASAP de Jitsi. El pase sale de `POST /api/c/:id/reuniones/:rid/entrar`.

**Hecho el 2026-11-04 (Daniel): Jitsi ya está en modo de pases** en `Jitsi-Streaming-Idiky` (`main` y `develop`):
`AUTH_TYPE=jwt`, sin invitados anónimos ni cuentas. Probado: anfitrión → moderador; participante → participante;
sin pase → no entra. En BLOKY, `BLOKY_JITSI_ACEPTA_PASES=si`.

**Para ALICE (2026-11-05):** contrato en [`docs/18`](../18-reuniones-con-video.md) §5 (`/entrar`, roles, `servidor`/`sala`/`token`).

**Hecho 2026-11-15:** pestaña **Asambleas** lista reuniones reales del middleware con Bearer ALICE (RN-325);
Entrar abre Jitsi con el SDK. **Sesión persistente** (Bearer en almacén seguro + `GET /yo` al abrir).

**Hecho 2026-11-15 (RN-190):** una persona no puede estar dos veces en la misma reunión: el segundo dispositivo
pregunta si desea **trasladar**; el primero cierra por latido (ALICE hangUp / BLOKY cierra la pestaña). Diálogo
en la web (no `window.confirm`). BLOKY Dev `394a419.bloky-c5b887a`. Falta el kick forzado desde Prosody cuando
Jitsi avise quién entra y sale.

**Te queda de este aviso:** que la sala espere al anfitrión (hoy quien llega primero con pase entra a la sala vacía),
cámara y micrófono por permiso del secretario, y el webhook de asistencia hacia el middleware.
Resumen para Daniel: [`daniel.md`](./daniel.md) §9.

## 4. ALICE usa el mismo directorio y nunca toca una base — ⏳ abierto (2026-10-20)

ALICE **no tiene directorio propio**: entra por el middleware de IDIKY, el único que sabe dónde vive cada
cliente (el **mapa**, ADR-0025 §4). Ninguna app se conecta a una base de datos.

**Para hablar:** cómo se arma el ingreso de ALICE con el login de contratos inteligentes sobre ese
directorio (T-80, T-81).

## 5. El contrato con la copropiedad será virtual, firmado con blockchain — ⏳ abierto (2026-10-21)

En BOB, el **Contrato** de cada copropiedad ya no tiene documento firmado ni notas: es la lista de **servicios** que tiene
(con su periodo, su ingreso y su cancelación, RN-290 a RN-293). La copropiedad elegirá sus servicios desde BLOKY y quedarán en
BOB por la API (T-116). Daniel quiere que **la aceptación sea un contrato virtual firmado con blockchain**.

**Para hablar:** cómo se firma (¿con la cuenta de la persona, ERC-4337?), qué se registra en la cadena (¿el contrato, cada
servicio que entra o sale?) y dónde vive esa lógica (¿`SmartContrat-Idiky`, el middleware de IDIKY?).

**Mientras se habla:** no agregar a BOB campos de firma ni documentos de contrato.

---

**Para entenderlo de un vistazo:** el diagrama
[`docs/diagramas/reuniones-y-usuarios.drawio`](../diagramas/reuniones-y-usuarios.drawio) (se abre en
app.diagrams.net → Abrir existente → GitHub). Página 1: quién guarda qué. Página 2: una reunión paso a
paso. Página 3: el mapa de dónde vive cada cliente.

## 6. Residentes, colaboradores y el ingreso de ALICE — ⏳ abierto (2026-11-05)

Daniel decidió el 2026-11-05 cómo se crean los residentes y los colaboradores y cómo entra ALICE
([ADR-0032](../adr/0032-residentes-colaboradores-e-ingreso-de-alice.md)). **El contrato exacto de la API está en
[docs/20](../20-alta-e-ingreso-desde-alice.md)**; el middleware lo construye en T-124. Lo que te toca saber:

- **Responde tus preguntas 2 y 3 de [docs/19](../19-diagnostico-alice-sesion-y-polygon.md):** ALICE recibe un **token Bearer**
  de 30 días que se renueva (no la cookie), y entran a ALICE los **residentes** (con su unidad y su rol) y los
  **colaboradores** (RN-327). Las preguntas 1, 4 y 5 siguen abiertas (T-129).
- ⚠️ **Actualizado el 2026-11-21 (§9 y §10):** ya **nadie nace sin documento**: la Administración crea al residente o al
  colaborador con nombre, celular **y documento**, y en el primer ingreso el documento que escribe la persona **debe
  coincidir**. Lo que sigue en este punto es lo de noviembre 5, para la historia.
- **(2026-11-05) Cambia lo que dejaste hoy:** el residente **nace sin documento** (la Administración solo pone unidad y celular), así que
  **el primer ingreso es por celular**; la primera vez ALICE le pide el **documento** y el nombre (`POST /api/app/yo/documento`),
  y si ya existía en otra copropiedad se unen. Después puede entrar con documento o celular. El ingreso por documento que
  hiciste sigue sirviendo para el segundo caso.
- **Las billeteras las manda crear ALICE** después de completar el documento, con la passkey (RN-322).
- **El ingreso devuelve dónde está la persona** (`lugares`): por copropiedad, sus unidades con el código (`T2-502`) y el rol
  en cada una, o su cargo si es colaborador. La persona elige la unidad y puede saltar sin volver a pedir código (RN-326).
  Tu `selector_residencias` encaja: ahora la lista viene del middleware y abarca varias copropiedades.
- **El administrador de la unidad gestiona a los suyos desde ALICE:** residentes (administradores o no), **mascotas** (perfil
  sin usuario) e **invitados con fecha de inicio y de fin** (RN-321). Se bloquea por unidad, no a la persona entera (RN-324).
- **Reuniones:** `…/reuniones` y `…/entrar` aceptarán el token; tu cliente de reuniones debe usar `/entrar` (no `/pase`).
- Tu tarea es **T-125**. **Actualización (2026-11-05, tarde): docs/20 §1 a §5 ya están en BLOKY Dev** (ingreso, token,
  documento, listado y gestión de la unidad). Falta el token en las reuniones (§6). Para probar con SMS real necesitas un
  número verificado en Twilio y que la Administración te cree como administrador de una unidad en BLOKY.


## 6b. Delegado / Administrador también en ALICE — ✅ RN-327 ampliada (2026-11-15)

**Hecho:** Administrador y Delegado vigentes entran a ALICE por defecto (opción B, docs/21). En
`lugares` llega `administracion: { rol }` aunque no haya unidad. Ya no hace falta crearte como
administrador de una unidad solo para probar el login.

**Aviso a Daniel:** en [`avisos/daniel.md`](./daniel.md) §8b — enterado; pendiente qué pantallas ve
quien entra solo por administración.

Caso tuyo (CC 80821419 / `3053996759`): tras el despliegue de BLOKY Dev con el cambio, Continuar →
código por WhatsApp debe pasar (ya no `403 sin_acceso`).

## 7. Evolution API / WhatsApp — 🟡 código de ALICE por WhatsApp (2026-11-15)

Pod en Dev; guía [`infra/guia-de-evolution.md`](../../infra/guia-de-evolution.md).

**Hecho (T-132):** el ingreso de ALICE (`/api/app/acceso/*`) manda el **código por WhatsApp** si hay
Evolution. La app en `feature/T-106-preparar-reuniones-video` pide solo celular. Texto libre:
`POST /api/app/whatsapp/enviar`.

**Hecho (2026-11-21):** instancia oficial **`Idiky_whatsapp`**. El middleware en Dev ya usa
`EVOLUTION_INSTANCE=Idiky_whatsapp` (guía [`infra/guia-de-evolution.md`](../../infra/guia-de-evolution.md) §6).

**Aparte, el SMS de BLOKY:** Twilio no entrega a Colombia y se pasará a **Amazon SNS cuando AWS apruebe la
cuenta** (bitácora 2026-11-12, T-18). Mientras tanto Twilio sigue: no lo quites ni construyas sobre SNS.

## 8. Roles desde BOB, permisos por módulo en ALICE e impersonación con pase — ⏳ abierto (2026-11-21)

Daniel decidió ([ADR-0034](../adr/0034-roles-desde-bob-matriz-de-permisos-e-impersonacion.md)):

- **Los roles los define BOB**, iguales para todas las copropiedades, y una **matriz rol × módulo** con **Ver · Crear ·
  Editar · Eliminar** (eliminar = anular o retirar) para BLOKY y **ALICE** (RN-333 a RN-336). La aplica el **middleware**
  en cada petición; ALICE debe pedir sus permisos y esconder lo que no tiene (T-137).
- **Módulos de ALICE** para la matriz (sacados de `App-Idiky` develop y del demo, confirmados por Daniel): Mi unidad y sus
  personas, Visitantes, Correspondencia, Reservas, Pagos y estado de cuenta, Paz y salvo, PQRS y solicitudes, Cartelera y
  comunicados, Asambleas y poderes, Reuniones con video, Proyectos, Directorio y Portería. Inicio y Mi cuenta, siempre.
  Si falta o sobra alguno, díselo a Daniel.
- **Nuevo (2026-11-24, T-136): impersonar ya funciona en BLOKY**, no en ALICE. El middleware firma un pase de un uso (dos
  minutos) y abre una sesión de soporte con un rol, en solo lectura, de dos horas, con franja, aviso y auditoría (RN-387 a
  RN-389). Para ALICE falta acordar contigo: cómo llega el pase a la app (enlace), que ALICE lo canjee, y la franja. Mientras
  tanto el middleware responde 409 si alguien pide un pase para ALICE. No lo construyas sin hablarlo con Daniel.
- **Nuevo (2026-11-24, T-134):** BLOKY ya tiene **«Usuarios»**: la Administración le da a una persona roles de
  Colaboradores (Secretaría, Contador, Revisor fiscal…). Para ALICE cambia una cosa: **puede llegar un lugar sin unidades,
  sin cargo y sin administración**, solo con `roles` y `permisos` (docs/20 §4b, RN-386). Muéstralo con lo que esos permisos
  dejan; no asumas que todo lugar trae unidad, cargo o administración.
- **Varios roles**: los permisos en ALICE son la suma de los roles de la persona **en la unidad que eligió** (RN-339).
- **Impersonación** (RN-340, RN-341): soporte de IDIKY entra a ALICE desde un módulo de BOB, también en el celular, con un
  **pase de un solo uso firmado por el middleware**, para una unidad y un rol. ALICE debe abrir con ese pase y mostrar la
  franja «Soporte IDIKY actuando como…», en solo lectura salvo con motivo (T-136, T-137).
- **2026-11-21 — `POST /api/app/whatsapp/enviar` ya no es abierta (T-139):** fuera de desarrollo exige
  `Authorization: Bearer <BLOKY_ADMIN_TOKEN>` (401 sin él). Era un riesgo con el número de IDIKY: cualquiera mandaba texto
  libre. `ClienteWhatsApp` de ALICE no lo usa ninguna pantalla; si lo necesitas desde la app, habla con Daniel.
- **Prioridad (2026-11-21):** primero T-135 (la matriz en el middleware y los permisos en `/api/app/yo`, con el contrato en
  docs/20 antes de construir); tú puedes empezar T-137 con ese contrato. Luego los módulos de ALICE con servicio: Visitantes
  + Portería, Correspondencia, Cartelera, PQRS, Reservas.
- **2026-11-21 — Contrato de permisos listo para T-137:** [docs/20 §4b](../20-alta-e-ingreso-desde-alice.md). `GET /api/app/yo`
  agrega `roles` y `permisos` (por unidad y por lugar) y `permisosVersion`; los 13 identificadores de módulo; el 403
  `sin_permiso`; y los valores iniciales de la matriz. Es aditivo: lo que ya usas no cambia. Puedes empezar con datos de
  prueba mientras Daniel construye T-135.
- **2026-11-21 — T-135 en BLOKY Dev:** `GET /api/app/yo` ya trae `permisosVersion` y `roles`/`permisos` por lugar y por
  unidad (docs/20 §4b); también al validar el código. Las rutas de «Mi unidad» ya deciden con la matriz y responden
  `403 sin_permiso` con `modulo` y `accion`. Ojo: el **residente** ahora puede **ver** su unidad (`GET …/residencias`).
- **2026-11-21 — Dato de prueba para T-137 (corregido):** el administrador de la unidad **EC-201** de *Conjunto
  Residencial Altos del Bosque* es **Juan Luis Almonacid** (celular de prueba de Daniel, sin documento todavía: lo
  completa al entrar). `/api/app/yo` le da `administrador_unidad` con `mi_unidad` completo. La U-0133 ya no se usa
  (era de una estructura que no está en el terreno; su residencia quedó finalizada).

---

## 9. Una persona, un documento, un celular; primer ingreso con correo — ⏳ abierto (2026-11-21)

**Qué decidió Daniel:** [RN-353 a RN-357](../05-modelo-de-datos.md) (T-142 en el middleware y BLOKY, **T-143 es tuya**).
Lista de campos y unicidad, al día: [docs/20 §0](../20-alta-e-ingreso-desde-alice.md).

- **Identidad (no se repite):** un **celular** = una persona; un **documento** (país+tipo+número) = una persona. Ni el
  celular ni la cédula (u otro documento) pueden pertenecer a otro usuario: con la passkey y las billeteras, repetirlos
  mezclaría claves/cuentas (Justo, 2026-11-22; RN-353, RN-354, RN-298).
- **Un celular es de una sola persona** en todo IDIKY, y el **documento** identifica a la persona. La Administración ya crea
  a los usuarios de las unidades y a los colaboradores **con tipo y número de documento** (obligatorio) y BLOKY revisa antes.
- **Datos a capturar (primer ingreso):** tipo de documento, número, nombre, correo (validado), celular (ya lo trajo la
  Administración) y **fecha de nacimiento** (**RN-192**, aprobada con Daniel el 2026-11-22). Falta guardarla en el
  middleware y pedirla en ALICE (T-143).
- **Billeteras:** con tipo + número (→ `hashIdentidad`) + passkey bastan (§2b); no dependen del correo ni de la fecha.
- **Primer ingreso a ALICE (RN-356):** 1) código por el celular; 2) tipo y número de documento, que **deben coincidir** con los
  que reportó la Administración (`POST /api/app/yo/documento` ya lo revisa: si no coinciden responde 409
  `documento_no_coincide`); 3) **un correo, validado con un código**; 4) los datos básicos. Solo ahí
  entra. Las siguientes veces, solo el código del celular. Después: huella y facial.
- **Cambiar celular o correo (RN-357):** el celular nuevo se valida con su código **y** un código al correo validado; el correo
  nuevo, con su código **y** un código al celular. Mientras no exista en ALICE, lo hace soporte desde BOB.
- **Nunca existe una persona sin documento:** desde ya, `POST /api/app/c/:id/unidades/:uid/residentes` e `…/invitados` exigen
  **`nombre`, `celular`, `tipoDocumento` y `numeroDocumento`** (422 si falta). Si el documento ya está con otro celular, 409
  `otro_celular` (con `celularRegistrado` oculto: `300•••567`) y se reenvía con `aceptarCelularRegistrado: true` si el
  administrador de la unidad lo acepta; si el celular es de otra persona, 409 `celular_de_otra`. **Hay que pedir el documento en
  esos formularios de ALICE.**
- `POST /api/app/acceso/enviar-codigo` con un celular que tienen dos personas (datos viejos) responde 409 `celular_repetido`.
- **El correo ya sale** (2026-11-21): Amazon SES desde `no-responder@idiky.com`, en el middleware (`src/correo/ses.ts`, la
  dependencia `correo` de las rutas); tu Gmail ya está verificado para pruebas. Cómo funciona y cómo usarlo:
  [`infra/correo-ses.md`](../../infra/correo-ses.md).
- **Contrato + middleware M1–M8 (2026-11-22, Justo):** [`docs/20` §2c](../20-alta-e-ingreso-desde-alice.md). Rutas y
  migración en `Bloky-Idiky` (`feature/T-143-correo-datos-primer-ingreso`). ALICE ya tiene el flujo. **Falta M9:**
  desplegar en BLOKY Dev y probar con tu correo verificado en SES.

**Mientras se habla:** no construyas en ALICE un cambio de celular que no pida el segundo factor, ni un primer ingreso que
deje entrar sin documento cuando la Administración lo reportó.

---

## 10. Varios países: documentos y celulares por país — 🟡 listo en el middleware, falta ALICE (2026-11-21)

**Qué decidió Daniel:** [ADR-0035](../adr/0035-paises-documentos-y-celulares.md), RN-358 a RN-364. **T-146 es tuya.** Daniel
lo probó en BLOKY y pidió que el **login de ALICE** lo tenga en cuenta.

**Lo que ya está en BLOKY Dev (middleware `a5d8e43.bloky-bd4a324`, que incluye tu `Idiky_whatsapp`; BOB
`570790b.gestion-ccb1b79`, ya desplegado con los 11 países):**

- **BOB define los países y sus documentos** (panel: *Países* y *Tipos de documento*). Hoy hay **11**: CO, VE, EC, PE, MX, AR,
  CL, ES, US, PA, BR, cada uno con su indicativo, la regla de su celular, sus documentos con su regla y el pasaporte.
- **`GET /api/app/catalogo-paises`** — **público, sin token**, para la pantalla de ingreso:
  `{ paisPorDefecto: 'CO', paises: [{ codigo, nombre, indicativo, celularLongitudMinima, celularLongitudMaxima,
  celularEmpiezaCon: string[], celularEjemplo, tipos: [{ codigo, nombre, soloNumeros, longitudMinima, longitudMaxima,
  patron, ejemplo, esPasaporte, orden }] }] }`.
- **`GET /api/app/c/:copropiedadId/catalogo-identidad`** — con token: `{ pais, paises }`, donde `pais` es el de la
  copropiedad (por defecto en los formularios dentro de la app).

**Qué tiene que hacer ALICE**

1. **Login (antes de la sesión):**
   - Un **selector de país del celular**, con 🇨🇴 **+57 por defecto** y la lista del catálogo.
   - Validar con la regla del país (longitud y con qué empieza) y mostrar el ejemplo.
   - Mandar a `POST /api/app/acceso/enviar-codigo` y `…/verificar-codigo` el celular **completo con su indicativo**
     (`+525512345678`). Sin el `+`, el middleware lo toma como de Colombia.
2. **Primer ingreso (RN-356), después del código:**
   - Pedir **país del documento** (por defecto el de la copropiedad), **tipo** (los del país) y **número**, y validarlo con la
     regla del tipo.
   - `POST /api/app/yo/documento`: si la Administración ya lo registró, **tiene que coincidir** (si no, 409
     `documento_no_coincide`).
   - Después, el **correo validado con su código** y los datos básicos. Para el correo falta la ruta del middleware: la
     hacemos juntos (T-143).
3. **Al agregar residentes e invitados:** pedir **nombre, celular y documento**. El país del celular y el del documento van
   por defecto en el de la copropiedad y se pueden cambiar con «Otro país».
   - Se mandan `paisCelular` y `paisDocumento`.
   - 422 trae el mensaje de la regla.
   - 409 `otro_celular` trae `celularRegistrado` (`300•••567`) y se reenvía con `aceptarCelularRegistrado: true` si se acepta.
   - 409 `celular_de_otra` si el celular es de otra persona.
4. **`celular_repetido` (409)** en el login: el celular lo tienen dos personas (datos viejos); se resuelve en BOB.

**Hay que hablar el hash de identidad (RN-363):** la propuesta es que **no cambie para Colombia** («TIPO:NUMERO», así nadie
pierde sus billeteras) y que para otros países sea «PAÍS:TIPO:NUMERO». Mientras no se decida, el middleware deja el hash
**vacío** para documentos de otros países. ¿Te sirve así con lo que ya tienes en la cadena?

**Mientras se habla:** no fijes en ALICE listas de tipos de documento ni reglas de celular solo para Colombia: léelas del
catálogo.

**El contrato completo, al día el 2026-11-21**, con los cuerpos, las respuestas y todos los códigos de error (§1.0 países,
§1.1 `celular_repetido`, §2 `documento_no_coincide`, §2c el correo, §5 el alta con documento, §6 quién vota):
[docs/20](../20-alta-e-ingreso-desde-alice.md).

---

## 15. De Mary: la portería mejorada en la maqueta (RN-484, RN-485) — ⏳ para enterarte (2026-12-01)

**Qué hizo Mary en la maqueta** (`apps/pwa`, 2026-12-01; acordó con Jeimy que la portería le toca a ella).
Para que ALICE (Justo) y BLOKY / el middleware (Daniel) lo tengan en cuenta:

1. **El turno, en el orden en que trabaja el portero** (`features/porteria/TurnoPage.tsx`): arriba «Llegó un
   visitante» y «Llegó un paquete», con lo pendiente adentro del botón, y «¿De quién es esta placa?»; luego quién
   está adentro, lo de hoy, lo sin entregar y las reservas; la minuta y el cierre, al final.
2. **RN-484 — Los trabajadores de una obra entran y salen por la portería** (`HoyEnElEdificio.tsx`): «Entró» y
   «Salió» por cada trabajador del permiso de obra; quedan en «Adentro ahora» y en la minuta del turno (T-150 ya
   tiene el turno y la minuta en el middleware: falta el ingreso del trabajador).
3. **RN-485 — Al entregar un paquete se escoge quién de la unidad se lo lleva**, u «Otra persona» con nombre y
   documento (`CorrespondenciaPage.tsx`; nuevo `Correspondencia.recibidoPorPersonaId`).
4. **En el celular, las tablas de la portería se vuelven tarjetas** (`.tabla--apilable` en `estilos/base.css`).

Detalle de las reglas en `docs/05-modelo-de-datos.md` (RN-484, RN-485; número provisional hasta que Daniel le
asigne a Mary su rango, T-55). **No se tocó** qué hace la portería con un visitante sin pase: espera la respuesta
a la propuesta de Justo (`propuesta-justo-facultades-y-visitantes.md`).

**Para Justo:** si ALICE muestra al residente la correspondencia, ahora puede decir **quién de la unidad**
se llevó el paquete (`recibidoPorPersonaId`). Coordina con Daniel cuándo llega al middleware.

## Los familiares ya invitan en el middleware — ⏳ para mostrar en ALICE (2026-12-01)

De tu propuesta, lo primero que quedó construido (T-173, RN-489; BLOKY Dev):

- El `familiar` recibe `visitantes: ver, crear, eliminar`: muéstrale «Invitar».
- Límites que pone el middleware cuando en la unidad es solo familiar: **mayor de edad** y visita de **un día**. Si no,
  `403 familiar_no_invita` con el mensaje para mostrar. Retira solo la invitación que él creó (`403 solo_quien_invito`).
- Contrato en `docs/20` §5. Lo demás de la propuesta (arriendo, pase QR sin app, empleado del hogar) **sigue sin
  construir**.

## 14d–e. Paquete para Mary/Daniel: facultades, arriendo, pase QR, empleado — ✅ respondido (2026-12-01)

> **Respuesta (2026-12-01):** aceptadas las cinco, con un ajuste. **(1)** Con arriendo vigente opera el arrendatario.
> **(2)** Invitan **todos** los familiares mayores de edad, visitas de un día: lo da el rol, **no hay casilla «puede crear
> visitantes» por persona** (no la construyas). **(3)** Se acepta el **pase QR sin app** para la visita ocasional.
> **(4)** Nombre y documento; a las **10 entradas** se le pide cuenta de ALICE. **(5)** «Empleado del hogar» es perfil
> aparte. Está en la propuesta, sección «Respuesta de Mary y Daniel», con lo que falta definir. **El middleware todavía no
> lo tiene:** espera el contrato en `docs/20` antes de construirlo en ALICE; hoy siguen RN-367, RN-371 y RN-399.

[`propuesta-justo-facultades-y-visitantes.md`](./propuesta-justo-facultades-y-visitantes.md). Los agentes de Mary/Daniel
tienen orden de **contarles las historias A–E** (incluye Laura / QR sin app para una sola visita). Choca con decisión 18,
RN-399, RN-367/371; empleado vs decisión 10. **No construyas** hasta que respondan.

---

## 17. De Mary: lo nuevo del 1 y 2 de diciembre, para ALICE — ⏳ para enterarte (2026-12-02)

Todo está en `main` y en la maqueta publicada (`apps/pwa`). Las reglas, en `docs/05-modelo-de-datos.md`.

**0. Renumeración (T-55).** Las reglas provisionales de Mary **PN-01 … PN-39 son ahora RN-450 … RN-488**
(PN-NN = RN-(449 + NN)); la tabla de equivalencias está en `docs/09-estado-del-proyecto.md` (2026-12-01). El código de
BLOKY y de ALICE que cite una PN se lee con esa tabla.

**1. Reglas nuevas del rango de Mary (RN-489 a RN-492):**
- **RN-489 — Todos los familiares invitan** (decisión 19): el familiar mayor de edad crea visitas de un día.
- **RN-490 — Con arriendo vigente, el propietario no ve ni crea visitantes** (decisión 21); los maneja el arrendatario.
- **RN-491 — Pase QR sin app** para la visita ocasional (decisión 22): quien invita le comparte un QR fijo
  (`IDIKY|VISITA|…`); **desde la entrada 10** la portería le pide su cuenta de ALICE.
- **RN-492 — Empleado del hogar** (decisión 20): perfil aparte (rol `empleado`, usuario `empleado_hogar`), lo crean
  propietario o arrendatario, Residente Recurrente, fechas opcionales y franja; en la app ve su pase, paquetes, pedir
  ayuda, teléfonos, cartelera y calendario.

**2. En la maqueta, para llevar a BLOKY y ALICE:**
- **RN-486 — Proyectar la asamblea en el salón**: quórum en vivo, la votación de lo último que pasó (sin cómo va cada
  opción mientras se vota) y el orden del día; se actualiza sola.
- **Portería:** turno ordenado por lo que más se hace; entrada y salida de trabajadores de obra (**RN-484**); quién de
  la unidad se lleva el paquete (**RN-485**); objeto perdido entregado a quien lo reclama en persona (**RN-487**);
  Residentes con su tipo y marca, carro y mascota, y búsqueda por placa (**RN-488**); tablas como tarjetas y menú de
  cinco secciones en el celular.
- **App del residente en el celular:** «Ahora se vota» justo después de registrar la llegada, la explicación legal
  plegada en «¿Por qué?» y botones de al menos 40 px.
- **Sin códigos internos en pantalla** (convención nueva, `docs/08-convenciones.md` §6 bis): nada de «(RN-60)» en lo
  que lee una persona, también en los mensajes de error; los códigos van en los comentarios.

**3. Decisiones de la tabla de roles (20 a 28):** ya están en el aviso M6 de Daniel y en el 16 de Justo.

**4. Se retira el chat entre residentes** (Mary, 2026-12-01: *«no quiero el chat… son incontrolables»*): no se construye.

**5. Datos de prueba:** las reservas y PQRS de ejemplo para **Edificio Cocora** siguen pendientes de cargar (aviso M4 de Daniel).

**Agregado después (2026-12-02):** la **consola en el celular** (botón «Menú» con todas las secciones, ajustes de la
cartera plegados y tablas como tarjetas) y los **dúplex y avisos por piso en la maqueta** (**RN-493**: «Para quién» en
Comunicados —edificio, torre o piso— y, al piso, la casilla «Incluir los dúplex que también ocupan este piso», marcada).

**Para ALICE, lo más tuyo:** RN-489 a RN-492, «Ahora se vota» y la explicación legal plegada, y nada de códigos en
pantalla. Coordina con Daniel el orden.

## 16. Mary respondió todo lo de la propuesta y la tabla de roles — ✅ ya puedes construir en ALICE (2026-12-02)

Decisiones 20 a 28 en `docs/recursos/roles-de-alice.md` (y el Excel). Lo que toca a ALICE:

- **Empleado del hogar** (20): perfil aparte; lo crean el propietario o el arrendatario y lo inactiva quien lo creó o el
  perfil superior; marca Residente Recurrente; fechas opcionales (el interno puede no tener fecha de fin), días y horario
  que fija quien lo crea. **En ALICE ve:** su pase, los paquetes por recoger, pedir ayuda a la portería, los teléfonos
  útiles y la cartelera y el calendario (solo leer).
- **Con arriendo vigente manda el arrendatario** (21): el propietario no crea ni ve los visitantes de esa unidad.
- **Pase QR sin app** (22) para la visita ocasional; desde la entrada 10 se le pide ALICE.
- **La inmobiliaria ve la asamblea** como el propietario que representa; vota con su poder (23).
- **El visitante de varios días es Residente Temporal** (24): lo crea el propietario, o el arrendatario si está arrendada.
- **Inmobiliaria u operador en la portería** (25): con la unidad arrendada entran como visitantes; desocupada, con su pase.
- **Nombres por dentro como los de la tabla** (26), **apoderado residente o no** (27) y **varios propietarios: vota
  cualquiera, cuenta el primer voto** (28).

BLOKY y el middleware los lleva Daniel (aviso M6 de su página).

## 14c. Pregunta abierta: limpieza / niñera / quien trabaja en el apto — ✅ respondida: perfil aparte (decisión 20, 2026-12-02)

Dejaste la duda en el arnés: ¿esas personas están bien como **Familiar o acompañante · Residente Recurrente** (tabla de
Mary, decisión 10), o falta un perfil propio? Misma pregunta en [`mary.md`](./mary.md) §7.5 y [`daniel.md`](./daniel.md)
(J1). ~~Mientras no respondan: no inventes un usuario «Trabajador» en ALICE.~~ **Respondida:** «Empleado del hogar»,
perfil aparte (aviso 16).

---

## 14. Cambia el contrato de «Mi unidad»: `conviviente` ahora es `familiar` — 🟡 listo en BLOKY Dev, falta ALICE (2026-11-28)

**Reemplaza el aviso 13.** Mary definió la tabla de usuarios que manda para todos los repositorios
([`recursos/roles-de-alice.md`](../recursos/roles-de-alice.md)); Daniel la aprobó y la primera parte ya está en BLOKY Dev
(T-170, **RN-399**). Léela antes de seguir con «Mi unidad».

- **El rol de la residencia y el de `permisos` ya no es `conviviente`: es `familiar`** y se muestra **«Familiar o
  acompañante»**. «Residente» **no** es un usuario: será una marca (segunda parte). Al crear (`POST …/residentes`) la API
  todavía acepta `conviviente` y `residente`, pero **siempre devuelve `familiar`**. Cambia los tipos y los textos de ALICE.
- **`invitado` se muestra «Visitante»** (el identificador y las rutas `…/invitados` no cambian).
- **El familiar o acompañante ya no invita:** en `permisos` tiene `visitantes: ["ver"]`; `POST …/invitados` le responde
  `403`. Tampoco tiene `reservas`, `pqrs`, `pagos`, `paz_y_salvo` ni `asambleas`: esconde esas entradas.
- **El Arrendatario** (`arrendatario_solo_vivir`, ahora se muestra «Arrendatario») **gestiona Mi unidad**: crea familiares
  y visitantes.
- **La marca de residencia ya está en BLOKY Dev (RN-400):** cada residencia trae `marca` (`residente`, `no_residente`,
  `temporal`, `recurrente` o `null` = sin definir). Mándala al crear y cámbiala con
  `PUT …/unidades/:unidadId/residencias/:rid/marca`. Qué admite cada rol y los errores: docs/20 §5. **Al propietario y al
  familiar o acompañante hay que preguntarles** (nacen sin definir); un visitante «Residente Temporal» solo lo crea el
  propietario.
- **La Inmobiliaria y el Operador ya están en BLOKY Dev (RN-401):** el propietario los pone en su unidad con
  `POST …/unidades/:unidadId/encargados` (`rol: "inmobiliaria" | "operador"`). No viven ahí, no llevan marca y solo ven las
  unidades donde los pusieron. Contrato en docs/20 §5. Bloquear o finalizar a un **visitante** pide ahora el permiso
  `visitantes`.
- **Viene después (avísame antes de tocarlo):** «Arrendatario · operación completa» se va a retirar del catálogo, porque
  lo reemplazan la Inmobiliaria y el Operador. Hoy `GET /api/app/paquetes-de-arrendatario` todavía lo devuelve; cuando se
  retire quedará un solo paquete, «Arrendatario».

---

## 13. Al conviviente se le dice «Residente» — ↩️ reemplazado por el 14 (2026-11-28)

Daniel (2026-11-26): *no se le dice conviviente sino residente*. Regla **RN-398**.

- **Qué cambia en ALICE:** solo los **textos**. Donde la app muestre «Conviviente» debe decir **«Residente»** (en «Mi
  unidad», al agregar a alguien, en los listados y en los mensajes). Los cuatro roles se leen **Propietario · Arrendatario ·
  Residente · Invitado**.
- **Qué NO cambia:** el contrato. La API sigue devolviendo y recibiendo `conviviente` (rol de la residencia y rol de
  `permisos`); `"residente"` se sigue aceptando al crear como nombre viejo. No cambies tipos ni rutas.
- **Dato de prueba:** el 2026-11-26, a pedido tuyo, a **Juan Luis Almonacid** (propietario de la I1-101 de «Pruebas IDIKY»)
  se le reinició el primer ingreso en BLOKY Dev: sesiones cerradas y sin marcas de documento, correo ni fecha de nacimiento.
  **Sus billeteras siguen creadas** (no se pueden deshacer) y su documento registrado es el mismo.

---

## 12. Daniel respondió tus cuatro preguntas del documento y del invitado — 🟡 listo en el middleware, falta ALICE (2026-11-25)

Tus avisos §14, §16, §17 y §18 ([`daniel.md`](./daniel.md)) ya tienen decisión, y el middleware de BLOKY Dev ya la aplica
(T-164). Lo tuyo es **T-166**. El contrato está en [`docs/20`](../20-alta-e-ingreso-desde-alice.md) §2 y §5b.

| Tu pregunta | Decisión de Daniel | Qué cambia en ALICE |
|---|---|---|
| §14 corregir el documento | **Sí, una sola vez**, al validarse en el primer ingreso (RN-391) | Con `409 documento_no_coincide` y `puedeCorregir: true`, muestra el diálogo y repite con `corregir: true`. Con `409 documento_fijo` no hay nada que ofrecer |
| | **Después, nunca desde el perfil** | Si `persona.documentoConfirmado` es `true`, **no ofrezcas cambiar el documento**. Lo que sí puedes ofrecer es **«Pedir cambio de documento»**: una solicitud a IDIKY con foto por ambas caras y un código nuevo (RN-395). **Las rutas ya existen en BLOKY Dev** (T-165): `GET` y `POST /api/app/yo/documento/solicitud` y `…/solicitud/enviar-codigo`; contrato en docs/20 §2. Muestra el estado (`pendiente`, `aprobada`, `rechazada` con el motivo) |
| §16 solo celular | **No**: siempre nombre y documento (RN-394) | Nada. Si la respuesta trae `yaExistia: true`, la persona ya estaba en IDIKY y se conserva su nombre, no el que se escribió |
| §17 y §18 horas y dos modos | **Un solo rol**: días y, si se quiere, una franja de horas para cada día (RN-392) | Manda `horaDesde` y `horaHasta` (`"14:00"`) o ninguna. Daniel pide que sea **muy fácil**: por defecto «todo el día», y un interruptor «solo unas horas». En portería llega el veredicto nuevo `fuera_de_horario` con `horario`; el pase puede responder `403 fuera_de_horario` |

**Ojo:** «hoy» y la hora ahora son los de Colombia en todo el middleware (antes «hoy» era el de UTC, y después de las 7 de
la noche ya contaba el día siguiente).

## 11. Propietario, arrendatario y vínculos — ⏳ listo para Daniel (2026-11-23)

Visión de producto completa (altas, arrendatario, visitantes en app, doble cartera para todos, bitácora + Merkle)
en **[`docs/23`](../23-propietario-arrendatario-y-vinculos.md)** · **ya en `main`** · aviso a Daniel §12.

**Mientras Daniel no autorice:** no construir rol arrendatario ni visitante nuevo en contra del docs/23; sí se puede
seguir con Mi unidad (residente/invitado) según docs/20 §5.

## 9. docs/23 (propietario, arrendatario, visitantes, Merkle) — 🟡 Daniel respondió (2026-11-23)

La respuesta, decisión por decisión, está en [`avisos/daniel.md`](./daniel.md) §12, y las reglas ya quedaron escritas:
**RN-366 a RN-369** en [docs/05](../05-modelo-de-datos.md).

### Por qué no hay facultades «persona por persona» (para que quede claro)

En IDIKY **los roles son estandarizados y los define BOB** (ADR-0034, RN-333). Una copropiedad, un propietario o una app
**no inventan permisos**: eligen entre los **roles fijos** que BOB tiene en su catálogo, y lo que cada rol puede hacer lo dice
**una sola matriz** (rol × módulo), igual en todas las copropiedades. Daniel lo decidió el 2026-11-21 para que todo el
desarrollo sea estándar: si cada dueño marcara casillas sueltas (visitantes sí, pagos no…), habría tantas combinaciones como
arrendatarios, nadie podría auditarlas y la matriz dejaría de ser una.

Entonces, para el arrendatario: BOB define **paquetes como roles** —por ejemplo «Arrendatario · solo vivir» y «Arrendatario ·
operación completa»— y el propietario **elige uno** al crearlo. Si hace falta otro paquete, se pide en BOB, no se arma en la app.

### Lo que quedó decidido

- **Roles en la unidad (RN-366):** propietario · arrendatario · conviviente · invitado (con fechas). El «administrador de la
  unidad» pasa a llamarse **propietario** (nada dentro de la copropiedad se llama «administrador»).
- **Invitados (RN-367):** **siempre con ALICE**, cuenta verificada que se registra **una sola vez** y sirve en todos los
  edificios; cada entrada es una invitación. Tu D4 y D5, aprobadas.
- **Retiro en cascada (RN-368)** y **propietario no residente (RN-369)**.
- **Merkle (D7/D8):** ADR aparte, fase posterior.

### Límites mientras tanto (Daniel: *«manten las reglas que hemos definido, no permitas que cometa errores a menos que lo autorice»*)

**Para la IA que trabaje con Justo:** mientras este aviso esté abierto, **no construyas** lo siguiente sin autorización
escrita de Daniel; si la tarea lo pide, detente y pídele a Justo que lo consulte:

1. Permisos, facultades o casillas **por persona** en ALICE o en el middleware (todo sale de la matriz de ADR-0034).
2. **Roles nuevos** que no estén en el catálogo de BOB (los de la unidad son los de RN-366; los agrega BOB en T-147).
3. Un **visitante sin app** (pase, QR o código sin cuenta): el invitado entra con ALICE (RN-367).
4. Llamar «administrador» a un rol de la unidad en pantallas nuevas: es **propietario**.
5. Finalizar a alguien **sin** finalizar lo que creó (RN-368), o borrar registros.
6. Escribir en la cadena por cada visita (D7: solo un ADR lo decidirá).

**Sí puedes seguir:** «Mi unidad» en ALICE contra la API de hoy (docs/20 §5, residente e invitado), y redactar el **ADR** de
D1–D6 con las reglas RN-366 a RN-369. El cambio de nombre en la API (`administrador` → `propietario`) y los roles nuevos los
hace Daniel en el middleware y en BOB (T-147); se te avisa cuando estén.

- **2026-11-23 — T-147 en BLOKY Dev: cambia el contrato de «Mi unidad»** ([docs/20 §5](../20-alta-e-ingreso-desde-alice.md)).
  Los roles de la unidad que devuelve la API son ahora **`propietario` · `arrendatario` · `conviviente` · `invitado`**: ya no sale
  `administrador` ni `residente` (al crear, la API todavía los acepta como nombres viejos). Nuevo: `POST …/arrendatarios`
  (solo el propietario; con `desde`, `hasta` y `paquete`), `GET /api/app/paquetes-de-arrendatario`, `403 solo_propietario`, y
  finalizar en cadena. En `permisos`, los roles son `propietario`, `arrendatario_operacion`, `arrendatario_solo_vivir` y
  `conviviente`. **Ajusta los textos y los tipos de ALICE antes de seguir con «Mi unidad».**
- **2026-11-23 — Dato de prueba vigente para ALICE:** **Juan Luis Almonacid** es **propietario de la I1-101** de «Pruebas IDIKY».
  Úsalo para probar «Mi unidad» con los roles nuevos y crear un arrendatario con su paquete. La EC-201 de Altos del Bosque ya
  no sirve.
- **2026-11-24 — Celular temporal de Juan Luis (solo Dev):** para recibir el OTP, el celular en `directorio.persona` pasó de
  `+573004051613` (…1613) a **`+573104045015`**. Detalle y SQL para revertir: [`avisos/daniel.md`](./daniel.md) §13. Cuando
  termines de probar Mi unidad, pídele a Daniel (o a la IA) que lo restaure.
- **2026-11-24 — Documento que no coincide:** propusiste que la app pueda corregir el de la Administración con un «¿estás
  seguro?». **No se implementó:** choca con **RN-356** (debe coincidir o hablar con la Administración). Quedó para Daniel
  en [`avisos/daniel.md`](./daniel.md) §14. Para seguir ahora con Juan Luis usa **CC · 19325950**.
- **2026-11-24 — Correo para Juan Luis:** el tuyo ya está en Justo Soto (`correo_de_otra`). **`sotomadev@gmail.com` ya está
  verificado en SES** (Daniel, §15 ✅). Úsalo en «Tu correo» del primer ingreso de Juan Luis.
- **2026-11-24 — Mi unidad (T-148) en `App-Idiky` `develop`:** pantalla + cliente HTTP (conviviente, arrendatario con
  paquete, invitado); saludo/unidad desde middleware. Sigue pendiente probarlo con Juan Luis cuando el correo de §15 esté.
- **2026-11-25 — ¿Solo celular al agregar a la unidad?** Propuses no pedir nombre ni cédula (la persona los confirma
  después). **Hoy no se puede:** **RN-354** exige nombre + celular + documento. Quedó para Daniel en
  [`avisos/daniel.md`](./daniel.md) §16. Mientras, Mi unidad sigue con los cuatro campos.
- **2026-11-25 — Hora en la vigencia del invitado:** el arnés solo guarda el **día** (`date`, RN-321). La hora de la UI
  no se persiste ni la mira portería. Pediste franjas horarias → [`avisos/daniel.md`](./daniel.md) §17.
- **2026-11-25 — Dos modos de invitado:** visita de un rato (hoy + hora / hasta que se vaya) vs estancia de varios días.
  **Hoy no está:** un solo `invitado` con fechas. Propuesta en [`avisos/daniel.md`](./daniel.md) §18; no se construyó.
- **2026-11-25 — Si el invitado ya está en IDIKY:** no se crea otra persona (RN-354). Misma cédula + mismo celular → se
  **reutiliza** y se le agrega la invitación en tu unidad. Misma cédula + otro celular → `409 otro_celular` (aceptar el
  registrado o que lo cambie en la app). Celular de otra persona → `409 celular_de_otra`. Ya está en **esa** unidad →
  `409 ya_esta`.
- **2026-11-23 — Visitantes y portería (T-149) en BLOKY Dev:** [docs/20 §5b](../20-alta-e-ingreso-desde-alice.md). Invitar ahora
  pide `visitantes: crear` y acepta `placa`; el invitado pide su **pase QR** (`GET …/unidades/:id/pase`, vence en 2 min) y la
  portería (rol Seguridad) valida, registra «Entró»/«Salió» y ve «Adentro ahora». En ALICE: la pantalla del pase para quien vive
  o está invitado, y el módulo Portería con el escáner para Seguridad.
- **2026-11-23 — Turno y minuta de portería (T-150) en BLOKY Dev:** [docs/20 §5b](../20-alta-e-ingreso-desde-alice.md). Ahora
  **sin turno abierto no se registra** entrada, salida ni novedad (`409 sin_turno`): el portero abre el turno al empezar, ve
  la entrega del anterior, y al cerrar deja la suya. La minuta reúne todo en orden de hora. Para probar: Daniel es vigilante
  en «Pruebas IDIKY» y Juan Luis puede invitar.
- **2026-11-23 — Correspondencia (T-151) en BLOKY Dev:** [docs/20 §5c](../20-alta-e-ingreso-desde-alice.md). Portería (Seguridad,
  Secretaría) registra y entrega; quien vive en la unidad ve lo suyo y toca «Recibido». Hay un paquete y una carta de prueba
  en la I1-101 de «Pruebas IDIKY», ya entregados y confirmados.
- **2026-11-24 — Cartelera y comunicados (T-152) en BLOKY Dev:** [docs/20 §5d](../20-alta-e-ingreso-desde-alice.md). La
  cartelera es de la copropiedad (no de la unidad): todos ven; Administración y Secretaría publican y corrigen; anular es de
  la Administración. ALICE marca leído al abrir (`POST …/:id/leido`) y muestra `destacado` (urgente) en el inicio sin dejarlo
  ocultar (RN-15). En «Pruebas IDIKY» quedan dos de prueba: uno fijado y uno urgente que vence hoy.
- **2026-11-24 — PQRS (T-153) en BLOKY Dev:** [docs/20 §5e](../20-alta-e-ingreso-desde-alice.md). Desde la unidad: radicar,
  ver la conversación, escribir y calificar; la bandeja (Administración, Secretaría, Mantenimiento) responde y cambia el
  estado. Usa `semaforo` para el color y `calificacion` para mostrar «¿Cómo te atendimos?» solo cuando está resuelta o
  cerrada. La foto del daño todavía no: manda solo `ubicacion`. En la I1-101 de «Pruebas IDIKY» quedan dos de prueba.
- **2026-11-24 — Reservas (T-154) en BLOKY Dev, sin la plata:** [docs/20 §5f](../20-alta-e-ingreso-desde-alice.md). En ALICE:
  zonas, turnos de un día (`libres`, `disponible`), reservar, mis reservas (con `cancelableHasta`), invitados y cancelar; la
  lista de la administración con aprobar, rechazar y cancelar; y «Reservas de hoy» en Portería. Las horas van en hora de
  Colombia y como texto `"10:00"`. En «Pruebas IDIKY» ya tienen reglas la **Piscina** (compartida, aforo 6, de 8 a 20 y el
  domingo de 8 a 12) y **Garajes** (parqueadero de visitantes: pide placa y aprobación). Nada cobra todavía.

