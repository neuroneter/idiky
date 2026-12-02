# Registro de decisiones de arquitectura (ADR)

Un ADR documenta **una decisión técnica relevante y por qué se tomó**, para que nadie —
persona o IA — tenga que reconstruir el razonamiento más adelante.

| # | Decisión | Estado |
|---|---|---|
| [0001](./0001-stack-tecnologico.md) | Stack del demo: React + TypeScript + Vite, sin librería de UI | Aceptada |
| [0002](./0002-estrategia-multiplataforma.md) | Una sola base web envuelta con Capacitor para Android e iOS | Aceptada |
| [0003](./0003-capa-de-datos.md) | Capa de datos con adaptadores intercambiables | Aceptada |
| [0004](./0004-autenticacion-demo.md) | Sin autenticación real en el demo: selección de perfil | Aceptada |
| [0005](./0005-codigo-qr-sin-dependencias.md) | Generación del QR de visitantes sin dependencias externas | Aceptada |
| [0006](./0006-documentos-formales.md) | **Documentos formales:** se generan en el servidor, con HTML y CSS; se guardan con su huella y se verifican sin la app | Aceptada |
| [0007](./0007-transmision-en-vivo.md) | **La transmisión la pone un tercero, no Idiky**: se enlaza la reunión que la copropiedad ya hace por Zoom o Meet. Lo insustituible es la asistencia ponderada, no el video | Aceptada |
| [0008](./0008-backend-de-bloky.md) | **El backend de BLOKY**: una API propia (Node 22 + TypeScript + Fastify) con PostgreSQL, que lee BOB con un token de solo lectura y nunca lo escribe | Aceptada |
| [0009](./0009-soportes-fotograficos.md) | **Soportes fotográficos** del registro de personas: se capturan con HTML de siempre, se reducen y se guardan en el navegador. Lo difícil no es la foto, es el dato | Aceptada |
| [0010](./0010-stack-aplicacion-contable.md) | **La aplicación contable se construye sin compilación**: HTML, CSS y JS que se abren con doble clic, porque quien la desarrolla no puede instalar nada | Aceptada |
| [0011](./0011-entorno-de-desarrollo-en-contenedores.md) | **Entorno de desarrollo en contenedores**: Podman sin root, un contenedor por producto y un usuario propio, en un servidor compartido cuyo otro servicio no puede verse afectado | Aceptada |
| [0012](./0012-sistema-de-gestion-strapi.md) | **BOB, el back office de IDIKY**: Strapi 5 (MIT) con PostgreSQL 17. Se prefirió a Directus por la licencia; la auditoría, que Strapi Community no trae, se construye como módulo propio | Aceptada |
| [0013](./0013-bloky-dev-separada-del-demo.md) | **BLOKY Dev se construye aparte del demo**, módulo por módulo: app nueva con backend real; del demo se traen los casos de uso, las reglas y la identidad visual, no las pantallas | Aceptada |
| [0014](./0014-https-para-bloky-dev-con-tunel-de-cloudflare.md) | **HTTPS y dominio para BLOKY Dev con un túnel de Cloudflare** (`https://bloky-dev.idiky.com`): sin abrir puertos ni tocar Azure; el DNS de `idiky.com` pasa a Cloudflare. Es lo que enciende el ingreso con Google y Microsoft | Aceptada |
| [0015](./0015-capa-de-datos-de-bloky-un-esquema-por-copropiedad.md) | **La capa de datos de BLOKY: un esquema de PostgreSQL por copropiedad**, estructuralmente idéntico, aprovisionado desde BOB con un botón; retirar es lo normal y eliminar la excepción con código al superadministrador | Aceptada |
| [0016](./0016-jitsi-propio-para-las-asambleas-virtuales.md) | **Jitsi propio para las asambleas virtuales**: pod `idiky-jitsi` en el 8085 y `10000/udp`, escrito y apagado. Reabre ADR-0007 (que enlaza Zoom o Meet) y depende de una regla UDP en Azure que el equipo no puede crear | **Propuesta** |
| [0017](./0017-ubicacion-y-plano-real-con-openstreetmap.md) | **La ubicación y el plano real con OpenStreetMap, no Google Maps**: la dirección colombiana da el punto (esquina + metros), el vecindario (calles, vecinos, parques, polígono del conjunto) se descarga una vez y se guarda en metros; plano isométrico a 4 px/m con norte, zoom y «© OpenStreetMap» | Aceptada |
| [0018](./0018-un-repositorio-por-sistema-e-idiky-como-arnes.md) | **Un repositorio por sistema, e `idiky` como el arnés**: BLOKY, BOB y Jitsi se mudan a `Bloky-Idiky`, `BOB-Idiky` y `Jitsi-Streaming-Idiky` con las mismas rutas; `desplegar.sh` arma la carpeta con idiky + el repo del servicio. ALICE (`App-Idiky`) y los contratos (`SmartContrat-Idiky`) quedan registrados | Aceptada |
| [0019](./0019-archivos-de-las-copropiedades-en-r2.md) | **Los archivos de las copropiedades en Cloudflare R2**: bucket privado por entorno, solo `bloky-api` entra (token limitado), el archivo se entrega por la API con rol; la ficha y la **versión digital** (texto por página e índice, con búsqueda en español) en el esquema de cada copropiedad; firma S3 propia, sin librería de AWS; carpeta local en desarrollo | Aceptada |
| [0020](./0020-pruebas-de-navegador-de-la-pwa.md) | **Pruebas de navegador de la PWA**: `apps/pwa/pruebas/navegador/`, Playwright Test como dependencia de desarrollo, `npm run probar:navegador`, y el reloj del navegador fijo para que ninguna prueba dependa de la hora | Aceptada |
| [0021](./0021-flujos-de-uso-como-datos.md) | **Los flujos de uso de los espacios como datos**: un árbol de bloques versionado por espacio y un intérprete puro (`dominio/flujo.ts`) que usan por igual «Probar» y las reservas; los efectos los ejecuta quien llama | Aceptada |
| [0022](./0022-directorio-de-acceso-impersonacion-y-consumo.md) | **El directorio de acceso, la impersonación y el consumo**: quién puede entrar a dónde en el esquema común (BOB avisa los cambios), la copropiedad en la dirección, el rol comprobado en cada petición, soporte de IDIKY que entra con el rol y su propia firma (permiso en BOB, solo lectura por defecto, vence a las 2 h, avisa al administrador) y el consumo medido por copropiedad y visto en BOB, sin cola de tareas por ahora | Aceptada |
| [0023](./0023-bloky-nativo-para-agentes.md) | **BLOKY nativo para agentes**: armar a mano, mixto o con IA es una sola vía (la propuesta que se confirma en el terreno); el agente propone con la fuente de cada dato y las reglas puras deciden; las herramientas de BLOKY se exponen al agente propio y como servidor MCP (primero solo lectura); un proveedor de modelo elige por tarea el más económico que pase la validación | Aceptada |
| [0024](./0024-dos-negocios-copropiedad-y-espacio-de-trabajo.md) | **Dos negocios en BLOKY**: cada cliente es copropiedad o espacio de trabajo (viene de BOB y no se mezclan); en la copropiedad, oficina y local son unidades (estructuras «Edificio de oficinas» y «Bloque comercial»); el espacio de trabajo se arma en su planta, al estilo de Spot, para reservar | Aceptada |
| [0025](./0025-directorio-unico-y-mapa-de-ubicaciones.md) | **Una sola casa para las personas y el mapa de dónde vive cada cliente**: todas las personas en el directorio de BLOKY (esquema `directorio`); BOB gestiona Administrador y Delegado por el **middleware de IDIKY** sin guardarlos; un esquema `cp_<id>` por cliente que se puede mudar de servidor cambiando una fila del mapa (`servidor_datos` + `ubicacion`), que solo conoce el middleware de IDIKY, el único punto de acceso a la capa de datos | Aceptada |
| [0030](./0030-autorizacion-de-las-reuniones-con-video.md) | **Quién entra a una reunión con video y cómo se autoriza**: pase firmado por el middleware (Jitsi solo con la llave pública), entrada por derecho o por invitación, una conexión por persona y un votante por unidad, anfitrión con suplentes y secretario, la reunión la cierra una persona y no el horario | Aceptada (votaciones por confirmar con Mary) |
| [0029](./0029-entorno-de-desarrollo-en-aws-lightsail.md) | **El entorno de desarrollo se muda a AWS Lightsail**: instancia propia `idiky-dev` (4 GB, swap de 4 GB, Ubuntu 22.04, `us-east-1`); sin vecino, sin `verificar-vecino.sh`; los nombres públicos siguen por el túnel | Aceptada |
| [0028](./0028-mapa-real-con-leaflet.md) | **El mapa real de BLOKY con Leaflet**: zoom suave hacia el cursor, pellizco y arrastre fino; el lote se dibuja arrastrando y se mueve, gira y estira entero (modifica ADR-0017 §6) | Aceptada |
| [0031](./0031-un-contrato-por-copropiedad.md) | **Un contrato on-chain por copropiedad**: proxy `Copropiedad`, tokens de rol con vigencias distintas, votaciones y escrow post-aprobación (`SmartContrat-Idiky`, CU-B-17, T-119) | Aceptada |
| [0032](./0032-residentes-colaboradores-e-ingreso-de-alice.md) | **Residentes, colaboradores y el ingreso de ALICE**: la unidad con código; la Administración crea un residente por unidad y él gestiona a los suyos (mascotas e invitados); el colaborador es persona; la persona completa su documento en ALICE; token de ALICE de 30 días; el ingreso devuelve dónde está y con qué rol | Aceptada |
| [0033](./0033-evolution-api-para-whatsapp.md) | **Evolution API para WhatsApp en Dev**: pod `idiky-evolution` en el 8086 (API + Postgres + Redis), aparte de BOB; API key; piloto técnico | Aceptada |
| [0034](./0034-roles-desde-bob-matriz-de-permisos-e-impersonacion.md) | **Los roles los define BOB, una matriz de permisos para BLOKY y ALICE, y la impersonación con pase firmado**: catálogo de roles único (Colaborador es categoría), matriz rol × módulo con Ver/Crear/Editar/Eliminar (eliminar = anular) editada en BOB y aplicada por el middleware, la ley por encima; impersonar desde BOB con un pase que firma el middleware (reemplaza ADR-0022 §5) | Aceptada |
| [0035](./0035-paises-documentos-y-celulares.md) | **Varios países: tipos de documento y celulares por país, definidos en BOB**: catálogo de países (indicativo, regla del celular) y de tipos de documento por país (regla de validación) en BOB; el middleware valida con él; por defecto el país de la copropiedad; documento y celular de países independientes; pasaporte siempre; identidad por país + tipo + número (el hash no cambia para Colombia) | Aceptada |
| [0036](./0036-correo-con-amazon-ses.md) | **El correo de IDIKY sale por Amazon SES, desde idiky.com**: dominio verificado con Easy DKIM y DMARC en Cloudflare; el middleware envía por la API de SES con su firma AWS v4 (sin librería), simulado sin llaves; usuario IAM solo para enviar; sandbox mientras se desarrolla y acceso de producción antes de salir | Aceptada |
| [0037](./0037-libreria-del-qr-en-la-pagina-del-pase.md) | **La página del pase sin app dibuja el QR con `qrcode-generator` y vive en BLOKY por ahora**: sin sesión, en `/pase/…`; se muda a la página web de IDIKY cuando exista | Aceptada |
| [0027](./0027-arte-del-mundo-con-kenney.md) | **El arte del mundo de BLOKY**: los cuartos en isométrico con el Furniture Kit de Kenney (CC0); en el repositorio solo los dibujos que se usan; Rosebud aplazado | Aceptada |
| [0026](./0026-la-ficha-de-la-copropiedad-entre-bob-y-bloky.md) | **La ficha de la copropiedad entre BOB y BLOKY**: lo del contrato (NIT, tipo, uso, consejo, estado, estrato, plan, domicilio del contrato y certificado de existencia) es de BOB y BLOKY solo lo muestra; la ubicación real, los bienes y las unidades, las fotos y el reglamento son de BLOKY y BOB los consulta en el panel «En BLOKY» | Aceptada |

El ADR-0008 (backend) se escribió el 2026-09-21, con el ingreso a BLOKY. Recuerden la regla
del [`CLAUDE.md`](../../CLAUDE.md): no se agregan dependencias sin ADR.

> **Nota de integración (2026-09-10).** El ADR de la aplicación contable nació como 0006 en la
> rama de Jeimy, al mismo tiempo que el 0006 de documentos formales en la rama de Mary. Al
> integrar se le asignó el 0010; el 0008 sigue reservado para el backend.

Vale la pena notar que **ADR-0007 terminó decidiendo que no hace falta ninguna dependencia**:
enlazar una reunión de Zoom o Meet es un enlace, no un SDK. La decisión que parecía la más cara
resultó la más barata.

**Plantilla:**

```markdown
# ADR-NNNN — Título

- **Estado:** Propuesta | Aceptada | Reemplazada por ADR-XXXX
- **Fecha:** AAAA-MM-DD

## Contexto
Qué problema o restricción obliga a decidir.

## Decisión
Qué se decidió, en una frase.

## Alternativas consideradas
| Opción | A favor | En contra | Veredicto |

## Consecuencias
Qué se vuelve fácil y qué se vuelve difícil a partir de ahora.
```
