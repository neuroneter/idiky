# 09 — Estado del proyecto (bitácora)

**Este es el documento que hay que leer primero al retomar el trabajo**, sea una persona
nueva o una sesión de IA distinta.

> Si en vez de retomar vienes a **entender o revisar la rama entera**, empieza por
> [`15-resumen-de-la-rama-de-mary.md`](./15-resumen-de-la-rama-de-mary.md): es el corte transversal —qué hay
> construido, qué se verificó contra la ley, qué está abierto— sin los 91 commits en orden.

---

## Estado actual

| | |
|---|---|
| **Versión** | v0.1 — demo PWA navegable + demo contable |
| **Fase** | 1 de 5 ([roadmap](./07-roadmap.md)) |
| **Productos** | `apps/pwa/` (Mary, la maqueta de ALICE y de la consola), `apps/contable/` (Jeimy), `apps/gestion/` (BOB) y, desde el 2026-09-21, **`apps/bloky/` + `apps/bloky-api/` (BLOKY Dev, el producto real, ADR-0013)** |
| **BOB** (back office de IDIKY) | **Instalado en el entorno de desarrollo**: Strapi 5.53 + PostgreSQL 17 en un pod, puerto 8082 y **`https://bob-dev.idiky.com`** (ADR-0014) ([ADR-0012](./adr/0012-sistema-de-gestion-strapi.md), `apps/gestion/`). Abierto al equipo, con la marca de IDIKY en el panel. Con el modelo de datos y, desde el 2026-09-21, **tres copropiedades de prueba** con sus perfiles raíz; faltan el responsable y el disco de datos (T-37) **Desde el 2026-10-19:** con el plugin `cuentas-polygon` (alta de cuentas Polygon por QR) y las claves de **Polygon Amoy** (red de pruebas), publicado como `ad48f90.gestion-12e7c44`; el hash del `rpId` (`bob-dev.idiky.com`) completo desde el 2026-10-21; faltan los usuarios de la app (T-87) |
| **Cadena / contratos / ALICE (Justo)** | Identidad = `hashIdentidad` (RN-298). **2026-11-21:** WhatsApp oficial Dev = instancia Evolution **`Idiky_whatsapp`** (T-131/T-132). Antes (2026-11-16): T-129 billeteras; T-90 avatar en `develop`. Resumen: [`daniel.md`](./avisos/daniel.md) §10. **T-87** A1 sigue abierto ([`19`](./19-diagnostico-alice-sesion-y-polygon.md)). |
| **Foco actual** | **La app del propietario.** Las de administrador y portería se trabajan después (Mary, 2026-08-28) |
| **Contable** | Tres módulos: Cartera · Contabilidad (recaudos, pagos, ajustes, plan de cuentas) · Reportes. Partida doble sobre un PUC colombiano editable |
| **Backend** | **BLOKY tiene API propia desde el 2026-09-21** (`apps/bloky-api`, ADR-0008): Node + Fastify + PostgreSQL, lee BOB. Publicada en **`https://bloky-dev.idiky.com`** (túnel de Cloudflare, ADR-0014). **Desplegada y probada en el servidor de desarrollo** (pod `idiky-bloky`, puerto 8083, CU-B-01 contra el BOB real). El demo y la contable siguen con datos simulados en el navegador. |
| **BLOKY hoy** (2026-11-21) | Desplegado **`a5d8e43.bloky-bd4a324`** desde `develop` de `Bloky-Idiky` (entrega **0.2.0** con etiqueta `v0.2.0` en `main`); BOB `570790b.gestion-ccb1b79`. Lo de hoy: unidades huérfanas, «Empezar de nuevo» y aviso de copropiedad equivocada (T-140); composición de cada unidad (T-141); colaboradores con acceso a la app y su ficha (T-123); consejo elegido de los residentes (T-126); **una persona, un documento, un celular** (T-142); **varios países** desde BOB (T-144, T-145); corregir antes del primer ingreso (RN-364); **correo real por Amazon SES** desde `no-responder@idiky.com` ([`infra/correo-ses.md`](../infra/correo-ses.md)); WhatsApp por `Idiky_whatsapp`. **Para ALICE (Justo):** [`docs/20`](./20-alta-e-ingreso-desde-alice.md) al día y [`avisos/justo.md`](./avisos/justo.md) §9 y §10 |
| **Autenticación** | El **flujo** está dibujado —documento, celular o correo; código de un solo uso por **SMS o correo**; **huella**— pero **no autentica**: el código se muestra en pantalla. Sin clave desde el 2026-10-01. La huella sí es real (WebAuthn); falta el servidor que enviaría el código y comprobaría la credencial ([ADR-0004](./adr/0004-autenticacion-demo.md)) |
| **Casos de uso** | 83 documentados: 48 ✅ en el demo, 1 ✅ en BLOKY Dev (CU-B-01: SMS, Google y Microsoft probados con cuentas reales el 2026-09-21), 10 🟡 a medias, 21 ⬜ pendientes (8 de BLOKY desde el 2026-10-03: CU-B-02…09, cuatro escritos y cuatro por escribir), 3 ⛔ retirados |
| **Reglas de negocio** | 129 del demo (RN-01…RN-129; RN-07, RN-11, RN-41 y RN-55 retiradas) + las de BLOKY y el middleware (RN-160 en adelante; las más nuevas, RN-343 a RN-365 del 2026-11-21, en [`05`](./05-modelo-de-datos.md)). RN-75 a RN-91 vienen de la contable; RN-92 a RN-129, de las asambleas, registros, proyectos, correspondencia, zonas y cartera de Mary |
| **Compila** | Sí — `cd apps/pwa && npm run build` |
| **Entorno de desarrollo** | **Desde el 2026-11-01 en AWS Lightsail** (instancia propia `idiky-dev`, [ADR-0029](./adr/0029-entorno-de-desarrollo-en-aws-lightsail.md)); antes, en un servidor compartido de Azure. Los productos publicados en contenedores, con Podman sin root. Abiertos al equipo con clave, por HTTP ([ADR-0011](./adr/0011-entorno-de-desarrollo-en-contenedores.md), [`infra/`](../infra/README.md)) |
| **Ortografía** | `cd apps/pwa && python3 herramientas/revisar-ortografia.py` — está en la definición de «terminado» |
| **Despliegue** | Desde `origin/main`, un servicio por persona: `infra/desplegar.sh origin/main contable` ([`infra/guia-de-despliegue.md`](../infra/guia-de-despliegue.md)). Lo propio de la contable, en [`14`](./14-despliegue-de-la-contable.md) |

### Lo que funciona hoy

**Puerta:** ingreso con **clave de 4 números** —y solo la clave si el teléfono ya te conoce— ·
**huella** donde el aparato tiene lector · código de un solo uso en un dispositivo nuevo ·
activación y recuperación en tres pasos · **tamaño de la letra al 100 %, 125 % o 150 %**, que
aplica a toda la app (CU-R-26). Todo simulado salvo la huella, y cada pantalla lo dice.

**App del residente:** **registro de las personas de la unidad** —con foto del documento y de
la persona, que adjunta ella misma, y autorización de quien registró (CU-R-27, CU-R-28)— ·
inicio con resumen · estado de cuenta con saldo por cuota · pago simulado con recibo de caja
(PSE, Bre-B y tarjeta) · **informar un abono ya consignado diciendo a qué corresponde**
(CU-R-30) · **solicitudes** —zonas comunes, PQRS y el **paz y salvo, que se emite,
se ve y se guarda como PDF**— · **asambleas con votación ponderada por coeficiente y
asistencia según la modalidad** (CU-R-21) · cartelera de comunicados · autorización de
visitantes con código · consulta de correspondencia · consulta del coeficiente ·
**el proceso sancionatorio de su unidad, con descargos e impugnación** (CU-R-29).

**Consola del administrador:** **zonas comunes: crearlas, cambiarles las reglas, cerrarlas por
mantenimiento y desactivarlas, avisando con el motivo a quien tenía reserva, con su costo,
depósito y multa por no cancelar** (CU-A-10) · **calendario de ocupación de cada zona** (CU-A-29) · **informe de uso de las zonas, descargable para
Excel** (CU-A-30) · **asambleas: convocar según la modalidad, instalar y ver la
asistencia con su coeficiente** (CU-A-12, CU-A-17) · **registro de propietarios**, con la tabla
de quién registró a quién (CU-A-26) · **el acta de la asamblea, armada con lo que exige el artículo 47**
(CU-A-20) · **catálogo de multas con su respaldo, y la reincidencia con el suyo** (CU-A-22) · **procesos sancionatorios con debido proceso completo** —notificar citando
la norma, oír, decidir, impugnar y dar firmeza (CU-A-23)— ·
tablero de indicadores ·
unidades y residentes con búsqueda,
ficha y vinculación · cartera con morosidad y estado de cuenta por unidad · **módulo de
pagos: bandeja de abonos por conciliar, imputación editable, recibos de caja y anulación
con traza** (CU-A-04, CU-A-27) · generación de
cuotas con previsualización **y la extraordinaria exigiendo el acta que la aprobó** (CU-A-05) ·
aprobación y rechazo de reservas · bandeja de PQRS con SLA ·
publicación de comunicados · registro y entrega de correspondencia.

**Aplicación contable (`apps/contable/`, se abre con doble clic):** cartera y recaudos con
abonos parciales · recibos de caja con anulación · gastos causados y pagos a proveedores con
comprobante de egreso y retenciones · comprobantes de ajuste con partida doble · PUC
colombiano editable en sus cinco niveles · tipos de comprobante con su asiento · estado de
resultados y situación financiera.

### Lo que NO existe

Backend, autenticación real, pagos reales, notificaciones push, apps nativas, presupuesto,
intereses de mora, informes exportables, modo oscuro. De la portería existe el puesto
(CU-P-01, CU-P-02) pero **no la minuta**: se valida el código del visitante, no se registra
el ingreso. Y **las dos aplicaciones todavía no intercambian información**: los abonos que la
contable muestra vienen sembrados (T-17).

Del núcleo declarado como alcance, **la mitad jurídica de la asamblea ya está construida**
—quórum, mayorías, poderes y acta, los cuatro verificados contra la Ley 675 entre el 9 y el 10
de septiembre—. Lo que falta ahí es de otra clase: el **PDF de verdad**, que espera al backend
([ADR-0006](./adr/0006-documentos-formales.md), ADR-0008); los documentos se ven en pantalla y
salen al imprimir, sin fingir una descarga.

### ⚠️ El demo v0.1 no es el producto

El demo se construyó sobre **supuestos de un conjunto residencial típico**, antes de tener
el levantamiento de requisitos. El 2026-08-26 el equipo declaró el alcance real
([`12-levantamiento-pendiente.md` §0](./12-levantamiento-pendiente.md)) y quedó claro que
**el demo cubre la mitad fácil del producto y no cubre el núcleo**:

| | |
|---|---|
| **Lo que el demo ya resuelve** | Cuota del mes, solicitudes al administrador (PQRS), zonas comunes |
| **Lo que el demo no resuelve y es el corazón del producto** | Asambleas completas (citación, transmisión, votación, poderes, acta) y documentos descargables |

Lo que hace difícil el producto no es la cartera: es que **una asamblea produzca decisiones
jurídicamente válidas**. Eso exige quórum verificable, poderes, votación ponderada por
coeficiente y un acta que resista revisión.

> 🔄 **Este párrafo decía «nada de eso está construido». Dejó de ser cierto el 2026-09-10.**
> Los cuatro están, y citando el artículo: quórum (RN-28, arts. 41 y 45), mayorías (RN-74,
> arts. 45 y 46), poderes por dos puertas (RN-30, y la ley **no fija tope**), y el acta
> armada con lo que exige el art. 47 (CU-A-20). De §3 bis quedan **dos** preguntas, las dos
> del reglamento de esta copropiedad, no de derecho general. Ver
> [`15-resumen-de-la-rama-de-mary.md`](./15-resumen-de-la-rama-de-mary.md) §4.

---

## Bitácora

> Formato: fecha · quién · qué se hizo · qué sigue. **Las entradas nuevas van arriba.**

### 2026-12-15 · Mary + IA · «Reiniciar los datos del demo» confirma en la pantalla de entrada

- Mary: *«al dar clic en el botón reiniciar los datos del demo no hace nada»*. Sí reiniciaba, pero la pantalla de entrada
  no muestra avisos. Ahora dice «Reiniciando…» y luego «Listo: el demo quedó como nuevo.» En
  `apps/pwa/src/features/auth/AccesoPage.tsx`; prueba en `pruebas/navegador/humo.spec.ts`.

### 2026-12-11 · Mary + IA · Avisos viejos respondidos y el voto en el edificio mixto (RN-505)

- **Avisos:** los avisos 1 a 6 de `avisos/mary.md` (y dos más) quedaron marcados «respondido por Mary; lo cierra Daniel»,
  con una nota de revisión cada uno; la lista para Daniel, en su M14.
- **Mixto** (Mary: *«en mixto se vota de acuerdo a la norma»*): se quitó la elección del edificio en la consola; al
  preparar cada votación no económica se dice si toca la vivienda (por unidad) o solo lo comercial (por coeficiente),
  como pide la C-522 de 2002. RN-505, en `apps/pwa/src/features/admin/VotacionPunto.tsx`. Pruebas en `asambleas.spec.ts`.

### 2026-12-11 · Mary + IA · El demo listo para clientes: tildes, porcentajes y guion de presentación

- **Qué se hizo** (Mary: *«¿podemos presentar este demo a nuestros clientes?»*):
  - **Tildes:** el revisor de ortografía (`apps/pwa/herramientas/revisar-ortografia.py`) se saltaba el texto seguido de
    un dato («Próximo vencimiento: {fecha}»); ya no. Se corrigieron 15 textos visibles (Próximo, más, Previsualización,
    Título, Categoría, Al día, aprobación, Todavía, ningún, anulación y los de la semilla) y se agregaron palabras al
    diccionario.
  - **Porcentajes a la colombiana:** `formatearPorcentaje` (coma decimal y espacio: «8,2 %») en coeficientes, quórum,
    votos, recaudo y actas.
  - **Guion de presentación:** `docs/recursos/guion-de-presentacion-del-demo.md`.
- Se revisó también con la fecha real (no solo con el reloj fijo de las pruebas): las fechas del demo se acomodan al día.
  184 pruebas pasan.

### 2026-12-10 · Mary + IA · Pruebas entre perfiles: nada se rompe, y «Te esperan» avisa tres cosas más

- **Qué se probó** (Mary: *«identifica si se revienta algo o está inconcluso alguna cadena entre perfiles»*): con
  los 20 perfiles del demo se abrieron ~430 pantallas (ningún error, pantalla vacía ni texto roto) y se siguieron 15
  cadenas (PQRS, visitante, paquete, proceso de multa, reserva, ayuda, trasteo, objeto perdido, comunicado por torre,
  acuerdo de pago, encuesta, arriendo, paz y salvo, poder y registro): en todas, lo que hace un perfil le llega al
  siguiente, y quien no debe verlo no lo ve.
- **Lo inconcluso, ya corregido:** «Te esperan» de la administración no avisaba de los **descargos por revisar**, las
  **solicitudes de cambio de quien lleva un proceso** (recusación), las **impugnaciones por resolver** ni los **poderes
  por recibir** para la asamblea. Ahora sí. En `apps/pwa/src/features/admin/TeEsperan.tsx`; prueba en
  `pruebas/navegador/entre-perfiles.spec.ts` (184 pasan).

### 2026-12-10 · Mary + IA · Los íconos de información con la norma de cada configuración

- **Qué se hizo:** la regla de Daniel (`docs/08` §6 bis, `docs/24` §9) llegó a la maqueta. Un solo catálogo,
  `apps/pwa/src/dominio/normas.ts`, con once entradas verificadas, y el ícono «i» (`componentes/InfoNorma.tsx`) que
  muestra qué hace la configuración, la norma con su cita y su enlace, y la fecha de verificación. Está en sanciones,
  multas, votos, quórum, mora, poderes, interés de mora, coeficientes, PQRS y comunicados.
- Prueba: `pruebas/navegador/info-norma.spec.ts` (183 pasan). Aviso M13 a Daniel.

### 2026-12-09 · Mary + IA · Reglas del voto: quórum por unidades en lo no económico (RN-504), ascensor y módulos

- **Qué se decidió** (Mary): el quórum de lo no económico en vivienda va **por unidades**, como la Corte (C-738 de
  2002); la exención del ascensor del primer piso la **propone IDIKY y la confirma la administración**; los módulos de
  contribución, **como diga el reglamento** (solo comerciales y mixtos).
- **En la maqueta:** RN-504, no se abre una votación no económica sin más de la mitad de las unidades presentes. La
  asamblea en curso del demo tiene 6 de 12: al marcar su asistencia una unidad más (la 402 o la 901), ya se puede
  votar lo de mascotas. En `apps/pwa/src/dominio/reglas.ts` (`faltaQuorumPorUnidades`) y `datos/repositorio.ts`
  (`abrirVotacion`). Pruebas en `pruebas/navegador/asambleas.spec.ts`.
- **Para BLOKY** (aviso M12 a Daniel): el quórum de cada votación, la exención del ascensor y los módulos.

### 2026-12-09 · Mary + IA · Caso de convivencia, grupo 4: peticiones en días hábiles, el apoderado y los datos personales (RN-501 a RN-503)

- **Qué se hizo:** las PQRS se responden en **15 días hábiles** (Ley 1755, art. 14; antes eran calendario) y la
  vencida sale primera en la consola; el propietario puede pedir que sus avisos le lleguen **también a su
  apoderado**; un comunicado **no se publica con correos, celulares ni documentos** (Ley 1581). Con esto quedan los
  cuatro grupos del caso en la maqueta. Mary: *«todo debe estar en el marco de la ley»*.
- **Dónde:** `apps/pwa/src/dominio/reglas.ts`, `datos/repositorio.ts` (`configurarAvisos`, `avisarAPersona`,
  `publicarComunicado`), `features/residente/{AvisosPage,PqrsPage}.tsx`, `features/admin/{TeEsperan,PqrsAdminPage}.tsx`.
  Prueba: `pruebas/navegador/peticiones-y-datos.spec.ts` (182 pasan).

### 2026-12-04 · Mary + IA · Caso de convivencia, grupo 3: el paso antes de decidir (RN-500) y el arrendatario en la asamblea

- **Qué se hizo:** Mary: *«los casos de convivencia se deben regir por lo que está escrito en el reglamento, el manual
  de convivencia o la norma»*. Cada edificio dice si antes de decidir hay comité de convivencia o conciliación (y qué
  artículo lo pide); si lo pide, no se decide sin ese paso con acta, y con acuerdo se archiva. También quedó la
  pregunta 8 de `docs/26`: con poder, el arrendatario tiene voz y voto; sin poder, voz en los puntos que lo afecten
  (C-318 de 2002). Principio de Mary: todo lo de asambleas se rige por la norma, porque si no pueden impugnar el acta.
- **Dónde:** `apps/pwa/src/datos/repositorio.ts` (`configurarPasoPrevioSancion`, `registrarPasoPrevioSancion`),
  `features/admin/SancionesPage.tsx`. Prueba en `pruebas/navegador/quien-sanciona.spec.ts` (181 pasan).
- **Qué sigue:** grupo 4 (peticiones con plazo legal y canal de notificación).

### 2026-12-04 · Mary + IA · Pase sin app por WhatsApp, paquetes como Daniel y respuestas de asambleas (RN-491, RN-418, RN-419, RN-420)

- **Pase sin app:** Mary está de acuerdo en que **sin el celular de la visita no hay pase sin app**. La maqueta ya
  lo hace como BLOKY (RN-418): IDIKY le envía a la visita un WhatsApp con un enlace; la página pide el documento
  antes de mostrar el QR y se bloquea a los 5 equivocados; quien invita puede volver a enviarlo. Decisión 22 de su
  tabla (y el Excel) al día. En `apps/pwa/src/componentes/PaseSinApp.tsx`.
- **Paquetes:** *«de acuerdo con Daniel»* (RN-419, RN-420): la portería corrige la unidad con rastro; quien recibe
  dice «llegó bien» o «con un problema» con nota; el que no aparece lleva la novedad de las dos partes y, si no
  apareció, sigue la PQRS. Se mantiene RN-485 (quién se lo lleva). En `features/{residente,porteria}/CorrespondenciaPage.tsx`.
- **Asambleas (`docs/26` §6):** el presidente y el secretario los elige la asamblea al comienzo; **no toda asamblea
  tiene salón físico**; cuando hay salón, a quien acompaña **lo nombra la asamblea**.
- Pruebas: `pruebas/navegador/paquetes.spec.ts` y la del pase en `permisos-qr.spec.ts` (180 pasan).

### 2026-12-04 · Mary + IA · Caso de convivencia, grupo 2: pruebas en el expediente, lo decidido no se reabre y la recusación (RN-497 a RN-499)

- **Qué se hizo:** las **pruebas** (foto, video, documento, testimonio, con archivo) van en el expediente y el
  propietario las ve desde que se agregan, con nuevo plazo de descargos; todo proceso lleva **la fecha de los
  hechos** y lo **archivado o en firme no se reabre** por los mismos hechos; el propietario puede **pedir que quien
  lleva el caso no siga**, y el proceso no se resuelve hasta que el órgano lo decida con acta. Mary también aclaró
  que un edificio puede cobrar la multa desde la primera vez (es la opción por defecto del catálogo).
- **Dónde:** `apps/pwa/src/datos/repositorio.ts` (`agregarPruebaSancion`, `recusarSancion`, `resolverRecusacion`),
  `componentes/Expediente.tsx` (`PruebasSancion`, `RecusacionDeSancion`), `features/admin/SancionesPage.tsx`,
  `features/residente/ProcesosPage.tsx`. Prueba en `pruebas/navegador/quien-sanciona.spec.ts`.
- **Qué sigue:** grupo 3 (conducto regular) y grupo 4 (peticiones con plazo y canal de notificación).

### 2026-12-04 · Mary + IA · Las lecciones de un caso de convivencia: quién decide las sanciones y el llamado de atención (RN-495, RN-496)

- **Qué se hizo:** Mary trajo un caso real (una tutela contra un edificio cliente por un proceso de convivencia) y
  pidió fortalecer IDIKY. Las lecciones, sin nombres, en `docs/recursos/lecciones-de-un-caso-de-convivencia.md`.
  En la maqueta, el primer grupo: **quién decide las sanciones** (el consejo, lo normal, con la norma o el acta que
  le da la facultad; o la asamblea), la decisión con su **acta**, y **la primera vez solo llamado de atención** si el
  reglamento lo dice. Mary: *«en la normalidad las multas están definidas o el que puede colocar las multas es el
  consejo»*.
- **Dónde:** `apps/pwa/src/dominio/reglas.ts`, `datos/repositorio.ts` (`configurarOrganoSancionador`,
  `resolverSancion` con acta), `features/admin/{SancionesPage,CatalogoMultasPage}.tsx`, `componentes/Expediente.tsx`.
  Semilla versión 59. Prueba nueva: `pruebas/navegador/quien-sanciona.spec.ts`.
- **Qué sigue:** los grupos 2 (pruebas, no reabrir lo archivado, impedimento), 3 (conducto regular) y 4
  (peticiones con plazo y canal de notificación). Avisos a Daniel (M10) y a Justo.

### 2026-12-03 · Daniel + IA · El video dentro de BLOKY, con la palabra al lado (T-249, RN-526, ADR-0038)

Daniel: *«Sí, hazlo»*, a la propuesta de mostrar el video de Jitsi dentro de BLOKY en vez de cambiar Jitsi por dentro.

- **Qué hace:** con la reunión abierta, el tablero tiene «Video» → «Entrar al video aquí». El video queda a la izquierda; el
  punto en curso y la palabra, a la derecha. El micrófono se abre al recibir la palabra y se cierra al terminar.
- **Cómo:** la API de incrustación que sirve nuestro propio Jitsi; no es una dependencia nueva (ADR-0038).
- **En BLOKY Dev** (`bdfde6e.bloky-2c2bdfa`). Probado con «Prueba T-249» (terminada): el video carga dentro del tablero.
- **Sin probar: el micrófono.** El navegador tenía el permiso de cámara y micrófono de BLOKY en «preguntar»; aceptarlo es de
  la persona. Hasta que Daniel lo pruebe, no se sabe si se abre y se cierra bien.
- **Falta:** ALICE (Justo).

### 2026-12-03 · Daniel + IA · Las participaciones y el tiempo de cada quien (T-248, RN-524, RN-525)

Daniel: que al pedir la palabra se le diga a la persona cuántas participaciones le quedan y cuánto tiempo tiene, que vea el
tiempo que le resta, que el anfitrión pueda aumentarlo y que, agotadas, pueda pedir más. Después: *«las reglas… son
configurables, pueden cambiar entre asambleas»* y *«solo el anfitrión o secretario pueden decidir»*.

- **Reglas por reunión (RN-524):** a los máximos se suman cuánto dura cada extensión, cuántas por intervención y cuántas
  participaciones de más se pueden conceder a una persona.
- **Cada quien ve lo suyo:** cuántas le quedan en el punto y en la reunión antes de pedir; su reloj cuando habla.
- **Pedir más (RN-525):** botón «Pedir más participaciones» al agotarlas; el anfitrión o el secretario ven la solicitud y
  pulsan «Conceder una» o «Negar». Se hizo con botón y no por el chat de Jitsi: en el chat se pierde y no queda registro.
- **En BLOKY Dev** (`3c19575.bloky-8295858`). Probado con «Prueba T-248» (terminada): todo el recorrido, con una sola persona.
- **Documentación para manuales:** CU-B-15 tiene una tercera parte con el paso a paso de la sala de espera, el micrófono, la
  asistencia, los correos y las participaciones, con los nombres que salen en pantalla. Daniel pidió documentar así cada entrega.
- **Sin probar:** dos personas distintas, negar desde la pantalla, ALICE.
- **Falta:** verlo dentro de la pantalla del video. Propuesta sin decidir: mostrar el video de Jitsi dentro de BLOKY.
- **Correo:** a la dirección de Daniel salieron la invitación y su reenvío por cambio de hora («Prueba de correo», que sigue
  programada); falta que confirme que llegaron. Otra dirección suya fue rechazada por no estar verificada.

### 2026-12-03 · Daniel + IA · Los correos de las reuniones (T-247, RN-522, RN-523)

Daniel: *«Sí, los correos»*. Era lo último de las reuniones con video (T-106).

- **Invitados:** al guardar la reunión se le escribe a cada invitado con correo, con su enlace personal. Sale solo.
- **Propietarios:** en una asamblea, «Enviar la citación» (Administración o quien conduce) les escribe con el orden del día.
  No sale solo: citar es decisión de quien convoca. BLOKY no afirma que con el correo se cumplió el plazo del reglamento.
- **Cancelar** avisa, una vez, a quien ya tenía una invitación o una citación.
- **«Correos»** en cada reunión programada: quién tiene el correo enviado, a quién no le salió, quién no tiene correo y a
  quién se le escribió antes de un cambio de fecha. Se reenvía a quienes les falta o a todos.
- **En BLOKY Dev** (`88b99e6.bloky-57d0170`). Probado con «Prueba T-247» (cancelada): la invitación a una dirección
  inventada salió sola y quedó «no salió»; cancelada, no deja enviar.
- **Sin probar:** un correo que llegue de verdad por este camino. El único propietario de «Pruebas IDIKY» es una persona
  real y **no se le escribió**. Tampoco el cambio de fecha, el aviso de cancelación ni una citación a muchos.
- **A cuidar:** la cuenta de correo está en modo de prueba; antes de citar a un edificio real hay que pedir el acceso de
  producción (`infra/correo-ses.md`).

### 2026-12-03 · Daniel + IA · La sala de espera y la asistencia, desde Jitsi (T-246, RN-520, RN-521)

Daniel: *«Reuniones con video»* y, al ver que se pensaba una sala de espera propia, *«recuerda que esto se maneja desde la
aplicación Jitsi»*. Se hizo así: Jitsi lleva la sala de espera, la cámara y el micrófono y la asistencia; el middleware
solo le dice en el pase quién es cada quien y recibe los avisos.

- **Sala de espera (RN-520):** la imagen de Jitsi ya trae los módulos. Toda sala nace con la sala de espera encendida;
  pasan directo todos menos los invitados, que esperan hasta que quien modera los admite desde Jitsi.
- **Cámara y micrófono (RN-315):** sin código. Todos entran con el micrófono apagado; para que se abra solo con permiso,
  quien modera enciende «Moderación de audio y video» en la lista de participantes de Jitsi.
- **Asistencia (RN-521):** Jitsi avisa al middleware quién entra y quién sale. En BLOKY, Reuniones → «Asistencia al
  video» (Administración y quien conduce): hora de entrada, de salida, minutos y cuántas veces entró.
- **Nombres fijos:** el nombre en la sala es el del pase; no se cambia adentro.
- **En BLOKY Dev** (`7950e95.bloky-14e0a12`): el pase nuevo, la ruta de avisos (probada: sin token, 401; con token, 200) y
  la pantalla. El token compartido lo creó `infra/jitsi/secretos.sh` en el servidor; nadie lo vio.
- **Jitsi desplegado** con el sí de Daniel (`513bb6a.jitsi-074a32c`), después de `bloky`. **Orden obligado:** primero
  `bloky`, después `jitsi`; al revés, todos quedarían en la sala de espera porque el pase viejo no trae la marca.
- **Probado en «Pruebas IDIKY»** con «Prueba T-246» (terminada; van 7 de 55 en diciembre) y un invitado inventado: el
  anfitrión entró directo; el invitado quedó «Pidiendo entrar a la reunión» y al anfitrión le salió «Quiere unirse a la
  reunión · Admitir · Rechazar»; admitido, entró; la asistencia quedó con los dos, su entrada y su salida.
- **Sin probar:** ALICE después del cambio, rechazar a un invitado, la moderación de audio y video con dos personas.
- **Pendiente menor:** prosody avisa que `os` en `idiky-eventos.cfg.lua` está en desuso (`Lua.os`); funciona.
- **Falta de T-106:** los correos de citación.

### 2026-12-03 · Daniel + IA · La comisión verificadora del acta (T-245, RN-448, RN-449)

Daniel: *«Comisión verificadora»*. Lleva a BLOKY las reglas que Mary definió en la maqueta (RN-93 y RN-95).

- **Qué hace:** en el acta en borrador hay una tarjeta «Comisión verificadora (opcional)»: se escogen hasta 7 personas del
  edificio y el día hasta el que tienen para revisar (no pasa de los 20 días hábiles del acta). Con comisión, el acta queda
  «en verificación» y no se aprueba hasta que todas la revisen o el plazo venza.
- **Quien revisa** ve el borrador y una tarjeta «Te pidieron revisar esta acta», con una observación opcional que queda escrita.
- **Si el texto cambia después**, la revisión queda sin efecto y se pide de nuevo; no se borra. Guardar sin cambios no la toca.
- **Vencido el plazo**, la comisión deja de detener el acta, ya no se reciben revisiones y el acta dice quién no revisó.
- **Probado en «Pruebas IDIKY»** sobre el acta de «Prueba T-242», que **sigue en borrador** y quedó con una comisión de una
  persona (quien prueba), ya revisada, y con una línea de desarrollo de prueba en el punto 1.
- **Sin probar:** el plazo vencido en Dev, y un verificador que no sea de la Administración.
- **El rango RN-400 … RN-449 quedó agotado.** Daniel abrió el siguiente el mismo día: **RN-520 … RN-569** (RN-450 … RN-519
  es de Mary), anotado en `docs/11` §0.
- `Bloky-Idiky` `develop` `bcb27bd`.

### 2026-12-03 · Daniel + IA · El acta de la asamblea (T-244, RN-444 a RN-447)

Daniel: *«El acta»*. Es la parte 5 de `docs/26` y lleva a BLOKY lo que la maqueta ya tenía definido (RN-35).

- **Qué hace:** en la tarjeta de una asamblea terminada hay un botón «Acta». Al generarla sale con lo que guardó la agenda:
  clase de asamblea, quórum con que se instaló, orden del día con sus horas, quién intervino, cada votación con su resultado
  y si fue válida, y en anexos los asistentes (unidad, coeficiente, calidad), los poderes y qué unidad votó qué.
- **Lo que escribe una persona:** quién presidió, quién fue secretario, cómo se convocó y el desarrollo de cada punto.
- **Aprobarla** pide presidente, secretario y convocatoria; toma el siguiente número del edificio y ya no se edita. Mientras
  es borrador muestra hasta cuándo hay plazo (20 días hábiles, con los festivos de Colombia).
- La preparan la Administración y quien condujo; aprobada, la puede leer quien puede entrar a la asamblea.
- **Probado en «Pruebas IDIKY»:** generar, no generar dos veces, punto ajeno rechazado, aprobar incompleta rechazado, aprobar,
  y editar o aprobar de nuevo rechazado. La de «Prueba T-243» quedó **aprobada como acta n.º 1** (no se deshace); la de
  «Prueba T-242» quedó en borrador. Se miró en pantalla el borrador con su formulario y la hoja aprobada.
- **Sin probar:** que un propietario la lea, imprimirla en papel y el acta de una asamblea que no se instaló.
- **Queda para después:** la comisión verificadora, el acta aclaratoria, guardarla entre los documentos del edificio, leerla
  desde ALICE. Y sigue abierta la pregunta a Mary de cómo se escogen el presidente y el secretario: hoy se escriben a mano.
- `Bloky-Idiky` `develop` `fe82913`; BLOKY Dev `7586e68.bloky-fe82913`.

### 2026-12-03 · Daniel + IA · Los poderes de la asamblea (T-243, RN-440 a RN-443)

Daniel: *«Sí, los poderes»*. Se llevaron al middleware las reglas de poderes que ya estaban definidas con Mary (RN-30,
RN-31, RN-217, RN-218, RN-220, RN-229, RN-308, RN-309, RN-365) y quedaron escritas para BLOKY como RN-440 a RN-443.

- **Qué hace:** en la agenda de una asamblea hay una tarjeta «Poderes». Quien conduce registra el poder que le entregan
  (a una persona del edificio o a alguien de fuera, por su nombre), lo revoca con motivo, y ve cuántas unidades y qué
  porcentaje del edificio vienen asegurados. Quien llega al salón con el papel queda con su poder guardado.
- **Con poder vigente registra y vota el apoderado**, desde su cuenta si es del edificio o en el salón si es de fuera;
  al propietario que dio el poder no se le deja registrar ni votar esa unidad.
- **Configuración → Asambleas** tiene dos ajustes nuevos: hasta cuándo se reciben los poderes (hasta el quórum, el día
  anterior, o de 2 a 15 días antes) y cuántos puede tener una persona (sin tope, o de 1 a 50). Con la asamblea instalada
  no se da ni se revoca ninguno. La cita de la ley (art. 37) se verificó contra el texto el 2026-12-03.
- **Para ALICE** quedaron las rutas de dar, aceptar, no aceptar y revocar (`docs/avisos/justo.md`).
- **Probado en «Pruebas IDIKY»** (asamblea «Prueba T-243», terminada; van 6 de 55 reuniones de diciembre): todo lo de
  quien conduce, y la llegada y el voto de un apoderado con cuenta. Los dos ajustes se cambiaron para probar y se
  devolvieron a «hasta el quórum» y «sin tope» (quedó guardado un máximo de 2 que no rige mientras esté «sin tope»).
- **Sin probar:** dar el poder desde la app, aceptarlo y recibirlo: no hay un propietario de prueba con sesión.
- **Quién gestiona los poderes** (Daniel, el mismo día: *«Toda la Administración»*): Administrador y Delegado, además de
  quien conduce la asamblea. Desplegado (`develop` `ecf4dfa`); con pruebas automáticas, sin poder probar en Dev el caso de
  un Administrador que no conduce.
- **Decisiones tomadas al construir, para que Daniel y Mary las miren:** del apoderado de fuera se guarda
  **solo el nombre** (sin documento) y no usa la app; los días de anticipación van de **2 a 15** (1 es «el día anterior»).
- **Queda para después:** el poder en foto, el apoderado permanente, la inmobiliaria con poder, dar poder con un toque.
- `Bloky-Idiky` `develop` `ecf4dfa`; BLOKY Dev `3025da7.bloky-ecf4dfa`.

### 2026-12-03 · Daniel + IA · Prueba en Dev de las votaciones por sector (T-242)

- **Probado en «Pruebas IDIKY»** con una asamblea extraordinaria de prueba (terminada) y un sector de prueba de 4 unidades
  (módulos 40/30/20/10), **retirado al final**: no quedó ningún sector vigente.
- Con las 4 unidades presentes: Sí 60 %, No 30 %, una sin votar → **decisión válida**, quórum 100 % medido en coeficientes.
- Con 2 presentes (40 % del sector): el resultado dice **«No es válida: no había quórum»** y no hay opción ganadora.
- El voto en salón de una unidad de fuera del sector se rechaza; la consulta de votaciones activas no le muestra la pregunta
  a quien no tiene unidad en el sector; no se avanza de punto con la votación abierta.
- **Corregido tras la prueba** (`Bloky-Idiky` `develop` `ba1966a`, desplegado): una votación cerrada ya no muestra el conteo
  de unidades del sector (salía «0 unidades» al retirarse el sector) y el texto concuerda en singular.
- **Sin probar:** un propietario votando desde su cuenta, y el formulario de preparar la votación en pantalla.
- Van 5 de 55 reuniones de diciembre en esa copropiedad.

### 2026-12-03 · Daniel + IA · A quiénes les corresponde cada votación y cuándo es válida (T-242, RN-438, RN-439)

- **Construido y desplegado en BLOKY Dev** (`Bloky-Idiky` `develop` `98552b2`, BLOKY Dev `7016b6f.bloky-98552b2`, migración `046`):
  una votación va a todo el edificio o a un sector; en un sector votan solo sus unidades y lo económico pesa por el módulo. Al
  cerrarla se mide el quórum de esa decisión, en coeficientes o en unidades según la configuración: sin quórum no hay decisión.
- **Sin probar en Dev todavía:** la sesión venció al cambiar el día. En «Pruebas IDIKY» no hay ningún sector vigente: la prueba
  crea uno, lo usa y lo retira.
- **Siguen sin decidir** (`docs/26` §4.5): las preguntas en reuniones que no son asamblea y el aviso al celular.

### 2026-12-02 · Daniel + IA · El tiempo de cada votación y lo que falta para terminarlas (T-241, RN-435 a RN-437)

- **Hecho y probado en BLOKY Dev** (`Bloky-Idiky` `develop` `b08d41e`, BLOKY Dev `19b1165.bloky-b08d41e`, migración `045`): cada
  votación tiene su tiempo (1 a 30 minutos), una sola ampliación de la mitad, y se cierra y se cuenta sola al vencer. Consulta de
  respaldo para ALICE: `GET …/reuniones/votaciones-activas`. «Ver la agenda» es un botón.
- **Analizado y sin construir** ([`docs/26`](./26-asamblea-con-agenda-y-tiempos.md) §4.5): a quiénes les corresponde cada
  pregunta y cuándo es válida; las preguntas en reuniones que no son asamblea; y el aviso al celular, para el que el middleware
  no tiene todavía con qué enviar (haría falta un servicio de avisos, su ADR y que ALICE registre el celular).

### 2026-12-02 · Daniel + IA · El quórum y las votaciones de la asamblea (T-240, RN-429 a RN-434)

- **Hecho y probado en BLOKY Dev** (`Bloky-Idiky` `develop` `678acfa`, BLOKY Dev `a5194d1.bloky-678acfa`): la tercera parte de
  [`docs/26`](./26-asamblea-con-agenda-y-tiempos.md). Tablas nuevas `asistencia_reunion`, `votacion` y `voto` (migración `044`);
  rutas en `reuniones/asamblea.ts`; reglas puras en `reglas.ts`; en BLOKY, `Asamblea.tsx` dentro del tablero de la agenda.
- **El quórum y los votos se cuentan con lo que el edificio escogió en su configuración** (RN-411): es lo primero que la usa
  para calcular. Si el edificio no ha escogido cómo se vota lo no económico (los mixtos), esa votación no se abre y lo dice.
- **Probado en «Pruebas IDIKY»** con una asamblea de prueba, que quedó terminada: 49,88 % no instala, 50,19 % sí; no se pasa
  del punto del quórum sin instalar; no se cambia de punto ni se termina con una votación abierta; el segundo voto de una
  unidad se rechaza; resultado por coeficiente y por unidad; anular y repetir. Detalle en la fila T-240 de `docs/11`.
- **No probado:** registrar la llegada y votar como propietario desde su cuenta, dos propietarios de una misma unidad, ni ALICE.
- **El rango de tareas:** Daniel dijo «T-200 a T-239», pero ese bloque ya es de Mary; se tomó **T-240 a T-279**.
- **Falta:** los poderes en el middleware (hoy el apoderado solo entra registrado en el salón), la segunda convocatoria, la
  mora, las elecciones, la unanimidad, el tiempo máximo de cada votación, y las partes 4 (el salón) y 5 (el acta).

### 2026-12-02 · Daniel + IA · La palabra: fila, cronómetro y máximos (T-199, RN-426 a RN-428)

- **Hecho y probado en BLOKY Dev** (`Bloky-Idiky` `develop` `3303033`): los máximos de la palabra se fijan al programar; en el
  tablero se pide la palabra, se ve la fila y el reloj de quien habla; quien conduce la da, la termina, la extiende 30 segundos
  una vez y anota a alguien del salón. Al acabarse el tiempo se pierde la palabra sola (se calcula al leer: no hay un proceso
  aparte). Reglas en `reglas.ts` (`conducirPalabra`, `palabraAlDia`, `motivoNoPideLaPalabra`), migración `043`.
- **Pedir la palabra pide solo el permiso de ver reuniones** (como «Entrar»): es de quien asiste, no de quien programa.
- **No probado:** el pitido, dos personas a la vez, ni desde ALICE. **Falta:** el micrófono en el video (T-106), ALICE, y la
  respuesta de Mary sobre el arrendatario. **El rango de tareas de integración (T-160 … T-199) se agotó:** falta otro.

### 2026-12-02 · Daniel + IA · La agenda con tiempos y su tablero (T-198, RN-423 a RN-425)

- **Daniel aceptó la propuesta de `docs/26` como está** y pidió empezar por la parte 1.
- **Hecho y probado en BLOKY Dev** (`Bloky-Idiky` `develop` `7b9cd7e`): una reunión dice qué es (reunión, asamblea ordinaria o
  extraordinaria) y lleva su agenda con el tiempo de cada punto; la asamblea trae cuatro pasos fijos. El tablero
  (`apps/bloky/src/features/reuniones/TableroAgenda.tsx`) lo ven todos; quien conduce pasa al siguiente punto, extiende,
  aplaza y retoma. Reglas en `reglas.ts` (`motivoAgendaInvalida`, `conducirAgenda`, `tableroDeAgenda`), migración `042`.
- **Probado** con una asamblea extraordinaria de prueba en «Pruebas IDIKY» (quedó terminada). **No probado:** con una persona
  que no conduce, ni desde ALICE.
- **Falta:** las partes 2 a 5 (la palabra, quórum y votaciones, el salón, el acta); la agenda en la citación; ALICE (aviso a
  Justo). **Del rango de tareas de integración queda solo T-199:** hay que pedirle otro a Daniel.

### 2026-12-02 · Daniel + IA · La propuesta de la asamblea con agenda y tiempos (T-190)

- **Solo documento, sin código ni reglas nuevas:** [`docs/26`](./26-asamblea-con-agenda-y-tiempos.md) pasó de idea a propuesta.
- **Hallazgo:** la Ley 675 de 2001 (arts. 37 a 49, leídos ese día) **no fija el orden de los puntos** de una asamblea. Exige
  quórum (art. 45), que en la extraordinaria no se decida por fuera del orden del día (art. 39) y un acta firmada por presidente
  y secretario con asistentes y votos (art. 47).
- **Se propone:** cuatro pasos fijos y una plantilla de pasos sugeridos; la agenda con tiempos, a la vista de todos, con la hora
  estimada de fin; si un punto se pasa, decide quien preside; máximos de la palabra con pitido a los 5 segundos; y el salón con
  una persona que acompaña. Construcción en cinco partes; la primera (la agenda) no depende de nada nuevo.
- **Falta:** las decisiones de Daniel (§6), acordarla con Mary, y dos preguntas para el abogado (si salón más video es «no
  presencial» para el 70 %, y dónde se aprueban los máximos de la palabra). Sin verificar: la frase del art. 39 sobre el fin de
  la reunión ordinaria.

### 2026-12-02 · Daniel + IA · El puesto de portería en BLOKY (T-197, RN-422)

- **Qué pidió Daniel:** que el portero, que está en la recepción con un computador, entre a BLOKY y tenga una sola pantalla para
  su trabajo minuto a minuto: conteos, validar un ingreso, anotar paquetes, todo rápido.
- **Hecho y probado en BLOKY Dev:** «Puesto de portería» (`Bloky-Idiky/apps/bloky/src/features/porteria/Puesto.tsx`). Registra con
  las **mismas operaciones de la portería de ALICE**, que ahora aceptan también la sesión de BLOKY solo en esas rutas
  (`esRutaDelPuestoDePorteria`, RN-422) y con el permiso del módulo «Portería» de BLOKY. El middleware suma los conteos del día
  y la lista de unidades (`src/porteria/rutas.ts`). «Portería» sigue siendo la consulta de la Administración.
- **Cambia una regla:** antes, en BLOKY la portería solo se consultaba. Ahora se registra desde la app o desde BLOKY (RN-422).
- **El permiso, dado (2026-12-02, con el sí de Daniel):** en BOB Dev, «Roles y permisos», el rol Portería tiene el módulo
  «Portería» de BLOKY con ver, crear y editar (matriz versión 13; quedó en el registro de cambios con el usuario de Daniel).
- **Falta:** entrar con una persona que tenga el rol Portería y ver que cae en el puesto; probar un ingreso real con pase o
  documento; la cámara del computador para el QR. Aviso a Mary (su maqueta tiene la portería en la app).

### 2026-12-02 · Daniel + IA · La lista ordenada y los paquetes en la Portería de BLOKY (T-194)

- **La lista de lo que sigue quedó ordenada** en el tablero ([`docs/11`](./11-tablero-de-trabajo.md), «Orden de trabajo»): lo que se
  construye ya (T-194 a T-196 y, si Daniel lo confirma, objetos perdidos), lo que primero se propone y se decide (asamblea con
  agenda y tiempos, reuniones con video, votaciones, obra, multas, servicios) y lo que espera a Jeimy, Mary, Justo o Daniel.
- **T-194, hecho y visto en BLOKY Dev.** En «Portería» → «Correspondencia» la Administración ve cómo recibió la unidad cada paquete
  (a satisfacción o con nota), los cambios de unidad que hizo la portería y el paquete que no aparece con todo lo que se ha
  escrito y cómo se cerró. Filtros nuevos: «No aparecen» y «Recibidas con nota». Solo consulta (`src/porteria/rutas.ts`,
  `Porteria.tsx`). Sin reglas ni migraciones nuevas: lee lo que dejó T-189.
- **Probado** con dos paquetes de ejemplo sembrados en «Pruebas IDIKY» (remitente «Prueba T-194»); quedaron entregados y con la
  novedad cerrada. **No probado:** el recorrido completo desde ALICE (las pantallas son de Justo).
- **T-195, hecho y comprobado en BLOKY Dev.** Los códigos de ingreso que genera el middleware (WhatsApp y correo) ya no viven en
  la memoria del servicio: van al repositorio (`src/acceso/codigos.ts`; migración común `028`, tabla `codigo_ingreso`), guardados
  como huellas. Un reinicio o un despliegue ya no le daña el código a quien está entrando. El del SMS lo sigue guardando Twilio.
  Comprobado en Dev con un destino inventado, generando en un proceso y verificando en otro. **No probado** con un ingreso real.
- **T-196, la parte del middleware, hecha y comprobada en BLOKY Dev.** La ruta para renovar la sesión de ALICE ya existía, pero
  la app no la usa y, al renovar, cerraba la sesión anterior (con mala señal la persona quedaba afuera). Ahora extiende la misma
  sesión 30 días más y no cierra el token anterior (`sesion.ts` `renovarApp`, `extenderSesion` en el repositorio). Contrato en
  `docs/20` §2 y §3; aviso a Justo para que ALICE la llame sola. **No probado** desde la app.
- **Sigue:** la propuesta de la asamblea (T-190). Daniel debe decir si se construyen los objetos perdidos de la portería.

### 2026-12-02 · Daniel + IA · Los vehículos de la unidad y la búsqueda por placa (T-192, RN-421)

Daniel decidió que los registran el residente y la administración. `Bloky-Idiky` `develop` `7c42766`, desplegado en BLOKY Dev.

- **Middleware:** tabla `vehiculo` (migración `041`), rutas del residente, de la Administración y la consulta de la
  portería (`…/porteria/residentes`), que busca por unidad, nombre o placa.
- **BLOKY:** sección «Vehículos» en la ficha de la unidad.
- **Probado en «Pruebas IDIKY»:** sin placa lo rechaza, la placa repetida lo rechaza, y se registró y retiró un vehículo de
  prueba desde la pantalla. **No probado con sesión real:** las rutas de ALICE.
- **Avisos** a Justo (pantallas) y a Mary (para que lo pruebe, y la pregunta del carro compartido).
- **Varias zonas en un mismo piso (T-193):** revisado después; el caso que pidió Mary (recepción y parqueaderos juntos) ya
  se puede desde el 2026-12-01. No se construyó nada: queda para que ella lo pruebe.

### 2026-12-02 · Daniel + IA · Paquetes, tasas de septiembre y octubre, y la idea de la asamblea con tiempos (T-189 a T-193)

Daniel respondió punto por punto la lista de pendientes.

- **Paquetes (T-189, RN-419, RN-420), en el middleware y en BLOKY Dev:** la portería corrige la unidad de un paquete mal
  asignado; quien lo recibe acepta a satisfacción o deja una nota; el paquete que no aparece lleva la novedad de la unidad
  y de la portería, y si no se resuelve sigue la PQRS. Migración `040`. **No probado con sesión real** (rutas de ALICE).
- **Pase sin app:** la lista de la unidad ya dice si el WhatsApp salió, si la visita lo abrió y si se bloqueó.
- **BOB Dev:** registradas como historia las tasas de mora de **septiembre** (Res. 1260 de 2026) y **octubre** (Res. 1472 de
  2026), con el enlace a la Superintendencia. Ya hay cuatro meses.
- **Edificio mixto:** Daniel aclara que la pantalla deja escoger y muestra la norma, como está. No se cambia.
- **Salario mínimo:** sin recordatorio automático; se actualiza a mano en BOB.
- **Escrito y sin construir:** la asamblea con agenda y tiempos ([`docs/26`](./26-asamblea-con-agenda-y-tiempos.md), T-190);
  los trabajadores de obra en la portería (T-191, por definir); carro, mascota y placa (T-192) y varias zonas en un piso
  (T-193), aprobados por Daniel.
- **Avisos:** a Justo (paquetes y el estado del pase) y a Mary (paquetes, asambleas, portería y mixto).

### 2026-12-02 · Daniel + IA · El pase sin app llega por WhatsApp (T-180, RN-418, ADR-0037)

Construido en `Bloky-Idiky` (rama `feature/t180-pase-por-whatsapp`, unida a `develop`) y desplegado en BLOKY Dev.

- **Middleware:** invitar sin app pide el celular; se le manda a la visita un WhatsApp con un enlace; la respuesta a ALICE
  ya no trae el QR sino a qué celular se envió y si salió. Ruta nueva para reenviar (estrena enlace). Dos rutas sin sesión
  para la página: una dice el edificio y el día, la otra entrega el QR si el documento coincide. A los 5 intentos se bloquea.
  Migración `039-pase-por-whatsapp.sql`. Variable opcional `ALICE_URL_DESCARGA` para ofrecer la app en la página.
- **App de BLOKY:** página `/pase/<copropiedad>/<código>`, sin sesión. Dibuja el QR con `qrcode-generator` (ADR-0037).
- **Probado en Dev** con una invitación sembrada a mano en «Pruebas IDIKY» (no se envió ningún WhatsApp): enlace que no
  existe, documento equivocado, documento correcto con puntos, bloqueo al quinto intento, y la página en el navegador.
- **No probado:** el envío real del WhatsApp, invitar y reenviar desde ALICE (no tiene la pantalla), y el QR leído por la
  portería. El QR dibujado lo abrió Daniel con su documento y lo confirmó; la invitación de prueba quedó finalizada.
- **Documentos:** RN-418 y la nota en RN-409 (`docs/05`), el contrato en `docs/20` §5, ADR-0037, y los avisos de Justo
  (ya puede construir), Mary y Daniel (M10).

### 2026-12-02 · Daniel + IA · Mary da el visto bueno al pase sin app por WhatsApp (T-180, RN-409)

Daniel cuenta que Mary aceptó todo lo que se le preguntó, incluida la forma de entregar el QR. **T-180 queda aprobada
y por construir**: celular del visitante, enlace por WhatsApp, documento antes de ver el QR. Se anotó en RN-409
(`docs/05`), en el tablero y en las páginas de avisos de Mary, Justo y Daniel (M10). **No se construyó nada.** Quedan
sin respuesta expresa: quien invita sin tener el celular del visitante, cuál usuario de Mary se conserva y el
calendario con avisos. La tabla de Mary (decisión 22) y la maqueta (RN-491) las pone al día ella.

### 2026-12-02 · Mary + IA · Quién ve las multas (decisión 29, RN-416)

- **Qué se decidió** (Mary): la lista de multas del reglamento la ven **todos** en ALICE; la multa impuesta a una
  unidad, **solo el propietario**. Quedó en `docs/recursos/roles-de-alice.md` (y su Excel), RN-416 (`docs/05`), y en
  los avisos de Daniel (M9) y Justo.
- **Dónde va** (Mary): en ALICE, junto al manual de convivencia, en «Tu edificio».
- **Ya en la maqueta (RN-494):** «Tu edificio» → Documentos muestra «Multas del edificio» justo después del manual
  de convivencia; los procesos sancionatorios de la unidad (las multas impuestas) los ve solo el propietario.
  Archivos: `apps/pwa/src/features/residente/edificio/DocumentosPage.tsx`, `dominio/permisos.ts` (`veMultasImpuestas`).
  Prueba nueva: `pruebas/navegador/multas-edificio.spec.ts` (176 pasan).

### 2026-12-02 · Mary + IA · El voto en el edificio mixto: de acuerdo a la norma (RN-211)

- **Qué se decidió** (Mary): en el edificio mixto, las decisiones no económicas se votan **de acuerdo a la norma**
  (C-522 de 2002: la distinción al votar), no como elija la administración. Quedó en RN-211 (`docs/05`), `docs/24` §5 y
  en el aviso M8 de `docs/avisos/daniel.md`.
- **Qué sigue:** el abogado dice cómo se aplica a vivienda y comercio; hasta entonces la maqueta no cambia.

### 2026-12-02 · Mary + IA · La maqueta queda igual a BLOKY en el pase QR sin app y en los avisos por piso (RN-491, RN-409, RN-407)

- **Qué se hizo:** Mary confirmó las tres cosas del comunicado a una torre o a un piso (RN-407): también a una torre
  completa, lo ven todos los de la unidad, y lo publican solo quienes hoy publican comunicados (la portería no). La
  maqueta ya funcionaba así (RN-493). Y pidió ajustar el pase sin app a BLOKY (RN-409): el QR **vale solo el día de la
  visita y para una sola entrada** (en la portería, «Pase ya usado»), y **desde la entrada 10 no se genera**: a quien
  invita se le dice que la invite con su celular.
- **Dónde:** `apps/pwa/src/dominio/reglas.ts` (`codigoPaseSinApp` con el día, `diaDelPaseSinApp`, `leerPase`,
  `motivoPideApp`), `datos/selectores.ts` (`paseSinAppUsado`), `datos/repositorio.ts` (`registrarEntrada` con
  `conPaseSinApp`), `componentes/PaseSinApp.tsx`, `features/porteria/ValidarVisitantePage.tsx`. Las respuestas, en
  `docs/avisos/daniel.md` (M6).
- **Qué sigue:** nada de Mary en estos dos temas.

### 2026-12-02 · Daniel + IA · El salario mínimo del año y el documento del módulo de Configuración (T-188, RN-417)

- **Por qué:** las multas en salarios mínimos no se podían mostrar en pesos; y Daniel pidió dejar documentado todo lo
  hecho con la configuración del edificio.
- **Qué se hizo:** en `BOB-Idiky` (`develop` `bb258f4`, **sin publicar**), el catálogo «Salario mínimo» —uno por año, con
  su norma, su enlace o archivo, el diario calculado y el rastro de correcciones—; en `Bloky-Idiky` (`develop` `a7541a7`;
  BLOKY Dev `a1c11e7.bloky-a7541a7`), su lectura y la frase «cuánto vale hoy» en las multas, para BLOKY y para ALICE. Y
  **[`25-configuracion-del-edificio.md`](./25-configuracion-del-edificio.md)**: el mapa completo del módulo.
- **Lo que se comprobó:** el salario mínimo de 2026 es $ 1.750.905; lo fijó el Decreto 1469 de 2025 y lo volvió a fijar
  el Decreto 159 de 2026. Reglas de BOB, 86 de 86; pruebas del middleware, «Todo paso» con un caso nuevo; en BLOKY Dev la
  sección Multas responde bien sin salario registrado.
- **No probado:** de punta a punta, porque el catálogo de BOB no está publicado.
- **Publicado después, a pedido de Daniel (2026-12-02):** BOB **0.6.5** (`main` `09102ac`, `v0.6.5`); BOB Dev
  `abe41bd.gestion-09102ac`, con respaldo previo; arrancó sin errores, la base pasó a 60 tablas y siguen las 2 tasas, las
  8 copropiedades y los 5 contratos. Registrado en el panel el **salario mínimo de 2026**: $ 1.750.905, Decreto 159 de
  2026 (el 1469 de 2025 quedó en las notas). **Visto de punta a punta en BLOKY Dev:** una multa de prueba de 5 salarios
  diarios mostró «Hoy son $ 291.818 en 2026…» y el salario con su enlace; la multa se retiró.
- **Qué sigue:** registrar el salario de 2027 cuando salga el decreto, a fin de diciembre.

### 2026-12-02 · Daniel + IA · Las multas del edificio (T-187, RN-416)

- **Por qué:** Daniel notó que faltaban las multas: se crean en salarios mínimos diarios, en un canon de administración o
  en un valor fijo; los residentes deben verlas y entenderlas en ALICE; deben poder entrar al cálculo de la
  administración; y hay que definir si generan intereses.
- **Lo que se leyó en la ley** (`docs/24` §1.5): arts. 58 a 62 de la Ley 675. Las multas son por obligaciones **no
  pecuniarias**, con requerimiento escrito previo; cada una hasta **2 veces** la cuota mensual del infractor y sumadas
  hasta **10**; las impone la asamblea o el consejo. La ley **no** habla de salarios mínimos ni dice que causen intereses.
- **Qué se hizo** (`Bloky-Idiky`, `develop` `50e4389`; BLOKY Dev `af111db.bloky-50e4389`; migración de copropiedad 038):
  la sección «Multas» de la configuración, con el catálogo, sus tres formas de cálculo, el aviso del tope, quién las
  impone y si generan intereses (sin sugerencia); y la lectura para ALICE.
- **Probado en BLOKY Dev** («Pruebas IDIKY»): crear una multa en salarios, cambiarla a 3 cuotas (avisa que pasa el tope
  y la guarda), nombre repetido y base inválida rechazados, y **se retiró**; quedó en el historial. Pruebas automáticas:
  «Todo paso», con un caso nuevo. **No probado:** la ruta de ALICE con un residente (con la sesión de BLOKY responde 401,
  como debe).
- **Qué sigue:** ALICE (Justo), dónde y quién las ve (Mary), contabilidad e intereses (Jeimy y abogado), el salario
  mínimo del año, e **imponer** multas cuando haya cartera.

### 2026-12-02 · Daniel + IA · La tasa de mora de cada mes, en BOB y a la vista en BLOKY (T-186, RN-415)

- **Por qué:** al ver «El de la ley» en la configuración, Daniel pidió que BLOKY muestre cuánto es y con qué resolución,
  que IDIKY lo administre fácil desde BOB, que el edificio pueda ver la resolución (enlace o archivo), que la frase sirva
  después para los soportes de pago, y que quede historia para atender reclamos.
- **Lo que se comprobó de la norma:** el interés bancario corriente se certifica **cada mes**, no por año, en efectivo
  anual (noviembre de 2026: 18,89 %, Resolución 1707 de 2026; tope de mora 28,34 %). La de diciembre no se encontró.
- **Qué se hizo:** en `BOB-Idiky` (`develop` `e958dd4`, **sin publicar**), el catálogo «Tasas de mora» con su regla y su
  lectura para el middleware; en `Bloky-Idiky` (`develop` `11470c3`; BLOKY Dev `2bd138c.bloky-11470c3`), la lectura con
  respaldo, el archivo de la resolución servido por el middleware, la frase y la tarjeta «El interés de la ley en
  <mes>» en Cuotas y mora.
- **Probado:** las reglas de BOB contra Strapi real (77 de 77), incluido que no se borra, que el mes no cambia y que cada
  corrección guarda lo anterior; las pruebas del middleware («Todo paso», con un caso nuevo); y en BLOKY Dev la tarjeta
  en su estado «IDIKY todavía no ha registrado la tasa de diciembre de 2026». **No probado de punta a punta** con una tasa
  real ni con un archivo: falta publicar BOB.
- **Publicado después, a pedido de Daniel (2026-12-02):** BOB **0.6.4** (`main` `8a117d8`, `v0.6.4`); BOB Dev
  `b571999.gestion-8a117d8`, con respaldo previo; arrancó sin errores y la base pasó de 58 a 59 tablas, con sus 8
  copropiedades y 5 contratos. Registradas en el panel las tasas de **noviembre** (18,89 %, Resolución 1707 de 2026) y
  **diciembre de 2026** (19,51 %, Resolución 1908 de 2026), leídas de la página de la Superintendencia; los topes que
  calculó BOB (28,34 % y 29,27 %) coinciden con la usura que publica la entidad. **Visto de punta a punta en BLOKY Dev:**
  la tarjeta muestra diciembre, su resolución con enlace, la frase y noviembre entre los anteriores. **No probado:**
  cargar el archivo de una resolución y abrirlo desde BLOKY. En el panel el decimal se escribe con coma (la ayuda se
  corrigió en `develop`, sale en la próxima versión).
- **Qué sigue:** quién en IDIKY registra la tasa cada mes, y las preguntas a Jeimy (aviso 4).

### 2026-12-02 · Daniel + IA · La configuración del edificio, completa (T-185, RN-411 a RN-414)

- **Por qué:** Daniel pidió hacer lo que faltaba de la página de configuración sin esperar las reuniones con Mary y Jeimy.
- **Qué se hizo** (`Bloky-Idiky`, `develop` `d66731c`; BLOKY Dev `4f14c9b.bloky-d66731c`; migración de copropiedad 037):
  las secciones **Asambleas y voto**, **Sectores y módulos** y **Cuotas y mora**; lo sugerido de cada ajuste sale del tipo
  de edificio; los porcentajes por fuera de lo que deja la ley se avisan y no se impiden; sectores con sus unidades y
  módulos; unidades que no pagan el ascensor; y la propuesta de coeficientes por área privada. Todas las citas nuevas se
  comprobaron contra el texto de la ley y de las sentencias antes de entrar al catálogo.
- **Probado en BLOKY Dev** («Pruebas IDIKY»): la marca de vivienda de interés social (quedó en «No»); el voto con su
  sugerencia «para vivienda» y el aviso «Distinto a lo sugerido»; un quórum de 80 avisa y uno de 60,5 se guardó (se
  devolvió a 50); un sector de prueba con dos unidades, que avisó 99,5 % y luego sumó 100 %, y **se retiró**; una unidad
  marcada sin ascensor y devuelta; la propuesta por área (519 unidades, suma 100) **sin guardarla**; y los rechazos
  (nombre repetido, módulo en 0, sector que no existe). Pruebas automáticas: «Todo paso», con un caso nuevo.
- **Lo que quedó distinto en «Pruebas IDIKY»:** guardados el quórum (50), el interés de mora (el de la ley), una tasa
  propia de prueba (1,5, que no se usa mientras el interés sea el de la ley) y el fondo (1). Un ajuste guardado se cambia,
  pero no vuelve a «sin definir». El historial tiene las pruebas.
- **No probado:** una copropiedad sin unidades (la sesión no tiene acceso a Edificio Cocora).
- **Qué sigue:** la revisión de Mary (pantalla) y de Jeimy (mora, fondo, cuentas por sector); que las asambleas y la
  cartera lean esta configuración cuando existan; el edificio mixto, para el abogado.

### 2026-12-02 · Daniel + IA · La configuración del edificio, primera parte: tipo y coeficientes (T-184, RN-410)

- **Qué se hizo** (`Bloky-Idiky`, `develop` `2b60f35`; BLOKY Dev `79acbf4.bloky-2b60f35`; migración de copropiedad 036): el
  catálogo de ajustes con sus citas en el middleware, las rutas de configuración (solo Administrador y Delegado), y la
  pantalla «Configuración» con Tipo de edificio y Coeficientes, el ícono de información, la nota opcional y el historial.
- **Probado en BLOKY Dev** («Pruebas IDIKY»): se abrió la norma del tipo de edificio, se guardó **Vivienda** (quedó así),
  se cambió el coeficiente de una unidad, avisó que la suma pasaba a 100,0001 %, se guardó y se devolvió: la suma volvió a
  100 % y quedaron los dos cambios en el historial. Pruebas del middleware en verde, con un caso nuevo.
- **No probado:** la marca de vivienda de interés social, ni la pantalla con una copropiedad sin unidades.
- **Qué sigue:** las otras tres secciones; que Mary la revise como pantalla (aviso en su página).

### 2026-12-02 · Daniel · El edificio configura; IDIKY informa: la página de configuración (T-183)

- **Qué se decidió:** como hay puntos que la norma no resuelve, **ninguna opción legal se bloquea**. Una página de BLOKY
  deja que el edificio configure todo según su abogado o su revisor fiscal; IDIKY muestra lo sugerido con sus citas y, si
  se escoge distinto, ofrece un campo de texto libre («¿Cómo se determinó?»), sin nombres ni conceptos adjuntos, para que
  no parezca un compromiso legal. Queda historial, y lo ya hecho no se reescribe.
- **Qué cambia:** la lista de «lo que no debería poder cambiar» de `docs/24` §4 se retiró; en RN-211 el voto por unidad en
  vivienda pasa de fijo a sugerido (aviso a Mary).
- **Estado:** definida en `docs/24` §11, sin construir.

### 2026-12-02 · Daniel + IA · Las demás normas, consultadas: el quórum por unidades (T-182)

- **Qué se leyó:** siete sentencias de la Corte Constitucional sobre la Ley 675 (C-738, C-318 y C-488 de 2002; C-153,
  C-376 y C-782 de 2004; C-328 de 2019), los arts. 42 a 46 de la Ley 2079 de 2021, lo que derogó el Código General del
  Proceso, la Ley 428 de 1998 (derogada) y el Decreto 1060 de 2009. Quedó en `docs/24` §1.3 bis y §8.
- **El hallazgo que corrige a IDIKY:** la **C-738 de 2002** (fundamento 14) dice que en vivienda, para las decisiones no
  económicas, **el quórum y la mayoría se cuentan en unidades**, no en coeficientes, y que el reglamento puede subirlos
  hasta el 70 %. RN-28 y RN-211 decían «el quórum sigue siendo por coeficiente»: aviso a Mary para revisarlas.
- **Otros:** los residentes no propietarios tienen derecho a pedir y a ser oídos (C-318); la lista de morosos circula solo
  dentro de la copropiedad (C-328 de 2019); el Decreto 768 de 2025 no reforma la Ley 675 (es de convivencia y policía,
  visto solo en fuentes no oficiales).
- **Sigue sin leer:** el Decreto 1077 de 2015, el texto oficial del Decreto 768, la orientación contable directa, las
  normas tributarias y de dónde se toma el interés bancario corriente.

### 2026-12-02 · Daniel + IA · El marco legal, citado: íconos de información y revisión periódica (T-182)

- **Por qué:** Daniel pidió no quedarse con el resumen: un marco claro y citado, íconos de información que citen la norma
  en cada configuración, y una revisión al menos dos veces por semestre.
- **Qué se hizo:** se leyó el texto de la Ley 675 con sus notas de vigencia y la parte resolutiva de la C-522 de 2002;
  `docs/24` quedó con citas literales, la lista de normas que faltan por consultar (§8), el catálogo de los íconos (§9) y
  la revisión periódica (§10). La convención de los íconos, en `docs/08`. Una tarea programada hace la revisión en
  febrero, mayo, agosto y noviembre.
- **Hallazgos que corrigen lo de antes:** el art. 25 fue modificado por la Ley 2079 de 2021 («salvo en los casos en que
  se exija votación nominal»); en edificio mixto la Corte exige distinguir al votar, no es elección de la administración
  (aviso a Mary por RN-211); el fondo de imprevistos del 1 % (art. 35) también debe configurarse; la exención del ascensor
  se extiende a otros edificios si su reglamento lo dice.
- **Reformas:** tres proyectos en trámite en el Congreso; ninguno aprobado.

### 2026-12-02 · Daniel + IA · Coeficientes, módulos de contribución y voto: la base para configurar el edificio (T-182)

- **Por qué:** al planear las asambleas, Daniel señaló que el voto por unidad o por coeficiente depende de cada edificio y
  pidió revisar la norma, incluidos los módulos de contribución y su efecto en votaciones y pagos.
- **Qué se hizo:** [`docs/24`](./24-coeficientes-modulos-y-voto.md), con lo que dice la Ley 675 (arts. 25 a 31, 37, 45 y 46)
  y la sentencia C-522 de 2002, cómo impacta, qué tiene IDIKY y qué debería configurar la administración. **Sin reglas
  nuevas ni código.**
- **Lo principal:** la administración **no escoge libremente** el voto: en vivienda, lo no económico es por unidad; en
  comercial, por coeficiente; solo el mixto se configura. Los **módulos de contribución** aplican solo en comercial o
  mixto y reparten gastos por sector; no cambian el voto. Ni los módulos ni la exención del ascensor existen todavía en
  IDIKY.
- **No confirmado:** el texto literal de la parte resolutiva de la sentencia y las definiciones del artículo 3. Tres
  puntos quedan para el abogado.
- **Qué sigue:** las siete preguntas del §5 (Daniel, Mary, Jeimy y el abogado).

### 2026-12-02 · Daniel + IA · BLOKY sin códigos en pantalla y pendientes sueltos (T-181)

- **Qué se hizo** (`Bloky-Idiky`, `develop` `8515e19`; BLOKY Dev `d27e075.bloky-8515e19`): sin códigos internos en lo que
  lee una persona (17 textos de BLOKY y 11 mensajes del middleware); los días y el horario del empleado del hogar en la
  ficha de la unidad; el botón «Cerrar el mapa» en su lugar (visto en BLOKY Dev).
- **Nombres por dentro (decisión 26):** sin cambiar nada, quedó el inventario y la propuesta en tres pasos en la página
  de avisos de Justo, para acordar la fecha con él.
- **Datos de prueba en Edificio Cocora (M4):** no se cargaron: la copropiedad no tiene estructura ni unidades y el
  archivo se niega sin ellas.
- **Contratos de Torres del Parque y Cocora en BOB Dev:** creados el 2026-12-02 con lo que confirmó Daniel: «Hasta 150
  unidades» por 12 meses y «5 reuniones al mes» mes a mes, vigentes desde ese día. Era la causa de que a Mary no le
  aparecieran servicios (incidencia 9 de sus pruebas).

### 2026-12-02 · Daniel · El pase sin app se revisa: con celular y por WhatsApp (T-180)

- **Por qué:** al ver que RN-409 deja personas sin celular en el directorio, Daniel lo revisó desde el negocio: el
  celular es el contacto para más adelante y un posible usuario.
- **Qué definió** (detalle en T-180, `docs/11`): celular al invitar; WhatsApp con enlace a la página de IDIKY; la página
  pide el documento antes de mostrar el QR y ofrece descargar la app; anular y volver a crear si hubo error; servicio
  oficial de WhatsApp en producción (Evolution solo en desarrollo). **No se construyó nada:** falta cerrar con Mary qué
  pasa cuando no se tiene el celular del visitante, y la página web de IDIKY todavía no existe.
- **Qué queda de T-179:** sigue en BLOKY Dev sin uso (ALICE no lo tiene). Se le avisó a Justo que espere con esa pantalla.

### 2026-12-02 · Daniel + IA · El pase QR sin app de la visita ocasional (T-179, RN-409)

- **Qué se decidió** (Daniel): el QR vale **un día y una entrada**; las entradas sin app se cuentan **por documento en
  toda la copropiedad**; al llegar a **10 no se genera** el QR y hay que invitar a la persona con su celular.
- **Qué se hizo** (`Bloky-Idiky`, `develop` `69cbcc1`; BLOKY Dev `7e62c67.bloky-69cbcc1`; migración de copropiedad 035):
  invitar con nombre y documento, la persona sin celular en el directorio (`altaDeVisita`), el QR firmado, el conteo, y
  la portería con el veredicto `pase_usado`.
- **Comprobado:** pruebas del middleware en verde, con un caso nuevo (la regla, la firma del QR y su vencimiento, el alta
  sin celular); la migración corrió en Dev. **No se probó de punta a punta:** nadie invitó ni entró con un QR real; ALICE
  aún no lo tiene.
- **Para tener presente:** es la primera vez que el directorio guarda personas **sin celular** (ajusta RN-367 y el punto
  4 de RN-482 para la visita ocasional). La maqueta de Mary difiere en dos cosas (aviso en su página).
- **Qué sigue:** ALICE (aviso a Justo). De las decisiones de Mary solo queda la 26, los nombres por dentro.

### 2026-12-02 · Daniel · El apoderado puede ser residente o no (decisión 27 de Mary, aceptada; RN-365)

- **Qué se decidió:** Daniel aceptó la decisión 27 de Mary. RN-365 ya no limita el apoderado a residentes de la misma
  copropiedad: vale el externo (RN-30) y el de otra copropiedad (RN-217). Sin código: depende de las asambleas (T-106).
- **Sigue abierto con Mary:** si el voto pesa por coeficiente o por unidad.

### 2026-12-02 · Daniel + IA · Varios propietarios, cuenta el primer voto: regla escrita, sin código (T-178, RN-408)

- **Qué se hizo:** la decisión 28 de Mary quedó como RN-408 en `docs/05`, atada a RN-308 y RN-365. **No se escribió
  código:** el middleware no tiene votaciones ni asambleas (T-106), y una función sin nadie que la llame no prueba nada.
- **Qué sigue:** se construye con las asambleas. De las decisiones de Mary quedan tres que esperan a Daniel: el apoderado
  residente o no (27, cambia RN-365), el pase QR sin app (22, faltan duración y conteo) y los nombres por dentro (26, hay
  que coordinarla con Justo).

### 2026-12-02 · Daniel + IA · El comunicado dirigido a una torre o a un piso (T-177, RN-407)

- **Por qué:** la casilla de dúplex que Mary definió para los avisos «por piso» no tenía dónde ir: los comunicados iban
  siempre a toda la copropiedad. Daniel pidió incluirlo y aprobó la propuesta.
- **Qué se hizo** (`Bloky-Idiky`, `develop` `39c057c`; BLOKY Dev `28d898f.bloky-39c057c`; migración de copropiedad 034): el
  destino del comunicado en el middleware (torre, piso, incluir dúplex), el filtro de la cartelera de la app, y en BLOKY
  el campo «Para» con la casilla y la etiqueta de a quién fue y cuántas unidades alcanzó.
- **Probado en BLOKY Dev** («Pruebas IDIKY»): un comunicado a Interior 1, piso 5, salió como «Solo Interior 1 · piso 5 · 4
  unidades»; se anuló al terminar. Pruebas del middleware en verde, con un caso nuevo. **No se probó** lo que ve un
  residente en ALICE, ni con un dúplex real (la copropiedad de pruebas no tiene ninguno; lo cubre la prueba automática).
- **Qué sigue:** que Mary confirme tres decisiones de Daniel (aviso en su página) y lo lleve a la maqueta.

### 2026-12-02 · Daniel + IA · La Inmobiliaria en asambleas y en la portería (T-176, RN-406); el comunicado a un piso queda por definir (T-177)

- **Qué se hizo** (`Bloky-Idiky`, `develop` `5f39c17`; BLOKY Dev `f2947ff.bloky-5f39c17`; migración común 027): la
  Inmobiliaria ve la asamblea (permiso); con la unidad ocupada, la Inmobiliaria y el Operador entran como visitantes y,
  desocupada, con su pase (decisiones 23 y 25 de Mary).
- **Comprobado:** pruebas del middleware en verde, con un caso nuevo; el permiso quedó en la base de Dev. **No se probó
  de punta a punta** por la app.
- **Lectura que se hizo de «arrendada o alquilada»:** ocupada = arrendatario vigente o visitante de varios días vigente.
  Si el propietario vive en la unidad y tiene inmobiliaria, hoy cuenta como desocupada.
- **El aviso por piso no existe:** la casilla de dúplex que Mary definió no tenía dónde ir; los comunicados van a toda la
  copropiedad. Daniel pidió incluirlo: queda como T-177, por definir.

### 2026-12-02 · Daniel + IA · El empleado del hogar (T-175, RN-405)

- **Qué se hizo** (`Bloky-Idiky`, `develop` `41d3fe6`; BLOKY Dev `46a3955.bloky-41d3fe6`; migración común 026 y de
  copropiedad 033): el rol `empleado_hogar` de la unidad, como lo definió Mary en su decisión 20. Lo crean el propietario o
  el arrendatario con fechas opcionales, días de la semana y franja de horas; lo inactiva o le cambia el horario quien lo
  creó o el propietario; la portería y el pase respetan fechas, días y horas; en la app ve paquetes, cartelera y teléfonos.
- **Comprobado:** pruebas del middleware en verde, con un caso nuevo; en la base de Dev quedaron el rol y sus tres
  permisos, y corrió la migración 033. **No se probó de punta a punta**: ALICE aún no tiene la pantalla y no se crean
  personas con celulares reales.
- **Lo que no se hizo:** «pedir ayuda a la portería» (está en la tabla de Mary, pero es una función que el middleware no
  tiene); que BLOKY muestre los días y el horario del empleado en la ficha de la unidad (hoy muestra su nombre y su marca).
- **Qué sigue:** ALICE (aviso a Justo, contrato en `docs/20` §5).

### 2026-12-02 · Daniel + IA · Con arriendo vigente manda el arrendatario (T-174, RN-404)

- **Por qué:** Mary respondió la propuesta de Justo en su tabla (decisiones 20 a 28, aviso M6 de Daniel). Se empezó por
  el arriendo (decisión 21) y, con él, el visitante de varios días (decisión 24).
- **Qué se hizo** (`Bloky-Idiky`, `develop` `1629290`; BLOKY Dev `ca5aac8.bloky-1629290`; migración de copropiedad 032):
  con un arrendatario vigente, el propietario y el familiar que él creó no crean, no ven ni retiran visitantes
  (`403 arriendo_vigente`; la lista de la unidad llega sin ellos). La marca del visitante sale de sus fechas y no se cambia
  a mano, ni en ALICE ni en BLOKY (en Unidades se muestra como texto).
- **Comprobado:** pruebas del middleware en verde, con un caso nuevo; la migración 032 corrió en Dev. **No se probó de
  punta a punta** con un propietario y un arrendatario reales por ALICE.
- **Por definir (no se inventó):** los visitantes que el propietario creó antes de arrendar siguen vigentes y él ya no
  los ve; la Inmobiliaria y el Operador siguen pudiendo crear visitantes de varios días.
- **Qué sigue:** ALICE (aviso a Justo). De las decisiones de Mary faltan: empleado del hogar (20), pase QR (22),
  inmobiliaria en asambleas (23) y en portería (25), nombres por dentro (26), apoderado (27, contradice RN-365), varios
  propietarios (28) y la casilla de dúplex en los avisos por piso.

### 2026-12-01 · Daniel + IA · Todos los familiares invitan, en el middleware (T-173, RN-489)

- **Qué se hizo** (`Bloky-Idiky`, `develop` `da1f41c`; BLOKY Dev `9778473.bloky-da1f41c`; migración común 025): el Familiar
  o acompañante pasa de solo ver los visitantes a **crearlos y retirar los suyos**. Quien en la unidad es solo familiar
  invita si es **mayor de edad** (fecha de nacimiento de su perfil) y por **un día**; retira solo lo que él creó. Reemplaza
  esa parte de RN-399 (decisión 18). Sin facultad por persona: lo da el rol.
- **Comprobado:** pruebas del middleware en verde, con un caso nuevo; en la base de Dev el familiar quedó con
  `visitantes: ver, crear, eliminar`. **No se probó de punta a punta** con un familiar real entrando por ALICE: en Dev no
  hay uno de pruebas y no se crean personas con celulares reales.
- **Qué sigue:** que ALICE le muestre «Invitar» al familiar (aviso a Justo, contrato en `docs/20` §5).

### 2026-12-01 · Mary + Daniel · Respondida la propuesta de Justo (facultades, arriendo, pase QR, empleado)

- **Qué se decidió** (detalle en `docs/avisos/propuesta-justo-facultades-y-visitantes.md`): con arriendo vigente opera el
  arrendatario; **invitan todos los familiares** mayores de edad, sin facultad por persona (decisión 19 de Mary, RN-489);
  **se acepta el pase QR sin app** para la visita ocasional, con nombre y documento, y a las **10 entradas** se le pide
  cuenta de ALICE; el **empleado del hogar** es perfil aparte.
- **Qué sigue:** nada de esto está en el middleware ni en BLOKY (siguen RN-367, RN-371 y RN-399). Mary lleva a su tabla el
  empleado del hogar, el arriendo y el pase QR; al construir hay que definir la duración del QR, cómo se cuentan las 10
  entradas y qué ve el propietario de su unidad arrendada.

### 2026-12-01 · Daniel + IA · BOB 0.6.3 desplegado (T-171)

- **Qué se hizo:** BOB **0.6.3** (`main` `52c8b9d`, etiqueta `v0.6.3`; BOB Dev `66eab4d.gestion-52c8b9d`). Solo cambia un
  texto del panel de administración: en la ficha de la copropiedad, «Contratos y trámites» ahora dice que **los servicios
  se agregan dentro del contrato** y el enlace se llama «+ Nuevo contrato». Mary los buscaba en la ficha (pruebas del
  2026-11-30). Sin cambios de modelo: 58 tablas, igual que antes, y sin errores al arrancar. Visto en BOB Dev.
- **Lo que se encontró al revisar sus dos reportes de BOB:** (1) Torres del Parque y Cocora **no tienen contrato**, y por
  eso BLOKY no les deja programar reuniones; (2) Mary está **dos veces** en el directorio de Dev («Mary Bermudez» y
  «Mary», con el mismo correo y documentos distintos), y por eso no pudo ponerle a uno el celular del otro.
- **Qué sigue:** crearles contrato a esas dos copropiedades y que Daniel diga qué hacer con el segundo registro de Mary.

### 2026-12-01 · Daniel + IA · Los dúplex: una unidad en varios pisos (T-172, RN-403)

- **Por qué:** Mary reportó un caso que no estaba previsto: apartamentos dúplex, que ocupan dos o más pisos, en pisos
  donde también hay apartamentos normales. BLOKY armaba las unidades piso por piso y no había cómo decirlo. Daniel
  definió: es una sola unidad; su entrada principal manda; los otros pisos son **información adicional**, sin efecto
  contable, que deben entender la administración y los propietarios.
- **Qué se hizo** (`Bloky-Idiky`, `develop` `c14b0bb`; BLOKY Dev `4429eef.bloky-c14b0bb`; migración de copropiedad 031):
  la regla RN-403 en el middleware (dúplex por piso en la estructura; `otrosPisos` y `otraEntrada` en la unidad;
  `PUT …/unidades/:uid/pisos`), con pruebas; en BLOKY, el contador «De esos, dúplex» en Construye, la marca en la tabla
  de Unidades y el editor de pisos en la ficha; y el dato para ALICE en «mis unidades» (`docs/20` §5).
- **Probado en BLOKY Dev** («Pruebas IDIKY», y devuelto a como estaba): una unidad como dúplex con segunda entrada, las
  validaciones (pisos seguidos, que existan, entrada dentro de sus pisos) y el guardado de la torre con dúplex.
- **Qué sigue:** que Justo lo muestre en ALICE y Mary en la maqueta (avisos en sus páginas). Las unidades que ya existen
  no cambian solas: se marcan en su ficha.

### 2026-12-01 · Daniel + IA · Las pruebas de Mary en BLOKY, primera tanda (T-171, RN-402)

- **Qué se hizo** (`Bloky-Idiky`, `develop` `61c4182`; BLOKY Dev `751576f.bloky-61c4182`), una por una y vistas en el
  navegador en «Pruebas IDIKY»: (1) el resumen del horario del colaborador muestra las **horas de cada día** —mostraba la
  hora de entrada y se leía como horas trabajadas—; (2) en el panel del colaborador, celular y documento se reparten el
  ancho y el personaje es más pequeño; (3) las capas del mapa quedan encerradas en el mapa (`isolation`) y no tapan la
  ventana Construye; (4) en Construye, un selector «Los N pisos iguales / Solo piso N» deja cambiar un solo piso; (5) en
  Ubicación, con la ubicación guardada el pin queda clavado y se mueve solo con «Mover el pin»; (6) **RN-402**: «Otro
  cargo» lleva el nombre del oficio (`cargoNombre`, hasta 40 letras; sigue sin rol).
  (7) los **comunicados van hasta 1000 letras** en vez de 5000 (RN-374; `develop` `fd3c50d`); los ya publicados más
  largos se siguen viendo, pero al corregirlos hay que acortarlos.
  (8) en Construye, al tocar un piso hay **«+ Crear aquí: recepción, gimnasio, cuarto técnico…»**: el espacio nace dentro
  del edificio y en ese piso (RN-246; antes había que arrastrarlo desde la pestaña «Espacios»; `develop` `d1f5538`).
- **Qué sigue** (T-171): varias zonas por piso, calendario
  con avisos, y en BOB los servicios del edificio y el celular repetido. Mary respondió la propuesta de Justo (de acuerdo
  con los casos A a E) y Daniel completó: invitan **todos** los familiares y el umbral es de **10 entradas**; falta que
  Daniel aclare el pase QR sin app antes de registrarlo como regla.

### 2026-12-01 · Daniel + IA · Rangos nuevos para Mary (T-55)

- **Qué se hizo:** Mary pidió números porque los suyos se agotaron (RN-239, CU-R-49, CU-A-39, T-59) y tiene 39 reglas
  con número provisional (PN-01 … PN-39). Se le asignaron **RN-450 … RN-519**, **CU-R-50 … CU-R-79**,
  **CU-A-50 … CU-A-79** y **T-200 … T-239** (`docs/11` §0). Se comprobó que ninguno está usado en `idiky`,
  `Bloky-Idiky`, `BOB-Idiky` ni `App-Idiky`. Aviso para ella en `docs/avisos/mary.md`.
- **Qué sigue:** Mary renumera PN-01 … PN-39 → RN-450 … RN-488 en su rama (documentos y maqueta) y deja la tabla
  «PN → RN»; con eso arranca el chat entre residentes. Integración sigue en RN-400 … RN-449 y T-160 … T-199.

### 2026-11-28 · Justo + IA (Cursor) · Propuesta unificada: facultades, arriendo, pase QR y empleado (pendiente Mary/Daniel)

Paquete abierto para discutir (avisos `mary.md` §7.5–7.8, `daniel.md` J1–J4). Texto con historias A–E (Juan/Andrés/Rosa/
María/Laura) y orden a los agentes de **contar las historias**, no solo un resumen:
[`avisos/propuesta-justo-facultades-y-visitantes.md`](./avisos/propuesta-justo-facultades-y-visitantes.md). Incluye:
facultades al familiar; arriendo → manda el arrendatario; pase QR sin app para visita única (Caso E); ¿perfil Empleado
aparte? Choca con decisión 10/12/18, RN-367/371/399. **No se construye** hasta que Mary y Daniel respondan.

### 2026-11-28 · Justo + IA (Cursor) · Propuesta de pase QR sin app (choca con RN-367/371)

Justo propone, para visitas cortas, un pase en imagen/QR compartible (datos básicos, sin cuenta ALICE). **Contradice**
RN-367, RN-371 y la decisión 12 de Mary (visitante con app; pase rotativo; no reenviar foto). Anotado para reabrir con
Mary y Daniel: [`mary.md`](./avisos/mary.md) §7.6, [`daniel.md`](./avisos/daniel.md) J2, [`justo.md`](./avisos/justo.md) §14d.
No se construye encima del contrato vigente.

### 2026-11-28 · Justo + IA (Cursor) · Pregunta abierta: quien trabaja en el apto (limpieza, niñera)

Justo no ve claro, en el diseño de usuarios de la unidad (T-170), dónde quedan las personas que **trabajan en la
propiedad** (limpieza, niñera, etc.). Dejó la pregunta en el arnés para Mary y Daniel: avisos
[`mary.md`](./avisos/mary.md) §7.5, [`daniel.md`](./avisos/daniel.md) J1, [`justo.md`](./avisos/justo.md) §14c y
[`12-levantamiento-pendiente.md`](./12-levantamiento-pendiente.md) §4. Mientras no respondan, ALICE no inventa un perfil
«Trabajador»; la lectura vigente de la tabla sigue siendo Familiar + marca Residente Recurrente (decisión 10).

### 2026-11-28 · Daniel + IA (Claude) · Middleware y BLOKY · La Inmobiliaria y el Operador de una unidad (T-170, RN-401)

Tercera entrega de la tabla de Mary.

- **Diseño:** son una residencia más de la unidad, con rol `inmobiliaria` u `operador`. Por eso «solo ven las unidades que
  les asignan» sale solo: los permisos de ALICE ya se calculan unidad por unidad.
- **Middleware** (Bloky-Idiky `develop` `90afe66`, BLOKY Dev `cd044ec.bloky-90afe66`; migración común 024, de copropiedad
  030): `POST …/encargados`, solo el propietario; sin marca; no cuentan como personas de la unidad; permisos de la §4 bis.
  Retirar o bloquear a un visitante pasa al módulo Visitantes.
- **BLOKY:** en la ficha de la unidad salen aparte, en «Inmobiliaria y operador».

**Verificado:** `npm run probar` («Todo paso», una prueba nueva), builds; leído en Dev: permisos, regla de roles de la unidad
y cero arrendatarios activos con «operación completa».
**No verificado:** crear uno en Dev (haría falta entrar como un propietario real); la pantalla en el navegador; ALICE.
**Falta de T-170:** retirar «Arrendatario · operación completa» (con Justo); el resto de la matriz §4 bis; quién inactiva al
familiar. Cuatro preguntas a Mary (avisos §7). **BOB 0.6.2 desplegado** el mismo día (`faaed1c.gestion-b0a67e1`), con los
nombres de la tabla en la ficha de verificación.

### 2026-11-28 · Daniel + IA (Claude) · Middleware y BLOKY · La marca de residencia (T-170, RN-400)

Segunda entrega de la tabla de Mary: la marca de residencia como dato de cada persona en la unidad.

- **Middleware** (Bloky-Idiky `develop` `979d760`, BLOKY Dev `5e82f55.bloky-979d760`; migración de copropiedad 029):
  columna `residencia.marca`; qué admite cada rol y con qué nace (`dominio/reglas.ts`); ALICE la manda al crear y la cambia
  (`PUT …/residencias/:rid/marca`); solo el propietario deja a un visitante como Residente Temporal.
- **BLOKY:** en la ficha de la unidad, cada persona muestra su marca y la Administración la cambia.
- **Rango nuevo de reglas:** RN-400 … RN-449 (el anterior se agotó en RN-399).

**Verificado:** `npm run probar` («Todo paso», dos pruebas nuevas), build de BLOKY y del middleware; en «Pruebas IDIKY» por
la API: marcas que el rol no admite 422, cambio válido 200 y visible en la lista de unidades; se dejó como estaba.
**No verificado:** las rutas de ALICE con una persona real; la pantalla en el navegador.
**Falta de T-170:** unidades de la Inmobiliaria y el Operador; el resto de la matriz §4 bis; quién inactiva al familiar;
desplegar BOB; ALICE. Tres preguntas a Mary en su página de avisos (§7).

### 2026-11-28 · Daniel + IA (Claude) · Middleware, BLOKY y BOB · La tabla de roles de Mary, primera parte (T-170, RN-399)

Daniel aprobó llevar la tabla de Mary (`docs/recursos/roles-de-alice.md`, aviso M1) a BOB y al middleware.

- **Catálogo** (migración común 023): `conviviente` se retira y nace `familiar` (Familiar o acompañante); Seguridad →
  Portería, Secretaría → Auxiliar Administrativo, Invitado → Visitante, «Arrendatario · solo vivir» → Arrendatario; nuevos
  Piscinero, Inmobiliaria y Operador.
- **Matriz:** el familiar o acompañante solo ve (no reserva, no radica PQRS, no crea visitantes: decisión 18); el
  Arrendatario gestiona Mi unidad; el Piscinero ve reservas y cartelera.
- **Residencias** (migración de copropiedad 028): el rol `conviviente` pasa a `familiar`.
- **Reemplaza RN-398 y T-169** (del 26: «al conviviente se le dice Residente»): «Residente» es una marca, no un usuario.

Bloky-Idiky `develop` `ab973aa`; BLOKY Dev `c75876c.bloky-ab973aa`; BOB-Idiky `develop` `183bbda`, sin desplegar.

**Verificado:** `npm run probar` («Todo paso»), build de BLOKY, del middleware y del panel de BOB; leído en la base de Dev
el catálogo, la fila del familiar y que no queda ninguna residencia con el rol viejo.
**No verificado:** las pantallas en el navegador; ALICE (le cambia el contrato de «Mi unidad»: aviso 14 a Justo).
**Falta (segunda parte):** la marca de residencia; unidades de la Inmobiliaria y el Operador; el resto de la matriz §4 bis;
quién inactiva al familiar. **El rango RN-350…399 se agotó**: hace falta uno nuevo. Dos preguntas a Mary en su página de
avisos (§7).

### 2026-12-02 · Mary + IA (Claude) · Los dúplex y los avisos por piso, en el demo (RN-403, RN-493)

- **Dúplex (RN-403 de Daniel):** `Unidad.otrosPisos` y `otraEntrada`; el número sigue siendo el del piso de entrada.
  En el demo, el **501 de la Torre 2** sube al piso 6. Se ve en Unidades («Dúplex · también piso 6») y en «Mi unidad»;
  la administración lo corrige en la ficha (`features/admin/PisosDeUnidad.tsx`).
- **RN-493 — Avisos por torre o por piso:** «Para quién» en Comunicados; al piso, la casilla «Incluir los dúplex que
  también ocupan este piso», marcada. Cada propietario ve en su cartelera solo lo que le llega. Semilla v58.
- 175 pruebas pasan.

### 2026-12-02 · Mary + IA (Claude) · La consola del administrador en el celular

- **Botón «Menú»** (`componentes/LayoutAdmin.tsx`): en el celular y la tableta, el menú muestra todas las secciones
  en una rejilla (antes, una fila que escondía la mayoría) y se cierra al escoger una. En el escritorio no cambia.
- **Ajustes de la cartera plegados** (`features/admin/CarteraPage.tsx`): interés, cuota automática, vencimiento,
  recordatorios, pronto pago y acuerdos en «Ajustes de la cartera»; en el celular empiezan cerrados.
- **Tablas como tarjetas** en toda la consola: `LayoutAdmin` le pone a cada celda el nombre de su columna; el
  calendario de reservas se queda como cuadrícula deslizable (`data-sin-apilar`).
- El selector de edificio de arriba ya se lee. 171 pruebas pasan.

### 2026-12-02 · Mary + IA (Claude) · Las decisiones 20 a 22, en el demo (RN-490 a RN-492)

- **RN-490 — Con arriendo vigente, el propietario no ve ni crea visitantes** (`VisitantesPage`, `PersonasPage`, `InicioPage`,
  `crearRegistroPersona`, `responsablesDeVisita`). Gustavo (propietario de la 301, arrendada a Sandra) lo muestra.
- **RN-491 — Pase QR sin app para la visita ocasional** (`componentes/PaseSinApp.tsx`): «Compartir el pase» manda la imagen
  del QR; la portería lo lee y, desde la entrada 10, le pide la app (`registrarEntrada`, `ValidarVisitantePage`).
- **RN-492 — El empleado del hogar**: categoría y rol nuevos, usuario `empleado_hogar` en la tabla de permisos; queda
  vinculado y con su pase. Perfil del demo: **Rosa Elena Quintero**, empleada interna de la 402. Semilla v57.
- 167 pruebas pasan.

### 2026-12-02 · Mary + IA (Claude) · Respuestas a Daniel: arriendo, pase QR y dúplex (decisiones 21 y 22, aviso M6)

- **Decisión 21:** con arriendo vigente, el propietario no crea ni ve los visitantes de esa unidad.
- **Decisión 22:** la visita ocasional entra con un QR sin app; desde la entrada 10 se le pide ALICE.
- **Dúplex (RN-403):** lleva el número del piso por donde se entra; en los avisos por piso, una casilla «Incluir los
  dúplex que también ocupan este piso», marcada de entrada.
Todo en `docs/recursos/roles-de-alice.*` y en el aviso M6 de `docs/avisos/daniel.md`. La maqueta todavía no tiene las
decisiones 21 y 22.

### 2026-12-02 · Mary + IA (Claude) · El empleado del hogar, en la tabla de roles (decisión 20)

Respuesta a lo que pidió Daniel (propuesta de Justo, caso D): el **empleado del hogar** es un perfil aparte. Lo crean el
propietario o el arrendatario; lo inactiva quien lo creó o el perfil superior; marca **Residente Recurrente**; fechas
opcionales (el interno puede no tener fecha de fin) y días y horario que fija quien lo crea. En la app ve su pase, los
paquetes por recoger, pedir ayuda a la portería, los teléfonos útiles y la cartelera y el calendario (solo leer).
`docs/recursos/roles-de-alice.md` (decisión 20 y su tabla) y el Excel. **Faltan** de lo que pidió Daniel: con arriendo
vigente, qué hace el propietario con los visitantes; el pase QR sin app; y las dos preguntas de los dúplex.

### 2026-12-01 · Mary + IA (Claude) · Sin códigos internos en pantalla

Se quitaron los códigos de regla y de caso de uso («(RN-60)», «(CU-A-18)»…) de **59 textos que se ven** en la consola,
la portería y la app —incluidos los mensajes de error—, con una herramienta que lee el código y deja intactos los
comentarios. Queda como convención (`08-convenciones.md` §6 bis). 165 pruebas pasan.

### 2026-12-01 · Mary · Se retira el chat entre residentes

Mary: *«no quiero el chat… son incontrolables»*. El chat entre residentes, que había entrado a la primera versión el 2026-11-23
(`docs/12` §2), **no se construye**. Actualizados `docs/12`, `docs/22`, el tablero y su página de avisos.

### 2026-12-01 · Mary + IA (Claude) · Todos los familiares invitan (RN-489, decisión 19)

Mary confirmó lo que anotó Daniel: está de acuerdo con los casos A a E de la propuesta de Justo y **todos los familiares
invitan**. Reemplaza la decisión 18. El familiar o acompañante mayor de edad crea visitas de un día desde «Visitantes»
(`features/residente/VisitantesPage.tsx`); las retiran quien las creó, el propietario o el arrendatario
(`datos/selectores.ts`). Tabla de roles y Excel actualizados (`docs/recursos/roles-de-alice.*`). **Pendiente:** el pase
QR sin app y el umbral de 10 entradas, cuando Daniel lo aclare.

### 2026-12-01 · Mary + IA (Claude) · Renumeración: PN-01 … PN-39 → RN-450 … RN-488 (T-55)

Daniel le asignó a Mary **RN-450 … RN-519**, **CU-R-50 … CU-R-79**, **CU-A-50 … CU-A-79** y **T-200 … T-239**.
Las 39 reglas con número provisional se renumeraron en orden, el mismo día, en los documentos, el código y las
pruebas de la maqueta (`apps/pwa`): **PN-NN es RN-(449 + NN)**. Libres: RN-489 … RN-519.

**Para Daniel y Justo:** el código de BLOKY y de ALICE que cite una PN (por ejemplo, la migración de PQRS cita
PN-06, PN-15 y PN-22) se lee con esta tabla.

| Antes | Ahora | Regla |
|---|---|---|
| PN-01 | RN-450 | Descuento por pronto pago |
| PN-02 | RN-451 | Pago programado |
| PN-03 | RN-452 | Cuentas claras |
| PN-04 | RN-453 | Documentos del edificio |
| PN-05 | RN-454 | Encuestas |
| PN-06 | RN-455 | Daño con foto |
| PN-07 | RN-456 | Calendario del edificio |
| PN-08 | RN-457 | Clasificados |
| PN-09 | RN-458 | Pedir ayuda |
| PN-10 | RN-459 | Trasteos |
| PN-11 | RN-460 | Obras en el apartamento |
| PN-12 | RN-461 | QR del visitante |
| PN-13 | RN-462 | Depósito del trasteo |
| PN-14 | RN-463 | Certificado de pagos del año |
| PN-15 | RN-464 | Calificar la atención |
| PN-16 | RN-465 | Por dónde y de qué me avisan |
| PN-17 | RN-466 | Objetos perdidos |
| PN-18 | RN-467 | Todas mis propiedades |
| PN-19 | RN-468 | Acuerdos de pago |
| PN-20 | RN-469 | Lo que decide sobre la unidad lo hacen el propietario y el arrendatari |
| PN-21 | RN-470 | Parqueadero de visitantes |
| PN-22 | RN-471 | PQRS por vencer |
| PN-23 | RN-472 | Elecciones en la asamblea |
| PN-24 | RN-473 | Antes de la asamblea |
| PN-25 | RN-474 | Entrada con QR a la asamblea presencial |
| PN-26 | RN-475 | Calendario legal de la asamblea ordinaria |
| PN-27 | RN-476 | Recordatorios de la asamblea |
| PN-28 | RN-477 | Los elegidos y los cargos del edificio |
| PN-29 | RN-478 | Qué ve y qué hace cada usuario |
| PN-30 | RN-479 | Votar en la asamblea |
| PN-31 | RN-480 | Dar poder con un toque |
| PN-32 | RN-481 | Las novedades del personal |
| PN-33 | RN-482 | La maqueta se alinea con BLOKY en los visitantes y los datos de las pe |
| PN-34 | RN-483 | El celular se registra con su país |
| PN-35 | RN-484 | Los trabajadores de una obra entran y salen por la portería |
| PN-36 | RN-485 | Al entregar un paquete se escoge quién se lo lleva |
| PN-37 | RN-486 | La pantalla para proyectar la asamblea |
| PN-38 | RN-487 | El objeto perdido se entrega a quien lo reclama en persona |
| PN-39 | RN-488 | Residentes de la portería: quién es, su marca, su carro y su mascota |

### 2026-12-01 · Mary + IA (Claude) · La app del residente, revisada en el celular

Se recorrieron las 30 pantallas de ALICE (maqueta) como Maria Camila, a 390 px de ancho.

- **Corregido:** el campo «Hasta» del estado de cuenta se salía de la pantalla (`.fila-campos` con
  `minmax(0, 1fr)` en `estilos/base.css`), y la asamblea le mostraba al propietario un código interno, «(RN-92)».
- **«Ahora se vota»** (`features/residente/AsambleaDetallePage.tsx`): el punto con la votación abierta va justo
  después de registrar la llegada, con la votación completa; en el orden del día, ese punto remite allá.
- **La explicación legal, plegada**: cada punto dice en una línea con qué se aprueba y cómo se cuenta; los
  artículos de la ley, en «¿Por qué?».
- **Lo que se toca mide al menos 40 px** en el celular (botones pequeños, filtros, «Ver…» de cada sección).
- **Dar poder desde el inicio**: «Vive contigo» o «Se lo diste la vez pasada», debajo del nombre.
- 165 pruebas pasan.

### 2026-12-01 · Mary + IA (Claude) · Portería: Residentes y Objetos perdidos (RN-487, RN-488)

- **Corregido:** en «Residentes», quien no era propietario ni arrendatario salía como «Residente temporal»
  (el familiar, por ejemplo). Ahora dice quién es y su marca (`features/porteria/ResidentesPage.tsx`).
- **RN-487:** el objeto perdido se entrega a quien lo reclama en persona: alguien del edificio u otra persona
  con nombre y documento (`componentes/GestionObjetos.tsx`).
- **RN-488:** en «Residentes», el carro y la mascota de cada unidad, y búsqueda por placa; en el celular, el menú
  de la portería muestra las cinco secciones (`componentes/LayoutPorteria.tsx`).
- 163 pruebas pasan.

### 2026-12-01 · Mary + IA (Claude) · Proyectar la asamblea en el salón (RN-486)

- **«Proyectar en el salón»**, en el detalle de la asamblea, abre en otra ventana la pantalla para el video beam
  (`features/admin/ProyectarAsamblea.tsx`, ruta `/proyectar/:asambleaId`): el quórum en vivo con la marca del
  mínimo, la votación de lo último que pasó (cuántos han votado o, al cerrar, el resultado y si se aprobó o
  quiénes quedaron elegidos) y el orden del día. Mientras se vota no se ve cómo va cada opción.
- **Se actualiza sola**: `estado/DatosContext.tsx` toma los cambios que otra ventana del demo guarda.
- 160 pruebas pasan.

### 2026-12-01 · Mary + IA (Claude) · La portería del demo, mejorada (RN-484, RN-485)

Mary acordó con Jeimy que la pantalla de portería le toca a ella. Se mejoró la del demo:

1. **El turno, en el orden en que se usa** (`features/porteria/TurnoPage.tsx`, `GestionTurno.tsx`): arriba
   «Llegó un visitante» y «Llegó un paquete», con lo pendiente adentro del botón, y la placa; luego quién está
   adentro, lo de hoy, lo sin entregar y las reservas; la minuta y el cierre, al final.
2. **Los trabajadores de obra entran y salen** (RN-484, `HoyEnElEdificio.tsx`): quedan en «Adentro ahora» y en la minuta.
3. **En el celular**, las tablas de visitantes y correspondencia se vuelven tarjetas (`estilos/base.css`, `.tabla--apilable`).
4. **Al entregar un paquete se escoge quién se lo lleva** (RN-485, `CorrespondenciaPage.tsx`).

No se tocó qué hacer con un visitante sin pase: espera la respuesta de Daniel y Justo a la propuesta de Justo.
157 pruebas pasan.

### 2026-12-01 · Mary + IA (Claude) · Revisión por perfiles y datos de prueba para BLOKY

- **Revisión del demo con cada perfil** (los 20 del acceso del demo, contra `dominio/permisos.ts`): cada pantalla
  muestra, bloquea o deja solo ver según la tabla de Mary. Un solo hallazgo, corregido: al **visitante** le
  aparecía en el inicio el aviso de paquetes en portería (`features/residente/InicioPage.tsx`).
- **Datos de prueba de reservas y PQRS para BLOKY Dev** (`docs/recursos/bloky-datos-de-prueba-reservas-pqrs.sql`):
  los corre Daniel o Justo (aviso M4 en `docs/avisos/daniel.md`).

### 2026-11-27 · Mary + IA (Claude) · El país del celular (RN-483) y el Excel de roles al día

- **El celular se registra con su país**, Colombia por defecto (`componentes/Registro.tsx`, `dominio/reglas.ts`):
  Colombia pide 10 números que empiezan por 3; se guarda con el indicativo («+1 3055551234»). Los textos del
  registro ya no hablan del «código» del visitante sino del pase de su app.
- **El Excel `docs/recursos/roles-de-alice.xlsx` quedó al día**: filas de Consejero, Revisor Fiscal, Visitante
  y Familiar, y una hoja nueva «Decisiones» con las 12 a 18.

153 pruebas pasan.

### 2026-11-27 · Mary + IA (Claude) · La maqueta se alinea con BLOKY (RN-482, RN-477, decisiones 12 a 17)

Mary comparó la maqueta con lo que Daniel mostró de BLOKY y decidió (`docs/recursos/roles-de-alice.md` §2 bis):

- **El visitante entra con su ALICE** y muestra un **pase que cambia cada dos minutos** (RN-367, RN-371). Quien lo
  invita ya no comparte código. En el demo: Juan Sebastian Restrepo, visitante de la 402 (`componentes/MiPase.tsx`).
  La portería lee el pase o, de respaldo, el documento (`features/porteria/ValidarVisitantePage.tsx`).
- **Por días y una franja de horas opcional**, sin días de la semana (RN-392), también para el residente recurrente.
- **Celular obligatorio** para todo adulto (con nombre y documento).
- **Mantenimiento ve toda la bandeja de PQRS** (RN-380), no solo las de daños.
- **Los cargos se cargan a mano** al empezar con una copropiedad, además de salir de la elección (RN-477,
  `cargarCargoManual`).
- **«Residente» es una marca, no un usuario.** **El familiar o acompañante no crea visitantes** (decisión 18):
  solo el propietario y el arrendatario. BLOKY (RN-370) lo debe ajustar; quedó en el aviso M3 de Daniel.

Semilla v56. 152 pruebas pasan.

### 2026-11-27 · Mary + IA (Claude) · Las novedades del personal, desde el celular (RN-481)

Mary escogió la opción A: **la misma minuta del edificio**. Aseo, Mantenimiento y el Piscinero
registran qué pasó o qué hicieron, dónde y una foto, desde la consola o **el celular** (el inicio de su
perfil abre con el formulario). Las novedades entran al turno de portería en que pasaron, y la
administración las ve todas. **Mantenimiento solo ve las PQRS de daños** y puede unir su novedad a una:
quien la radicó ve lo que se hizo y la PQRS pasa a «en gestión». Archivos:
`features/admin/NovedadDelPersonal.tsx`, `registrarNovedadDelPersonal` en `datos/repositorio.ts`;
prueba `novedades-personal.spec.ts`. A Daniel se le dejó el aviso **M2** (RN-309 confirmada, RN-479 a
RN-481) en `avisos/daniel.md`.

### 2026-11-27 · Mary + IA (Claude) · Dar poder con un toque (RN-480)

Para llegar al quórum en las ordinarias: en el inicio de ALICE, al propietario que no ha dado poder ni
llegado le sale «¿No puedes ir a la asamblea?» con un toque para dárselo a quien se lo dio la vez
pasada o a quien vive con él, o a otra persona; respeta el plazo de RN-309. En la consola, antes de la
reunión, se ve cuánto coeficiente viene asegurado con poderes frente al quórum. Archivos:
`componentes/PoderEnUnToque.tsx`, `darPoderEnUnToque` en `datos/repositorio.ts`; prueba
`poder-en-un-toque.spec.ts`.

### 2026-11-27 · Mary + IA (Claude) · El plazo de los poderes (RN-309, confirmada)

Mary preguntó si por norma se puede dar poder el mismo día. La Ley 675 no fija plazo (art. 37): lo dice
el reglamento. Mary **confirmó RN-309 de Daniel** con un parámetro del edificio: hasta verificar el
quórum (por defecto), hasta el día anterior o de 1 a 15 días antes; con la asamblea instalada, nunca.
Vale para dar el poder (app, foto y papel) y para revocarlo. Archivos:
`features/admin/PlazoPoderesTarjeta.tsx`, `motivoFueraDePlazoPoder` en `dominio/reglas.ts`; prueba
`plazo-poderes.spec.ts`. **Para Daniel:** RN-309 ya no está «por confirmar» (T-106). **Para el abogado:**
confirmar que la ley no fija plazo.

### 2026-11-27 · Mary + IA (Claude) · Votar en la asamblea: la unidad presente, desde el celular o en la sala (RN-479)

El propietario ya votaba desde la app, pero **la app dejaba votar a cualquiera aunque no estuviera en la
asistencia**. Mary: *«una de las primeras cosas que se hace al iniciar la asamblea es verificar el
quórum»*; ahora la app sigue ese orden: **vota la unidad que quedó en la asistencia** (por sí o por
su apoderado); quien llega tarde registra su llegada y vota. **Quien no tiene celular vota en la
sala** y la administración registra su voto («Votos en la sala», con las unidades presentes que faltan).
Archivos: `features/admin/VotoEnSala.tsx`, `registrarVotoEnSala` en `datos/repositorio.ts`,
`motivoNoVotaSinAsistencia` en `dominio/reglas.ts`; prueba `voto-en-sala.spec.ts` (se ajustó
`configuracion-asamblea.spec.ts`, que votaba sin registrar la llegada).

### 2026-11-27 · Mary + IA (Claude) · Aviso a Daniel: la tabla de roles, a BOB y al middleware

Mary pidió que a Daniel se lo muestren apenas entre: quedó como aviso **M1** en
[`avisos/daniel.md`](./avisos/daniel.md) (sección nueva «De Mary») y el `CLAUDE.md` (§2, paso 0c) ahora
dice que a Daniel se le muestran los avisos de Mary **en toda sesión**, no solo cuando la tarea toca la
cadena o ALICE.

### 2026-11-26 · Mary + IA (Claude) · La tabla de roles y permisos, en la maqueta (RN-478)

La tabla obligatoria de Mary quedó en `apps/pwa/src/dominio/permisos.ts` (18 usuarios × 20 módulos,
con una prueba que la compara con `recursos/roles-de-alice.md`). La consola y ALICE **muestran a cada
perfil solo lo suyo**; en la consola, lo que solo puede ver sale con «puedes ver, no cambiar». Perfiles
nuevos en el demo (semilla 54): Delegada, Presidenta del consejo, Consejero, Auxiliar, Contador,
Revisora Fiscal, Piscinero, Aseo, Mantenimiento, Inmobiliaria Habitar (301 y 502) y Estadías Medellín
(602). El **auxiliar prepara** el paz y salvo y el certificado de pagos y **los aprueba el
administrador** («Te esperan»). El familiar ya no registra visitas. Pruebas: `permisos.spec.ts`, y se
ajustaron tres que esperaban lo que la tabla ahora prohíbe al familiar. **Después (Mary):** el **piscinero solo ve las reservas de la piscina**; el demo tiene ahora la zona
«Piscina» (semilla 55). **Marca de residencia (Mary):** valen sus reglas del 2026-10-02 para propietario, arrendatario y
visitante, y el **visitante frecuente pasa a ser familiar o acompañante, residente recurrente**
(`dominio/reglas.ts`, `CONDICIONES` y `saleConCodigo`; se ajustaron cuatro pruebas de `usuarios.spec.ts`
y una de `reservas.spec.ts` que creaba otra «Piscina»). **Decisión 11 (Mary):** el familiar o acompañante también puede ser
**No Residente**, el que va de visita: tiene la app y no sale en la lista de residentes de portería.

### 2026-11-26 · Mary + IA (Claude) · Roles consolidados con BOB y BLOKY (tabla de roles, decisión 6)

Se comparó la tabla de Mary con el catálogo que siembra el middleware (`Bloky-Idiky`, `develop`,
`apps/bloky-api/src/permisos/inicial.ts`) y Mary decidió (§4 ter): **Portería** (no Seguridad),
**Auxiliar Administrativo** (no Secretaría), se crea **Piscinero**, se agregan **Aseo, Mantenimiento,
Presidente del consejo y Consejero**, **Arrendatario** = «solo vivir», **Inmobiliaria y operador**
reemplaza a «Arrendatario · operación completa», **Familiar o acompañante** y se **elimina
`conviviente`**, **Visitante** (no Invitado) y se **agrega la marca de residencia**. En el Excel y en
la página. **Decisión 7:** quién crea e inactiva a los cinco nuevos (Presidente del consejo y Consejero con el acta y la elección; Aseo y Mantenimiento, el Administrador Copropiedad; Inmobiliaria y operador, el Propietario). **Decisión 8:** **Inmobiliaria** y **Operador** son dos roles distintos y solo ven las unidades que les asignan. Mary **confirmó los permisos** del Presidente del consejo, el Consejero, Aseo y Mantenimiento. En las cuentas claras, la **Inmobiliaria solo ve lo de sus unidades**. Mary confirmó también los de la Inmobiliaria y el Operador: **la tabla de roles y permisos quedó completa y obligatoria**. **Sigue:** aplicarla en la maqueta y que Daniel la lleve a BOB y al middleware. **Para Daniel:**
llevarlo al catálogo de BOB y del middleware (cambia RN-333, RN-366, RN-398).

### 2026-11-26 · Mary + IA (Claude) · Permisos por usuario: propuesta y confirmación (tabla de roles §4 bis)

Se propuso qué ve y hace cada uno de los 12 usuarios en 20 módulos
([`recursos/roles-de-alice.md`](./recursos/roles-de-alice.md) §4 bis), **por confirmar**. Mary ya
respondió tres dudas: el **Familiar o acompañante no reserva zonas comunes ni radica PQRS**, el
**Piscinero no necesita nada más** que lo de la piscina y el **Auxiliar Administrativo solo ve la
cartera** y el **Revisor Fiscal no ve las PQRS** (las pide a la administración si las necesita). El
**Administrador Idiky entra a los datos solo como soporte**: con pase, motivo y rastro (ADR-0034).
El **Auxiliar Administrativo prepara paz y salvos y certificados, y los aprueba el administrador**.
**La tabla de permisos quedó CONFIRMADA y es obligatoria.** **Sigue:** aplicarla en la maqueta y
que Daniel la lleve a la matriz de BOB y al middleware. Cuando
confirme la matriz completa, se aplica en la maqueta (hoy el familiar sí reserva y radica PQRS) y
pasa a Daniel para la matriz de BOB y el middleware (ADR-0034).

### 2026-11-26 · Mary + IA (Claude) · Quién inactiva al familiar o acompañante (tabla de roles, decisión 3)

Mary: al familiar o acompañante **lo inactiva quien lo creó o el perfil superior a ese** (si lo creó
el arrendatario, también el propietario). Quedó en el Excel y en
[`recursos/roles-de-alice.md`](./recursos/roles-de-alice.md). Mary confirmó también lo del Delegado.
**Actualización (decisión 4):** al familiar o acompañante **lo crean el propietario o el arrendatario**. **Decisión 5:** al **Administrador Idiky** el primero se crea al instalar; los demás los crea e inactiva otro Administrador Idiky, nunca él mismo, y siempre queda al menos uno activo. **Para Daniel:** aplicarlo en BOB. **Falta:** qué puede hacer cada usuario.

### 2026-11-26 · Mary + IA (Claude) · «Conviviente» no existe (tabla de roles, decisión 2)

Mary: *«Conviviente no existe en la legislación o en la terminología colombiana».* Quedó como
decisión 2 en [`recursos/roles-de-alice.md`](./recursos/roles-de-alice.md) §2 bis: no se usa en
pantallas, mensajes, documentos ni código nuevo; quien vive en la unidad sin ser propietario ni
arrendatario es **Familiar o acompañante** (o Visitante), con su marca de residencia. Nota en el
glosario (`docs/02`). La maqueta `apps/pwa` no usa la palabra. **Para Daniel:** el identificador
`conviviente` de RN-366/RN-398 (API, matriz de BOB y base de BLOKY) hay que cambiarlo; conciliar con
Mary junto con el resto de la §4.

### 2026-11-26 · Mary + IA (Claude) · La tabla de roles de ALICE, en `docs/recursos/`

Mary entregó la tabla de usuarios de ALICE (`docs/recursos/roles-de-alice.xlsx`, transcrita en
[`recursos/roles-de-alice.md`](./recursos/roles-de-alice.md)): once usuarios, su marca de residencia
(Residente, Residente Temporal, No Residente, Residente Recurrente), quién los crea y quién los
inactiva. **Es obligatoria para todos los repositorios; un cambio se le pregunta a Mary** (quedó en
`CLAUDE.md`, en el índice `docs/README.md` y en `docs/03`). **Para Daniel y Justo:** choca con
RN-366/RN-398 (Residente e Invitado como roles; en la tabla «Residente» es una marca, y los usuarios
de la unidad son Propietario, Arrendatario, Visitante y Familiar o acompañante) — conciliar con
Mary antes de seguir construyendo sobre esos roles (§4 de la página). **Para Mary:** completar quién
crea e inactiva al familiar o acompañante y al Administrador Idiky, y decir si el Delegado sigue (§3). **Actualización:** Mary incluyó al **Delegado** (lo crea y lo cambia el Administrador Idiky desde BOB, por solicitud a `operaciones@idiky.com`; `docs/13` §3), en el Excel y en la página.

### 2026-11-26 · Mary + IA (Claude) · El acta con los elegidos y los cargos del edificio (RN-477)

Al citar una elección se fijan los puestos (consejo y comité: impar de 3 o más; revisor fiscal: 1).
Al cerrar la votación quedan los más votados (plancha: sus integrantes; empate en el último puesto:
lo define el reglamento); los anteriores del mismo cargo terminan y al elegido le llega el aviso.
El elegido acepta o no desde el inicio de ALICE; la administración lo registra por quien es de
afuera. El acta dice **quién quedó elegido** y si aceptó. En *Tu edificio* y en Asambleas se ve
quién está hoy en cada cargo; la semilla (versión 53) trae el consejo y la revisora fiscal de la
ordinaria anterior. Archivos: `componentes/CargosDelEdificio.tsx`, `componentes/HojaActa.tsx`,
`registrarElegidos` y `responderCargo` en `datos/repositorio.ts`; prueba `elegidos.spec.ts`.
**Para el abogado:** cociente electoral y suplentes. **Sigue:** los números definitivos de Daniel
(T-55) para PN-01 a PN-28.

### 2026-11-26 · Mary + IA (Claude) · Recordatorios de la asamblea (RN-476)

Para llegar al quórum en las ordinarias: con la asamblea convocada, salen solos a cada propietario
(uno por persona) **8 días antes, el día anterior y el mismo día**, por el canal que eligió. El
administrador lo parametriza en Asambleas (Sí/No y los días) y en cada asamblea ve lo que salió,
el próximo y puede mandar uno a mano. A quien no ha dado poder le recuerda que puede darlo; el día
anterior y el mismo día de la presencial, que lleve su código QR. En *Mis avisos* es el tema
«Asambleas» y se puede apagar; la citación no. Archivos: `features/admin/RecordatoriosAsamblea.tsx`,
proceso `enviarRecordatoriosDeAsamblea` en `datos/repositorio.ts`; prueba
`recordatorios-asamblea.spec.ts`. **Decisión de Mary:** la pantalla para proyectar en el salón
queda **para después**. **Para Daniel:** el envío real va por el middleware (correo SES, WhatsApp).

### 2026-11-26 · Daniel + IA (Claude) · BLOKY y BOB · Al conviviente se le dice «Residente» (T-169, RN-398)

Daniel: *no se le dice conviviente sino residente*. Cambia **el nombre que se muestra**, no el identificador.

- **Middleware y BLOKY** (Bloky-Idiky `develop` `4739647`, BLOKY Dev `c9f9138.bloky-4739647`): migración común 022 (el
  catálogo de roles dice «Residente»); textos de Unidades, Portería y el consejo. La API sigue usando `conviviente`.
- **BOB** (BOB-Idiky `develop` `77af31f`): la ficha de verificación. **Sin desplegar.**
- **Documentos:** RN-398, glosario, docs/20, avisos a Justo (§13) y a Mary.
- **Por qué no se cambió el identificador:** `residente` ya existió como rol y quedó retirado el 2026-11-23; reusarlo
  mezclaría el rol viejo con el nuevo, y sería el tercer cambio de contrato de «Mi unidad» para ALICE en una semana.

**Además, a pedido de Justo:** se reinició el primer ingreso a ALICE de Juan Luis Almonacid en BLOKY Dev (sesiones
cerradas; sin marcas de primer ingreso, documento, correo ni fecha de nacimiento), para mostrar el ingreso desde cero. No se
borró nada; lo anterior quedó en la auditoría del directorio. Sus billeteras siguen creadas.

**Verificado:** `npm run probar` («Todo paso»), build de BLOKY y del middleware, y el nombre del rol en la base de Dev.
**No verificado:** las pantallas en el navegador; ALICE.
**Sigue:** Justo cambia los textos de ALICE; desplegar BOB cuando Daniel lo pida.

### 2026-11-25 · Daniel + IA (Claude) · BLOKY y BOB · Sesiones de la app, semana en Reuniones y listas por páginas (T-128, T-168, RN-397)

Cinco cosas pequeñas que Daniel pidió cerrar juntas. ALICE no se tocó (es de Justo).

- **Sesiones de ALICE desde BLOKY** (T-128, RN-397): en Unidades → Ver → «Sesiones» de cada persona que ya entró a la app.
  Se cierra una o todas, con motivo; queda en la bitácora. Migración común 021: las sesiones de la app quedan marcadas.
- **Unidades y Documentos por páginas** (RN-390): `GET /api/c/:id/unidades/lista` (de a 50; código, estructura, tipo y
  cómo está conformada) y filtros en `GET …/documentos` (título, tipo, versión digital).
- **Reuniones por semana**: el calendario se ve por mes o por semana.
- **Ficha de verificación** (RN-396): los roles del catálogo con su nombre; «1 reunión» en singular. Esto es de BOB y está
  en BOB **0.6.1** (`main` `8ec8df1`), desplegado en BOB Dev (`cfcd5be.gestion-8ec8df1`) a pedido de Daniel.
- **Permisos de BOB**: revisado en BOB Dev. Los cuatro usuarios son Super Admin: no hay a quién darle «Revisar cambios de
  documento» ni «Impersonar» hasta que exista un rol más limitado.

Bloky-Idiky `develop` `e512680`; BLOKY Dev `b9081f2.bloky-e512680`.

**Verificado:** `npm run probar` («Todo paso», con tres pruebas nuevas), build de BLOKY, del middleware y del panel de BOB;
en el navegador, con la sesión de Daniel en «Pruebas IDIKY»: Unidades (519 en 11 páginas, buscador), la sesión abierta de
un residente (sin cerrarla), Documentos y la semana con sus reuniones; por la API en Dev, el cierre de una sesión de prueba
de Daniel y los filtros.
**No verificado:** cerrar la sesión de un residente real; las pantallas en celular; el nombre de un rol del catálogo en
la ficha de BOB (la persona de la solicitud de prueba no tiene ninguno; «1 reunión» sí se vio).
**De paso:** las pruebas automáticas fallaban de 7 p. m. a medianoche porque tomaban el día en UTC; corregido.
**Sigue:** el botón «Sesiones» también en Equipo y Usuarios, si se quiere.

### 2026-11-25 · Daniel + IA (Claude) · Middleware y BOB · La ficha para verificar antes de aprobar un cambio de documento (T-167, RN-396)

Daniel vio la pantalla de BOB y pidió que quien aprueba tenga con qué verificar: todos los datos de la persona, sus
copropiedades y roles, y los registros contables hechos con el documento, porque antes de aprobar hay que llamar a la
persona o a las copropiedades.

- **Middleware** (Bloky-Idiky `develop` `2705073`, BLOKY Dev `a61c92c.bloky-2705073`): ruta de verificación dentro de la
  entrada de administración; firmada y con registro en la auditoría porque entrega contactos completos.
- **BOB** (versión 0.6.0, `main` `a4fbc11`, BOB Dev `cb386a8.gestion-a4fbc11`): botón «Verificar a la persona» y la ficha;
  aprobar exige ficha y fotos. Desplegado a pedido de Daniel.
- **Registros contables:** BLOKY no los tiene todavía (módulo Dinero); la ficha lo dice. Todo lo demás se guarda por
  persona, no por número de documento.

**Verificado:** `npm run probar`, build del middleware y del panel de BOB, y la ruta en Dev contra la solicitud de prueba.
La ficha se vio en el navegador con la sesión de Daniel, sobre la solicitud de prueba.
**No verificado:** unidades y roles del catálogo con datos reales, ni el bloqueo de aprobar sobre una solicitud pendiente.

### 2026-11-25 · Daniel + IA (Claude) · Middleware y BOB · La solicitud de cambio de documento a IDIKY (T-165, RN-395)

Lo que faltaba de la decisión de Daniel sobre el documento: después del primer ingreso, el cambio se le pide a IDIKY.

- **Middleware** (Bloky-Idiky `develop` `c920df9`, BLOKY Dev `3c1c12d.bloky-c920df9`): `directorio.solicitud_documento` y
  `…_foto` (migración común 020). ALICE pide un código nuevo y envía el documento nuevo, el motivo y las dos fotos; IDIKY
  lista, ve las fotos y aprueba o rechaza por la entrada de administración. Al aprobar cambia el documento y deja el aviso
  a la Administración (RN-393, tipo `documento_cambiado`).
- **BOB** (BOB-Idiky `develop` `b8dcb43`): plugin `cambios-de-documento`, sin content-types; permiso «Revisar cambios de
  documento». Daniel pidió desplegarlo el mismo día: versión **0.5.0** (`main` `472a558`, `v0.5.0`), BOB Dev
  `9c68789.gestion-472a558`. Arrancó sin errores y la base quedó con las mismas 58 tablas del respaldo previo.
- **Decidido por defecto:** las fotos viven en la base del directorio y se conservan; con billeteras cambia el documento
  pero no la identidad en cadena (BOB lo advierte).

**Verificado:** `npm run probar` (prueba de punta a punta nueva), build del middleware y del panel de BOB, y en Dev las
validaciones y la lista de IDIKY sin enviar códigos ni cambiar datos de nadie.
**En el navegador, con la sesión de Daniel:** «Cambios de documento» de BOB con una solicitud de prueba sobre su perfil (dos
fotos, bloqueos de aprobar y rechazar, rechazo firmado; su documento no cambió) y «Avisos» de BLOKY con un aviso de prueba
en «Pruebas IDIKY» (contador, «Entendido», «Ya vistos»). Los dos registros de prueba quedan guardados.
**No verificado:** aprobar desde BOB (cambiaría un documento real) ni una solicitud real desde ALICE con código en un celular.
**Sigue:** dar el permiso «Revisar cambios de documento» al rol que revise (Daniel, en BOB); T-166 (Justo, ALICE).

### 2026-11-25 · Daniel + IA (Claude) · Middleware y BLOKY · El documento se corrige una vez; el invitado, por días y horas (T-164, RN-391 a RN-395)

Daniel respondió las cuatro preguntas abiertas de Justo (avisos §14, §16, §17 y §18) y confirmó el rango T-160 … T-199.

- **Documento (RN-391):** si no coincide con el de la Administración, la persona lo corrige ella misma **una sola vez**, al
  validarse en ALICE. Desde ahí queda fijo (`documento_confirmado_en`, migración común 019): ni ella lo cambia. Un cambio
  posterior se pide a IDIKY con foto por ambas caras y un código nuevo (**RN-395, por construir: T-165**).
- **Avisos a la Administración (RN-393):** tabla `aviso_administracion` en cada copropiedad, rutas `/api/c/:id/avisos` y
  pantalla «Avisos» en BLOKY, con el número de pendientes en la barra. Primer tipo: documento corregido.
- **Invitado (RN-392):** un solo rol, por días y con una franja de horas opcional (`hora_desde`, `hora_hasta`, migración de
  copropiedad 027). La portería ve `fuera_de_horario` y el pase no sale fuera de la franja.
- **Alta (RN-394):** siempre nombre y documento; si la persona ya existe, solo nace la relación y se conserva su nombre.
- **De paso:** `hoyISO()` devolvía el día de UTC; después de las 7 de la noche en Colombia ya era «mañana». Ahora «hoy» y
  la hora salen de la zona de Colombia (`BLOKY_ZONA_HORARIA`, por defecto `America/Bogota`).

Bloky-Idiky `develop` `86ec8fd`, BLOKY Dev `ec66faf.bloky-86ec8fd`. La primera prueba en Dev encontró que las rutas de
avisos no pasaban por el guardián (usaban `:id` y no `:copropiedadId`; quedaban cerradas, no abiertas): corregido.

**Verificado:** `npm run probar` (cinco pruebas nuevas), los dos build y la API en «Pruebas IDIKY» (docs/11, T-164).
**No verificado:** la corrección con una persona real ni la pantalla «Avisos» en el navegador.
**Sigue:** T-165 (la solicitud de cambio de documento a IDIKY) y T-166 (Justo, ALICE). Aviso a Justo: `avisos/justo.md` §12.

### 2026-11-25 · Daniel + IA (Claude) · BLOKY · Las pantallas viejas, a la plantilla ancha (T-163)

El último paso de lo que Daniel pidió sobre el diseño de escritorio: Unidades, Usuarios, Documentos, Perfil y Ubicación pasan
de `.consola__contenido` (columna centrada con ancho máximo) a `.pagina`. Usuarios y Perfil se reparten en dos columnas en
escritorio. Bloky-Idiky `feature/T-163-pantallas-a-lo-ancho` → `develop` `6d790e6`, desplegado en BLOKY Dev. Solo estilos y
contenedores.

**Criterio que queda:** las listas, las tablas, los mapas y los tableros usan todo el ancho; lo que es de leer o de seguir
pasos (Primeros pasos, Armar desde documentos, Empezar de nuevo) se queda en una columna cómoda. En celular todo es una
columna.

**Verificado:** build y las cinco pantallas en el navegador a 1680 px; Unidades y Usuarios también en celular (docs/11,
T-163). La vista entró con un pase de soporte (`prueba-t163@idiky.com`): otro correo de aviso.
**Sigue:** lo que Daniel escoja. Quedan anotados: la vista de semana del calendario, filtros y páginas en Unidades y Documentos
cuando crezcan, y paginar las listas de ALICE (con aviso a Justo).

### 2026-11-25 · Daniel + IA (Claude) · BLOKY y middleware · Filtros y páginas en Reservas, Comunicados y Portería (T-162, RN-390)

RN-390 aplicada a las otras tres pantallas de Convivencia. En el servidor: `GET /reservas` (estado, zona, fechas, texto; de
hoy en adelante si no se pide otra cosa), `GET /comunicados` (en la cartelera o fuera, categoría, fechas, texto; con conteos y
en el orden de la cartelera), y en Portería dos rutas nuevas, `…/porteria/turnos` y `…/porteria/correspondencia`, esta última
con **el historial de lo ya entregado**, que antes no se podía consultar. En BLOKY las tres usan la plantilla ancha, la barra
de filtros y el paginador comunes. Bloky-Idiky `feature/T-162-filtros-en-convivencia` → `develop` `6bd5fe6`, BLOKY Dev
`f0dce00.bloky-6bd5fe6`. **Con esto las cinco pantallas de Convivencia usan todo el ancho y ninguna trae todo de una vez.**

**Verificado:** `npm run probar`, los dos build, los filtros y las páginas por la API en «Pruebas IDIKY» (solo lectura) y las
tres pantallas en el navegador (docs/11, T-162). La vista entró con un pase de soporte (`prueba-t162@idiky.com`): otro correo
de aviso.
**Sigue:** las pantallas viejas (Unidades, Equipo, Usuarios, Documentos, Perfil) a la plantilla ancha; avisarle a Justo cuando
se paginen las listas de ALICE.

### 2026-11-25 · Daniel + IA (Claude) · BLOKY y middleware · Filtros y páginas, empezando por PQRS (T-161, RN-390)

El segundo paso de lo que Daniel pidió al ver Convivencia: que **el servidor filtre y pagine**. Regla nueva **RN-390** y sus
funciones (`paginaPedida`, `resumenDePaginas`, `diaDeFiltro`, `textoDeFiltro`). La bandeja de PQRS ya no trae hasta mil filas:
recibe estado, semáforo, tipo, categoría, rango de fechas, texto y página, y devuelve 20 con el total; los conteos de las
pestañas salen de una sola consulta. En BLOKY, `componentes/Filtros.tsx` con la barra de filtros, el buscador, el rango de
fechas y el paginador, comunes a todas las listas; y **PQRS en la plantilla ancha**, con la bandeja y la conversación lado a
lado. Bloky-Idiky `feature/T-161-filtros-y-paginas-pqrs` → `develop` `4d2f73f`, desplegado en BLOKY Dev.

**Verificado:** `npm run probar` (una prueba nueva), los dos build, los filtros y las páginas por la API en «Pruebas IDIKY»
(solo lectura) y la pantalla en el navegador, en escritorio y en celular (docs/11, T-161). La vista entró con un pase de
soporte (`prueba-t161@idiky.com`): otro correo de aviso.
**No cambia para ALICE:** sus listas de PQRS siguen igual (son otras rutas).
**Sigue:** lo mismo en Reservas, Comunicados y Portería.

### 2026-11-25 · Daniel + IA (Claude) · BLOKY · La plantilla ancha y Reuniones como calendario (T-160)

Daniel, al ver Convivencia en BLOKY Dev: (1) con mucha información las listas no van a servir: hacen falta **filtros por rango
de fechas y paginación**, y que el servidor traiga solo una fracción; (2) las reuniones deben verse **como un calendario**; (3)
BLOKY organiza todo **en una columna centrada** y en computador desperdicia la pantalla: necesita una vista de escritorio y otra
de celular. Se acordó no hacer dos juegos de pantallas sino **dos plantillas sobre el mismo contenido**.
Primer paso, hecho: la plantilla `.pagina` (`base.css`) y **Reuniones** como calendario del mes con el detalle al lado
(`Reuniones.tsx`, `reuniones.css`). Bloky-Idiky `feature/T-160-plantilla-ancha-y-calendario` → `develop` `bb413c0`, BLOKY Dev
`4b702b5.bloky-bb413c0`. Las pantallas ya tenían un ancho máximo fijo (720 px de base; hasta 1100 las más nuevas).

**Verificado:** build y la pantalla en el navegador, a 1680 px y en celular (docs/11, T-160). La vista entró con un pase de
soporte (`prueba-t160@idiky.com`): otro correo de aviso.
**Ojo:** el rango T-160 … T-199 se tomó en la sesión al agotarse el anterior; falta que Daniel lo confirme.
**Sigue:** filtros y paginación en el servidor (PQRS, Reservas, Comunicados, Portería) con barra y paginador comunes; después,
pasar las demás pantallas a la plantilla ancha.

### 2026-11-25 · Daniel + IA (Claude) · BLOKY y middleware · «Portería» en BLOKY (T-159)

La cuarta y última pantalla de Convivencia: la ficha **Portería**, de **solo consulta**. La Administración ve desde BLOKY el
turno abierto, quién está adentro, los paquetes en espera, las reservas confirmadas de hoy y la minuta de cada turno; lo
registra el portero en ALICE (T-149 a T-151). Middleware: `porteria/rutas.ts` (`GET /api/c/:id/porteria` y `…/minuta`, módulo
`bloky:porteria`, RN-384); BLOKY: `features/porteria/Porteria.tsx`. Bloky-Idiky `feature/T-159-porteria-en-bloky` → `develop`
`27f96c7`, BLOKY Dev `56f31ab.bloky-27f96c7`. Sin reglas nuevas.

**Con esto el grupo Convivencia del menú queda completo** (Reuniones, Reservas, Comunicados, PQRS, Portería), y los cinco
módulos de ALICE que están en el middleware ya tienen su pantalla de Administración en BLOKY.

**Verificado:** `npm run probar`, los dos build, el recorrido en «Pruebas IDIKY» por la API y la pantalla en el navegador
(docs/11, T-159). La vista entró con un pase de soporte (`prueba-t159@idiky.com`): otro correo de aviso. Queda de muestra un
paquete en espera.
**Ojo:** el rango de tareas T-120 … T-159 quedó **agotado**; la siguiente necesita uno nuevo en docs/11 §0.
**Sigue:** que Daniel vea las cuatro pantallas; después, lo que él escoja (roles del Consejo, avisos, Dinero, ALICE con Justo).

### 2026-11-25 · Daniel + IA (Claude) · BLOKY y middleware · «PQRS» en BLOKY (T-158, CU-A-07, CU-A-38)

La tercera pantalla de Convivencia: la ficha **PQRS**, la bandeja de la Administración sobre las mismas PQRS que ALICE radica
(T-153). Middleware: `pqrs/rutas.ts` (`/api/c/:id/pqrs`, módulo `bloky:pqrs`, RN-384; responder y cambiar el estado son
*editar*); cada PQRS dice a qué estados puede pasar, para que la pantalla no ofrezca lo que se va a rechazar. BLOKY:
`features/pqrs/Pqrs.tsx`. Bloky-Idiky `feature/T-158-pqrs-en-bloky` → `develop` `3fb7fde`, BLOKY Dev `80527b2.bloky-3fb7fde`.
Sin reglas nuevas.

**Verificado:** `npm run probar`, los dos build, el recorrido en «Pruebas IDIKY» por la API (ALICE radica, BLOKY responde) y la
pantalla en el navegador (docs/11, T-158). La vista entró con un pase de soporte (`prueba-t158@idiky.com`): otro correo de
aviso a la Administración de «Pruebas IDIKY». Queda de muestra una PQRS abierta.
**Sigue:** Portería en BLOKY, la última del orden aprobado.

### 2026-11-25 · Daniel + IA (Claude) · BLOKY y middleware · «Comunicados» en BLOKY (T-157, CU-A-08)

La segunda pantalla de Convivencia: la ficha **Comunicados**. La Administración publica, corrige y anula la cartelera desde
BLOKY, sobre la misma tabla que ALICE lee (T-152): no hay dos carteleras. Middleware: `cartelera/rutas.ts`
(`/api/c/:id/comunicados`, módulo `bloky:cartelera`, RN-384); BLOKY: `features/comunicados/Comunicados.tsx` y su ficha en el
menú. Bloky-Idiky `feature/T-157-comunicados-en-bloky` → `develop` `493a515`, BLOKY Dev `904e9eb.bloky-493a515`. Sin reglas
nuevas: usa RN-374 a RN-377.

**Verificado:** `npm run probar`, los dos build, el recorrido en «Pruebas IDIKY» por la API (BLOKY publica, ALICE lee) y la
pantalla en el navegador (docs/11, T-157). La vista entró con un pase de soporte (`prueba-t157@idiky.com`): otro correo de
aviso a la Administración de «Pruebas IDIKY».
**Sigue:** PQRS y Portería en BLOKY.

### 2026-11-25 · Daniel + IA (Claude) · BLOKY y middleware · «Reservas» en BLOKY (T-156, CU-A-06, CU-A-10, CU-B-04)

Daniel aprobó construir en BLOKY las pantallas de Convivencia, en este orden: Reservas y zonas · Comunicados · PQRS · Portería.
La primera: la ficha **Reservas**, con la bandeja de la Administración y las reglas de cada zona, que hasta hoy solo se
escribían por la ruta del middleware. El middleware gana la bandeja para BLOKY (`GET /api/c/:id/reservas` y aprobar, rechazar,
cancelar) y la matriz gana cuatro módulos de BLOKY (migración común `018`; RN-384). Bloky-Idiky `feature/T-156-reservas-en-bloky`
→ `develop` `70bd70a`, BLOKY Dev `bd4f4df.bloky-70bd70a`. Nuevo: `features/reservas/Reservas.tsx`; cambian `reservas/zonas.ts`,
`reglas.ts` (las zonas pasan al módulo Reservas) y el menú.

**Verificado:** `npm run probar`, los dos build, el recorrido completo en «Pruebas IDIKY» por la API y la pantalla en el
navegador (docs/11, T-156). La vista en el navegador entró con un pase de soporte (`prueba-t156@idiky.com`): otro correo de
aviso a la Administración de «Pruebas IDIKY». Quedan de muestra dos reservas en Garajes.
**Sigue:** Comunicados (T-157), PQRS y Portería en BLOKY.

### 2026-11-25 · Daniel + IA (Claude) · BLOKY · El menú por grupos (T-155, CU-B-02)

Daniel: *se está saturando el menú… ya no caben más funcionalidades… ordenar por grupos… sin perder la estética*. Aprobó la
propuesta (una maqueta en la conversación): el riel pasa de una ficha por pantalla a **una por grupo**, y cada grupo abre un
panel con sus fichas y lo que viene, con candado. Grupos de la copropiedad: Mi copropiedad · Personas · Convivencia · Dinero ·
Gobierno. Desaparece la ficha «Pronto». Bloky-Idiky `feature/T-155-menu-por-grupos` → `develop` `3ff7995`, BLOKY Dev
`34a7839.bloky-3ff7995`. Solo cambian `MenuJuego.tsx` (con tres dibujos nuevos: Convivencia, Dinero, Gobierno) y `base.css`;
ninguna ruta ni regla. El panel se ancla al cuerpo de la consola, debajo de la barra y de la franja de soporte.

**Verificado:** build; y en el navegador, en escritorio y en celular (detalle en docs/11, T-155). La prueba entró con un pase de
soporte: un correo de aviso más a la Administración de «Pruebas IDIKY» y sus renglones en la auditoría (`prueba-t155@idiky.com`).
**Decidido al construir:** tocar un grupo siempre abre su panel (no entra directo a la última ficha); «Primeros pasos» queda
como botón pequeño al pie del riel, porque hoy solo se sabe si el paso 1 está hecho y no se puede esconder «al terminar».
**Sigue:** que Daniel lo vea; al construir cada módulo de BLOKY, su ficha entra en su grupo.

### 2026-11-25 · Justo · ALICE · Vigencia del invitado con selector de fecha y hora (T-148)

- En Mi unidad, invitado: **Desde/Hasta** pasan de texto `AAAA-MM-DD` a selector de **fecha y hora**, por defecto el **día
  de hoy** (hasta 23:59). Arrendatario: selector de fecha (desde hoy, hasta +1 año).
- El middleware sigue guardando solo el **día** (`YYYY-MM-DD`, RN-321; columna `date`). Pedido de **franja horaria**
  abierto en [`avisos/daniel.md`](./avisos/daniel.md) §17. `App-Idiky` `develop`.

### 2026-11-25 · Justo · Producto · Dos modos de invitado (visita corta vs varios días)

- Justo propone en Mi unidad, tras elegir Invitado: **visita/diario** (hoy, franja horaria o hasta que se vaya) vs
  **estancia/temporal** (desde–hasta en días). Hoy el arnés solo tiene un `invitado` con fechas (RN-366/370).
- Abierto en [`avisos/daniel.md`](./avisos/daniel.md) §18 (ligado a §17 hora). **No se implementó.**

### 2026-11-25 · Justo · Producto · ¿Agregar a la unidad solo con celular? (RN-354)

- Justo preguntó si en Mi unidad basta el celular (sin nombre ni cédula), porque la otra persona confirma datos al entrar.
- **No se cambió nada:** RN-354 exige nombre + celular + documento. Quedó abierto en [`avisos/daniel.md`](./avisos/daniel.md) §16.

### 2026-11-25 · Justo · ALICE · Datos básicos: solo fecha de nacimiento (T-143)

- En el primer ingreso, «Tus datos» pedía otra vez el nombre (ya estaba en el paso del documento). Quedó **solo la fecha de
  nacimiento**; el nombre se reutiliza al llamar `PUT …/datos-basicos`. `App-Idiky` `develop` · docs/20 §2c.

### 2026-11-24 · Justo · ALICE · Mi unidad en `develop` (T-148) + correo SES para Juan Luis

- En **`App-Idiky` `develop`**: pantalla **Mi unidad** (lista + agregar conviviente / arrendatario con paquete / invitado),
  entrada en la rejilla, saludo y unidad desde el middleware (ya no el perfil semilla de María tras el login).
- Para probar con **Juan Luis Almonacid** (I1-101): celular temporal `+573104045015` (§13); documento **CC · 19325950**.
  El correo de Justo no sirve (`correo_de_otra`) → pedido a Daniel verificar en SES **`sotomadev@gmail.com`**
  ([`avisos/daniel.md`](./avisos/daniel.md) §15). Guía: [`infra/correo-ses.md`](../infra/correo-ses.md) §4.
- Tablero T-148 → 🔨. **Falta:** completar el primer ingreso de Juan Luis y probar Mi unidad punta a punta.

### 2026-11-24 · Justo · Producto · ¿Corregir documento desde ALICE si no coincide? (RN-356)

- Justo propuso que, si el documento del primer ingreso no coincide con el de la Administración, la app pregunte y permita
  actualizar con lo que escribió la persona. **No se construyó:** RN-356 exige coincidencia o hablar con la Administración.
- Quedó abierto en [`avisos/daniel.md`](./avisos/daniel.md) §14 para que Daniel decida (mantener A o permitir corrección B).

### 2026-11-24 · Justo · Dev · Celular temporal de Juan Luis Almonacid (T-148)

- Para probar **Mi unidad** en ALICE, Justo no recibe el OTP del celular de prueba …1613. En BLOKY Dev se cambió
  **temporalmente** el celular de Juan Luis Almonacid (`7e4e6cd6-0306-4c1b-b54b-10bf288ff87c`) de `+573004051613` a
  **`+573104045015`**.
- Constancia y SQL para revertir: [`avisos/daniel.md`](./avisos/daniel.md) §13 · aviso en [`avisos/justo.md`](./avisos/justo.md).
- **Sigue:** restaurar el …1613 cuando termine la prueba.

### 2026-11-24 · Daniel + IA (Claude) · Middleware, BLOKY y BOB · Impersonar con pase firmado (T-136)

Soporte de IDIKY ya puede entrar a **BLOKY** con un rol, sin ser una persona del directorio (ADR-0034 §3). BOB pide el pase
por la entrada de administración; **el middleware lo firma**, lo guarda y lo deja usar una vez en dos minutos (RN-387). La
sesión es de un rol en una copropiedad, dura dos horas y nace en **solo lectura**; para cambiar algo hay que escribir el
motivo (RN-388). Al entrar se le avisa por correo al Administrador y al Delegado, y cada paso queda en la auditoría con el
correo del usuario de BOB (RN-389). BLOKY muestra la **franja** en toda la pantalla.
Bloky-Idiky `feature/T-136-impersonar` → `develop` `0c93a39`, BLOKY Dev `6247a11.bloky-0c93a39` (migración común `017`,
`soporte/rutas.ts`, la guardia en `acceso/contexto.ts`, `features/soporte/Soporte.tsx`). BOB-Idiky `feature/T-136-impersonar`
→ `develop` `65eb0ac`: plugin `impersonar` (página, permiso y cuatro rutas), sin content-types.

**Verificado:** `npm run probar` (tres pruebas nuevas) y los build de los tres; en «Pruebas IDIKY», el recorrido completo por
la API con los rechazos (docs/11, T-136); y en el navegador, la franja en solo lectura y en modo de cambio, y la pantalla
«Usuarios» de T-134 (BLOKY en local contra la API de Dev, entrando con un pase). Las pruebas mandaron **dos correos de aviso**
a la Administración de «Pruebas IDIKY» y dejaron en la auditoría los pasos de `prueba-t136@idiky.com`.
**No verificado:** la página de BOB en un Strapi corriendo (compila).
**BOB desplegado el mismo día** (Daniel lo pidió): versión 0.4.0 (`main` `7baa2d9`, etiqueta `v0.4.0`), `gestion`
`52cf2ed.gestion-7baa2d9`, con respaldo previo. El plugin cargó, el permiso quedó registrado y BOB conserva sus datos. La página
sigue sin verse en Strapi (entrar pide la clave de Daniel).
**Sigue:** que Daniel entre desde BOB → Impersonar; darle el permiso al rol de soporte; ALICE con Justo (T-137).

### 2026-11-24 · Daniel + IA (Claude) · BLOKY y middleware · «Usuarios» y la matriz aplicada en BLOKY (T-134, CU-B-18)

Hasta hoy a BLOKY solo entraban el Administrador y el Delegado, con todo. Ahora **la matriz de BOB se aplica en cada petición
de BLOKY** (RN-384): cada ruta pertenece a un módulo y pide ver, crear, editar o eliminar; sin el permiso, 403. Y la
Administración tiene la ficha **«Usuarios»**: busca a una persona por su documento y le da uno o varios roles de la categoría
Colaboradores (RN-385); los roles se guardan en el directorio (`directorio.rol_asignado`, migración común `016`), con su
registro de cambios. Los roles de una persona son los de Administración, los asignados y el de su cargo en Equipo (RN-386);
entra a BLOKY quien tenga algún módulo, y a ALICE también quien solo tiene un rol asignado.
Bloky-Idiky `feature/T-134-usuarios` → `develop` `ee56f09`, BLOKY Dev `faabaef.bloky-ee56f09`. Nuevo: `permisos/roles.ts`,
`usuarios/rutas.ts`, `features/usuarios/Usuarios.tsx`; cambian `acceso/contexto.ts` (la guardia), el ingreso, `alice/rutas.ts`
y el menú (solo las fichas que el rol deja ver; «Usuarios» solo para Administración).

**Verificado:** `npm run probar` (cinco pruebas nuevas) y los dos build; en «Pruebas IDIKY» por la API, con Daniel y Olga
(detalle en docs/11, T-134). Para probar que un rol entra a BLOKY se le dio a Contador «ver Documentos» en la matriz de Dev y
se devolvió al terminar (quedan los dos renglones en el registro de la matriz, firmados «prueba T-134»).
**No verificado:** la pantalla en el navegador de BLOKY Dev (entrar pide el código de Daniel).
**Sigue:** que Daniel la vea; decidir si se le avisa a la persona que ya tiene acceso; T-136 (impersonación); en ALICE,
mostrar un lugar sin unidades (aviso a Justo, §8).

### 2026-11-24 · Daniel + IA (Claude) · Middleware · Reservas, sin la plata (T-154)

Daniel escogió el alcance: **el núcleo sin la plata**, y **las reglas de cada zona guardadas en el middleware**, escritas desde
BLOKY (las zonas son los elementos de la Estructura, RN-381). Bloky-Idiky `feature/T-154-reservas` → `develop` `ab6b2fb`,
BLOKY Dev `11ed44e.bloky-ab6b2fb`. Migración de copropiedad `026-reservas.sql` (`zona_reglas`, `zona_reglas_cambio`,
`zona_cierre`, `reserva`); reglas `motivoReglasZonaInvalidas`, `horarioDelDia`, `turnosDelDia`, `motivoReservaInvalida`,
`motivoInvitadosInvalido`, `motivoNoCancelaResidente`, `motivoNoCancelaAdministracion`, `estadoAutomaticoReserva`,
`motivoCierreZonaInvalido`; rutas de BLOKY (`reservas/zonas.ts`) y de ALICE (docs/20 §5f). Reglas nuevas RN-381 a RN-383.

**Verificado:** `npm run probar` (diez pruebas nuevas) y build; en «Pruebas IDIKY» con la Piscina y Garajes configurados desde
BLOKY: el recorrido completo de reservar, aprobar, cancelar, cerrar y desactivar, «Reservas de hoy» en portería y los 403
(lista en docs/11, T-154). Las reglas de prueba quedan para Justo; las reservas de prueba quedaron canceladas.
**Sigue:** con los cinco módulos de ALICE en el middleware, lo pendiente es de Justo (pantallas) y lo que se dejó para después
(la plata con la cartera, avisos, fotos, CU-B-04 en BLOKY).

### 2026-11-24 · Daniel + IA (Claude) · Middleware · PQRS y solicitudes (T-153)

Los casos de Mary (CU-R-07, CU-R-08, CU-R-40, CU-R-47, CU-A-07, CU-A-38), en el producto. Bloky-Idiky `feature/T-153-pqrs` →
`develop` `c226d0f`, BLOKY Dev `74ac221.bloky-c226d0f`. Migración de copropiedad `025-pqrs.sql` (`pqrs`, `pqrs_mensaje`,
`pqrs_estado`); reglas `motivoPqrsInvalida`, `radicadoPqrs`, `fechaLimitePqrs`, `semaforoPqrs`, `estadoTrasMensaje`,
`motivoCambioEstadoPqrs`, `pqrsSeCierraSola`, `motivoCalificacionPqrsInvalida`, `resumenCalificacionesPqrs`; rutas de la unidad
y de la bandeja (docs/20 §5e). Reglas nuevas RN-378 (estados, la cerrada es final), RN-379 (escribir en la resuelta la
reabre) y RN-380 (quién hace qué). RN-14 deja de estar pendiente: el cierre a los 5 días se hace al leer.

**Verificado:** `npm run probar` (siete pruebas nuevas) y build; en «Pruebas IDIKY» con Juan Luis y Daniel: radicados
consecutivos, 403 a Olga y a Juan en la bandeja, responder y resolver, reabrir escribiendo, calificar una vez, cierre
automático (se atrasó la fecha de resolución de la PQRS de prueba), 409 en la cerrada, conteos y calificaciones.
**Sigue:** Reservas (módulo 5).

### 2026-11-24 · Daniel + IA (Claude) · Middleware · Cartelera y comunicados (T-152, CU-A-08, CU-R-09)

Los casos de Mary, en el producto. Bloky-Idiky `feature/T-152-cartelera` → `develop` `1205930`, BLOKY Dev
`2d34a12.bloky-1205930`. Migración de copropiedad `024-cartelera.sql` (`comunicado`, `comunicado_cambio`,
`comunicado_lectura`); reglas `motivoComunicadoInvalido`, `comunicadoVigente`, `ordenDeCartelera`, `motivoAnulacionInvalida`
(RN-374 a RN-377); rutas de publicar, listar, leído, corregir, anular y versiones (docs/20 §5d). Los permisos de la cartelera
suman los roles de todas las unidades de la persona y los de la copropiedad.

**Verificado:** `npm run probar` (cuatro pruebas nuevas) y build; en «Pruebas IDIKY»: publicar (la fecha pasada da 422), el
orden y los no leídos de Juan Luis, leído una vez, Juan no publica y Olga no ve (403), la corrección guarda la versión
anterior, anular (una vez; lo anulado no se edita) y Juan ya no lo ve. Quedan dos comunicados de prueba para Justo.
**Sigue:** PQRS y solicitudes (módulo 4).

### 2026-11-23 · Daniel + IA (Claude) · Middleware · Correspondencia (T-151, CU-P-01, CU-R-11)

Las reglas de Mary (RN-25, RN-52, RN-103), en el producto. Bloky-Idiky `feature/T-151-correspondencia` → `develop`
`a0dffb4`, BLOKY Dev `cf8a688.bloky-a0dffb4`. Migración de copropiedad `023-correspondencia.sql`; reglas
`motivoCorrespondenciaInvalida`, `motivoEntregaCorrespondenciaInvalida`; rutas de portería (registrar, listar, entregar) y de
la unidad (ver, «Recibido»), docs/20 §5c. Registrar no exige turno, pero si hay uno abierto el paquete entra a su minuta.

**Verificado** en «Pruebas IDIKY» (Daniel como vigilante, Juan Luis propietario de la I1-101): paquete y carta registrados con
turno, la lista de portería, Juan ve lo suyo, entregar y «Recibido» (los dos solo una vez), la carta no entregada confirmada
por Juan quedó entregada, Olga (no vive ahí) recibe 403, y la minuta muestra los paquetes. Turno cerrado al terminar.

### 2026-11-23 · Daniel + IA (Claude) · Middleware · El turno de portería y su minuta (T-150, RN-234 a RN-236)

Las reglas de Mary, ahora en el producto. Bloky-Idiky `feature/T-150-turno-y-minuta` → `develop` `1168c09`, BLOKY Dev
`b19a2b3.bloky-1168c09`. Migración de copropiedad `022-turno-y-minuta.sql` (`turno_porteria` con un solo abierto,
`novedad_porteria`, y el turno de cada entrada y salida); reglas `motivoNovedadInvalida`, `motivoEntregaInvalida`,
`minutaDeTurno`; rutas de turno, novedades, turnos y minuta (docs/20 §5b). «Entró», «Salió» y las novedades exigen turno abierto.

**Verificado:** `npm run probar` (dos pruebas nuevas) y build; en «Pruebas IDIKY», con Daniel como vigilante y la visita de
prueba de Olga: 409 `sin_turno` antes de abrir, abrir (y no dos veces), entrada, novedad, salida, cerrar con entrega, el
siguiente ve la entrega, y la minuta en orden (abrió · entró · novedad · salió · cerró). El turno quedó cerrado y la
invitación finalizada.

### 2026-11-23 · Daniel + IA (Claude) · BLOKY Dev · La portería probada de punta a punta (T-149)

Pedido por Daniel. En «Pruebas IDIKY», **Daniel quedó en el Equipo como vigilante** con sus propios datos (no se inventó a nadie):
ahora tiene los roles `administrador` y `seguridad` y el módulo `porteria` con ver, crear y editar. Juan Luis (propietario de la
I1-101) invitó a Olga por hoy con placa; con el pase QR, la portería validó (vigente), registró **«Entró»** en vehículo, la vio en
**«Adentro ahora»**, rechazó una segunda entrada (409 `ya_adentro`), registró **«Salió»** (200) y rechazó repetirla (409
`no_adentro`). La invitación de prueba quedó finalizada y las sesiones de prueba revocadas.

**Hallazgo:** una petición con `content-type: application/json` y cuerpo vacío respondía **500**; el manejador de errores ahora
devuelve los rechazos de la petición como **4xx** (`peticion_invalida`). En `develop` `ad4c121`, BLOKY Dev `4a414d0.bloky-ad4c121`.

### 2026-11-23 · Daniel + IA (Claude) · Middleware · Visitantes y portería (T-149, RN-370 a RN-373)

**Decidido con Daniel:** la invitación es el **invitado de la unidad** con fechas (y placa); la portería identifica con un
**QR que cambia en el ALICE** del invitado (vence en 2 min), con el documento de respaldo; el turno del portero, después.

**Qué:** Bloky-Idiky `feature/T-149-visitantes-y-porteria` → `develop` `04bee12`, BLOKY Dev `234bbc4.bloky-04bee12`. Migración
de copropiedad `021-ingresos.sql` (tabla `ingreso`, una persona adentro a la vez); reglas `veredictoDeIngreso`,
`placaNormalizada`, `motivoEntradaInvalida`; `porteria/pase.ts` (QR firmado, audiencia `porteria`); rutas de pase, validar,
entrada, salida y adentro (docs/20 §5b). Invitar pasó al módulo `visitantes`.

**Verificado:** `npm run probar` (tres pruebas nuevas) y builds; en BLOKY Dev, con datos de prueba (Juan Luis invitó a Olga
por hoy, sin crear a nadie; la invitación quedó finalizada al terminar): pase, validación, QR alterado, y los 403 de quien
no es de portería. **Falta** probar «Entró»/«Salió» con alguien de Seguridad, el turno y la minuta, y ALICE (Justo).

### 2026-11-23 · Daniel + IA (Claude) · BLOKY Dev · Ajuste único: el documento de una persona de prueba creada sin él

Una persona de prueba (Juan Luis Almonacid) se creó **sin documento** antes de RN-354 y ya había entrado a ALICE, así que ni
la Administración (RN-364) ni ella (sin unidades vigentes, ALICE no la deja entrar) podían completarlo, y BLOKY rechazaba
asignarla porque su celular «era de otra persona». **Autorizado por Daniel una sola vez:** se le agregó su documento al
registro que ya existía (con su hash de identidad), sin crear a nadie ni cambiar su celular, y quedó en `bloky.auditoria`
(`completar_documento_ajuste_unico`). El número no va en el repositorio. RN-354 no cambia: hoy nadie se crea sin documento.

### 2026-11-23 · Daniel + IA (Claude) · BOB · Pantalla «Roles y permisos» (T-138; RN-333, RN-334, RN-342; ADR-0034)

En `BOB-Idiky`, rama **`feature/T-138-roles-y-permisos`** (commit `0f10351`, desde `develop`): plugin nuevo
`apps/gestion/src/plugins/roles-y-permisos/`, **sin content-types** (BOB no guarda la matriz). Página «Roles y permisos» en
el menú: roles en filas por categoría, módulos en columnas agrupados por BLOKY y ALICE (filtro por aplicación), casillas
V · C · E · A (marcar C/E/A marca V; quitar V lo quita todo, RN-334), crear, renombrar, retirar y volver a usar roles, la
`version` de la matriz y el registro de cambios (RN-342). Habla con `/api/admin/permisos*` del middleware con
`BLOKY_ADMIN_TOKEN` (nunca en el navegador) y `x-bloky-quien` = el correo del usuario del panel. **Pinta lo que venga del
catálogo**: los roles de la unidad de T-147 (propietario, arrendatario, conviviente, invitado) aparecen solos. Dos
permisos de BOB por rol: «Ver roles y permisos de IDIKY» y «Gestionar…» (solo la administración de IDIKY; el Super Admin
los tiene).

**Probado en local** con BOB en `npm run develop` (SQLite temporal) y el middleware de `develop` en memoria: leer la
matriz, marcar una casilla desde la página, crear y retirar un rol, rechazos (rol retirado 422, acción inválida 400),
registro con el correo, 401 sin sesión; `npm run build` pasa. **No se probó contra BLOKY Dev** (el token no está en esta
máquina). **Sigue:** merge a `develop`, release a `main` y desplegar `gestion` (Daniel o Justo); asignar el permiso
«Gestionar» al rol de administración de IDIKY en BOB Dev.

### 2026-11-23 · Daniel + IA (Claude) · Middleware · Roles de la unidad construidos (T-147, RN-366, RN-368, RN-369)

**Qué:** en Bloky-Idiky (`feature/T-147-roles-de-la-unidad` → `develop` `31e8af6`), desplegado en BLOKY Dev
(`e9c22a5.bloky-31e8af6`).

- **Datos:** migración de copropiedad `020-roles-de-la-unidad.sql` (renombra `administrador` → `propietario` y `residente` →
  `conviviente`; agrega `arrendatario` con fechas y `paquete`) y común `015-roles-de-la-unidad.sql` (catálogo con
  `propietario`, `arrendatario_operacion`, `arrendatario_solo_vivir` y `conviviente`, con los permisos de los roles viejos, que
  quedan retirados; matriz versión 2, con su registro).
- **Reglas** (`reglas.ts`): `rolUnidadDe` (acepta los nombres viejos al crear), `conFechas`, `esPaqueteDeArrendatario`,
  `soloDelPropietario`, `motivoArrendatarioInvalido`, `cascadaDeRetiro`, `arriendosVencidos`, `motivoUnidadSinPropietario`.
- **Rutas:** ALICE `POST …/arrendatarios`, `GET /api/app/paquetes-de-arrendatario`, `403 solo_propietario`, finalizar en
  cadena; BLOKY `POST …/unidades/:uid/propietario` (`…/administrador` queda como nombre viejo), finalizar en cadena; los
  arriendos vencidos se cierran solos al leer (`residencias/cascada.ts`). BLOKY dice «propietario» en Unidades y Equipo.
- **Verificado:** `npm run probar` (seis pruebas nuevas, cuatro ajustadas) y builds; en el servidor, las migraciones aplicadas,
  las residencias renombradas, la matriz con los roles nuevos y `GET /api/app/paquetes-de-arrendatario` respondiendo. **No se
  pudo probar con un propietario real:** la residencia de Juan Luis Almonacid en la EC-201 la finalizó la Administración el
  2026-11-21 («se crea nuevamente»).
- **Falta:** la pantalla de BOB «Roles y permisos» (T-138) y que ALICE ajuste el contrato (aviso a Justo).

### 2026-11-23 · Daniel + IA (Claude) · Producto · Decisiones finales sobre el docs/23: RN-366 a RN-369 (T-147, T-148)

Daniel ajustó la respuesta: **D4 y D5 aprobadas como las propuso Justo** (el invitado siempre con ALICE y cuenta verificada que
se registra una vez, RN-367); los roles de la unidad son **propietario · arrendatario · conviviente · invitado** y nada dentro
de la copropiedad se llama «administrador» (RN-366); los paquetes del arrendatario son **roles fijos de BOB**, que **se
construyen ya** (T-147); retiro en cascada (RN-368); el propietario no residente sigue gestionando (RN-369). Avisos: a
**Justo** (§9, con la explicación de los roles estándar y los límites para su IA) y a **Mary** (§5: visitante con app cambia
CU-R-10 y CU-P-02; propietario principal cuando hay varios).

### 2026-11-23 · Daniel + IA (Claude) · Producto · Respuesta al docs/23 de Justo (propietario, arrendatario, visitantes)

Revisado contra las RN, CU y ADR vigentes; respuesta en `avisos/daniel.md` §12. **Aprobadas:** D1 (cadena de altas sin
auto-reclamo), D2 (el propietario puede no vivir ahí), D6 (escala el paquete). **Con ajustes:** D3 (las facultades del
arrendatario son roles fijos de BOB, no permisos por persona, por ADR-0034), D4/D5 (el visitante puntual usa un pase sin
app; billeteras para quien usa ALICE; Ley 1581). **En principio, ADR aparte:** D7/D8 (Merkle de altas y accesos). Nombres:
propietario · arrendatario · conviviente · invitado; el visitante es un pase. Varios propietarios por unidad → definir el
principal con Mary. Justo redacta el ADR.

### 2026-11-23 · Mary + IA (Claude) · Asambleas ordinarias: elecciones, antes de la reunión, QR y calendario (RN-472 a RN-475)

Para llegar fuertes a las ordinarias (Mary: *«nuestro producto solo tiene tres semanas para
posicionarse»*), se construyeron en la maqueta los puntos 1, 2, 3 y 5 de la propuesta. El 4,
la pantalla para proyectar en el salón, queda **a decisión de Mary**.
- **Elecciones** (RN-472): al citar, un punto puede ser elección de consejo, comité de convivencia o
  revisor fiscal; postulaciones desde ALICE (y en plancha), el revisor fiscal lo registra la
  administración con matrícula; la votación trae a los candidatos y el voto en blanco
  (`componentes/Postulaciones.tsx`).
- **Antes de la asamblea** (RN-473): documentos para la asamblea y preguntas de los propietarios,
  respondidas sin nombre; lo sin responder va a «Te esperan» (`componentes/AntesDeLaAsamblea.tsx`).
- **Entrada con QR** (RN-474): el propietario y el apoderado muestran su código; la administración lo
  lee y la asistencia queda presencial (`componentes/EntradaConQr.tsx`).
- **Calendario legal de la ordinaria** (RN-475): fechas de los arts. 39, 41, 47 y 49 y en qué va cada
  una (`features/admin/CalendarioOrdinaria.tsx`).

Semilla en la versión 52 (una postulación de Gustavo y una pregunta respondida en la ordinaria).
Pruebas nuevas: `elecciones`, `antes-asamblea`, `entrada-qr` y `calendario-ordinaria`; **127 pasan**.
**Para el abogado:** reparto de puestos del consejo y período presupuestal distinto del año
calendario. **Sigue:** que Daniel lleve RN-472 a RN-475 a BLOKY y el middleware (T-55: números).

### 2026-11-23 · Mary + IA (Claude) · Al citar, cada punto dice cómo se cuenta (RN-211, aviso 4)

Mary respondió el punto 1 del aviso 4: la base del voto *«depende por lo que se vote»*, y la define el administrador
**al citar** o **desde la creación del edificio**. Al convocar (CU-A-12), cada punto que se vota tiene ahora
«Tipo de decisión»: **económica** (coeficiente) o **no económica** (según el edificio: unidad en residencial,
coeficiente en comercial, lo parametrizado en el mixto). Se guarda en `PuntoOrdenDelDia.contenidoEconomico`, pasa a la
segunda convocatoria, la votación lo trae marcado (`VotacionPunto.tsx`) y la citación se lo dice al propietario
(`HojaCitacion.tsx`). Pruebas en `pruebas/navegador/unanimidad.spec.ts`. **Sigue:** las mejoras de asamblea 1, 2, 3 y 5.

### 2026-11-23 · Mary + IA (Claude) · Lista para desarrollo: lo que faltaba y el mapa para el desarrollador

Con las decisiones de negocio del día se construyó en la maqueta, sin números nuevos:
- **día de vencimiento por edificio** (RN-23, T-59);
- **parqueadero de visitantes**, con la placa que portería reconoce (CU-R-05, RN-470);
- **varios edificios por administrador**, con un selector en la consola (CU-A-15); el demo trae un
  segundo edificio, el *Mirador del Parque*;
- **exportar cartera y PQRS a Excel** (CU-A-16);
- **PQRS por vencer**, avisadas 3 días antes (CU-S-05, RN-471).

Documentación para el desarrollador:
- estados del catálogo al día;
- las entidades nuevas en `docs/05`;
- la tabla de módulos de `docs/12` sin «sin confirmar»;
- en `docs/22` §6, el **mapa caso de uso → pantalla → prueba**.

Dos pruebas viejas se ajustaron por estos cambios: el selector de edificio y el orden de las zonas.
La semilla sube a la versión 51. **Qué sigue:** Daniel (T-55, rangos) y el chat entre residentes.

### 2026-11-23 · Mary + IA (Claude) · Decisiones de negocio para dejar la app lista para desarrollo

Mary: *«quiero dejarla lista para su desarrollo»* y *«no tenemos tiempo para perder»*. Respondió las
preguntas abiertas desde agosto (`docs/12`): **se le vende a la copropiedad** (los administradores son
usuarios); **un administrador maneja varios edificios** (CU-A-15 sube a la primera versión); **el
vencimiento de la cuota lo fija cada edificio** (T-59); y entran también **parqueaderos de visitantes**,
**chat entre residentes** (espera rango, T-55) y **facturación electrónica** (T-58). Antes se trajeron
72 cambios de `main` sin conflictos y se le mostraron sus avisos nuevos (4, 5 y 6 de `avisos/mary.md`).

### 2026-11-23 · Justo · Producto · docs/23 listo para revisión de Daniel

- Afinado docs/23: visitantes usan ALICE; **todos** activan doble cartera en el primer ingreso; escala el **paquete**
  (pase / zonas / operar); operación en BD + **cierre Merkle** de altas y accesos; tokens on-chain solo roles estables.
- Tabla **§10b** con decisiones D1–D8 para autorizar. Aviso en [`avisos/daniel.md`](./avisos/daniel.md) §12.
  Archivo: [`docs/23-propietario-arrendatario-y-vinculos.md`](./23-propietario-arrendatario-y-vinculos.md).

### 2026-11-22 · Justo · Producto · Propietario, arrendatario y vínculos con la vivienda (docs/23)

- Justo cerró en conversación la visión: la Administración carga **propietarios** por CSV (no implica que vivan);
  el propietario registra arrendatario (fechas + facultades), familia y visitantes; quien vive opera el día a día;
  ALICE siempre muestra todos los `lugares`; no hay auto-reclamo de apartamento; el smart contract del edificio no es
  el menú del login.
- Quedó escrito en [`docs/23-propietario-arrendatario-y-vinculos.md`](./23-propietario-arrendatario-y-vinculos.md)
  (borrador con diagramas Mermaid, índice en `docs/README.md`, aviso en [`avisos/justo.md`](./avisos/justo.md)).
  **Aún no es ADR:** Justo lo irá mejorando; Daniel lo cierra cuando toque.

### 2026-11-22 · Justo · Middleware · Correo OTP + fecha nacimiento (T-143, M1–M8)

**Qué:** en `Bloky-Idiky`, migración `014` (`fecha_nacimiento`, `correo_validado_en`), flags en `/yo`,
`POST …/yo/correo/enviar-codigo`, `POST …/yo/correo/verificar-codigo`, `PUT …/yo/datos-basicos`, códigos
por SES (simulado sin llaves), humo en verde. Checklist M1–M8 ✅ en [`docs/20` §2c](./20-alta-e-ingreso-desde-alice.md).

**Sigue:** **M9** desplegar middleware en BLOKY Dev y probar el formulario de ALICE de punta a punta
(correo verificado en SES). M10 cambio 2FA; M11 SES prod.

### 2026-11-22 · Justo · ALICE · Flujo primer ingreso + contrato middleware (T-143)

**Qué:** contrato en [`docs/20` §2c](./20-alta-e-ingreso-desde-alice.md) (correo OTP, datos básicos,
flags `correoValidado`/`fechaNacimiento`, checklist **M1–M11**). En `App-Idiky`, pantallas del primer
ingreso: documento → correo + código → nombre + fecha de nacimiento → billeteras; cliente HTTP listo
para las rutas nuevas. Aviso Justo §9 y tablero T-143 al día.

**Sigue:** middleware M1–M8 hechos; falta M9 (Dev).

### 2026-11-22 · Justo · ALICE · País del celular en el ingreso (T-146, paso 1)

**Qué:** en `App-Idiky`, el login pide país (bandera + indicativo) junto al celular. Catálogo
`GET /api/app/catalogo-paises`; sugerencia por IP (`api.country.is`) → locale del teléfono → CO.
El middleware recibe el celular completo (`+57300…`).

**Verificado en Dev (2026-11-22):** `POST …/enviar-codigo` con `+573053996759` y con `3053996759`
responde `{ canal: "whatsapp", pista: "••• 6759" }` (instancia `Idiky_whatsapp`). Evolution usa el
número sin `+`. Catálogo de 11 países OK.

**Sigue:** país del documento en el primer ingreso; residentes/invitados con país (resto de T-146).

### 2026-11-22 · Justo · Identidad · Datos a capturar, unicidad y fecha de nacimiento (RN-192)

**Qué:** docs/20 §0 — unicidad celular/documento; datos del primer ingreso. **Fecha de nacimiento aprobada** (acuerdo
telefónico con Daniel): **RN-192**, campo `fecha_nacimiento` en el directorio, obligatoria en datos básicos (T-143).

**Sigue:** migración + rutas en middleware; pedirla en ALICE junto al correo (T-143).

### 2026-11-21 · Daniel + IA (Claude) · Documentación al día: resumen del día y qué sigue

- Daniel: *documenta todo lo de hoy para que Justo, Mary y Jeimy trabajen sin problemas*. Se puso al día:
  - [`docs/20`](./20-alta-e-ingreso-desde-alice.md) (el contrato de ALICE): catálogo de países (§1.0), celular con indicativo
    y `celular_repetido` (§1.1), primer ingreso y `documento_no_coincide` (§2), el correo con código por construir (§2c),
    alta de residentes e invitados con documento, `otro_celular` y `celular_de_otra` (§5), quién vota (§6). Revisado contra
    el código de `develop` (`96d7221`).
  - Casos de uso CU-B-03, CU-B-06, CU-B-07, CU-B-08, CU-B-10 y CU-B-14 con lo construido hoy, y su estado en el catálogo.
  - Tablero: T-142 (repetidos resueltos salvo las dos «Mary») y T-145 (BOB ya desplegado).
  - Avisos: Justo §6 (ya nadie nace sin documento) y §10 (versiones y enlace a docs/20); Mary §5 y §6, Jeimy §2 y §3 (el
    correo y las reglas nuevas de personas); guía del correo [`infra/correo-ses.md`](../infra/correo-ses.md).
- **Lo construido hoy** (cada tema tiene su entrada abajo): T-140, T-141, T-123, T-126, T-142, T-144, T-145, RN-364, la
  entrega 0.2.0, quién vota (T-127, RN-365), el correo por SES (ADR-0036) y el WhatsApp por `Idiky_whatsapp` (Justo).
- **Qué sigue, por persona:**
  - **Justo:** ALICE con documento, países y el login (T-125, T-146), y con Daniel conectado, el correo con código y el
    cambio de celular o correo (T-143); el hash para otros países (RN-363); permisos en ALICE (T-137).
  - **Daniel:** verificar en SES los correos de Mary y Jeimy; pedir el acceso de producción de SES; las dos «Mary» y luego
    el índice único de celular; probar la advertencia de copropiedad equivocada con otro reglamento (T-140); cerrar sesiones
    desde BLOKY (T-128); la plantilla de secretos con las variables de SES (`Bloky-Idiky/infra/bloky/secretos.sh`).
  - **Mary:** el §4 de su aviso (apoderado y peso del voto) y revisar que la maqueta no contradiga RN-353 a RN-365.
  - **Jeimy:** solo verificar su correo cuando Daniel la agregue.

### 2026-11-21 · Daniel + IA (Claude) · Correo · idiky.com en Amazon SES (ADR-0036, T-143)

- Daniel: *configuremos lo que se requiera; idiky.com no tiene correo*. Con su sesión en el navegador:
  - **SES (us-east-1):** identidad de dominio `idiky.com` con Easy DKIM → **verificada**. La cuenta está en *sandbox*
    (200 correos al día, solo a direcciones verificadas): sirve para desarrollar.
  - **Cloudflare:** 3 CNAME DKIM (solo DNS) y `_dmarc` TXT `v=DMARC1; p=none;`; resuelven en internet.
  - **IAM:** usuario `idiky-correo-ses`, sin consola, con la política `enviar-correo-desde-idiky` (solo enviar, solo desde
    `*@idiky.com`).
- **Middleware** (`develop` `96d7221`, BLOKY Dev): envío por la API de SES con la firma AWS v4 del almacén (sin librería),
  **simulado sin llaves**; `POST /api/admin/correo/prueba`. 2 pruebas nuevas.
- **Falta (Daniel, `infra/correo-ses.md`):** crear la clave de acceso del usuario y guardarla en el servidor con el comando
  de la guía (nadie más la ve), verificar los correos de prueba (AWS manda un enlace), y antes de salir con personas reales
  pedir el acceso de producción. Verificar el correo de prueba no lo hizo la IA: envía un correo a nombre de Daniel.
- **Hecho después (Daniel + IA):** Daniel creó la clave de acceso y la guardó con el comando de la guía (la IA solo comprobó que
  estuviera, por su largo); BLOKY Dev se volvió a desplegar (`bloky-bd4a324`) y Daniel verificó su correo en SES (us-east-1;
  la identidad hay que crearla como *Dirección de correo electrónico*, no como dominio). **El primer correo real salió** por
  `POST /api/admin/correo/prueba` (`real: true`). Para que otra persona del equipo reciba correos en *sandbox*, se crea su
  identidad igual y ella abre el enlace. **Falta:** el acceso de producción y, con Justo, el código al correo en ALICE (T-143).

### 2026-11-21 · Daniel + IA (Claude) · Cierre del día: repetidos, BOB limpio, entrega 0.2.0 y quién vota (T-127)

- **Celulares repetidos en Dev:** «Carlos Sotom» (el duplicado, sin asignaciones ni sesiones) pasó a un número de prueba. Las dos
  «Mary» **conservan su teléfono** (Daniel): mientras compartan `310•••669` siguen en el informe, el ingreso a ALICE con ese
  número responde «celular repetido» y **no se puede poner todavía el índice único de celular en la base**.
- **BOB:** se quitaron las pruebas de las reglas de persona que ya no viven en BOB (ADR-0025); `probar-bob.mjs` en **61/61**.
- **Entrega 0.2.0** (Git Flow): `release/0.2.0` → `main` con la etiqueta **`v0.2.0`** → `develop`, en **Bloky-Idiky**
  (`main` `aad9faf`, 227 commits nuevos) y **BOB-Idiky** (`main` `4a5a50e`, 17). `main` y `develop` quedan con el mismo
  contenido; BOB ya se puede desplegar desde `main` sin la excepción.
- **T-127 decidido (RN-365):** vota el propietario o el apoderado que él elija (el arrendatario u otro residente de la misma
  copropiedad). Aviso a Mary §3 con lo que falta conciliar (apoderado externo o de otra copropiedad; coeficiente o unidad).
- **Lo de Justo** (ALICE, T-143, T-146) lo desarrolla él; solo se toca con los dos conectados.

### 2026-11-21 · Justo · Evolution · Instancia oficial `Idiky_whatsapp` (T-131, T-132)

**Qué:** la línea exclusiva de WhatsApp de IDIKY en Dev es la instancia Evolution **`Idiky_whatsapp`**.
Se probó el envío a un celular de prueba y llegó. En el servidor:
`EVOLUTION_INSTANCE=Idiky_whatsapp` en `bloky-api.env` (key = `AUTHENTICATION_API_KEY` de
`evolution.env`, sin publicar la key). BLOKY redesplegado
(`ffcd6d8.bloky-96d7221`); el pod expone `EVOLUTION_INSTANCE=Idiky_whatsapp`.
Guía [`infra/guia-de-evolution.md`](../infra/guia-de-evolution.md) §6; script
`infra/evolution/configurar-bloky-evolution.sh` actualizado. La instancia «Justo Soto» ya no la usa
el middleware.

**Sigue:** túnel HTTPS opcional; retirar la instancia de prueba si no hace falta.

### 2026-11-21 · Daniel + IA (Claude) · BLOKY · País del celular y del documento; corregir antes del primer ingreso (T-145, RN-359 a RN-364)

- Daniel: en Unidades no había **país del teléfono**, y no se podía **editar** a alguien que todavía no ha entrado a la app.
- **Construido (T-145):** el middleware lee el catálogo de países de BOB (con **Colombia de respaldo** hasta desplegar BOB con
  T-144) y valida celular y documento con la regla de su país en Unidades, CSV (columna opcional `pais_documento`), «Dar
  acceso», ALICE y la corrección; `GET /api/c/:id/catalogo-identidad` (y su par de ALICE). El formulario de BLOKY trae
  **🇨🇴 +57 por defecto**, los tipos del país y **«🌎 Otro país»** (celular y documento pueden ser de países distintos). El
  directorio guarda `pais_documento` y es único por país + tipo + número (migración común 012); el hash no cambia para Colombia
  y queda nulo para otros países hasta hablarlo con Justo.
- **RN-364:** se guarda el **primer ingreso a ALICE**; mientras no exista, la Administración **corrige nombre, celular y
  documento** («Editar» en Unidades y en la ficha, «Corregir datos» en Equipo), con las mismas revisiones. «Ya entró» dejó de
  deducirse del documento. Para los de antes se tomó de sus sesiones de ALICE (migración 013): **Justo, Olga y Juan Luis** ya
  entraron.
- **BOB desplegado** (aprobado por Daniel, desde `develop` con la excepción y respaldo previo): `570790b.gestion-ccb1b79`. Daniel vio
  que solo salía Colombia: la semilla se amplió a **11 países** (CO, VE, EC, PE, MX, AR, CL, ES, US, PA, BR) y se agregó
  `GET /api/catalogo-paises`, porque la lectura pública de Strapi quitaba los tipos de documento de cada país. BLOKY lo lee
  desde `570790b.bloky-fac544c`.
- Para el **login de ALICE** (que no tiene sesión ni copropiedad): `GET /api/app/catalogo-paises`, público, desplegado en
  `570790b.bloky-ad37c4c`. **Aviso a Justo §10** reescrito con el contrato del login, del primer ingreso y del alta de
  residentes e invitados (Daniel pidió informarle).
- `develop` `ebf94c1`, desplegado `570790b.bloky-ebf94c1`. 5 pruebas nuevas; probado en la app con la API simulada (Otro país
  con celular de México, Editar con los datos cargados).

### 2026-11-21 · Daniel + IA (Claude) · Varios países · Documentos y celulares por país (ADR-0035, RN-358 a RN-363)

- Daniel: IDIKY es para **muchos países**: los tipos de documento y sus reglas de validación se gestionan **en BOB, por país**,
  y la copropiedad, con su país, trae los suyos. Hoy todo asumía Colombia (tipos fijos, una sola validación, celular `+57`,
  identidad sin país).
- **Decidido (ADR-0035):** BOB define países (indicativo, regla del celular) y tipos de documento por país (regla de
  validación); el middleware valida con ese catálogo; **por defecto el país de la copropiedad** (el 99 %), «Otro país» solo en
  los pocos casos; documento y celular de países **independientes** (extranjero con celular de su país); **pasaporte siempre**;
  persona única por **país + tipo + número**; el hash de identidad **no cambia para Colombia** (por confirmar con Justo).
- **Tareas:** T-144 (BOB), T-145 (middleware y BLOKY), T-146 (ALICE, Justo). Aviso a Justo §10.
- **T-144 construido en BOB** (`develop` `0cf70aa`, sin desplegar): colecciones «Países» y «Tipos de documento» con sus reglas
  revisadas en el servidor, semilla de Colombia (CC, CE, PPT, TI, PA) y lectura pública de solo lectura
  (`/api/paises?populate=tiposDocumento`). `scripts/probar-bob.mjs` (Strapi real sobre SQLite): las 11 comprobaciones nuevas
  pasan; **5 fallas viejas** de «persona» (BOB ya no guarda personas, ADR-0025) quedan como estaban.
- En Dev quedó resuelto el celular de Daniel (`3004051582` solo suyo; Olga y Andrés con números de prueba); siguen repetidos
  los de Mary ×2 y Carlos ×2.

### 2026-11-21 · Daniel + IA (Claude) · Identidad · Una persona, un documento, un celular (T-142, T-143, RN-353 a RN-357)

- **Hallazgo:** el directorio solo exigía celular único entre personas **sin** documento; crear o corregir desde IDIKY/BOB no lo
  revisaba y el ingreso escogía a una en silencio. En Dev: **3 celulares repetidos** (Olga / Andrés / Daniel con `300•••582`;
  Mary ×2 con `310•••669`; Carlos ×2 con `300•••567`) y **1 persona sin documento** (Juan Luis Almonacid, EC-201).
- **Decisiones de Daniel:** un celular es de una sola persona y el **documento** la identifica; **nunca existe una persona sin
  documento**. Al dar de alta (Unidades, CSV, «Dar acceso» del colaborador y, en ALICE, los residentes e invitados) se piden
  **nombre, celular, tipo y número de documento** y BLOKY revisa antes: si el documento ya tiene **otro celular**, avisa
  «ya tiene registro en IDIKY con el celular 300•••567» y la Administración **acepta ese celular** o **no continúa** (la
  persona cambia su celular en la app y se vuelve a registrar); si el celular es de otra persona, se rechaza. El primer ingreso
  a ALICE debe **coincidir con el documento reportado**, luego **valida un correo**; cambiar celular o correo usa el otro como
  segundo factor; después, huella y facial (RN-356, RN-357 → **T-143, Justo**, aviso §9).
- **Construido (T-142):** `develop` `754f49c`, desplegado `570790b.bloky-754f49c`. Directorio con `altaConDocumento`,
  `revisarAlta`, `celularesRepetidos`, `sinDocumento`; **se quitó `personaDeLugar`** (creaba personas solo con celular);
  `crearPersona`/`corregirPersona` rechazan el celular de otra; `porCelular` no escoge entre dos (409 `celular_repetido`);
  `POST /api/app/yo/documento` exige que coincida; CSV con `tipo_documento` y `numero_documento`. BLOKY: formulario
  `AltaConDocumento` con el aviso y «Aceptar el celular registrado». 4 pruebas nuevas, 4 actualizadas; probado en la app con la
  API simulada; el informe se consultó contra la base real.
- **Ojo:** mientras sigan repetidos, **entrar a ALICE con `300•••582` responde «celular repetido»** (Olga, Andrés, Daniel), y
  ALICE recibe 422 si agrega residentes o invitados sin documento hasta que Justo actualice sus formularios. **Falta:**
  resolver los repetidos (corregir el celular de quien no corresponde, desde BOB) y después poner en la base el índice único y
  la restricción de documento.

### 2026-11-21 · Daniel + IA (Claude) · BLOKY · El consejo se elige de los residentes, con sus avatares (T-126, RN-351, RN-352)

- Daniel: armar la Junta (consejo) eligiendo de las unidades quién tiene cada rol, identificar al **Presidente** y al
  **Delegado** (decidió que *Delegado* es un **cargo del consejo**) y verlos con su avatar, también en el espacio «Consejo de
  administración» del Equipo. Los **permisos en la app por cargo quedan para después** (con Justo).
- En Equipo → consejo (o comisión): **«Agregar miembro de los residentes»** con buscador por unidad o nombre; el miembro queda
  vinculado a su persona y su unidad; los «por vincular» se vinculan con el mismo selector; sigue pudiéndose agregar a alguien
  que aún no está en BLOKY. Cargo **Delegado** (uno por grupo, como el presidente). Lista por cargo con **👑 presidente** y
  **🎖️ delegado** destacados; en el espacio del consejo del mundo aparecen con **el personaje que armaron en la app** y su
  cargo. La ficha de la unidad muestra el cargo de cada persona en el consejo o las comisiones.
- Middleware: `GET /api/c/:id/equipo/residentes`, `aparienciasMiembros` en el equipo, el PUT rechaza vincular a quien no es
  residente. 2 pruebas nuevas. `develop` `4aac213`, desplegado `179927e.bloky-4aac213`; probado en la app con la API simulada.

### 2026-11-21 · Daniel + IA (Claude) · BLOKY · Los colaboradores entran a la app con su celular, y su ficha (T-123, RN-323, RN-350)

- Daniel: en Equipo se creaban colaboradores pero no se les podía dar el celular para entrar a la app. Decidió que, **como los
  residentes, solo celular y nombre** (RN-323 ajustada: el documento lo completa en ALICE). Reservó **RN-350 … RN-399**.
- En el panel de cada colaborador, **«📱 Acceso a la app»**: dar acceso con el celular (crea o encuentra a la persona en el
  directorio con la asignación `colaborador`), ver si ya entró y quitar el acceso. Retirarlo del equipo también se lo quita.
  **Se corrigió que guardar el equipo borraba el vínculo con la persona** (`personaId`): ahora lo conserva el servidor.
- Daniel pidió además ver lo que el colaborador llena en la app: **«Ver ›»** junto a cada colaborador abre su **ficha** (RN-350):
  nombre, **tipo y número de documento** (a diferencia de los residentes: presta un servicio a la copropiedad), celular, correo,
  billeteras, acceso y su **personaje de la app**, que se puede usar en el equipo.
- `develop` `2da0902` (merges `8c16c81` y `2da0902`), desplegado `3eab6ee.bloky-2da0902`. 3 pruebas nuevas; probado en la app
  con la API simulada (dar acceso, guardar después sin choque, quitar acceso, ficha). Sin sesión las rutas responden 401.
  **Falta:** que un colaborador real entre a ALICE (con Justo).

### 2026-11-21 · Daniel + IA (Claude) · BLOKY · Cómo está conformada cada unidad (T-141, RN-348, RN-349)

- Daniel: lo que el administrador de la unidad crea desde ALICE (residentes, mascotas, invitados) no se veía en BLOKY: la tabla
  solo mostraba al administrador y un «+N». Aprobó las dos recomendaciones: la Administración ve **nombre, rol y celular, no el
  número de documento** (solo si ya entró); y **bloquea o retira a cualquiera sin editar sus datos** (RN-349).
- En «Unidades»: columna **«En la unidad»** (👤 personas · 🐾 mascotas · 🎫 invitados vigentes, *sin entrar* y *bloq.*), **filtros**
  (sin administrador, sin entrar aún, con invitados vigentes, con bloqueados), **resumen** arriba y la **ficha** lateral de cada
  unidad con personas, mascotas, invitados (vigencia), quién los agregó y el **historial** de quienes salieron, con quién y por qué.
- Middleware: `GET /api/c/:id/composicion` y `GET /api/c/:id/unidades/:uid/ficha` (`composicionDeUnidad`, `resumenDeComposicion`),
  2 pruebas nuevas. `develop` `e5640b7`, desplegado `6634b5a.bloky-e5640b7`; probado en la app con la API simulada (datos como
  los de ALICE: bloquear desde la ficha actualiza el conteo y el resumen). Sin sesión la ruta responde 401.
- **El rango RN-300 … RN-349 quedó agotado**: la siguiente regla de la integración necesita rango nuevo en `docs/11` §0.
- En Altos del Bosque, Daniel ya retiró él mismo las 656 huérfanas con «Empezar de nuevo» (un lote; quedan 16 vigentes).

### 2026-11-21 · Daniel + IA (Claude) · BLOKY · «Empezar de nuevo»: el Administrador retira lo anterior él mismo (T-140, RN-347)

- Daniel: *quitar las unidades anteriores tiene que ser sencillo… el Administrador las debe poder retirar, pudo ser un error
  por cargar el documento equivocado*. Aprobó las dos decisiones: **(a)** la estructura con alguna unidad con residentes se
  queda entera; **(b)** se restaura solo el último «Empezar de nuevo» y solo si no se armó nada encima.
- Construido en `feature/T-140-unidades-huerfanas` (`0db0a3a`): flujo «Empezar de nuevo» (botón del terreno, aviso en
  Armar desde documentos, «Retirar estas unidades» en «Sin estructura» solo para las huérfanas), confirmación escribiendo el
  nombre de la copropiedad, **lotes** de retiro (migración `019-lotes-de-retiro.sql`) y «Unidades → Retiradas» con
  restaurar. Quitar una estructura y la reparación de soporte también dejan lote. 5 pruebas nuevas; builds y `probar` pasan;
  el flujo se miró en la app con la API simulada. **El SQL nuevo y la migración no se han corrido contra PostgreSQL.**
- **Desplegado en BLOKY Dev** (Daniel lo aprobó): `develop` `467dbf9` (merge `--no-ff` de la rama), revisión
  `6634b5a.bloky-467dbf9`. La migración `019-lotes-de-retiro.sql` quedó aplicada en Altos del Bosque. El informe de soporte
  (RN-346, solo lectura) contra la base real da **656 huérfanas de 11 estructuras anteriores, ninguna con residentes** (las
  cinco torres de Oasis, dos veces, con mayúsculas y sin ellas, y un «Edificio Cocora» viejo, distinto del vigente). **No se
  retiró nada todavía**: 672 vigentes, 0 lotes.
- Con esto, en Altos del Bosque **Daniel mismo** puede retirar las 656 huérfanas desde «Unidades → Sin estructura → Retirar
  estas unidades» después de desplegar; la ruta de soporte (RN-346) queda como respaldo.

### 2026-11-21 · Daniel + IA (Claude) · BLOKY · Unidades huérfanas y copropiedad equivocada (T-140, RN-343 a RN-346)

- **Causa** de las 656 unidades huérfanas de Altos del Bosque: el guardado del terreno retiraba las estructuras quitadas pero
  **no tocaba sus unidades**, y la pantalla Unidades solo mostraba las de estructuras vivas. Cada vuelta de «quitar y armar
  desde documentos» dejaba vivas las unidades de la vuelta anterior (y sus códigos ocupados).
- **Reglas nuevas** (`docs/05`): **RN-343** quitar una estructura retira sus unidades, con aviso antes y sin dejar si hay
  residentes · **RN-344** al confirmar desde documentos se ve en qué copropiedad (la de BOB) y se compara nombre/NIT/dirección
  del documento; si no coincide hay que marcar «Sí, este documento es de…» · **RN-345** «Sin estructura» en Unidades ·
  **RN-346** reparación con informe en la entrada de administración. Tarea **T-140**.
- **Código** en `Bloky-Idiky`, rama `feature/T-140-unidades-huerfanas` (`db25a5c`, sale de `develop` `e15e867`), **sin merge
  ni despliegue**: `estructura/rutas.ts` (409 `retira_unidades` / `estructura_con_residentes`), `alta/rutas.ts` +
  `ia/anthropic.ts` (la lectura pide también NIT y dirección; 409 `copropiedad_sin_confirmar`), `unidades/rutas.ts`
  (`sinEstructura`, `informeHuerfanas`, `retirarHuerfanas`), `admin/rutas.ts` (`GET`/`POST
  /api/admin/copropiedades/:id/unidades-huerfanas[/retirar]`), y en la app el terreno, «Armar desde documentos» y «Unidades».
  `npm run build` en las dos y `npm run probar` pasan (8 pruebas nuevas). La advertencia y «Sin estructura» se miraron en la
  app con la API simulada. **El SQL nuevo no se ha corrido contra PostgreSQL**: se prueba en BLOKY Dev al desplegar.
- **Pendiente de Daniel:** aprobar el merge a `develop` y el despliegue; después, retirar las huérfanas de Altos del Bosque
  (desde BLOKY con RN-347, o con la ruta de soporte: primero el informe, luego retirar con su total). La reparación **nunca retira una unidad con
  residentes no finalizados**, así que la EC-201 (Juan Luis Almonacid) no se toca aunque fuera huérfana; las que deje, el
  informe las lista.

### 2026-11-21 · Daniel + IA (Claude) · BLOKY Dev · La prueba de «Mi unidad» pasa a EC-201; unidades huérfanas en Altos del Bosque

- La U-0133 que se usó en la prueba de T-135 **no se ve en BLOKY**: Altos del Bosque tiene **672 unidades** en el middleware,
  pero solo **16** son de una estructura que está en el terreno (Edificio Cocora); las otras **656 son de 11 estructuras que ya
  no existen** y la pantalla Unidades no las muestra (dice «672 unidades en 1 estructuras»). Queda como hallazgo aparte.
- Se finalizó la residencia de Olga en la U-0133 (con motivo) y **Daniel creó desde BLOKY** al administrador de la
  **EC-201**: *Juan Luis Almonacid*, con otro celular, para no repetir el de Olga. En ALICE, `/api/app/yo` le da
  `administrador_unidad` con `mi_unidad` completo y los demás permisos de la matriz (sesión de prueba revocada).
- **Dos personas con el mismo celular** (Daniel y Olga): ALICE y BLOKY buscan por celular y siempre gana una. Conviene una
  regla que lo impida o que obligue a elegir.

### 2026-11-21 · Daniel + IA (Claude) · Middleware · Roles y matriz de permisos construidos (T-135, RN-333 a RN-339)

**Qué:** en Bloky-Idiky (`feature/T-135-matriz-de-permisos` → `develop` `e15e867`), desplegado en BLOKY Dev
(`7d7b111.bloky-e15e867`).

- **Datos:** migración común `011-permisos.sql` en el esquema `directorio`: `rol_catalogo`, `modulo`, `permiso`,
  `permisos_version` y `cambio_permisos` (RN-342). Los valores iniciales de docs/20 §4b (`src/permisos/inicial.ts`) se
  siembran una sola vez al arrancar; para BLOKY, Administrador y Delegado con todo (desde T-134, 2026-11-24, la matriz se aplica también en BLOKY: RN-384).
- **Reglas puras** (`reglas.ts`): `normalizarAcciones`, `sumarPermisos` (suma de roles, retirados no cuentan), `permite`,
  `rolDeResidencia`, `rolDeCargo`, `motivoRolInvalido`, `motivoPermisoInvalido`.
- **ALICE:** `/api/app/yo` (y el ingreso y el documento) traen `permisosVersion`, `roles` y `permisos` por lugar y unidad.
  «Mi unidad» decide con la matriz (`ver`/`crear`/`editar`/`eliminar`) y exige estar en la unidad; 403 `sin_permiso`.
  Cambio visible: el residente puede ver su unidad.
- **BOB:** `/api/admin/permisos` (leer), `…/roles/:id` (crear o renombrar), `…/roles/:id/retirar`,
  `…/:rol/:aplicacion/:modulo` (acciones) y `…/cambios`, con el token de administración y `x-bloky-quien`.
- **Verificado:** `npm run probar` (seis pruebas nuevas) y builds; en el servidor, la matriz sembrada (13 roles, 22
  módulos), 401 sin token, y `/api/app/yo` de la persona de prueba con sus permisos (sesión de prueba abierta y revocada).
- **«Mi unidad» con datos reales:** se cargó a la persona de prueba (Olga Lucía Henao, celular de Daniel) como
  **administradora de la unidad U-0133** de Altos del Bosque, por BLOKY (CU-B-07). En ALICE: `/yo` trae la unidad con
  `roles: [administrador_unidad, administrador]` y `mi_unidad` completo; ver → 200, crear una mascota → 201, finalizarla →
  200 (queda finalizada, «Prueba T-135»), y otra unidad (U-0134) → 403 `sin_permiso`. Sesiones de prueba revocadas.
  Roles del Consejo: pendientes de T-126.

### 2026-11-21 · Daniel + IA (Claude) · ALICE · El contrato de permisos de `/api/app/yo` (docs/20 §4b, T-135, T-137)

**Qué:** se escribió, antes de construir, cómo el middleware le dice a ALICE qué módulos ve y qué puede hacer: `roles` y
`permisos` por unidad (suma de los roles de la unidad y de la copropiedad) y por lugar (sin unidad), `permisosVersion`, los
13 identificadores de módulo, el 403 `sin_permiso` con módulo y acción, los valores iniciales de la matriz para ALICE y cómo
se traducen los cargos y las residencias de hoy a roles. Es aditivo: lo que ALICE ya usa no cambia. Justo puede empezar T-137.

### 2026-11-21 · Daniel + IA (Claude) · Prioridad · Qué va primero para que ALICE use el middleware; ruta de WhatsApp cerrada (T-135, T-138, T-139)

**Hallazgo:** del middleware, ALICE usa hoy solo el ingreso, «Mi ficha», el documento, el avatar, la sesión, la cadena y
**«Mi unidad»**; los demás módulos de ALICE corren con la semilla local de `App-Idiky`.

**Orden aprobado por Daniel:**
0. **T-139 · hecho hoy:** `POST /api/app/whatsapp/enviar` era una **puerta abierta** (sin sesión, texto libre desde el
   WhatsApp de IDIKY a cualquier celular del directorio). Ahora, fuera de desarrollo, exige el token de administración
   (`Bearer BLOKY_ADMIN_TOKEN`); sin él, 401. Prueba nueva en `npm run probar`; guía y script de Evolution ajustados.
   En `develop` de Bloky-Idiky (`2dee977`). El cliente `ClienteWhatsApp` de ALICE no lo usa ninguna pantalla.
1. **T-135 (middleware):** roles, módulos y matriz en el directorio con valores iniciales; los roles de hoy se traducen al
   catálogo; `/api/app/yo` devuelve los permisos por unidad (contrato en docs/20 primero); «Mi unidad» aplica la matriz.
2. **T-137 (Justo):** ALICE lee sus permisos, en paralelo desde que esté el contrato.
3. **Módulos de ALICE con servicio**, en este orden propuesto: Visitantes + Portería, Correspondencia, Cartelera, PQRS,
   Reservas; después Pagos y Asambleas.
4. **Lo que no frena a ALICE:** T-138 (BOB «Roles y permisos», nueva al dividir T-135), T-134 (BLOKY «Usuarios»), T-136
   (impersonación).

### 2026-11-21 · Daniel + IA (Claude) · Acceso · Roles desde BOB, matriz de permisos e impersonación (ADR-0034)

**Qué:** revisando con Daniel el acceso de BOB, BLOKY y ALICE, se **reemplazó** el CU-B-18 de la mañana (perfiles libres por
copropiedad) por **roles fijos que define BOB** y una **matriz rol × módulo** única.

- **ADR-0034** (reemplaza ADR-0022 §5): catálogo de roles por categoría —Administración, Consejo de administración,
  Colaboradores (Secretaría, Seguridad, Aseo, Mantenimiento, Contador, Revisor fiscal…), Residentes—; matriz con **Ver ·
  Crear · Editar · Eliminar** (eliminar = anular) para BLOKY y ALICE, editada en BOB, **guardada y aplicada por el
  middleware**; la ley por encima. Delegado y Presidente del consejo son roles distintos. «Junta» pasa a Consejo de
  administración (RN-305, RN-315).
- **Impersonación**: módulo en BOB (también celular) para el rol de soporte de Strapi; copropiedad, unidad y rol; el
  **middleware firma** un pase de un uso; se mantienen las protecciones del ADR-0022.
- **Reglas:** RN-333 a RN-339 rehechas, RN-340 a RN-342 nuevas; RN-161, RN-327 y RN-261 ampliadas. docs/13 §9 (lo de BOB),
  glosario, CU-B-18 reescrito. Tareas **T-134 a T-137**.
- **Avisos:** a **Mary** (quién vota y con qué peso choca con RN-29, RN-51, RN-217; confirmar con abogado) y a **Justo**
  (permisos y pase en ALICE, y la lista de módulos de ALICE).

### 2026-11-21 · Daniel + IA (Claude) · BLOKY · Los perfiles internos (CU-B-18, RN-333 a RN-339)

**Qué:** se definió el caso de uso que faltaba para el manejo de usuarios de BLOKY. Hasta hoy solo entran el Administrador
y el Delegado (RN-161); docs/13 §3 ya decía que ellos crearían los perfiles internos, pero no había CU.

- **Decidido con Daniel:** perfiles **libres con plantillas** (asistente administrativa, contador, revisor fiscal,
  consejero) y que se den a **cualquier persona**, reutilizando el directorio. Los permisos **Sin acceso · Ver · Editar** por
  módulo son la propuesta por defecto (Daniel no tuvo preferencia).
- **Reglas nuevas:** RN-333 (perfiles), RN-334 (niveles por módulo, 403 en el middleware), RN-335 (lo que solo hacen
  Administrador y Delegado), RN-336 (dar el perfil; los datos de contacto de alguien que ya existe no se cambian desde aquí),
  RN-337 (amplía RN-161), RN-338 (efecto inmediato), RN-339 (registro de cambios).
- **Abierto:** avisarle a la persona que ya tiene acceso; los módulos que vienen nacen sin acceso; actos reservados al
  Administrador cuando existan cuotas y multas; ADR-0034 al implementar.

**Reemplazado el mismo día** por ADR-0034 (entrada de arriba): los perfiles los define BOB.

### 2026-11-21 · Daniel + IA (Claude) · BLOKY · Código del ingreso por WhatsApp (T-133, RN-332, CU-B-01)

**Qué:** en el paso 2 del ingreso a BLOKY aparece **«Código por WhatsApp»** junto a «Código por SMS» y
al proveedor del correo. Reutiliza lo que hizo Justo en T-132 (Bloky-Idiky): el cliente de Evolution
(`acceso/evolution.ts`) para enviar, y `acceso/codigos-whatsapp.ts`, que genera el código de seis
números, lo guarda diez minutos en memoria y lo valida una sola vez (Twilio Verify es dueño del código
del SMS y no se puede mandar por WhatsApp).

- **Middleware:** `canalesDisponibles` ofrece `whatsapp` si hay celular y el entorno tiene WhatsApp;
  `/api/acceso/enviar-codigo` y `/verificar-codigo` aceptan `canal: 'sms' | 'whatsapp'` (sin canal,
  SMS: lo de antes sigue igual). Un código pedido por WhatsApp no sirve por SMS. Si el envío falla →
  502 con un mensaje que sugiere el SMS.
- **App:** el botón con el logo de WhatsApp y la pantalla del código dice por dónde se envió.
- **Pruebas:** `npm run probar` (tres pruebas nuevas de RN-332) y el build de la app y del middleware pasan.
- **Ojo:** los códigos viven en la memoria del proceso: si el pod se reinicia, el código pendiente
  deja de servir (se pide otro). Vale para Dev; para producción conviene guardarlos en la base.

**Desplegado y probado:** en `develop` de Bloky-Idiky (`8d4cddd`), BLOKY Dev en `b60ee1a.bloky-8d4cddd`;
`/api/salud` anuncia `whatsapp: evolution`, la instancia está conectada y **Daniel entró con un código
real por WhatsApp**. **Sigue:** número de WhatsApp propio de IDIKY (hoy la instancia es la de Justo) y,
antes de producción, guardar los códigos en la base.

### 2026-11-21 · Daniel + IA (Claude) · Infra · IP nuevas de Daniel y Justo en el firewall (8086)

- **Firewall de Lightsail:** la regla **TCP 8086** (Evolution) quedó con las IP nuevas de Daniel y de
  Justo, que cambiaron con sus operadores; se quitó la IP vieja de Justo. Las IP no se escriben aquí
  (el repositorio es público). 22, 8080–8085 y UDP 10000 siguen igual (abiertas a cualquier origen).
- **Verificado:** el 8086 responde HTTP 200 desde la IP de Daniel. Falta que Justo lo pruebe desde la suya.

### 2026-11-20 · Mary + IA (Claude) · Corte para el equipo y qué falta para salir

Mary: *«hagamos una última validación de lo que está pendiente si quisiéramos sacar la app hoy para
una propiedad»* y *«sí, por favor»* (incluirlo en el resumen). Nuevo corte
[`22-entrega-de-mary-2026-11.md`](./22-entrega-de-mary-2026-11.md): lo construido, qué le toca a
Daniel, Jeimy, Justo y al abogado, y la lista de lo que falta para salir a un edificio real (hoy no
se puede: es la maqueta). **Qué sigue:** que Daniel asigne los rangos nuevos (T-55) y decidir el
piloto de demostración con un administrador real.

### 2026-11-20 · Mary + IA (Claude) · Revisión entre perfiles (RN-469)

Mary: *«revisar si falta algo en la app entre perfiles»*, *«sí, constrúyelo»* y *«lo que no aplique
al perfil no se debe visualizar»*. Cinco arreglos:
1. **Te esperan** en el tablero de la administración: todo lo que residentes y portería dejaron
   esperando una respuesta.
2. **Portería ve el calendario del día** en «Hoy en el edificio».
3. **La minuta del turno** registra ayuda, trasteos y depósitos, y objetos perdidos.
4. **La administración** genera el certificado de pagos por el propietario (Cartera → Certificados
   de pago) y ve los pagos programados.
5. **RN-469:** al familiar y al autorizado no se les muestra lo que decide el propietario o el
   arrendatario (encuestas, obra, pago programado, acuerdo, certificado, preguntas de obra).
   Perfil nuevo en el demo: **Tomás**, familiar de la 402. La semilla sube a la versión 49.
Archivos nuevos: `apps/pwa/src/features/admin/{TeEsperan,PagosProgramadosAdmin,CertificadosAdminPage}.tsx`,
`apps/pwa/pruebas/navegador/entre-perfiles.spec.ts`. Cambiados: `TableroPage`, `CarteraPage`,
`HoyEnElEdificio`, `MinutaTurno`, `EncuestasPage`, `PermisosPage`, `PagoProgramado`, `AcuerdoPago`,
`CertificadoPagos`, `PreguntasProyecto`, `LayoutAdmin`, `App.tsx`, `dominio/reglas.ts`,
`datos/{selectores,semilla}.ts`.

### 2026-11-20 · Mary + IA (Claude) · Acuerdos de pago (CU-A-39, RN-468)

Mary: *«sigamos con el acuerdo de pago, pero hay que crear en la parametrización si en el edificio
es viable que el administrador haga acuerdos de pago»*. En **Cartera**, «Acuerdos de pago»: Sí/No
(por defecto No) y hasta cuántas cuotas. Con Sí, el propietario con algo vencido ve en Cuenta
«¿Te queda difícil pagar todo de una vez?», propone las cuotas y la primera fecha, y la
administración lo aprueba o no (con motivo). La deuda no cambia: se mide lo pagado contra el
calendario («vas al día», «te falta ponerte al día con $X»). T-57 para Jeimy y Daniel (intereses
durante el acuerdo; llevarlo a BLOKY). **Con CU-A-39 se agotó también el rango CU-A de Mary.**
La semilla sube a la versión 48 (el demo los permite, hasta 6 cuotas). Archivos:
`apps/pwa/src/features/admin/AcuerdosPagoAdmin.tsx`, `apps/pwa/src/features/residente/AcuerdoPago.tsx`
y `apps/pwa/pruebas/navegador/acuerdos.spec.ts` (nuevos), `CarteraPage`, `CuentaPage`,
`dominio/{tipos,reglas}.ts`, `datos/{repositorio,semilla}.ts`.

### 2026-11-20 · Mary + IA (Claude) · Todas mis propiedades (CU-R-01 A6, RN-467)

Mary: *«sigamos con el 8»*. Quien tiene varias unidades ve en el inicio «Tus N propiedades» y en
**Mis propiedades** cada una con lo que debe, desde cuándo, el próximo vencimiento y las
solicitudes en curso, con «Pagar esta» y «Entrar a esta unidad». La plata solo la ven propietario
y arrendatario. Como el rango CU-R de Mary se agotó, se amplió CU-R-01 (A6) en lugar de abrir un
caso de uso nuevo. En el demo, Gustavo tiene la 301 y la 502. La semilla sube a la versión 47.
Archivos: `apps/pwa/src/features/residente/PropiedadesPage.tsx` y
`apps/pwa/pruebas/navegador/propiedades.spec.ts` (nuevos), `InicioPage`, `LayoutResidente`,
`App.tsx`, `dominio/reglas.ts`, `datos/{selectores,semilla}.ts`.

### 2026-11-20 · Mary + IA (Claude) · Objetos perdidos (CU-R-49, RN-466)

Mary: *«sigamos con la 9»*. Portería o la administración registran lo encontrado; los residentes
lo ven en **Tu edificio → Objetos perdidos** y dicen «es mío» con una seña; portería lo entrega a
quien comprueba. A los 60 días sin reclamos se da de baja con motivo. La semilla sube a la versión
46. **Con CU-R-49 se agotó el rango CU-R de Mary** (T-55: pedir rangos nuevos de RN y CU-R).
Archivos: `apps/pwa/src/componentes/GestionObjetos.tsx`,
`apps/pwa/src/features/residente/edificio/ObjetosPage.tsx` y
`apps/pwa/pruebas/navegador/objetos.spec.ts` (nuevos), `EdificioPage`, `EdificioAdminPage`,
`LayoutPorteria`, `LayoutResidente`, `App.tsx`, `dominio/{tipos,reglas}.ts`,
`datos/{repositorio,semilla}.ts`.

### 2026-11-20 · Mary + IA (Claude) · Elegir por dónde y de qué me avisan (CU-R-48, RN-465)

Mary: *«con el 6 por favor»*. Desde el perfil, **Mis avisos**: el canal (WhatsApp por defecto, SMS,
correo o solo la app) y los temas que se pueden apagar (pagos, obras, zonas comunes). Lo que
responde a algo que la persona pidió no se apaga. Si falta el dato del canal, sale por el otro.
Cada mensaje guarda ahora a quién y por dónde salió, y la persona ve lo último que le enviamos.
Archivos: `apps/pwa/src/features/residente/AvisosPage.tsx` y
`apps/pwa/pruebas/navegador/avisos.spec.ts` (nuevos), `LayoutResidente`, `App.tsx`,
`dominio/{tipos,reglas}.ts`, `datos/repositorio.ts`.

### 2026-11-20 · Mary + IA (Claude) · Certificado de pagos y calificar la atención (CU-R-46, CU-R-47, CU-A-38)

Mary: *«sigamos con el punto 5, certificado de pagos, y luego con el 7, calificar la atención»*.
- **Certificado de pagos del año** (en Mis comprobantes de pago): documento CP numerado y con código
  de verificación, recibo por recibo y con su total; se congela al emitirlo (RN-463).
- **Calificar la atención**: al quedar resuelta una PQRS, «¿Cómo te atendimos?» con 5 estrellas y
  un comentario (RN-464). La administración ve en la bandeja de PQRS el promedio, la parte
  satisfecha y cuántas faltan.

La semilla sube a la versión 45. Archivos nuevos: `apps/pwa/src/componentes/HojaCertificadoPagos.tsx`,
`apps/pwa/src/features/residente/{CertificadoPagos,CalificarAtencion}.tsx`,
`apps/pwa/pruebas/navegador/certificado-calificacion.spec.ts`. Cambiados: `ComprobantesPage`,
`PqrsPage`, `PqrsAdminPage`, `dominio/{tipos,reglas}.ts`, `datos/{repositorio,semilla}.ts`.

### 2026-11-20 · Mary + IA (Claude) · Edificio sin ascensores (CU-A-37, RN-459)

Mary: *«si la propiedad por ejemplo no tiene ascensores no se debe habilitar esa pregunta para el
administrador»*. El edificio guarda si tiene ascensores (`tieneAscensores`, se define al crearlo en
BLOKY). Sin ascensores, la parametrización de trasteos no los pregunta, el residente no elige
ascensor y los trasteos van uno a la vez (`reglasTrasteoDe`). La semilla sube a la versión 44.

### 2026-11-20 · Mary + IA (Claude) · Depósito del trasteo (CU-A-37, CU-R-44, RN-462)

Mary: *«el depósito también lo parametriza el administrador»* (ya estaba en la parametrización) y
*«sí, agrégalo»* (registrarlo). Cada trasteo trae su depósito fijo. La administración o portería
marcan **recibido**; después del trasteo, **devuelto** (administración o portería) o **retenido
por daños** (solo la administración, con el valor y el motivo). El residente ve en qué va y recibe
un mensaje. T-56 para Jeimy: llevarlo aparte en la contable. La semilla sube a la versión 43
(depósito de $200.000). Archivos: `apps/pwa/src/componentes/DepositoTrasteo.tsx` (nuevo),
`PermisosAdmin`, `HoyEnElEdificio`, `PermisosPage`, `dominio/{tipos,reglas}.ts`,
`datos/{repositorio,semilla}.ts`, `pruebas/navegador/permisos-qr.spec.ts`.

### 2026-11-20 · Mary + IA (Claude) · Parametrización de trasteos (CU-A-37, RN-459)

Mary: *«los horarios de trasteos y los ascensores habilitados para los trasteos los parametriza el
administrador»* y *«también los días de anticipación»*. En **Edificio → Trasteos y obras** el
administrador fija el horario, los días de anticipación, los sábados, el depósito y los ascensores
(cada uno se habilita o se deshabilita, no se borra). El residente elige el ascensor, y cada uno
lleva su propia agenda. La semilla sube a la versión 42 con los ascensores de servicio de las dos
torres. Archivos: `apps/pwa/src/features/admin/edificio/ReglasTrasteoAdmin.tsx` (nuevo),
`PermisosAdmin`, `PermisosPage`, `HoyEnElEdificio`, `dominio/{tipos,reglas}.ts`,
`datos/{repositorio,semilla}.ts`, `pruebas/navegador/permisos-qr.spec.ts`.

### 2026-11-20 · Mary + IA (Claude) · Trasteos, obras en el apartamento y QR real (CU-R-44, CU-R-45, CU-A-37, CU-R-10)

Mary: *«1, 2 y 3 por favor»*. Quedan tres cosas en el demo:
- **Trasteos:** el residente pide el permiso en Mi unidad → Trasteos y obras, con el horario, la
  anticipación, sin domingos ni festivos y sin cruzarse con otro trasteo.
- **Obras en el apartamento:** el permiso lleva los trabajadores con su documento.
- **Aprobación y portería:** la administración los aprueba o no (con motivo) en Edificio. Portería
  los ve en **Hoy en el edificio** y marca el trasteo como hecho.
- **QR real y escaneable:** el código del visitante es un QR de verdad, generado sin librerías
  (`utilidades/qr.ts`, ADR-0005 actualizado). Se comprobó con un lector estándar. Se puede
  compartir como imagen o por WhatsApp, y portería lo escanea con la cámara donde el navegador
  lo permite.

Reglas RN-459 a RN-461, a la espera de número (T-55). La semilla sube a la versión 41.
Archivos nuevos: `apps/pwa/src/utilidades/qr.ts`,
`apps/pwa/src/features/residente/{PermisosPage,CompartirCodigo}.tsx`,
`apps/pwa/src/features/admin/edificio/PermisosAdmin.tsx`,
`apps/pwa/src/features/porteria/{EscanearQr,HoyEnElEdificio}.tsx`,
`apps/pwa/pruebas/navegador/permisos-qr.spec.ts`. Cambiados: `componentes/CodigoVisual.tsx`,
`VisitantesPage`, `ValidarVisitantePage`, `TurnoPage`, `MiUnidadPage`, `EdificioAdminPage`,
`App.tsx`, `LayoutResidente`, `dominio/{tipos,reglas}.ts`, `datos/{repositorio,semilla}.ts`.

### 2026-11-20 · Mary + IA (Claude) · Quién define el pronto pago (CU-A-31, RN-450)

Mary: *«el que define el % de descuento es el administrador cuando crea el edificio»*. Queda en
CU-A-31, RN-450 (`docs/05`) y T-54: en BLOKY va en la creación del edificio («Arma tu
copropiedad», CU-B-03). Y *«en la parametrización debe tener la opción»*: «¿Aplica descuento por
pronto pago? Sí / No», por defecto No, como el interés de mora. Sin cambios de código: en el demo el
administrador ya lo activa o lo apaga en Cartera.

### 2026-11-20 · Mary + IA (Claude) · Para competir: nueve funciones nuevas (CU-R-35 … CU-R-43, CU-A-31 … CU-A-36)

Mary: *«la idea es salir siendo competitivos»* y *«por favor implementar los puntos propuestos
del 1 al 9»*. Quedan en el demo:
1. **Descuento por pronto pago** (la administración lo configura en Cartera; el propietario ve
   cuánto se ahorra; el recibo lo muestra aparte).
2. **Pago programado** de la cuota de administración (simulado).
3. **Cuentas claras** del mes.
4. **Documentos del edificio**.
5. **Encuestas rápidas**.
6. **Reportar un daño con foto**, como PQRS de mantenimiento.
7. **Calendario del edificio**.
8. **Clasificados entre vecinos**.
9. **Pedir ayuda a portería**: portería la ve arriba de su pantalla.

Para el propietario: la entrada **«Tu edificio»** en el inicio. Para la administración: **Edificio** en la consola.
El rango RN de Mary se agotó: las reglas van como **PN-01 … PN-09** en `docs/05` hasta que el
integrador asigne otro (T-55). Tareas para otros: T-51 (Jeimy, descuento en la contable), T-52
(cuentas claras desde la contable), T-53 (pago programado real), T-54 (llevarlo a BLOKY y
ALICE). La semilla sube a la versión 40.
Archivos nuevos: `apps/pwa/src/features/residente/edificio/` (6 pantallas),
`apps/pwa/src/features/admin/edificio/` (6), `apps/pwa/src/features/residente/{PagoProgramado,PedirAyuda,ReportarDano}.tsx`,
`apps/pwa/src/features/admin/ProntoPagoTarjeta.tsx`,
`apps/pwa/src/componentes/{AvisoProntoPago,ResultadosEncuesta,AlertasAyuda,FotoDano}.tsx`,
`apps/pwa/pruebas/navegador/competir.spec.ts`. Cambiados: `dominio/{tipos,reglas}.ts`,
`datos/{repositorio,selectores,semilla}.ts`, `utilidades/descarga.ts`, `App.tsx`, los layouts,
`InicioPage`, `CuentaPage`, `PagoPage`, `PqrsPage`, `PqrsAdminPage`, `CarteraPage`,
`TurnoPage` y `HojaReciboCaja`.

### 2026-11-20 · Mary + IA (Claude) · Proyectos: lo pagado, con qué se paga y preguntas (CU-R-32, CU-A-28, RN-238, RN-239)

Mary: *«me gustó la propuesta de los 3 primeros numerales, por favor aplicar»*. En el tablero de
cada obra el propietario ve ahora **con qué se paga** y **lo pagado hasta hoy frente al
presupuesto** (RN-238; hoy lo escribe el administrador en cada avance, con backend saldrá de la
contable: T-50). Y puede **preguntar sobre la obra**: la administración responde desde la consola
y la respuesta la ven todos **sin el nombre de quien preguntó** (RN-239), para que nadie se
sienta señalado. Además, *«el título está en negro y no se ve por el fondo en degradé»*: los
títulos de las pantallas de la app (`.encabezado-pagina .titulo`) van en blanco sobre el
degradado. La semilla sube a la versión 39. **Rango de reglas de Mary agotado** (RN-239): las
siguientes se piden al integrador.
Archivos: `apps/pwa/src/features/residente/PreguntasProyecto.tsx` y
`apps/pwa/src/features/admin/PreguntasPorResponder.tsx` (nuevos),
`apps/pwa/src/componentes/TableroProyecto.tsx`, `apps/pwa/src/features/residente/ProyectosPage.tsx`,
`apps/pwa/src/features/admin/ProyectosAdminPage.tsx`, `apps/pwa/src/estilos/layout.css`,
`apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/datos/{repositorio,semilla}.ts`,
`apps/pwa/pruebas/navegador/proyectos.spec.ts` (nuevo).

### 2026-11-16 · Justo · Cierre de sesión · Documentación para el equipo

**Qué:** resumen del día en [`daniel.md`](./avisos/daniel.md) §10 (billeteras T-129 en Dev, secreto
proxy, avatar T-90 middleware+app en `develop`, CU-R-34/RN-191, notas de passkey). Catálogo CU-R-34
y tablero T-90 al día. Todo en `main` del arnés.

**Para retomar:** leer §10 del aviso a Daniel; probar avatar en teléfono; Mary puede revisar CU-R-34.

### 2026-11-16 · Justo · ALICE · App del avatar (T-90, pasos 2–4)

**Qué:** en `App-Idiky` `develop` @ `85d89c7`: modelo RN-261, `Personaje`,
`EditorAvatarPage` (galerías, al azar, hombre/mujer, Guardar → `PUT /api/app/yo/apariencia`) y
toque en la barra superior. Si no hay apariencia guardada, muestra un por defecto por nombre
sin obligar a guardar.

**Sigue:** probar en teléfono; ver igual en BLOKY.

### 2026-11-16 · Justo · ALICE · Middleware del avatar (T-90, paso 1)

**Qué:** `GET` / `PUT /api/app/yo/apariencia` con Bearer de ALICE (RN-191); guarda en
`directorio.persona.apariencia` (mismo campo que BLOKY). Prueba de humo OK.

**Sigue:** app Flutter (personaje + editor + barra). CU-R-34 / plan en `residente.md`.

### 2026-11-16 · Justo · ALICE · Caso de uso y plan del avatar (CU-R-34, T-90)

**Qué:** documentado **CU-R-34** (personalizar mi avatar en ALICE: crear si no hay, editar el por
defecto), **RN-191**, contrato en docs/20 (`GET`/`PUT /api/app/yo/apariencia`) y plan de
construcción en cinco pasos. Reutiliza RN-261 / RN-297 (`persona.apariencia` en el directorio): el
mismo personaje en el teléfono y en BLOKY, para residente, colaborador, Administrador y Delegado.

**Sigue:** implementar T-90 (middleware + Flutter). Avisar a Mary del borrador CU-R-34 (rango CU-R).

### 2026-11-16 · Justo · ALICE · Alta de billeteras en el primer login vía middleware (T-129, A2)

**Qué:** se quitó «Leer código QR» del ingreso. Tras WhatsApp: si falta documento → lo pide; si faltan
billeteras → passkey en el teléfono y `POST /api/app/cadena/alta` + `…/firma`. El middleware proxifica a
BOB (`/api/cuentas-polygon/servicio/alta*`) con `IDIKY_CADENA_PROXY_TOKEN` (= `BOB_API_TOKEN` del
middleware). ALICE **no** usa `ALTA_QR_JWT` en el flujo feliz.

**Ramas:** `Bloky-Idiky` `develop` · `BOB-Idiky` `develop` · `App-Idiky`
`feature/T-106-preparar-reuniones-video`. Contrato: docs/20 §2b. Aviso: [`daniel.md`](./avisos/daniel.md) §9b.

**Despliegue Dev:** `levantar.sh` inyecta `IDIKY_CADENA_PROXY_TOKEN` desde `BOB_API_TOKEN`; script
`BOB-Idiky/infra/gestion/conectar-cadena-proxy.sh` para fijarlo en secretos. Publicar `bloky` +
`gestion` desde `develop`. Probar: login sin billeteras → huella → entrar.

### 2026-11-15 · Justo · Cierre de sesión · Todo en GitHub + aviso a Daniel

**Repos:** `Bloky-Idiky` `develop` `c5b887a` (presencia RN-190 + diálogo web) desplegado
`394a419.bloky-c5b887a`. `App-Idiky` `feature/T-106-…` `3337794` mergeada a `develop` (Asambleas,
traslado, sesión persistente). Arnés `Justo_dev` → `main` (bitácora, RN-190, docs/18·20·21,
[`avisos/daniel.md`](./avisos/daniel.md) §9).

**Para el equipo / Daniel:** leer §9 de `avisos/daniel.md` (qué quedó, qué no, cómo probar).

### 2026-11-15 · Justo · ALICE · Sesión persistente en almacén seguro (docs/20 §3)

**Qué:** el Bearer de ALICE ya se guardaba tras el código, pero al reiniciar la app se pedía
login otra vez. Ahora al abrir se llama `GET /api/app/yo`; si el token sigue vivo, entra sin
WhatsApp. **Cerrar sesión** (Cuenta) llama `POST /api/app/salir` y borra el token del Keystore /
Keychain. Rama `App-Idiky` `feature/T-106-preparar-reuniones-video`.

**Para probar:** ingresar → matar la app → abrir de nuevo → debe entrar solo; Cuenta → Cerrar sesión
→ vuelve a pedir celular y código.

### 2026-11-15 · Justo · Reuniones · Diálogo de traslado en la web (RN-190)

**Problema:** de la app al computador, «Entrar» en BLOKY abría la sala y cerraba el teléfono sin preguntar
(`window.confirm` tras abrir pestaña en blanco no se veía bien).

**Hecho:** la consola pregunta en la página («Trasladar aquí» / Cancelar) y solo entonces abre la sala.
Rama `feature/T-106-presencia-traslado` → `develop`.

### 2026-11-15 · Justo · Reuniones · Un dispositivo por persona (RN-190, T-106)

**Qué:** si ya estás en la reunión (ALICE o BLOKY) y entras desde otro sitio, el middleware responde
`409 ya_en_otro_dispositivo`; el cliente pregunta si trasladar; al confirmar, el primero cierra por latido
(15 s). Presencia en `presencia_reunion`, TTL 60 s sin latido. Código: `Bloky-Idiky`
`feature/T-106-presencia-traslado` · ALICE `feature/T-106-preparar-reuniones-video`.

**Para probar:** entrar en el teléfono y luego en la web (o al revés) → diálogo → Trasladar → en ≤15 s
queda un solo «Justo» en participantes.

### 2026-11-15 · Justo · ALICE · Asambleas = reuniones del middleware + Bearer (T-106, RN-325)

**Problema:** la pestaña Asambleas mostraba maqueta local; las reuniones de BLOKY no aparecían.

**Hecho:**
- Middleware: la guardia de `/api/c/…` acepta cookie BLOKY **o** Bearer ALICE (RN-325).
- ALICE (`feature/T-106-preparar-reuniones-video`): Asambleas usa `ReunionesPage` (lista del mes, pull-to-refresh, Entrar a Jitsi).
- docs/18 §5.2 actualizado.

**Para probar:** login con celular → Asambleas → debe verse Prueba1 (y las del mes); deslizar para refrescar; Entrar pide pase (desde 30 min antes).

### 2026-11-15 · Justo · Middleware · Admin/Delegado entran a ALICE (RN-327 ampliada, T-132)

**Opción B de docs/21:** Administrador y Delegado vigentes cuentan para ALICE. `lugares` trae
`administracion: { rol }` aunque no haya unidad ni colaborador. Código en `Bloky-Idiky`
`feature/T-132-alice-admin-delegado` → `develop` → BLOKY Dev. Contrato docs/20 §4, RN-327, ADR-0032 §6.
Aviso a Daniel en `avisos/daniel.md` §8b (pendiente: qué pantallas ve quien entra solo por administración).

**Para probar:** celular `3053996759` (Delegado Pruebas IDIKY) → Continuar → código WhatsApp (ya no `403`).

### 2026-11-15 · Justo · Docs · Delegado en BLOKY sin acceso a ALICE (RN-327)

Diagnóstico del hueco (antes del arreglo): [`21-delegado-en-bloky-sin-acceso-a-alice.md`](./21-delegado-en-bloky-sin-acceso-a-alice.md).
Cerrado el mismo día con la ampliación de RN-327 (entrada de arriba).

### 2026-11-15 · Justo · ALICE · Login celular + código WhatsApp (T-132, docs/20)

**Middleware** (`Bloky-Idiky`, Dev): `/api/app/acceso/enviar-codigo` genera OTP y lo manda por Evolution
cuando hay `EVOLUTION_*` (Twilio intacto para BLOKY).

**ALICE** (`App-Idiky` `feature/T-106-preparar-reuniones-video`): puerta pide solo celular; Bearer de ALICE.

**Para probar:** celular registrado en el directorio (residente, colaborador, Administrador o Delegado) → Continuar → código por WhatsApp → Entrar.

### 2026-11-15 · Justo · Middleware · WhatsApp por celular del directorio (T-132, RN-331)

**Hecho y desplegado en BLOKY Dev** (4d0507c.bloky-b9dbe8c): el middleware busca a la persona con `porCelular` y manda
un texto por Evolution (`POST /api/app/whatsapp/enviar`). Cliente en ALICE:
`lib/servicios/whatsapp/cliente.dart`. Vars `EVOLUTION_URL` / `EVOLUTION_API_KEY` /
`EVOLUTION_INSTANCE` en secretos de BLOKY (no en git). BLOKY llega a Evolution por
`10.0.2.2:8086` (`allow_host_loopback` en el pod). Guía: [`infra/guia-de-evolution.md`](../infra/guia-de-evolution.md) §8.

**Ramas:** `Bloky-Idiky` `feature/T-132-whatsapp-por-celular` · `App-Idiky` `feature/T-132-cliente-whatsapp` ·
docs en `idiky` `Justo_dev`.

**Sigue (histórico 2026-11-15):** completar `EVOLUTION_*` y el número dedicado.
**Cerrado 2026-11-21:** instancia oficial **`Idiky_whatsapp`** (ver entrada de hoy arriba).

### 2026-11-14 · Justo · Infra · Guía Evolution para el equipo + prueba WhatsApp ok (T-131)

**Qué:** se escribió [`infra/guia-de-evolution.md`](../infra/guia-de-evolution.md) para que Daniel
(y cualquiera) sepa entrar al Manager, dónde leer la API key (sin ponerla en git), cómo mandar un
`sendText` en UTF-8 y el estado actual. Mensaje de prueba **llegó** al celular. Avisos Justo §7 y
Daniel §8 actualizados.

**Sigue (mañana):** número telefónico dedicado de IDIKY, vincularlo en Evolution y documentarlo en
la guía. Túnel `evolution-dev` opcional.

### 2026-11-14 · Justo · Infra · Evolution: QR no salía; subir a v2.3.7 y aligerar Baileys (T-131)

**Qué:** en el Manager aparecía «Scan the QR code» sin código. En el servidor,
`/instance/connect` devolvía `{"count":0}` y Baileys entraba en bucle de arranque (v2.2.3).
Ajuste según issues de Evolution (#2437): imagen **v2.3.7**, `CONFIG_SESSION_PHONE_VERSION`,
cache local (sin Redis para Baileys), menos historial en Dev, `NODE_OPTIONS=ipv4first`.

**Sigue:** redesplegar `evolution`, borrar instancias viejas en el Manager y crear una nueva para
escanear el QR.

### 2026-11-13 · Justo · Infra · Evolution API desplegado en Dev (T-131, ADR-0033)

**Qué:** desplegado `origin/main` (`f21acfc`) con `infra/desplegar.sh … evolution` desde la máquina
de Justo. Pod `idiky-evolution` en **8086**: `/salud` → `ok`, `/revision.txt` → `f21acfc`. Memoria
tras el despliegue: ~2,1 GB disponibles; el pod usa ~260 MB (API ~176 MB). Instancia WhatsApp
`prueba-idiky` creada (Baileys); el endpoint `/instance/connect` aún no devolvió QR (`count:0`) —
suele hacer falta el túnel HTTPS o reintentar el emparejamiento.

**Fix de camino:** el primer intento falló porque Windows metía CRLF en los scripts al armar el
tar (`set: Illegal option -`). Quedó en `desplegar.sh` (rama Justo, a integrar a `main`) quitar
los CR antes de subir.

**Sigue:** escanear QR con número de prueba cuando Evolution lo entregue; túnel
`evolution-dev.idiky.com` con Daniel si hace falta; marcar T-131 ✅ al vincular.

### 2026-11-13 · Daniel + IA (Claude) · Infra · Servidor listo para Evolution API (T-131, ADR-0033)

**Qué:** se dejó `idiky-dev` (Lightsail) preparado para que Justo despliegue `evolution`. **No se
desplegó ni se reinició nada.**

- **Firewall de Lightsail:** regla nueva **TCP 8086**, abierta **solo a las IP de Justo y de Daniel**
  (no a todo internet: Evolution controla el WhatsApp de IDIKY). 8080–8085, 22 y UDP 10000 siguen igual.
  Si alguien cambia de red, Daniel actualiza la regla.
- **Llave de Justo:** verificada en `/home/idiky/.ssh/authorized_keys` (comentario `idiky-Justo`,
  ED25519), **sin restricción de comando**: sirve para desplegar, no solo para el volcado de T-119.
- **Secretos:** `infra/evolution/secretos.sh` del commit `761470a` (comprobado idéntico al del
  repositorio antes de correrlo), como `idiky`. Quedaron `evolution.env` y `evolution-postgres.env`
  (600) y `SERVER_URL=http://<ip-del-servidor>:8086`, sin `CAMBIAR-POR`. **No se vuelve a correr.**
- **Capacidad:** 8086 libre; unos 2,2 GB de RAM disponibles y 4 GB de swap, suficiente para los
  ~1,2 GB de Evolution.

**Sigue (Justo):** `infra/desplegar.sh origin/main evolution`, comprobar `/salud` y la memoria, crear
la instancia y escanear el QR con un número de prueba. **Sigue (Daniel):** la ruta del túnel
`evolution-dev.idiky.com` si hace falta HTTPS (al crearla, cambiar `SERVER_URL` y redesplegar); y el
reinicio pendiente del servidor con sus actualizaciones de seguridad (28, Lightsail avisa
CVE-2026-98432), en un momento sin pruebas.

### 2026-11-12 · Daniel + IA (Claude) · Acceso · Twilio falla en Colombia: se prepara Amazon SNS para el SMS (T-18, T-109)

**Qué:** Twilio no entregó los códigos de verificación a celulares colombianos (cuenta de prueba;
en ella los caller IDs solo se verifican por SMS). Se decidió **cambiar el SMS de BLOKY a Amazon SNS**,
**pero solo cuando AWS apruebe la cuenta**:

- **SNS (us-east-1):** en el entorno de pruebas (sandbox), con dos celulares verificados (el código de
  AWS sí llegó), tipo de mensaje **Transaccional**, registro de entregas en CloudWatch y límite de gasto
  de USD 1 (AWS no deja subirlo sin soporte).
- **Caso de soporte de AWS `179452787500566`** (2026-11-12): salida del sandbox (*SMS Production
  Access*) y límite a USD 5. OTP a Colombia, unos 100 SMS al mes. Sin respuesta al 2026-11-13.
- **Cómo es hoy en BLOKY** (`Bloky-Idiky/apps/bloky-api/src/acceso/twilio.ts`): Twilio Verify genera,
  envía y valida el código. **SNS solo envía**, así que BLOKY tendrá que generar el código, guardarlo
  con hash y vencimiento en PostgreSQL y validarlo, manteniendo el bloqueo por intentos de
  `servicio.ts`. Se descartaron Pinpoint OTP (AWS lo retiró el 2026-10-30) y Cognito (rehacer el ingreso).

**Sigue:** cuando AWS apruebe, ADR del cambio de proveedor y el cambio en `Bloky-Idiky` (un
`acceso/sns.ts` con la misma interfaz `EnviadorCodigos`), en una `feature/` desde `develop`. Hasta
entonces **Twilio sigue en uso**: no quitarlo.

### 2026-11-12 · Justo · Infra · Evolution API (WhatsApp) como servicio Idiky (T-131, ADR-0033)

**Qué:** servicio **`evolution`** en pod propio `idiky-evolution`, puerto **8086** — no dentro de
BOB. Piezas: nginx + `evoapicloud/evolution-api:v2.2.3` + PostgreSQL 15 + Redis 7.
`infra/evolution/` (proxy, secretos, comun.env, README), registrado en `levantar.sh` y
`desplegar.sh`. ADR-0033.

**Sigue:** en el servidor, `secretos.sh` + completar `SERVER_URL`; abrir **TCP 8086** en el
firewall de Lightsail; `infra/desplegar.sh origin/main evolution`; crear instancia y escanear QR
con un número de prueba. Opcional: ruta `evolution-dev.idiky.com` en el túnel.

### 2026-11-12 · Mary + IA (Claude) · Portería: turno, entradas y salidas, minuta (CU-P-01, CU-P-02, RN-234 a RN-237)

Mary: *«sí, constrúyelo»*, sobre la propuesta de cuatro puntos. En el puesto de portería:
**abrir y cerrar el turno** (con la entrega para el siguiente, y «Lo que dejó el turno anterior»);
al validar un código, **«Entró»** a pie o en vehículo con placa, y **«Salió»** desde «Adentro
ahora»; **novedades**; **«¿De quién es esta placa?»** (residente, visitante de hoy o desconocida);
y la **minuta** del turno. La administración la lee en la consola (**Portería**). El botón de la
barra de portería que decía «Cerrar turno» y solo salía de la app ahora dice «Salir». La semilla
sube a la versión 38 con el turno de anoche cerrado. T-08 y T-19 quedan ✅. No se abrió un CU
nuevo (CU-P-04 es del rango de integración): la minuta completa CU-P-01 y CU-P-02.
Archivos: `apps/pwa/src/features/porteria/GestionTurno.tsx`, `apps/pwa/src/componentes/MinutaTurno.tsx`
y `apps/pwa/src/features/admin/MinutasPage.tsx` (nuevos),
`apps/pwa/src/features/porteria/{TurnoPage,ValidarVisitantePage}.tsx`,
`apps/pwa/src/componentes/{LayoutPorteria,LayoutAdmin}.tsx`, `apps/pwa/src/App.tsx`,
`apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/datos/{repositorio,selectores,semilla}.ts`.

**Pruebas:** `apps/pwa/pruebas/navegador/porteria.spec.ts` (3 nuevas); **78 en verde**.

### 2026-11-12 · Mary + IA (Claude) · Portería pasa a Mary

Mary: *«hablé con Jeimy y me corresponde hacer lo de portería»*. Reemplaza la nota del
2026-11-10 («Portería es de Jeimy»): T-08 y T-19 quedan a nombre de Mary. Las decisiones abiertas
están en `docs/casos-de-uso/porteria.md`, «Lo que falta decidir».

### 2026-11-12 · Mary + IA (Claude) · Directorio de teléfonos útiles (CU-R-17, RN-232, RN-233)

Mary: *«le agregaría que los proveedores solo los viera el administrador y el consejo»*. En el
inicio del residente, **«Teléfonos útiles y emergencias»**: por grupos, con «Llamar», y las
emergencias primero (el 123). En la consola, **Directorio**: la administración agrega, cambia y
desactiva contactos, y marca a los miembros del **consejo**, que ven a los proveedores. La
semilla sube a la versión 37 con contactos de ejemplo y Andrés en el consejo. Además se corrigió
una citación de ejemplo de la cartelera que decía «las unidades en mora no tienen voto»
(contradecía RN-221 y el tono de §6 bis).
Archivos: `apps/pwa/src/componentes/ListaDirectorio.tsx`,
`apps/pwa/src/features/residente/DirectorioPage.tsx` y
`apps/pwa/src/features/admin/DirectorioAdminPage.tsx` (nuevos), `apps/pwa/src/App.tsx`,
`apps/pwa/src/componentes/{LayoutAdmin,LayoutResidente}.tsx`,
`apps/pwa/src/features/residente/InicioPage.tsx`, `apps/pwa/src/dominio/{tipos,reglas}.ts`,
`apps/pwa/src/datos/{repositorio,selectores,semilla}.ts`.

**Pruebas:** `apps/pwa/pruebas/navegador/directorio.spec.ts` (2 nuevas); **75 en verde**.

### 2026-11-10 · Mary + IA (Claude) · Vehículos y mascotas (CU-R-15, RN-230, RN-231)

Mary: *«vamos con vehículos y mascotas»*. En **Mi unidad → Vehículos y mascotas** el propietario
o el arrendatario registra carros, motos y bicicletas —placa con formato colombiano, única en el
edificio, y el parqueadero de la unidad— y mascotas —nombre, especie, raza y foto, **sin usuario**,
como en BLOKY (RN-321)—. Se dan de baja, no se borran. La administración los ve en el detalle de
cada unidad. La semilla sube a la versión 36 con un carro y una perra de ejemplo en la 402.
Archivos: `apps/pwa/src/features/residente/VehiculosMascotasPage.tsx` (nuevo),
`apps/pwa/src/features/residente/MiUnidadPage.tsx`, `apps/pwa/src/features/admin/UnidadesPage.tsx`,
`apps/pwa/src/App.tsx`, `apps/pwa/src/dominio/{tipos,reglas}.ts`,
`apps/pwa/src/datos/{repositorio,selectores,semilla}.ts`.

**Pruebas:** `apps/pwa/pruebas/navegador/vehiculos-mascotas.spec.ts` (2 nuevas); **73 en verde**.

### 2026-11-10 · Mary + IA (Claude) · Mi apartamento lo maneja una inmobiliaria (CU-R-33, RN-228, RN-229)

Mary: *«en las opciones para el propietario, crear la opción para elegir si tiene el apartamento
por inmobiliaria y si esta es la que asiste a asambleas y paga la administración»*. Reemplaza el
«representante que hace todo» documentado antes. En **Mi unidad → Inmobiliaria** el propietario
la registra (nombre, NIT, celular, correo), marca si **asiste a las asambleas** y si **paga la
administración**, y adjunta el **soporte**, que es obligatorio. En **Unidades** de la consola la
administración lo revisa y la recibe o la rechaza con motivo. Recibida, si asiste, cada asamblea le
crea su poder y le llega la citación; si paga, le llegan los recordatorios y las gracias. Para el
tope de poderes, las unidades de un mismo propietario cuentan como una (RN-229).
Archivos: `apps/pwa/src/features/residente/InmobiliariaUnidad.tsx` y
`apps/pwa/src/features/admin/InmobiliariasPorRevisar.tsx` (nuevos),
`apps/pwa/src/features/residente/{MiUnidadPage,ApoderadoPermanente,AsambleaDetallePage}.tsx`,
`apps/pwa/src/features/admin/UnidadesPage.tsx`, `apps/pwa/src/dominio/{tipos,reglas}.ts`,
`apps/pwa/src/datos/repositorio.ts`.

**Pruebas:** `apps/pwa/pruebas/navegador/inmobiliaria.spec.ts` (3 nuevas); **71 en verde**.

### 2026-11-10 · Mary + IA (Claude) · El representante del propietario: inmobiliaria o apoderado (CU-R-33)

Mary: *«hay propietarios que se van del país o tienen muchas propiedades y dejan a un apoderado
para que les administre»*; sobre las inmobiliarias: *«entiendo que hacen todo»*. Documentado
**CU-R-33**: el propietario deja un **representante** (persona o inmobiliaria) que hace todo lo
suyo en esa unidad (RN-228) y vota como su apoderado permanente (RN-227); para el tope, las
unidades de un mismo propietario cuentan como una (RN-229). **El soporte es obligatorio** (foto del
poder o del contrato), y la administración lo revisa antes de recibirlo (Mary: *«debe existir
algún soporte, porque cómo lo creas»*). **Por construir.**
**Para el abogado:** si basta registrarlo en la app o hay que ver el poder general o el contrato.

### 2026-11-10 · Mary + IA (Claude) · El apoderado permanente (CU-R-23 A6, RN-227)

Mary: *«sí, construye la propuesta del apoderado»*. En **Mi unidad → Apoderado permanente** el
propietario deja a quien lo representa siempre. Lo acepta el apoderado una vez, si tiene la app
(«Te piden ser apoderado permanente», en su inicio), y la administración lo recibe una vez
(Asambleas de la consola). Desde ahí, cada asamblea convocada o instalada le crea **su poder
sola**. En la asamblea, **«Esta vez voy yo»** lo quita solo para esa; «Retirar» lo quita del todo y
revoca los poderes de las asambleas abiertas. Cada asamblea sigue teniendo su poder (RN-31) y se
respeta el tope (RN-220). Para BLOKY va con RN-309, a Daniel (aviso 2).
Archivos: `apps/pwa/src/features/residente/ApoderadoPermanente.tsx` (nuevo),
`apps/pwa/src/features/residente/{MiUnidadPage,PoderesPorAceptar,InicioPage,AsambleaDetallePage}.tsx`,
`apps/pwa/src/features/admin/AsambleasAdminPage.tsx`, `apps/pwa/src/dominio/{tipos,reglas}.ts`,
`apps/pwa/src/datos/repositorio.ts`.

**Pruebas:** `apps/pwa/pruebas/navegador/apoderado-permanente.spec.ts` (2 nuevas); **68 en verde**.

### 2026-11-10 · Mary + IA (Claude) · Mary está de acuerdo con RN-316 (aviso 2)

Mary: *«sí, de acuerdo con lo propuesto en votaciones»*: el secretario abre cada votación con un
tiempo máximo, puede extenderlo sin pasarlo y corrige la redacción solo antes de abrirla (RN-316).
Con esto Mary respondió los tres avisos de `docs/avisos/mary.md`; los cierra Daniel.

### 2026-11-10 · Mary + IA (Claude) · En BLOKY, la Administración crea al propietario (aviso 3, T-127)

Mary: *«la persona que crea BLOKY es el propietario»*. El residente que crea la Administración
en BLOKY (RN-320) es el **propietario** de la unidad, como en su RN-63, y **puede ser residente o
no** (RN-68); los demás los agrega él
(RN-321). Anotado en `docs/avisos/mary.md` para Daniel, que cierra el aviso.

### 2026-11-10 · Mary + IA (Claude) · Fecha límite de poderes y el apoderado permanente (aviso 2, RN-309)

Mary, sobre RN-309 de Daniel: de acuerdo con la fecha límite de entrega de poderes en cada
reunión. Y pide: *«si hay un propietario el cual tiene apoderado, debe quedar parametrizado en su
perfil para evitar cada asamblea solicitar el poder»*.

**Choca con lo decidido el 2026-10-11** (*«los poderes para cada asamblea son independientes»*,
RN-31). **Propuesta, por confirmar con Mary y Daniel:** un **apoderado permanente** en el perfil
del propietario. Para cada asamblea, Idiky le crea el poder de esa asamblea solo, antes de la
fecha límite. Así cada asamblea sigue teniendo su poder (RN-31 se conserva), pero el propietario no
lo tiene que pedir cada vez. Puede quitarlo para una asamblea puntual, o del todo.
**Para el abogado:** si un poder general, que sirve para varias asambleas, es válido o lo debe
permitir el reglamento. **Mary, 2026-11-10: de acuerdo con la propuesta** (*«de acuerdo con lo de
los poderes»*). Falta que Daniel la lleve a BLOKY junto con RN-309.

### 2026-11-10 · Mary + IA (Claude) · Portería es de Jeimy

Mary: *«es de Jeimy, lo que defina ella se debe ver en la app de ese perfil»*. Portería (T-08,
T-19: minuta, registro de entrada y salida, turnos) la define **Jeimy**; lo que ella decida se
construye en la consola de portería (`apps/pwa/src/features/porteria/`). Mary no la toca.
Las cuatro decisiones abiertas siguen en `docs/casos-de-uso/porteria.md`, «Lo que falta decidir».

### 2026-11-10 · Mary + IA (Claude) · Textos amables para el propietario (convenciones §6 bis)

Mary: *«sí, me gusta»*, sobre cambiar «$… vencido · N días de mora» por algo amable. En la app
del propietario:
- Inicio y Mi cuenta dicen **«$… pendiente desde el …»** en vez de «vencido · N días de mora»; al
  día: «¡Gracias por estar al día!».
- La etiqueta de la cuota vencida dice **«Pendiente»**, sin rojo (`ChipCuota paraPropietario`); la
  consola sigue diciendo «Vencida».
- Reservas: «Para reservar, ponte al día», sin rojo ni «bloqueadas».
- Asamblea con restricción de voto (RN-221) y paz y salvo, reescritos sin «mora».
Ninguna regla cambia: solo las palabras. Archivos: `apps/pwa/src/dominio/reglas.ts`
(`pendienteDesde` y dos mensajes), `apps/pwa/src/componentes/Etiquetas.tsx`,
`apps/pwa/src/features/residente/{InicioPage,CuentaPage,PagoPage,PazYSalvoPage,ReservasPage}.tsx`.
**66 en verde.**

### 2026-11-10 · Mary + IA (Claude) · Recordatorios de pago amables, y el tono con el propietario (CU-S-06, RN-226)

Mary: *«vamos con el recordatorio de pagos»*, y en el camino: *«solamente recordar un par de
días antes del vencimiento»*, *«si está al día, agradecer por el pago»*, *«con los propietarios
debemos ser cuidadosos y estratégicos»* y *«siempre debemos cuidar al propietario para que no se
sienta juzgado, la app debe ser muy amigable»*. En la consola, **Cartera → Recordatorios de
pago** (apagados por defecto; 2 días antes, de 1 a 5): un solo mensaje amable a los propietarios
antes de vencer, y **las gracias** cuando se aplica un pago. **No hay mensaje de cuota vencida.**
El propietario los ve en Mi cuenta, «Mensajes que te enviamos». El tono quedó como regla del
proyecto en `docs/08-convenciones.md` §6 bis.
Archivos: `apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/datos/repositorio.ts`,
`apps/pwa/src/features/admin/CarteraPage.tsx`, `apps/pwa/src/features/residente/CuentaPage.tsx`.

**Pruebas:** `apps/pwa/pruebas/navegador/recordatorio-pago.spec.ts` (3 nuevas) y
`cuota-automatica.spec.ts` (la tarjeta); **66 en verde**.

**Resuelto el mismo día:** los textos del propietario se suavizaron (entrada de arriba).

### 2026-11-10 · Mary + IA (Claude) · La cuota ordinaria se genera sola cada mes (CU-S-01, RN-225)

Mary: *«constrúyela, por favor»*. En la consola, **Cartera → Cuota mensual automática**: el
administrador la configura una vez (concepto, valor por punto de coeficiente y día del mes, de
1 a 28) y desde ese día Idiky genera sola la ordinaria del mes para todas las unidades, con el
mismo cálculo que la manual y nunca dos veces el mismo mes (RN-22). Se puede apagar; lo generado
queda en su historial. Las extraordinarias siguen siendo a mano (necesitan acta). En el demo el
proceso corre al abrir la app y al guardar; en BLOKY lo correrá el servidor (**T-49**, Daniel y
Jeimy).
Archivos: `apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/datos/{repositorio,selectores}.ts`,
`apps/pwa/src/features/admin/CarteraPage.tsx`.

**Pruebas:** `apps/pwa/pruebas/navegador/cuota-automatica.spec.ts` (2 nuevas); **63 en verde**.

### 2026-11-10 · Mary + IA (Claude) · La opción «cobra interés de mora» en la consola (RN-42, T-48)

Mary: *«si está en BLOKY está bien; para el administrador debe estar la opción si aplica o no
para el edificio»*. En la consola del demo, **Cartera → Interés de mora: «Se cobra» / «No se
cobra»**, por defecto «Se cobra» (art. 30), con quién la cambió y cuándo. El cálculo no se
construye todavía (se acuerda con la contable). Para BLOKY queda **T-48** a Daniel.
Archivos: `apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/datos/repositorio.ts`,
`apps/pwa/src/features/admin/CarteraPage.tsx`.

**Pruebas:** `apps/pwa/pruebas/navegador/interes-mora.spec.ts` (2 nuevas); **62 en verde**.

### 2026-11-10 · Mary + IA (Claude) · Cobrar o no el interés de mora lo decide el edificio (RN-42)

Mary: *«los intereses de mora están parametrizados por ley, no obstante hay edificios en que se
cobra o no»*. En la parametrización, el administrador marca si su edificio **cobra interés de
mora (Sí/No)**; la tasa es la de la ley, o una inferior aprobada por la asamblea. Actualizados
CU-A-25 (paso 1 y A1) y RN-42. **Para el abogado:** si «no cobrar» exige acta de asamblea.

### 2026-11-10 · Mary + IA (Claude) · La tasa de mora la registra el administrador (CU-A-25)

Mary: *«el interés de mora lo debe registrar el administrador en la parametrización»*. Cambia lo
decidido el 2026-10-15: ya no la carga IDIKY desde BOB, sino el administrador en la
parametrización de su edificio. T-47 queda retirada; CU-A-25 y §3 quinquies, actualizados.
Solo documentación por ahora.

### 2026-11-10 · Mary + IA (Claude) · Mis comprobantes de pago (CU-R-19)

Mary: *«sí, vamos con los comprobantes»*. En **Mi cuenta → Mis comprobantes de pago** el
propietario ve todos sus recibos de caja (RN-77), abre cualquiera y lo **descarga en PDF**; al
terminar de pagar, «Descargar el comprobante» lo lleva a su recibo. Los anulados se ven marcados
con su motivo (RN-78). La misma hoja se descarga desde la consola (Pagos). Además, Mary: *«el
tema de impresión ya es obsoleto»*: todos los botones «Imprimir o guardar en PDF» del demo pasan
a **«Descargar PDF»** (comprobante, estado de cuenta, paz y salvo y citación); el mecanismo no
cambia.
Archivos: `apps/pwa/src/componentes/HojaReciboCaja.tsx` y
`apps/pwa/src/features/residente/ComprobantesPage.tsx` (nuevos), `apps/pwa/src/App.tsx`,
`apps/pwa/src/features/residente/{CuentaPage,PagoPage,EstadoCuentaPage,PazYSalvoPage,AsambleaDetallePage}.tsx`,
`apps/pwa/src/features/admin/{PagosPage,PazYSalvoAdminPage,CitacionAsamblea}.tsx`.

**Pruebas:** `apps/pwa/pruebas/navegador/comprobantes.spec.ts` (2 nuevas) y `cartera.spec.ts`
(el nombre del botón); **59 en verde**.

**Decidido (Mary, 2026-11-10):** la **citación impresa** para quien no tiene correo se queda
como opción (RN-219), aunque *«hoy todo el mundo tiene correo»*: es el caso raro, no el normal.

### 2026-11-05 · BLOKY · El CSV de residentes como plantilla (RN-328)

- Daniel: el CSV debe traer **todas las unidades ya listadas**, como una plantilla para llenar y cargar, aunque no se hayan
  generado. Ahora la descarga incluye las que salen de la estructura con el código que van a tener (el mismo cálculo da los
  mismos códigos), el botón aparece aunque no haya unidades, y al cargar se generan primero las que falten. Probado en local
  con una copropiedad sin unidades: 112 listadas, un celular llenado → 112 unidades y 1 administrador creados.
- Rama `feature/T-122-csv-plantilla`, fusionada a `develop` desde una copia aparte (la carpeta principal la usaba otra
  sesión, que renumeró su enlace de invitado a RN-329 y RN-330). Desplegado (`f532f00.bloky-9b128bc`). Un despliegue mío
  coincidió con uno de esa sesión y el candado lo detuvo sin tocar nada (`fallo-75` en el registro).

### 2026-11-05 · BLOKY · El enlace personal de cada invitado a una reunión (T-130, RN-329, RN-330)

- Daniel: los invitados a una reunión no podían entrar; Jitsi les pedía usuario y contraseña. Causa: desde el 2026-11-04
  Jitsi solo acepta pases firmados (ADR-0030) y el middleware solo se los daba a quien tiene sesión en BLOKY; los
  invitados externos no la tienen. Las cuentas con contraseña de Jitsi ya no existen.
- Ahora cada invitado recibe al guardar la reunión un **código al azar y su enlace**, `/invitacion/<copropiedad>/<código>`
  (página pública de BLOKY). A la hora, «Entrar a la reunión» le da un pase de invitado con su nombre, sin moderar ni
  votar. En la lista de reuniones: **«Copiar invitación»** por invitado y **«Copiar todas las invitaciones»** (un mensaje
  con tema, fecha y enlace para pegar en WhatsApp o correo). Al editar se conservan los enlaces; quitar a alguien
  invalida el suyo. Solo la Administración y quien conduce ven los enlaces. La migración 017 da código a los invitados
  de las reuniones que ya existían.
- Rutas sin sesión: `GET /api/invitacion/:id/:código` y `POST …/entrar` (POST, para que la vista previa de WhatsApp no
  firme pases). Las entradas quedan en la bitácora como `pase_invitado`.
- `Bloky-Idiky` `develop` `30d0e99`. Pruebas del middleware pasan; BLOKY compila; probado en local con la API simulada
  (copiar invitación, página del invitado, enlace inválido). Se numeró primero RN-328 y RN-329, pero RN-328 ya era del
  CSV de residentes (otra sesión del mismo día): se renumeró a RN-329 y RN-330 (`3558103`).
- **Desplegado** en BLOKY Dev (`f532f00.bloky-30d0e99`): la migración 017 corrió en las cinco copropiedades y los 3 invitados
  que ya existían tienen enlace; la invitación de uno real responde (su reunión ya estaba cerrada: «Esta reunión ya terminó»).
- **Sigue:** que Daniel pruebe con un invitado de verdad en una reunión nueva; con T-109, enviar este mismo enlace por correo.

### 2026-11-05 · BLOKY · El primer residente de cada unidad desde un CSV (RN-328)

- Daniel: descargar un CSV con todas las unidades, llenar el celular de cada una y volver a cargarlo, para asignar el primer
  residente sin hacerlo de a uno. En «Unidades»: **«⬇ Descargar CSV»** (punto y coma y BOM, para Excel) y **«⬆ Cargar CSV»**,
  que revisa fila por fila antes de crear (crear · ya estaba · sin celular · error con línea y motivo) y crea al confirmar.
- Rama `feature/T-122-csv-residentes`; pruebas del middleware pasan; probado en local (2 por crear, 109 vacías, 1 con error;
  al confirmar, 2 creados). Desplegado (`eea647c.bloky-a4bf428`).
- Ojo: la carpeta principal de `Bloky-Idiky` está en `feature/T-130-enlace-de-invitado` con cambios de otra sesión, y
  `.claude/launch.json` de `idiky` también; no se tocaron. La fusión a `develop` se hizo desde una copia aparte.

### 2026-11-05 · BLOKY · Unidades, residentes y el ingreso de ALICE construidos (T-120, T-121, T-122, T-124)

- **T-120 (CU-B-06):** cada unidad con su código único (`T2-502`), puesto solo y editable; «Generar desde la estructura»
  crea las que faltan (pisos y unidades por piso, casas, locales, parqueaderos, depósitos), nunca sobre lo del reglamento.
  Migración `015`; ficha «Unidades» en BLOKY.
- **T-121 / T-122 (CU-B-07):** en «Unidades», la Administración crea al administrador de cada unidad con su celular (y su
  nombre si lo sabe), y lo bloquea, desbloquea o retira con motivo. La persona nace sin documento en el directorio
  (migración común `009`), con asignación `residente` de origen `bloky`; su unidad y rol en la tabla `residencia`
  (migración `016`).
- **T-124 (docs/20 §1 a §5):** `/api/app/acceso/*` por celular o documento, token de ALICE de 30 días (audiencia propia:
  no se cruza con la cookie de BLOKY), `/api/app/yo` con los lugares (copropiedades → unidades con código y rol, o cargo),
  completar el documento uniendo personas (migración común `010`, `unida_a`), y la gestión de la unidad (residentes,
  invitados con fechas, mascotas; bloquear y retirar sin dejarla sin administrador).
- Ramas `feature/T-120-unidades`, `feature/T-121-residentes`, `feature/T-124-ingreso-alice`; pruebas del middleware pasan;
  probado en local con la API simulada. Desplegado en AWS (`a2e7311.bloky-015ee35`); las migraciones corrieron en las cinco
  copropiedades. **Falta:** el token en las reuniones (docs/20 §6), los colaboradores como personas (T-123), cerrar sesiones
  desde BLOKY (T-128), ALICE (T-125, Justo) y una prueba real con SMS (Twilio en modo de prueba).
- Ojo: por error se subió `.claude/launch.json` con rutas locales (`f90880f`); se devolvió a como estaba (`6757b8a`).

### 2026-11-05 · Daniel · Residentes, colaboradores y el ingreso de ALICE (ADR-0032, RN-318 a RN-327)

- Daniel pidió el módulo para crear residentes y colaboradores, sus roles, y el ingreso único de ALICE con la lista de
  copropiedades y roles. Revisión de lo que había: el directorio sin roles de la copropiedad en uso, el ingreso solo para
  Administrador y Delegado y solo con cookie, la tabla `unidad` sin código único ni quien la lea, colaboradores sin ser
  personas, miembros de juntas por vincular.
- **Decidido (ADR-0032):** unidad con código `T2-502` (del PDF o generada desde la estructura); la Administración crea un
  residente por unidad (administrador de la unidad) y él agrega residentes, mascotas (sin usuario) e invitados con fechas;
  la persona nace sin documento y lo completa en ALICE la primera vez (si ya existía, se une), y ALICE manda crear sus
  billeteras; el colaborador es persona (documento, celular, correo; su rol es su cargo); se bloquea por unidad; ALICE tiene
  token de 30 días que se renueva, vale para las reuniones; el ingreso devuelve dónde está y con qué rol.
- Escritos: CU-B-06 y CU-B-07, RN-318 a RN-327, **docs/20** (contrato de la API para ALICE), tareas **T-120 a T-129** (rango
  ampliado a T-120 … T-159), aviso 6 para Justo y aviso 3 para Mary (quién vota, T-127). Por construir: T-120 a T-124.

### 2026-11-05 · Justo · ALICE · Sección Reuniones + Entrar a Jitsi (T-106)

**Qué** (`App-Idiky`, `feature/T-106-preparar-reuniones-video`): pantalla **Reuniones** (mes,
tarjetas, Entrar / Asumir), acceso desde el inicio (reemplaza Solicitudes en la rejilla), cliente
`GET …/reuniones` + `POST …/entrar` + `…/asumir`, roles del pase ampliados, `ContextoMiddleware`
con `copropiedadId` tras el login. Sin SMS real: lista simulada; Entrar exige cookie. Guía local:
[`App-Idiky/docs/reuniones-video.md`](https://github.com/neuroneter/App-Idiky/blob/feature/T-106-preparar-reuniones-video/docs/reuniones-video.md)
(incluye prueba manual). Tests: `reuniones_video_test.dart` (lista + entrar mock).

**Bloqueo para Entrar real:** Twilio / Verified Caller IDs (Daniel). Hasta entonces, `111111` solo
muestra la UI; no abre Jitsi Dev.

### 2026-11-05 · Justo · ALICE · Puerta Flutter = documento → SMS (como BLOKY, T-106 / T-87)

**Qué** (`App-Idiky`, `feature/T-106-preparar-reuniones-video`): la pantalla de ingreso deja de pedir
celular + cédula juntos. Ahora es el mismo patrón que la web de BLOKY: **tipo y número de
documento** → código por SMS al celular registrado. Cliente HTTP del middleware en
`lib/servicios/acceso/`. **Por defecto habla con Dev** (`ACCESO_MIDDLEWARE=true`):
`/api/acceso/identificar|enviar-codigo|verificar-codigo` y guarda `bloky_sesion` (la reutiliza
`/entrar`). Semilla local solo con `ACCESO_MIDDLEWARE=false`. Launch: «ALICE (middleware Dev)».
Guía: [`App-Idiky/docs/acceso-middleware.md`](https://github.com/neuroneter/App-Idiky/blob/feature/T-106-preparar-reuniones-video/docs/acceso-middleware.md).

### 2026-11-05 · Justo · Docs · Diagnóstico T-87: sesión ALICE + firma Polygon por el middleware

**Qué:** [`docs/19-diagnostico-alice-sesion-y-polygon.md`](./19-diagnostico-alice-sesion-y-polygon.md)
para discutir con Daniel. Separa **sesión de persona** (documento + SMS, mismo patrón que BLOKY) de
la **passkey** (firma en el teléfono; la privada no sale). Conclusión técnica: el HTTP de alta y
movimientos **sí puede pasar primero por el middleware**; el teléfono solo firma el challenge.
Opciones A–E, preguntas concretas y criterio de cierre de T-87. Enlazado desde el índice, avisos
Justo/Daniel §2 y la nota de T-87 en el tablero.

**No decide:** sigue abierto si el plugin se muda al middleware o el middleware hace proxy a BOB, y
si Flutter recibe Bearer además de la cookie.

### 2026-11-05 · Justo · Arnés · Traer `main` a `Justo_dev` (T-106, ADR-0031)

**Qué:** merge de `origin/main` en `Justo_dev` para trabajar las reuniones con video desde la rama
propia. El ADR local «un contrato por copropiedad» pasó de **0029 → 0031** (en `main`, el 0029 es
Lightsail y el 0030 es la autorización de reuniones). Quedan en la rama la guía
[`18-reuniones-con-video.md`](./18-reuniones-con-video.md), RN-302…317 y el aviso 3 actualizado.

**Sigue:** alinear ALICE (`feature/T-106-preparar-reuniones-video`) al contrato `/entrar` y construir
la entrada a la reunión.

### 2026-11-04 · Daniel · Docs · Guía de las reuniones con video para conectar ALICE (T-106)

- **Qué:** [`docs/18-reuniones-con-video.md`](./18-reuniones-con-video.md) reúne lo hecho con Jitsi y el pase:
  cómo funciona, el contrato real de `/entrar`, la configuración de Jitsi y su trampa (`JICOFO_ENABLE_AUTH=0`),
  cómo firmar un pase de prueba en el servidor, y qué ajustar en la rama de ALICE de Justo (camino, respuesta y
  roles distintos a los que propuso). Enlazada desde el índice de `docs/` y el aviso 3 de Justo.
- **Qué sigue:** Justo conecta ALICE el 2026-11-05. Queda abierto cómo entran los propietarios desde ALICE
  (T-87, aviso 4) y que su celular esté verificado en Twilio (la cuenta está en prueba).

### 2026-11-04 · Daniel · Jitsi · Jitsi en modo de pases: entra solo quien trae el pase de BLOKY (T-106, RN-302)

- **Por qué:** en la prueba, Jitsi (con cuentas internas) pedía «Log-in» al anfitrión y al suplente: no sabía lo
  que BLOKY decía de ellos. Daniel pidió pasarlo de una vez (era la parte de Justo, aviso 3).
- **Qué:** `Jitsi-Streaming-Idiky` `infra/jitsi/comun.env` → `AUTH_TYPE=jwt`, llave pública por ASAP desde el
  middleware, `ENABLE_GUESTS=0`, `token_affiliation`, `ENABLE_AUTO_OWNER=false` y `JICOFO_ENABLE_AUTH=0`. En
  `main` y `develop`, desplegado (`jitsi-9a5eac9`). En BLOKY, `BLOKY_JITSI_ACEPTA_PASES=si` (copia previa del
  archivo de secretos: `.antes-pases`).
- **Probado con pases reales firmados por el middleware:** anfitrión → moderador; participante → participante;
  sin pase → pide usuario y no entra. La primera versión hacía moderador al participante (jicofo con
  autenticación); se corrigió y se volvió a probar.
- **Qué sigue:** Daniel y Justo entran a su reunión de «Pruebas IDIKY» desde BLOKY. Falta (Justo): la sala espera
  al anfitrión, cámara y micrófono por permiso, avisar quién entra y sale; aviso 3 actualizado.

### 2026-11-04 · Daniel · BLOKY · Primera prueba real de reuniones: el pase sin Jitsi listo no deja entrar (CU-B-15)

- **Qué pasó:** Daniel creó el cliente «Pruebas IDIKY» en BOB, pero no se había aprovisionado en BLOKY («IDIKY
  todavía está preparando…»); se aprovisionó (es el botón «Aprovisionar en BLOKY» de BOB). Luego, con una reunión
  de Daniel (anfitrión) y Justo (suplente), Jitsi dijo «Authentication failed» a los dos: sigue con cuentas
  internas y rechaza un pase que no sabe leer.
- **Arreglo:** `BLOKY_JITSI_ACEPTA_PASES` (por defecto `no`): el enlace va sin pase hasta que Jitsi esté en modo de
  pases (aviso 3 de Justo). En BLOKY Dev, `f08bb3d.bloky-4b3f4a7`.
- **Qué sigue:** volver a entrar; mientras tanto, la sala la abre quien tenga cuenta en Jitsi (guía de Jitsi).

### 2026-11-04 · Daniel · BLOKY · Editar una reunión programada (CU-B-15, RN-317)

- **Por qué:** al probar la primera entrega de T-106, una reunión quedó a otra hora por error y no se podía corregir.
- **Qué:** botón «Editar» en Reuniones y `POST /api/c/:id/reuniones/:rid/editar`. Se corrige todo menos la sala
  mientras la reunión siga programada (aunque haya pasado la hora); si cambia de mes, pide cupo en ese mes. Queda en
  la bitácora con lo de antes y lo de después.
- **Dónde:** `Bloky-Idiky`, rama `feature/RN-317-editar-reuniones`, integrada en `develop` y desplegada en BLOKY Dev
  (`9cb0cbe.bloky-dfc28d4`). Pruebas del middleware y compilación de las dos apps, bien; **la pantalla la prueba Daniel**.

### 2026-11-03 · Daniel · BLOKY · Primera entrega de T-106: pase firmado y conducción de las reuniones (CU-B-15)

- **Hecho en `Bloky-Idiky`** (rama `feature/T-106-pase-reuniones`, integrada a `develop` y desplegada en BLOKY Dev): reglas
  RN-302 a RN-316 en el middleware; migración 014 (suplentes, secretario, estados *abierta* y *cerrada*, extensión); el pase
  firmado con la llave privada del middleware (RS256) y la llave pública servida para Jitsi; rutas para entrar, abrir,
  asumir, extender, terminar y asignar secretario; y en la pantalla, elegir anfitrión, suplentes y secretario, y los
  botones de conducción. La llave la crea `infra/bloky/secretos.sh` (ya creada en el servidor, sin mostrarse).
- **Probado:** pruebas del middleware (todo pasa, con una firma real verificada con la llave pública y rechazada con otra) y
  compilación de las dos apps. **Sin probar:** la pantalla con una reunión real.
- **Por confirmar con Daniel:** detalles fijados al construir (Administración entra por derecho, 30 minutos antes, hasta 5
  suplentes, extensión de a 15 minutos). Jitsi todavía acepta el enlace sin pase: falta la parte de Justo.

### 2026-11-03 · Daniel · Plan de T-106 y avisos para todo el equipo

- **T-106 va por partes** ([plan en CU-B-15](./casos-de-uso/bloky.md#plan-de-construcción-2026-11-03)): no se puede hacer
  completo porque faltan los correos (T-109), las unidades y propietarios (CU-B-06, CU-B-07), las asambleas en BLOKY y
  la parte de Jitsi y ALICE de Justo. La primera entrega es el middleware y BLOKY: llaves, anfitrión, suplentes y
  secretario, estados y el pase firmado. El **formato del pase** quedó propuesto en ADR-0030, por acordar con Justo.
- **Avisos nuevos:** `docs/avisos/mary.md` (la mudanza a AWS y la confirmación de RN-309 y RN-316) y
  `docs/avisos/jeimy.md` (la mudanza a AWS); el de Justo, con el formato del pase. `CLAUDE.md` 0b ahora muestra los
  avisos a los tres.

### 2026-11-03 · Daniel · BLOKY · Quién entra a una reunión con video (CU-B-15, ADR-0030)

- **Decidido con Daniel:** nadie entra sin pase firmado por el middleware; entran por derecho los propietarios o sus
  apoderados, el anfitrión, sus suplentes y el secretario, y los demás solo invitados por correo antes de empezar; una
  conexión por persona y un votante por unidad (quien dio poder entra sin voto); se vota siempre en ALICE; la reunión
  la abre el anfitrión y la cierran él o el secretario, no el horario; el secretario conduce votaciones, palabra,
  cámara y micrófono. Escrito en [ADR-0030](./adr/0030-autorizacion-de-las-reuniones-con-video.md), RN-302 a RN-316 y
  la segunda parte de CU-B-15. Nada construido todavía (T-106).
- **Por confirmar con Mary:** el plazo de los poderes (RN-309) y cómo conduce el secretario las votaciones (RN-316),
  porque tocan sus reglas de asamblea (RN-212 a RN-220).
- **Para Justo:** actualización del aviso 3, con lo que toca en Jitsi y en ALICE.

### 2026-11-03 · Daniel · Infra · Justo opera el entorno al mismo nivel que el responsable de integración

- **Decisión de Daniel:** Justo administra y despliega todo el entorno de desarrollo, igual que él (`docs/17` regla 6). Se avisan
  antes de desplegar.
- **Hecho en el servidor:** su llave en `~idiky/.ssh/authorized_keys` (acceso completo como `idiky`) y un usuario `justo` con sudo,
  solo con esa llave (`infra/README.md` §9).
- **Documentación:** `CLAUDE.md`, `docs/17`, las guías de `infra/` y los README de BOB-Idiky, Bloky-Idiky y Jitsi-Streaming-Idiky ya
  dicen «el responsable de integración o Justo»; de paso se quitaron de esos repositorios los pasos de LangFlow, las reglas de Azure y
  el estado viejo de Jitsi.
- **Falta, de Daniel:** el usuario IAM de AWS para Justo (con MFA), Cloudflare, GitHub, su usuario de BOB y la clave del entorno por
  canal privado.

### 2026-11-03 · Daniel · BOB · Traer la base de la nube a la máquina de quien desarrolla BOB (T-119)

- **Pedido:** Justo desarrolla módulos de BOB en su máquina y quería apuntar su Strapi local a la base de la nube. **No se hace:**
  en `npm run develop` Strapi borra tablas y columnas según el código de la rama, y lo haría sobre la base compartida.
- **Hecho:** `BOB-Idiky/infra/gestion/traer-base-de-la-nube.sh` descarga el volcado de BOB, lo verifica y reemplaza la base del
  contenedor local `gestion-postgres`; `volcado-desarrollo.sh` lo genera en el servidor (con `pg_dump -f` y `podman cp`, no por la
  salida de `podman exec`). La llave de quien lo use se autoriza **restringida** a ese volcado: `autorizar-llave.sh` con
  `IDIKY_SOLO_VOLCADO_BOB=si`. `levantar.sh` lo reinstala en cada despliegue de BOB. La IA de Justo lo encuentra en el
  `CLAUDE.md` de BOB-Idiky.
- **Probado el 2026-11-03:** descarga completa (55 tablas), restauración en un PostgreSQL de prueba que luego se borró (55 tablas y
  los 4 usuarios del panel; reemplazó una tabla basura) y una llave restringida de prueba (no abre consola, no reenvía puertos y no
  lee secretos; se quitó).
- **Qué sigue:** que Justo envíe su llave pública `.pub` y autorizarla con `IDIKY_SOLO_VOLCADO_BOB=si`; integrar la rama a `main` de
  BOB en la próxima entrega.

### 2026-11-03 · Daniel · Infra · La documentación pasa al servidor de AWS (ADR-0029)

- **Hecho:** [ADR-0029](./adr/0029-entorno-de-desarrollo-en-aws-lightsail.md) registra la mudanza a AWS Lightsail. `CLAUDE.md`,
  `infra/README.md`, la guía de despliegue, la de Jitsi y `nuevo-servicio.md` ya describen el servidor nuevo: sin LangFlow, sin
  `verificar-vecino.sh` (queda como histórico), firewall de Lightsail, techo de 3,5 GB con swap, reinicio probado, y las dos
  trampas nuevas (volcados cortados por `podman exec` e ingreso a BLOKY por la IP). Los nombres públicos no cambian; la IP se
  pide al responsable de integración.
- **Para el equipo:** traer `main` a su rama. Nadie cambia URLs de `bloky-dev`, `bob-dev` ni `jitsi-dev`; PWA y contable sí
  cambian de IP. Quien despliegue necesita su llave autorizada en el servidor nuevo (`autorizar-llave.sh`).
- **Qué sigue:** respaldo diario de BLOKY, corregir `respaldo.sh`, rotar credenciales y la prueba de video en Jitsi.

### 2026-11-01 · Daniel · Infra · Inventario del servidor y plan de migración a AWS Lightsail

- **Decisión de Daniel:** mudar el entorno de desarrollo del servidor de Azure, compartido con LangFlow, a AWS Lightsail
  (`us-east-1`). Daniel eligió el plan de **4 GB y 24 USD al mes** sobre el de 8 GB por ahorro, con swap de 4 GB obligatorio.
  Daniel aprobó el plan. Creada la instancia `idiky-dev` en Virginia (`us-east-1a`, Ubuntu 22.04), con IP estática `idiky-dev-ip` y
  firewall TCP 22, TCP 8080-8085 y UDP 10000; el 80 quedó cerrado. Virginia fue la región más rápida desde Colombia (103 ms).
- **Hecho:** inventario de solo lectura como `idiky`, sin detener ni cambiar nada: lo único escrito fue la foto
  `vecino-base.txt`. LangFlow sigue igual en la foto de antes y después. Plan completo en
  [`infra/migracion-a-aws.md`](../infra/migracion-a-aws.md), **sin ejecutar y pendiente de la aprobación de Daniel**.
- **Lo que hay:** 3 pods y 3 contenedores sueltos arriba, todos sanos; `~/datos` pesa 137 MB (BOB 13 MB y 55 tablas; BLOKY
  14 MB, 80 tablas, 7 esquemas); imágenes 4,2 GB; 98 GB de disco libres y 12 GB de memoria disponibles.
- **Hallazgos que cambian el plan:** **BLOKY no tiene ningún respaldo**, solo BOB; BOB y BLOKY se hablan por la IP privada de
  Azure, escrita en sus secretos, y `jitsi.env` lleva la pública; BLOKY está publicado desde `develop` (`44007e8`), distinto
  de su `origin/main`; `authorized_keys` solo tiene una llave, y la `~/.ssh/idiky_despliegue` de la guía no existe en esta
  máquina (se usó `id_rsa.pem`). El túnel no cambia de rutas: `10.0.2.2` vale igual en AWS, solo se muda el conector.
- **Ensayo hecho en AWS, sin detener nada en Azure:** datos restaurados antes del primer arranque; conteo igual a Azure antes
  y después de desplegar (BOB 55 tablas y 442 filas; BLOKY 80 y 1.987). BOB `4352d33`, BLOKY `44007e8` y Jitsi `8d1a8c7`, los
  mismos commits de Azure. BOB ↔ middleware por la IP privada, respaldo de BOB y los cinco puertos desde fuera: bien. Strapi
  compiló en 4 GB sin tocar el swap. **Primer reinicio real:** todo volvió solo, sin unidades fallidas. LangFlow sigue igual.
- **Corte hecho el mismo día (21:55 UTC):** túnel apagado en Azure, copia final, conteo igual a Azure
  (BOB 443 filas; BLOKY 1.987) y túnel en AWS. `bloky-dev`, `bob-dev` y `jitsi-dev` responden desde AWS. Daniel entró a BLOKY
  por el nombre y el menú funciona; por la IP no se puede (cookie `Secure`, ya documentado).
- **Limpieza de Azure, aprobada por Daniel:** antes se comprobó que las bases no cambiaron tras el volcado y se copiaron a AWS
  los respaldos y el historial de despliegues (`registro-azure.tsv`). Salieron contenedores, pods, volúmenes, imágenes, unidades
  e `~/.local/bin/idiky-gestion-*`. Daniel pidió después borrar todo lo de IDIKY: salieron `~/datos`, `~/despliegues`,
  `~/.config/idiky` (con las 8 copias viejas de secretos), los restos de Podman y `/tmp`, y se apagó `linger`. Quedan solo el
  usuario `idiky`, su `~/.ssh` y el techo del slice (exige sudo). LangFlow sigue igual, antes y después.
- **Ojo con `podman exec` y salidas grandes (Podman 3.4.4):** dos veces el volcado de BLOKY salió cortado **sin error** (14 y 32
  de 80 tablas) al sacarlo por la salida estándar. Con `pg_dump -f` dentro del contenedor y `podman cp` salió completo.
  `respaldo.sh` de BOB usa el método frágil: sus últimos 3 respaldos están completos, pero hay que cambiarlo.
- **Sin probar:** video en Jitsi con dos personas, Google/Microsoft, documento en R2 y login de BOB por el nombre.
- **Qué sigue:** Daniel borra las reglas `Dev` y `Dev-Udp` del NSG; ADR del cambio, respaldo diario de BLOKY, corregir `respaldo.sh`
  y actualizar `CLAUDE.md` y las guías de `infra/`. En AWS, instantáneas automáticas activas a la 1:00 (hora de Colombia).

### 2026-10-25 · ALICE · Sesión de IA (Cursor) con Justo · Preparar app para pases JWT de reuniones (T-106)

**Qué pidió Justo:** bajar avances de Daniel sobre usuarios con token en video; si no hay, dejar
ALICE lista para cuando exista el middleware.

**Avances Daniel:** ninguno nuevo. Jitsi Dev sigue en `AUTH_TYPE=internal`; el middleware solo
entrega enlace sin JWT (T-106 📋).

**Hecho** (`App-Idiky`, `feature/T-106-preparar-reuniones-video`):
`lib/servicios/reuniones_video/` (cliente middleware + simulado + `SalaJitsi`), contrato en
`docs/reuniones-video.md`, tests en verde. Avisos Justo §3 y Daniel §7 actualizados con el
`POST …/reuniones/:id/pase` que ALICE espera.

**Sigue:** middleware firma el pase + Jitsi modo `jwt`; luego pantallas de abrir reunión en ALICE.

### 2026-10-25 · SmartContrat · Sesión de IA (Cursor) con Justo · Implementar contratos de copropiedad (CU-B-17, ADR-0031, T-119)

**Qué pidió Justo:** ejecutar el plan de `contracts/copropiedad/` (un contrato por edificio,
roles, unidades, visitantes, votaciones, escrow).

**Arnés:** ADR-0031; RN-302; CU-B-17 / T-119.
**Contratos** (`SmartContrat-Idiky`, `feature/CU-B-17-copropiedad`): `contracts/copropiedad/`
(factory, roles, unidades, pases, votaciones, escrow, IdikyContable). Tests verdes.
**Amoy:** IdikyContable `0xF785…0433`, FactoryCopropiedad `0x6eed…CED6`,
RegistroTiposVotacion `0x917B…96BA`, FactoryVotaciones `0xF11a…c220`
(ver `docs/DESPLIEGUE-COPROPIEDAD-AMOY.md`).

### 2026-10-23 · SmartContrat · Sesión de IA (Cursor) con Justo · Plan: contrato por copropiedad y tokens

**Qué pidió Justo:** documentar el esquema para que cada conjunto tenga su propio contrato y se
manejen con tokens (unidades, visitantes, recibos) sobre las billeteras ya definidas.

**Hecho** (`SmartContrat-Idiky`, rama `feature/cuentas-quitar-login`): documento
`docs/PLAN-COPROPIEDAD.md` — diseño, no implementación. Enlazado desde el README y el
`CLAUDE.md` del repo de contratos. Pendiente: hablarlo con Daniel (y ADR en el arnés si se acepta).

### 2026-10-23 · SmartContrat + arnés · Sesión de IA (Cursor) con Justo · Identidad hashIdentidad y tablero para Daniel

**Qué pidió Justo:** (1) docs de contratos alineadas a RN-298; (2) renombrar identificadores on-chain;
(3) dejar en el arnés lo temporal y lo pendiente para que Daniel lo revise en cualquier momento.

**Contratos** (`SmartContrat-Idiky`, `feature/cuentas-quitar-login`, sin merge):

| Antes | Ahora |
|---|---|
| `hashCorreo` | `hashIdentidad` |
| `cuentaPorHash` | `cuentaPorIdentidad` |
| `hashPorCuenta` | `identidadPorCuenta` |
| `calcularHash(string correo)` | eliminado |
| `MigracionCorreo.t.sol` | `MigracionActivos.t.sol` |

`forge test` en verde. ABI de BOB local actualizadas. **Amoy 17-oct:** redeploy pendiente.

**En el arnés (para Daniel):** página nueva [`docs/avisos/daniel.md`](./avisos/daniel.md) — qué está
hecho, qué es temporal (JWT Strapi en ALICE, lab `cadena`, vocabulario «API de BLOKY»), qué falta
(redeploy Amoy, T-87, T-106, firma blockchain del contrato). Actualizados aviso 2 de Justo, RN-298,
T-81 y la fila «Cadena / contratos / ALICE» del estado actual.

### 2026-10-23 · BLOKY · La QA en Estructura (2): confirmar lo leído en un documento se ve (CU-B-10)

- La QA: al «Confirmar y poner en el terreno» *como que no pasa nada*; sí lo hacía, pero no se sabía. Causas: volvía al
  terreno sin aviso, y si la copropiedad ya estaba ubicada las torres caían en sitios fijos de un terreno sin plano, lejos de
  la vista; un error al confirmar salía arriba de la página, lejos del botón.
- **Arreglo:** el terreno muestra «✅ Listo: se pusieron N estructuras y M unidades…, leídas de «archivo»» hasta que la persona
  lo cierra, y la vista queda sobre lo nuevo; el middleware lleva lo armado al centro del plano si la copropiedad está ubicada
  (`centrarElementos`); el error de confirmar sale junto al botón. Rama `bugfix/CU-B-10-confirmar-se-ve`. Pruebas del
  middleware pasan; probado en local. Desplegado (`609e326.bloky-44007e8`). LangFlow igual.

### 2026-10-23 · BLOKY · La QA en Estructura (1): el mapa real con Leaflet (CU-B-09, ADR-0028)

- Primer comentario de la QA: no se entiende cómo se ubica la copropiedad en el mapa, moverse es «súper sensible» y el
  recuadro del lote es difícil; no hay conexión entre las estructuras y el mapa real. Análisis: 10 a 12 pasos en tres
  lugares; el visor propio saltaba un nivel de zoom por cada giro de la rueda, hacia el centro y sin pellizco; el lote nacía
  fijo de 60 × 40 m y se ajustaba esquina por esquina; las torres no se ven en el satélite; «Armar desde documentos» no pide
  la ubicación y pone las torres en sitios fijos.
- Daniel eligió **Leaflet** (ADR-0028). **Primera entrega, hecha:** el mapa con Leaflet (zoom suave hacia el cursor,
  pellizco), el lote que se dibuja arrastrando y se mueve, gira y estira entero, y el lote sugerido por el mapa de la ciudad.
  Rama `feature/CU-B-09-mapa-leaflet`. Probado en local (ubicar, dibujar, girar, mover; el plano se actualiza). Desplegado
  (`dab3eb4.bloky-81476d8`). LangFlow igual.
- **Ajuste (Daniel):** el botón del mapa no se leía (texto blanco sobre fondo blanco) y no se notaba que el mapa existe.
  Ahora el botón tiene su color y, en pantalla grande, **el mapa arranca abierto** al entrar a Estructura; se cierra con
  «Cerrar el mapa» (en el celular arranca cerrado). Desplegado (`3c97a80.bloky-4f43c11`).
- **Segunda entrega, pendiente:** el asistente «Ubicar la copropiedad» en tres pasos (dirección → lote → cada torre sobre el
  satélite), también al terminar «Armar desde documentos».

### 2026-10-23 · BLOKY · El portal pintado dentro de la puerta (CU-B-16, ADR-0027)

- Daniel: el morado del portal *se está saliendo de la puerta como si fuera un error gráfico*; pidió modificar la puerta misma.
- Ya no se sobrepone una luz: `apps/bloky/herramientas/pintar-portales.py` genera, desde la puerta del Furniture Kit, tres
  versiones con el portal pintado **solo en los píxeles transparentes del vano**: normal, encendida (al acercarse) y cerrada
  en gris (las torres, «pronto»). La luz respira con la encendida encima; se quitó el resplandor alrededor de la pared.
- Rama `feature/CU-B-16-puertas-portal`. Probado en local. Desplegado (`e73f977.bloky-b656f1a`). LangFlow igual.

### 2026-10-23 · BLOKY · Arreglo: decorar decía «Hay un mueble fuera del piso» (RN-301)

- Daniel no podía guardar la decoración y no veía ningún mueble fuera, ni podía mover la barra para mirar debajo. **Causa:** varios
  muebles de los diseños de BLOKY venían en posiciones como 3,9 o 1,2 baldosas, y el middleware solo aceptaba cuartos de
  baldosa, con un mensaje que no lo decía.
- **Arreglo:** los diseños quedaron en la cuadrícula; la app pone todo en ella al empezar a decorar y al guardar; el middleware
  **redondea** la posición en vez de rechazarla y, si un mueble sí queda fuera, dice cuál; la barra de decorar tiene ⬆/⬇ para
  pasarla arriba o abajo. Rama `bugfix/CU-B-16-decorar-posiciones`. Pruebas del middleware pasan; probado en local (el salón
  social guarda con la mesa en 1,25). Desplegado (`859b27a.bloky-7baa6ee`). LangFlow igual.

### 2026-10-23 · BLOKY · Decorar los cuartos y la piscina (CU-B-16, RN-301, T-118)

- Daniel: *me gusta mucho como quedó… ahora lo importante es permitir que los espacios se puedan personalizar, y la piscina no
  está muy bien diseñada*.
- **Decorar (RN-301):** «🛋️ Decorar» en cada cuarto. Los muebles se arrastran o se mueven con las flechas, se giran, se quitan y
  se agregan de un catálogo de 54 muebles de Kenney en sus cuatro orientaciones; «Como venía» vuelve al diseño de BLOKY. Se
  guarda por cuarto en el middleware: tabla `cuarto` con su historial, `GET/PUT /api/c/:id/cuartos[/:clave]`, la bitácora.
  Decora quien entra por la copropiedad; quién decora qué, con los roles (CU-B-07).
- **La piscina:** el kit no trae piscina, así que se dibuja en el cuarto: agua hundida con borde de piedra, las paredes de
  adentro, la escalera y un reflejo que se mueve; ducha, bancas y plantas alrededor; no se camina por el agua.
- Trabajado en una rama propia (`feature/CU-B-16-decorar`, en una copia aparte para no tocar la carpeta en `develop`).
  Pruebas del middleware pasan; probado en local (decorar, girar, agregar del catálogo, guardar y recargar). Desplegado
  (`3aabe9d.bloky-7b84adc`): la tabla `cuarto` quedó en las 4 copropiedades de BLOKY Dev. LangFlow igual.

### 2026-10-23 · BLOKY · Sesión de IA (Claude) con Daniel · El mundo con puertas, pasillos y el arte de Kenney (CU-B-16, ADR-0027)

- Daniel no se quedó con el plano en cuadrícula: *me gustaba más como antes teníamos las puertas*; faltaba manejar muchas
  puertas. Se acordaron **pasillos**, como el castillo de un juego, y se escribió **RN-300**: la entrada con una puerta por
  grupo (zonas comunes, equipo, consejo y comisiones, torres), un pasillo por grupo, nunca más de 6 puertas por cuarto, y
  «↩ Volver» siempre en el mismo sitio.
- **El dibujo** (*muy de niño de 5 años*): Daniel pidió integrar **Rosebud** (creó una cuenta). Su herramienta para agentes se
  compiló desde su código oficial, pero el servicio de recursos **respondía 404**; además su plan gratis prohíbe uso comercial.
  Se probó **Kenney** (*Furniture Kit*, CC0, 5,1 MB descargados con su permiso): la portería en isométrico gustó (*me gusta
  mucho la primera imagen*). **ADR-0027.**
- **Hecho:** cada lugar es un cuarto isométrico con muebles según lo que es (portería, oficina, bodega, jardín, sala de juntas,
  salón social; gimnasio, piscina y parque como salón de espera mientras llega su arte), con las personas en sus puestos y tu
  personaje caminando sin atravesar muebles. Se quitaron el plano en cuadrícula y el portal del piso. En BLOKY van solo los
  47 dibujos que se usan (220 KB) y la licencia.
- Daniel quiere que después **se pueda decorar** (mover y agregar muebles) quien tenga que ver con cada lugar: **T-118**.
- Ojo: la carpeta de `Bloky-Idiky` estaba en `develop` (otro trabajo de T-87) y el commit del mundo quedó directo en
  `develop` (`d510929`, solo archivos del mundo); la rama `feature/CU-B-16-mundo` se puso al día con él.
- Probado en local (escritorio y celular). Desplegado (`4a4b4f3.bloky-d510929`); los dibujos responden en BLOKY Dev. LangFlow
  igual.

### 2026-10-21 · Integración · Sesión de IA (Claude) con Daniel · Configuraciones globales de BOB (T-117)

**Qué pidió Daniel:** editar desde BOB, en su administración, los valores del `.env`, **sin guardarlos
en la base**: que el cambio quede en el `.env` del servidor y que un script reinicie BOB cuando haga
falta. Strapi no trae nada para esto, y siempre hace falta reiniciar: Strapi lee el entorno solo al
arrancar, y podman se lo entrega (`--env-file`) al crear el contenedor.

**Qué se hizo** (`BOB-Idiky`, `feature/configuraciones-globales` → `develop` → `main` `2ec713c`):
- **Plugin `configuraciones-globales`**: Configuración → IDIKY → Configuraciones globales, con su
  permiso de rol. Muestra las variables por grupo (middleware, cadena, llaves de prueba, del sistema);
  las llaves y tokens solo como «configurada», y del nodo RPC solo el servidor. Se cambian las de
  middleware y cadena; la base, las claves de Strapi, `HOST`/`PORT`/`NODE_ENV` y `SIMULAR_CADENA` se
  ven pero no se tocan. Se aplica todo junto («Aplicar y reiniciar BOB», o «Solo reiniciar») y la
  página espera sola a que BOB vuelva. Historial sin valores.
- **En el servidor**, `infra/gestion/configuracion.sh` → `~/.local/bin/idiky-gestion-configuracion`,
  disparado por `idiky-gestion-configuracion.path` cuando aparece la solicitud en
  `~/.config/idiky/bob-configuracion/` (montada en el contenedor en `/opt/app/configuracion`). **No le
  cree a BOB**: vuelve a validar nombres y caracteres, guarda una copia del `.env` en
  `secretos/respaldos/` (las últimas 20), lo escribe con permisos 600, reinicia
  `container-idiky-gestion-strapi` y espera `/_health`; **si BOB no arranca, devuelve el `.env`
  anterior**. También se corre a mano (`--reiniciar`).
- **`infra/servidor/levantar.sh`** crea la carpeta, la monta en Strapi e instala el script y las unidades.

**Probado en la Mac:** el script con dobles de `podman`, `systemctl` y `curl` (aplica, rechaza una
variable prohibida y una inyección, revierte cuando BOB no arranca, solo reinicio) y el controlador con
Node (los secretos no salen; formatos; una solicitud a la vez). `npm run build` de BOB pasa.

**Sin desplegar:** el clasificador de permisos de la sesión no dejó correr el despliegue; lo corre
Daniel (`infra/desplegar.sh origin/main gestion`, con `verificar-vecino.sh`). Después: un cambio
inofensivo desde el panel (por ejemplo `POLYGON_CHAIN_ID` = 80002, el mismo valor) para ver el ciclo
completo. Es la base de la pantalla del proveedor de mensajes (T-109).

**Desplegado por Daniel** (`e5a741b.gestion-2ec713c`): el plugin dentro de BOB, la carpeta compartida
escribible y `idiky-gestion-configuracion.path` activo; LangFlow igual.

**Segunda vuelta (Daniel):** los grupos van en un **acordeón**, todos cerrados, y en cada grupo (menos
«Del sistema») se **agregan variables** con nombre, tipo y si es secreta. La ficha (sin valor) queda en
`variables-extra.json` de la carpeta compartida; una agregada vacía se puede quitar. Como un nombre
libre podría cambiar cómo arranca BOB (`NODE_OPTIONS`, por ejemplo), hay **nombres reservados**
(Strapi, base, Node, sistema, *proxy*), comprobados en BOB y otra vez en el servidor, que deja la lista
fija de permitidas. Probado en la Mac (controlador con Node; script con dobles). Pendiente: desplegar.

### 2026-10-21 · Integración · Sesión de IA (Claude) con Daniel · El módulo de cuentas usa el directorio; la persona sale de BOB (T-87)

**Qué pidió Daniel:** quitar la colección `persona` de BOB y su relación con el módulo de Justo. Antes
había que **hacer de verdad** el apuntamiento al middleware: el plugin `cuentas-polygon` la usaba en
33 lugares, y su identidad en la cadena dependía del correo.

**Qué se hizo:**
- **Middleware** (`Bloky-Idiky`, `feature/T-87-cuentas-al-middleware` → `develop`): crear una persona
  sin asignación (gestionada por IDIKY, nace con su `hash_identidad`), leerla por id, listar las
  recientes y guardar sus dos billeteras (no cambian una vez puestas), en la entrada de administración;
  5 pasos nuevos en la prueba de humo. Publicado como **`9d9fd77.bloky-b1c232c`**.
- **BOB** (`BOB-Idiky`, `feature/T-87-cuentas-al-directorio` → `develop` → `main`): el plugin lee y
  escribe la persona en el directorio; la identidad en las fábricas es `hashIdentidad` (RN-298), las
  billeteras van al directorio (RN-299), el reto del alta pasa a `v2`, y buscar o transferir es **por
  documento**. Las respuestas conservan los nombres de antes para no romper el panel ni ALICE. Se quitó
  `api::persona` (modelo, regla y panel) y el *lifecycle*. De paso, `authorizationList` en
  `readContract`, que piden los tipos de `viem` 2.5x. Publicado como **`9d9fd77.gestion-e91e8f0`**:
  respaldo previo (con las 6 personas de prueba), la tabla de personas desapareció, el resto intacto,
  Strapi sin errores, y **el plugin, dentro del contenedor, habla con el directorio** (encuentra por
  documento, con su hash, y responde con los dos juegos de nombres). LangFlow igual en los dos
  despliegues.

**No probado:** la firma real del alta con un teléfono. **El aviso 2 de Justo** dice qué cambia para
ALICE (consultar y transferir por documento, no por correo). **Sigue abierto (T-87):** cómo se
identifica la app; las rutas del plugin aún piden sesión de usuarios de Strapi.

### 2026-10-21 · Integración · Sesión de IA (Claude) con Daniel · La identidad y las billeteras de cada persona, en el directorio (T-87, RN-298, RN-299)

**Qué se decidió** (para redirigir al middleware el módulo de cuentas de Justo, aviso 2): de todo lo que
la `persona` de BOB guarda de la cadena, al **directorio** pasan solo **tres campos**, como columnas
de `directorio.persona`:
- **`hash_identidad`** (RN-298): la identidad en los contratos, **del documento y no del correo**
  (que cambia): HMAC-SHA256 con una **clave secreta de IDIKY** sobre «TIPO:NUMERO» (`CC:52100200`). La
  clave impide ubicar las billeteras de alguien en la cadena pública sabiendo su cédula; por eso lo
  calcula solo el middleware. No se recalcula; la clave no cambia nunca.
- **`billetera_transaccional`** (votaciones, ingresos, documentos) y **`billetera_financiera`**
  (pagos y movimientos) (RN-299): las dos cuentas que ya crean los contratos de Justo (`cuentaDia` y
  `cuentaFinanciera`).

No pasan `telefonoX`, `telefonoY`, `tipoAutenticador`, `estadoCadena`, `errorCadena`, el hash del
correo, ni el registro de la transacción. Las personas de prueba de BOB no se migran.

**Qué se hizo** (`Bloky-Idiky`, `feature/T-87-billeteras` → `develop`, `839c38f`): migración
`comun/008-billeteras.sql` (las tres columnas, con formato y únicas), las reglas como funciones puras,
el completado del hash al arrancar donde falta, la clave `BLOKY_CLAVE_IDENTIDAD_CADENA` creada en el
servidor por `secretos.sh` (sin mostrarse) y 5 pasos nuevos en la prueba de humo. **Desplegado como
`7f6e577.bloky-839c38f`** (LangFlow igual): la migración se aplicó y **las 6 personas del directorio
tienen su `hash_identidad`**, todos distintos; las billeteras están vacías hasta que el módulo las cree.
**El rango de reglas RN-270 a RN-299 quedó agotado**: lo siguiente pide un rango nuevo.

**Qué sigue:** con Justo (aviso 2 actualizado): si el plugin pasa al middleware, que deje de usar
`hashCorreo`, y cómo se identifica la app (T-87).

### 2026-10-21 · Integración · Sesión de IA (Claude) con Daniel · El hash de la identidad de las passkeys, completo en BOB Dev (T-81)

**Qué pidió Justo:** publicar el hash del `rpId` (la URL que identifica la firma de las passkeys).
El `rpId` decidido es **`bob-dev.idiky.com`** y su hash es
`0xfab6a761f3eb155407ddadfba5200a1004a18bb075d69da61fb17e158453933f` (comprobado: es el `sha256`
de ese dominio).

**Cómo estaba:** casi todo ya lo había hecho Justo el 2026-10-19 (`BOB-Idiky` `95719b5`, publicado
con `ce63e55`): los archivos de identidad para Android (`/.well-known/assetlinks.json`) e iOS
(`/.well-known/apple-app-site-association`) **responden en `https://bob-dev.idiky.com`**, y **las dos
fábricas de Amoy ya tienen ese hash** (leído en la cadena; su dueño es la dirección de la clave
cargada en BOB). Solo faltaba que los secretos del servidor lo dijeran: seguían en cero y el código
lo suplía con el valor por defecto.

**Qué se hizo:** `RP_ID_HASH` con ese valor en `gestion-strapi.env` (con el cargador de Justo) y BOB
recreado **con el mismo código** (`76d3382.gestion-ce63e55`, respaldo previo, LangFlow igual). Strapi
lee el hash correcto. **El pendiente «RP_ID_HASH en cero» del 2026-10-19 queda cerrado.** Sigue
abierto T-87 / el aviso 2 de Justo (cómo se identifica la app y quién atiende `cuentas-polygon`).

### 2026-10-19 · Integración · Sesión de IA (Claude) con Daniel · BOB Dev con las claves de Polygon Amoy y el alta de cuentas por QR (T-81)

**Qué se pidió:** Justo dejó en `main` de `BOB-Idiky` el plugin `cuentas-polygon` (alta de cuentas
Polygon por QR, T-81) y una guía para publicarlo en BOB Dev con las claves de **Polygon Amoy**
(red de pruebas). Daniel pidió hacerlo sin depender de Justo.

**Qué se hizo:**
- **Claves cargadas** con `infra/gestion/cargar-cadena-amoy.sh` (de `BOB-Idiky`) en
  `~/.config/idiky/secretos/gestion-strapi.env` del servidor: las 16 variables, permisos `600`, sin
  mostrarse. El `.env` que pasó Justo tenía **finales de línea de Windows (CRLF)** y el cargador lo
  rechazó con razón; se convirtió a LF. El `.env` local anterior de BOB quedó respaldado fuera del
  repositorio (`~/Documents/WorkSapce/.respaldos-env/`).
- **El primer despliegue falló al compilar**: el plugin declara `qrcode` y `viem` en su propio
  `package.json`, pero la imagen solo instala los de `apps/gestion/package.json`. Corregido con
  **`hotfix/0.1.1`** (desde `main`, integrado a `main` y a `develop`, `73633b0`): las dos
  dependencias y `@types/qrcode`, con el `package-lock.json`; verificado con `npm ci` en limpio y
  `npm run build`, igual que la imagen.
- **Publicado** como **`911bad8.gestion-73633b0`** (con respaldo previo de la base y LangFlow igual):
  las 16 variables están dentro de Strapi, `SIMULAR_CADENA=false`, el plugin responde, los datos
  siguen intactos (3 copropiedades, 5 personas y el espacio de trabajo de prueba **Cowork Centro 93**,
  RN-252) y **BLOKY sigue leyendo a BOB** (conciliación del directorio: 5 revisadas, ninguna sin
  respuesta).

**Resuelto el mismo día:** las tres copropiedades anteriores habían quedado con **`negocio` vacío**
(Strapi aplica el valor por defecto solo a lo nuevo); **`hotfix/0.1.2`** (`12e7c44`) lo completa en
el arranque de BOB, solo donde falta: publicado como **`ad48f90.gestion-12e7c44`**, las tres quedaron
«copropiedad» y BLOKY sigue leyendo a BOB. El `.env` con las claves que Justo pasó **se borró de
Descargas** (la copia que usa el cargador está en `BOB-Idiky/apps/gestion/.env`, fuera de git y con
permisos `600`).

**Pendiente, con dueño:**
- **Daniel (mañana, 2026-10-20), T-87: los usuarios de la app ante BOB.** Las rutas de `cuentas-polygon`
  exigen sesión, pero BOB **no tiene usuarios finales** (el registro público se apaga en cada
  arranque). Hay que decidir cómo se identifica el teléfono ante BOB y, con eso, qué rol recibe
  permiso sobre las cinco acciones del plugin. No se dio permiso a *Authenticated* a ciegas: abriría
  operaciones de cuentas a cualquier usuario que se cree después.
- ~~**Justo: `RP_ID_HASH` está en cero.**~~ ✅ Cerrado el 2026-10-21: `rpId` = `bob-dev.idiky.com`, el hash
  está en las dos fábricas y en el servidor (ver la entrada de ese día).
- **Daniel, T-88: la conexión de Justo a la base de BOB (5432).** Eligió la conexión directa limitada a la
  IP de Justo; el cambio en `infra/servidor/levantar.sh` y la regla de Azure los aplica él (el
  permiso de la sesión no dejó exponer una base de datos). En la regla «Dev» de Azure sobra el 8090.
- **Antes de producción:** las privadas van a un KMS o HSM y el owner a un multisig (README de
  `apps/gestion`).

### 2026-10-21 · BLOKY · El plano en cuadrícula de calles (CU-B-16)

- Daniel: la idea es la correcta, pero en estrella las flechas casi nunca llevaban al camino indicado, y se veía feo. Ahora las
  paradas van en **filas y columnas unidas por calles rectas**; cada grupo empieza fila con su letrero (La copropiedad, Torres,
  Equipo, Consejo y comisiones); **cada flecha lleva al vecino justo en esa dirección** (si no hay calle, no se mueve); tocar
  una parada camina por la ruta más corta y entra; el personaje queda al lado del dibujo, sin taparlo; el plano se desplaza si
  hay más filas de las que caben (2 columnas en el celular, hasta 6 en pantalla grande).
- Probado en local (escritorio y celular). Desplegado (`4547c87.bloky-bc11c4d`). LangFlow igual.

### 2026-10-21 · BLOKY · El plano como el mapa de un juego, por niveles (CU-B-16)

- Daniel, con el mapa de Super Mario Run de ejemplo: si hay muchas zonas en muchos pisos, los portales en fila no alcanzan; pidió
  una ruta tipo juego, todo conectado, por niveles, y un portal en el piso para ir al plano y volver. Se hizo el **nivel 1**:
  - **El plano:** la plaza en el centro y un camino de tierra a cada parada. Lo del terreno abajo y a los lados, en el orden en
    que está (zonas comunes, espacios ubicados, torres); el equipo, el consejo y las comisiones arriba, como casitas.
  - Tu personaje va por los caminos: las flechas siguen el camino de esa dirección, Enter entra, tocar una parada te lleva.
  - **Cada lugar tiene un portal en el piso** («🗺️ Plano») que te devuelve a su parada. Se quitaron las puertas de pared
    (CU-B-08) y el plano pequeño de la esquina.
  - Las torres quedan como paradas «pronto»: su nivel, piso por piso, es lo siguiente (CU-B-16 parte 1b).
- Probado en local (escritorio y celular). Desplegado (`8f9ba95.bloky-b94f37c`). LangFlow igual.

### 2026-10-21 · BLOKY · El mapa pasa a ser una plaza (CU-B-16)

- Daniel, al ver el mapa: el personaje se veía muy pequeño y los lugares dispersos y desordenados; pidió que funcionara como el
  espacio de las puertas. Ahora es **la plaza**: tu personaje del tamaño de siempre y un portal a cada lugar, en fila y agrupados
  («La copropiedad» en el orden del terreno, «Equipo», «Consejo y comisiones»). Si no caben, la plaza se alarga y la cámara te
  sigue (esto vale también para los espacios con muchas puertas). **El plano** del terreno queda en una esquina: marca a dónde
  lleva el portal de enfrente, o dónde estás, y tocarlo te lleva a su portal. La puerta de vuelta se llama «Plaza».
- Probado en local (escritorio y celular). Desplegado (`ac8ddfd.bloky-77d062b`). LangFlow igual.

### 2026-10-21 · BLOKY · Sesión de IA (Claude) con Daniel · El mundo de la copropiedad: el mapa (CU-B-16, parte 1)

- Daniel propuso unir Estructura con el mundo: recorrer la copropiedad como un juego, visitar las zonas comunes y, con el tiempo,
  ver quién está y conversar. Se escribió **CU-B-16** en cuatro partes (mapa · acciones en cada lugar · quién ve qué · presencia
  y chat) y se hizo la **parte 1**.
- **Hecho:** ficha **«Mundo»** en el menú (copropiedades), que abre en el **mapa**: el terreno de Estructura visto desde arriba con
  sus dibujos; tu personaje (a escala) camina y **entra** a las zonas comunes (portería, salón, piscina, gimnasio, parque, otros
  espacios) y a los espacios de trabajo, que ahora se ubican en un elemento del terreno («Dónde queda en la copropiedad»; la garita,
  sola en la portería). Cada zona común tiene su escena y un tablero honesto («Aquí podrás… pronto»); desde cualquier lugar, la
  puerta «Mapa». Middleware: `EspacioTrabajo.elementoId` (validado; sin migración, va en el JSON del equipo).
- Probado en local con un terreno de ejemplo en la API simulada. Desplegado (`45b080a.bloky-ae640f1`). En BLOKY Dev, Altos del
  Bosque tiene hoy una torre, una portería y un espacio en Estructura: eso es lo que muestra su mapa. LangFlow igual.

### 2026-10-21 · BLOKY · Tu personaje del mismo tamaño (CU-B-08)

- Daniel: «Tú» se veía más pequeño que los demás (se dibujaba a 70 y los colaboradores a 84). Ahora todos —tú, los
  colaboradores y los miembros del consejo— van al mismo tamaño (`TAMANO_PERSONA = 84` en `mundo.tsx`). Desplegado en BLOKY Dev.

### 2026-10-21 · BLOKY · Sesión de IA (Claude) con Daniel · «Tú» es tu personaje (RN-297)

- Daniel: al tocar a «Tú» se debe poder cambiar toda su apariencia, y «Tú» es quien entra a BLOKY (al principio, el
  Administrador o el Delegado). Hecho: el personaje es **de la persona** y se guarda en el directorio (`persona.apariencia`,
  migración común `007-apariencia`), el mismo en todas las copropiedades; si no lo ha armado, BLOKY le arma uno con su nombre.
  Al tocar a «Tú» se abre el creador de personajes (el mismo del equipo) y «✓ Listo» lo guarda (`GET/PUT /api/yo/apariencia`,
  con la sesión; RN-297 valida las partes).
- Probado en local con la API simulada: tocar a Tú, elegir mujer y melena, guardar, recargar → sigue igual. En BLOKY Dev: la
  migración se aplicó, la columna existe y la ruta sin sesión responde 401. `npm run probar` pasa. LangFlow igual.

### 2026-10-21 · BLOKY · Sesión de IA (Claude) con Daniel · Puertas que se abren al acercarse (CU-B-08)

- Daniel: puertas **cerradas** que se abran con una animación cuando el personaje se acerca. Hecho: cerradas con un hilo de luz;
  al pasar el cursor se entreabren; al acercarse Tú (con las flechas, tocando el piso o tocando la puerta) se abren con un
  rebote, sale la luz al piso, Tú entra en la luz, todo se funde, y en el otro lugar sales por la puerta de donde vienes, que se
  cierra detrás de ti. Probado en local la secuencia completa. Desplegado en BLOKY Dev. LangFlow igual.

### 2026-10-21 · BLOKY · Sesión de IA (Claude) con Daniel · Puertas sobre el piso (CU-B-08)

- Daniel: que no parezcan ventanas altas sino **puertas que salen del piso**, que den ganas de cruzarlas. Ahora cada puerta está
  parada sobre el piso, con marco de piedra y escalón, la hoja de madera entreabierta (se abre más al acercarse), el remolino y
  las chispas adentro, y la luz que se derrama sobre el piso. La ayuda pasó abajo a la derecha. Probado en local; desplegado en
  BLOKY Dev. LangFlow igual.

### 2026-10-21 · BLOKY · Sesión de IA (Claude) con Daniel · Puertas mágicas y moverse con el teclado (CU-B-08)

- Daniel: no podía mover a «Tú» con las flechas; quería puertas **mágicas**, con el nombre y sin ícono; y los objetos de adorno
  (cámara, barrera, escudo, linterna) decepcionan si no hacen nada. Hecho: «Tú» camina con las flechas o W A S D (un toque da un
  pasito; sostener camina seguido) o tocando el piso, y al llegar a una puerta entra; puertas de arco de piedra con remolino de
  luz, velo que respira y chispas, y el nombre en cursiva; se quitaron los adornos. La ayuda («Muévete con las flechas…») se ve
  unos segundos al llegar a cada lugar.
- Probado en local: sostener → camina a la derecha, ↑ → entra por la puerta de Administración y aparece allá por la de
  Portería. (El movimiento usa un reloj simple, no `requestAnimationFrame`, para que funcione aunque la pestaña no esté al
  frente.) BLOKY `develop` desplegado en BLOKY Dev. LangFlow igual.

### 2026-10-21 · BLOKY · Sesión de IA (Claude) con Daniel · El mundo como un juego, con portales (CU-B-08)

- Daniel: las cajas se veían incómodas; mejor **un lugar a la vez, con portales** y un muñequito que se mueve, y **sin dividir en
  turno y descanso**, marcando de otra forma a quien está fuera. Hecho (`mundo.tsx`): escena completa por lugar con adornos;
  portales en la pared a cada otro lugar (también al consejo y las comisiones); «Tú» camina hasta la puerta y entra al otro lugar
  por la puerta de donde viene; barra de lugares arriba (y «＋ Espacio / ＋ Consejo / ＋ Comisión»); en turno caminan con barrita
  verde, fuera quedan tenues con 🌙 y «Vuelve X 22:00». La sala de juntas muestra a los miembros en la mesa y un tablero con la
  próxima reunión. La franja «Hoy» muestra solo a los del lugar.
- **Arreglo encontrado al probar:** el personaje de algunos nombres de miembros («Luis Gómez») fallaba por un índice negativo y
  dejaba la pantalla en blanco; corregido antes de desplegar.
- Probado en local con la API simulada (ahora con Pedro de día y Marta de noche, para ver a alguien fuera). BLOKY `develop`
  desplegado en BLOKY Dev. LangFlow igual.

### 2026-10-21 · BLOKY · Sesión de IA (Claude) con Daniel · El mundo del equipo (CU-B-08, RN-294 a RN-296)

- Daniel quiso «Tu equipo» como **un mundo**: un espacio por grupo de trabajo (la oficina de la administración también tiene
  turnos y descansos), y el **consejo** (la «junta») y las **comisiones**, que son de residentes y no tienen horario por persona
  sino calendario del grupo. Se eligió que sus miembros queden **por vincular** hasta CU-B-07.
- **Hecho:** un cuarto por espacio (con En turno y Descanso) y, la primera vez, Portería y vigilancia, Aseo y mantenimiento y
  Administración, con cada colaborador según su cargo; crear, renombrar, elegir dibujo y retirar espacios; elegir el espacio al
  crear o en la ficha. Salas de juntas para el consejo y las comisiones, con los miembros alrededor de la mesa y su próxima
  reunión; miembros con cargo, unidad y contacto; calendario con reuniones presenciales o virtuales, y «Crear la sala de video»
  (CU-B-15).
- Middleware: migración `012-grupos` (columnas `espacios` y `organos` del equipo y su historial), reglas RN-294 a RN-296. BLOKY
  `develop` `3fb38ce`, desplegado `c819b8a.bloky-3fb38ce`; la migración llegó a las 4 copropiedades. `npm run probar` pasa.
- **Probado en local con la API simulada** (`apps/bloky/pruebas/api-simulada.mjs`, ahora con espacios, órganos y reuniones): el
  mundo con los tres espacios, un consejo con su presidenta (Torre 2 · 502) y una reunión virtual el 5 de noviembre con su sala;
  todo guardado, sin errores en la consola. LangFlow igual.

### 2026-10-21 · Integración · Sesión de IA (Claude) con Daniel · Nombres en plural en el menú de BOB

- Los contenidos se ven en plural: **Contratos, Copropiedades, Servicios, Solicitudes** (solo cambia `displayName`; los
  identificadores, las tablas, la API y los datos siguen iguales). BOB `main`, desplegado con respaldo; la API de los cuatro
  responde igual. «Persona» (de Justo) queda como estaba.

### 2026-10-21 · Integración · Sesión de IA (Claude) con Daniel · El contrato es virtual (T-115, T-116)

- Daniel: el contrato no tendrá documento firmado (los servicios se adquieren virtualmente; la firma será un contrato virtual
  con blockchain, a hablar con Justo) ni notas (no lo llena un comercial: la copropiedad elegirá sus servicios en BLOKY y
  quedarán en BOB por la API). Salen `contratoFirmado` y `notas` del Contrato. BOB `main` `42e94af`
  (`57f52ad.gestion-42e94af`), con respaldo; el contrato de prueba conserva sus 2 servicios. `probar-bob.mjs` 52 de 52.
- Nuevas: **T-116** (elegir servicios en BLOKY y escribirlos en BOB por la API; necesita un camino de escritura hacia BOB) y el
  **aviso 5** de Justo (contrato virtual con blockchain).

### 2026-10-21 · Integración · Sesión de IA (Claude) con Daniel · Títulos en los acordeones de BOB (T-115)

- Daniel: los acordeones de «Periodos» no mostraban nada al cerrarse. Ahora cada periodo y cada servicio del contrato tiene un
  **título que se arma solo** y es el que muestra el acordeón: «12 meses · 10 % de descuento»; «U150 · Hasta 150 unidades ·
  12 meses · desde 2026-10-21 · hasta …». BOB `main` `711b763` (`0ab84d4.gestion-711b763`), con respaldo; se volvieron a guardar
  los 3 servicios y el contrato de prueba para llenar sus títulos. `probar-bob.mjs` 52 de 52. LangFlow igual.

### 2026-10-21 · Integración · Sesión de IA (Claude) con Daniel · Contrato por servicios (T-115, RN-290 a RN-293)

- Daniel: sin planes; **servicios separados** que se agregan o retiran de un contrato, con tipo, SKU, descripción, cantidad,
  cortesía y costo mensual (U100, REU5, SAVE1); el **contrato** es la relación con la copropiedad y lleva la bitácora de cuándo
  entra y sale cada servicio, para la facturación. La duración es **del servicio** (1, 3, 6 o 12 meses, obligatoria o a elección
  con descuento). Nunca se prorratea. Mensuales: se cancelan y el mes siguiente ya no se cobra. Paquetes: se pagan al inicio, se
  renuevan solos, y cancelados siguen hasta el fin, sin devolución; la cancelación se puede deshacer.
- **BOB** (`main` `371a1b7`, desplegado `c6f383e.gestion-371a1b7`, con respaldo): salen Plan, Servicio adicional y Contratación;
  entran **Servicio** (con el componente Periodo) y **Contrato** (con el componente Servicio contratado: periodo, ingreso,
  cancelación, `terminaEl` y `cortesiaHasta` calculados). Reglas RN-290 a RN-293; el panel «Contratos y trámites» muestra el
  contrato vigente. `probar-bob.mjs` 49 de 49 (cancelar, renovar, deshacer, cortesía, cambio de tamaño, filas que no se borran).
- **Middleware** (`develop` `1ada510`, `c6f383e.bloky-1ada510`): lee el contrato vigente y sus servicios (`serviciosDe`); el cupo de
  reuniones, el máximo de unidades y el perfil salen de los servicios activos. `npm run probar` pasa.
- **En BOB Dev:** servicios de prueba U150, REU5 (1 mes de cortesía) y SAVE1, y un contrato de Altos del Bosque con U150 por 12
  meses y REU5 mes a mes (cortesía hasta el 31 de octubre). BLOKY lee 5 reuniones al mes y 150 unidades. LangFlow igual.
- Se perdieron a propósito los planes y la contratación de prueba anteriores.

### 2026-10-21 · Integración · Sesión de IA (Claude) con Daniel · Planes por paquete y contratación mínima (T-114, RN-287 a RN-289)

- Daniel: la contratación debería ser solo asignar un plan o servicio a una copropiedad, con su inicio y su fin (12 meses,
  editable); las unidades, condiciones y demás son del plan o del servicio. Y los planes, **paquetes por número máximo de
  unidades**, para no tener un precio distinto por cliente; los servicios son lo que ajusta lo que paga cada uno.
- **Plan:** nombre, condiciones, valor fijo, **máximo de unidades**, reuniones al mes, activo (salen modalidad, restringe
  unidades y duración). **Servicio:** nombre, descripción, valor, reuniones, activo. **Contratación:** copropiedad, tipo, plan o
  servicio, estado, inicio, fin, contrato firmado y notas (salen las 12 copias y cálculos: unidades, rango, nombre, condiciones,
  modalidad, valores, prorrateo).
- **Para que lo firmado no cambie sin copiarlo:** un plan o servicio contratado no se edita en lo que cobra (RN-289). Un plan
  vigente a la vez por copropiedad (RN-288). Si las unidades que cuenta BLOKY pasan el máximo, se avisa (RN-287).
- Middleware primero (`develop` `528684f`, `380aaf3.bloky-528684f`): lee nombre, reuniones y máximo **del plan o el servicio**.
  Después BOB (`main` `c48fc8f`, `380aaf3.gestion-c48fc8f`, con respaldo; tipos regenerados con `strapi ts:generate-types`).
- **Verificado:** la contratación de Altos del Bosque quedó con sus campos mínimos y BLOKY la lee («Básico por unidad», vigente
  hasta 2027-09-20). `probar-bob.mjs` 44 de 44, `npm run probar` pasa. LangFlow igual.
- Pendiente para Daniel: crear los planes por paquete; el de prueba quedó sin máximo y, como está contratado, no se completa
  (se termina esa contratación y se contrata uno nuevo).

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Sin «Asignación» en BOB (T-89 paso 6, parte 1)

- Daniel: la asignación *ya se realiza directamente en la copropiedad* (panel «Personas del cliente», que escribe en el directorio
  de BLOKY). Se revisó antes: ni `cuentas-polygon` ni los repos de Justo (`App-Idiky`, `SmartContrat-Idiky`) usan `asignacion`.
- Salió de BOB el contenido, su regla, sus etiquetas, sus pruebas, su siembra y su fila del README; **Persona se queda** (la usa
  `cuentas-polygon`) y solo perdió su campo de asignaciones. BOB `main` `34924ad`, desplegado `899eb35.gestion-34924ad`, con respaldo.
- **Verificado:** `/api/asignaciones` responde 404 y `/api/personas` sigue en 200; el directorio de BLOKY conserva sus 6
  asignaciones vigentes; la copia desde BOB sigue apagada. `probar-bob.mjs` 45 de 45. LangFlow igual.
- Consecuencia: la copia desde BOB y la herramienta `traer-personas-de-bob` ya no pueden funcionar (leían las asignaciones de BOB).
  Quitar ese código del middleware es el resto del paso 7. Aviso 1 de Justo actualizado.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Sin «Tipo de bien» en BOB (T-113)

- Daniel: el contenido «Tipo de bien» *no es necesario, no hace parte de BOB*. Solo servía para decirle a BLOKY qué tipo de unidad
  se cobra; eso pasa a ser **regla fija de BLOKY** (RN-283: apartamentos, casas, oficinas y locales sí; parqueaderos y depósitos no,
  como docs/13 §2.3). ADR-0026 queda modificada.
- Primero el middleware (`develop` `c4aeb46`, `dc005fe.bloky-c4aeb46`) dejó de leer el catálogo; luego BOB (`main` `3067891`,
  `dc005fe.gestion-3067891`, con respaldo) quitó el contenido, su siembra, sus etiquetas, sus pruebas y su fila del README.
- **Verificado:** `/api/tipos-de-bien` responde 404; las unidades y lo que se cobra salen igual (Altos del Bosque 16 de 86, Torres
  del Parque 30 de 30). `probar-bob.mjs` 54 de 54 (salieron las comprobaciones del catálogo), `npm run probar` pasa. LangFlow igual.
- Si algún día un plan cobra distinto (por ejemplo, los parqueaderos), se dirá en el plan, no en un catálogo.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · La oficina como un área suelta (RN-286)

- Daniel: una oficina *pertenece a un edificio o conjunto, pero puede estar desligada y solo administramos esta área*. Revisado
  en BLOKY: **ya lo soporta** — un espacio de trabajo arma solo sus sedes (con el edificio donde queda, opcional) y los pisos que
  administra, con su nombre («Piso 7»), sin armar el edificio.
- Faltaba mostrarlo: el perfil y el panel «En BLOKY» contaban unidades de copropiedad (siempre 0 para una oficina). Ahora, para
  un espacio de trabajo, muestran **su planta**: sedes, edificio, pisos, puestos, oficinas, salas y área. La ayuda de «oficina»
  en BOB lo explica. BLOKY `develop` `122e8f5` (`9efd351.bloky-122e8f5`), BOB `main` `a433993` (`9efd351.gestion-a433993`).
- **Verificado:** Cowork Centro 93 → sede «Life» en el edificio «Life72», pisos 1 y 2, 4 puestos, 1.200 m²; las copropiedades
  siguen con sus unidades. LangFlow igual.
- **Abierto:** qué se cobra «por unidad» a una oficina (¿puestos, m², oficinas, valor fijo?), y si una sede se liga a la
  copropiedad y su unidad cuando el edificio también es cliente de IDIKY.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Un solo campo para el tipo de la copropiedad (T-112, RN-285)

- «Tipo» (edificio, conjunto) y «Negocio» (copropiedad, espacio de trabajo) se pisaban: queda **Tipo: conjunto, edificio u
  oficina**. La oficina es un espacio de trabajo: siempre comercial, sin estrato ni consejo.
- **Primero el middleware** (`develop` `4caad26`, `6e03f53.bloky-4caad26`): saca el negocio del tipo y, mientras existiera,
  respetaba el campo viejo. **Después BOB, en dos despliegues** para no perder el dato: el paso 1 (`bc4ac04`) agregó «oficina» y
  pasó a Cowork Centro 93 a ese tipo; el paso 2 (`3eec8a2`, `6e03f53.gestion-3eec8a2`) quitó «negocio». Respaldo antes de cada uno.
- **Verificado:** BOB ya no tiene el campo; BLOKY entiende las 5 (Cowork → espacio de trabajo, las demás → copropiedad) y su
  catálogo no cambió. `probar-bob.mjs` 57 de 57, `npm run probar` pasa, LangFlow igual.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Las relaciones de la copropiedad en BOB (T-111)

- Daniel: *si se deja relacionado a la copropiedad, esto se convertirá en un punto demasiado grande de relaciones*. La relación
  queda **solo del lado de cada contenido**: la contratación, la solicitud y la asignación apuntan a la copropiedad (y la
  contratación al plan o al servicio), pero la copropiedad, el plan y el servicio ya no las cargan como campos.
- Panel nuevo **«Contratos y trámites»** en la ficha de la copropiedad (`src/admin/extensions/ContratosYTramites.tsx`): las
  contrataciones vigentes y las solicitudes por resolver (recibidas o en revisión), con «Ver todas» (la lista ya filtrada por
  la copropiedad) y «+ Nueva». Los perfiles raíz reales siguen en «Personas del cliente» (el contenido Asignación de BOB no se
  tocó más que su relación, como se acordó, hasta hablar con Justo).
- BOB `main` `443759b`, desplegado `fad6fc1.gestion-443759b`, con respaldo. **Las relaciones se conservaron:** 1 contratación
  y 6 asignaciones ligadas a su copropiedad, antes y después. BLOKY sigue leyendo las contrataciones por copropiedad (el cupo
  de reuniones). `probar-bob.mjs`: 57 de 57. LangFlow igual. El panel no se miró por dentro.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · La ficha de la copropiedad entre BOB y BLOKY (ADR-0026, T-110)

- **Decisión (ADR-0026):** cada dato de la ficha tiene un solo dueño. **BOB:** lo del contrato (nombre, NIT y dígito, tipo,
  uso, negocio, consejo, estado, estrato, plan), el **domicilio del contrato** (país, DIVIPOLA, departamento, municipio y
  dirección de notificación, que piden el contrato y la factura) y el certificado de existencia. **BLOKY:** la ubicación real,
  los bienes y las unidades, las fotos y el reglamento. Los datos de prueba de los campos que salieron se perdieron a propósito.
- **BOB** (`main` `63d3d89`, desplegado `24590d6.gestion-63d3d89`, con respaldo): salen `resumenDeBienes` (y el componente
  `bien-por-tipo`), `unidadesFacturables`, `fotoPrincipal`, `fotos`, `escrituraReglamento`, y del domicilio `barrio`,
  `centroPoblado`, `latitud` y `longitud`. El tipo de bien gana un **código** (sembrado solo en los 9 que había). El panel
  «En BLOKY» muestra lo que la copropiedad tiene en BLOKY. `probar-bob.mjs`: 57 de 57; `npm run build` pasa.
- **BLOKY** (`develop` `9358a62`, desplegado `24590d6.bloky-9358a62`): la ficha **Perfil** en el menú (lo del contrato en
  solo lectura, lo contratado, las fotos, las unidades por tipo con las que se cobran, y dónde queda); las **fotos** (migración
  `011`, RN-284); `GET /api/admin/copropiedades/:id/ficha` para BOB; **Ubicación** arranca con el domicilio del contrato.
- **Verificado en el servidor:** la migración llegó a las 4 copropiedades; desde BOB, la ficha de cada una responde (Altos del
  Bosque: 16 apartamentos, 60 parqueaderos y 10 depósitos → **16 se cobran de 86**; Torres del Parque: 30 de 30); desde BLOKY,
  el catálogo con sus códigos y lo del contrato de las 5 copropiedades, sin los campos viejos; la tabla de fotos rechaza dos
  principales y un SVG (prueba deshecha). LangFlow igual. `npm run probar`: todo pasa.
- No se miró la pantalla Perfil por dentro (entrar a BLOKY pide el código por SMS).

### 2026-10-20 · Integración · Decisiones de Daniel sobre lo pendiente

- **Mirador de la Sabana**, aprovisionada desde el panel «En BLOKY» y verificada en el servidor: su esquema con 14 tablas y 10
  migraciones (igual que las demás), en el mapa (`principal`, activa) y en la auditoría. Su Administrador (Andrés) no entra
  mientras siga suspendida en BOB (RN-162); no tiene Delegado.
- **Roles de «Personas de IDIKY» y «En BLOKY» en BOB Dev:** se crean más adelante, con los módulos de creación de la copropiedad.
- **El nombre de Mary:** lo corregirá ella desde su perfil en BLOKY, cuando exista.
- **Reuniones en los planes (T-108):** número al mes o ilimitadas, si incluye grabación y cuánto se guarda (por tiempo o por GB).
- **T-18:** Twilio, con un proveedor intercambiable y su configuración administrada desde BOB (T-109).
- **T-85** sigue abierta. **T-88:** con Justo, solo su IP.
- **Siguiente:** Daniel quiere refinar primero el formulario de la copropiedad en BOB; lo demás espera.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · «En BLOKY»: aprovisionar desde BOB (T-107, RN-281)

- Plugin nuevo de BOB `en-bloky` (`main` `16c3a04`, desplegado `7d3970c.gestion-16c3a04`, con respaldo): en la ficha de la
  copropiedad, un panel que dice si ya está lista en BLOKY (desde cuándo, negocio, servidor de datos y si está en solo
  lectura) y el botón **«Aprovisionar en BLOKY»**, con confirmación. Permisos por rol: «Ver el estado en BLOKY» y
  «Aprovisionar en BLOKY». Pasa por el middleware con el mismo token que «Personas del cliente».
- **Probado en local** (BOB con SQLite desechable y un middleware de mentira): 8 de 8 — sin sesión 401, quien solo ve no
  aprovisiona (403), aprovisionar da 201 y la segunda vez 200, un id raro da 400. La consola de BOB carga con el plugin.
  El panel no se miró por dentro: entrar al panel local pedía una clave que la sesión no podía leer.
- **En BOB Dev:** desde el contenedor de BOB, el middleware lista las 3 copropiedades de BLOKY y responde 404 para una que no
  está. LangFlow igual.
- **Para Daniel:** abrir en BOB Dev una copropiedad (por ejemplo Mirador de la Sabana, que no está en BLOKY) y mirar el panel
  «En BLOKY»; dar los permisos a los roles que corresponda.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Reuniones con video en BLOKY (CU-B-15, RN-276 a RN-280)

- **BOB** (`main` `021a320`, desplegado `dd5d598.gestion-021a320`, con respaldo automático): «Reuniones con video al mes» en
  el plan y en el servicio adicional; la contratación lo copia al firmarse (`reunionesPorMesContratadas`) y no se edita.
  `probar-bob.mjs`: 57 de 57.
- **Middleware y app** (`Bloky-Idiky` `develop` `c20ca05`, desplegado `dd5d598.bloky-c20ca05`): tabla `reunion` en cada
  `cp_<id>` (migración `010`), rutas `GET/POST /api/c/:id/reuniones` y `…/:reunionId/cancelar`, y la ficha **«Reuniones»**
  en el menú de los dos negocios. El cupo se lee en BOB (suma de las contrataciones vigentes); un candado por mes evita que
  dos personas pasen el cupo a la vez. `BLOKY_JITSI_URL` en los secretos (no es un secreto) para el enlace de la sala.
- **Verificado en BLOKY Dev:** la migración llegó a las 3 copropiedades; el token de solo lectura de BOB lee las
  contrataciones (hoy el cupo es 0 en todas: nada contratado trae reuniones todavía); el SQL de programar y cancelar se
  probó dentro de una transacción deshecha (no quedó nada). LangFlow igual. `npm run probar`: todo pasa.
- **Para probarlo de punta a punta, Daniel:** en BOB, ponerle «Reuniones con video al mes» a un plan o servicio adicional y
  crear una contratación vigente para una copropiedad (las ya firmadas no cambian: conservan lo firmado).
- Falta (T-106, con Justo): pase firmado, cierre a tiempo, enviar invitaciones y asistencia.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · T-89 paso 2: el mapa de dónde vive cada cliente (RN-273 a RN-275)

- Middleware `develop` `6e76bf6`, desplegado en BLOKY Dev (`d8e0ce8.bloky-6e76bf6`). Migración `006-mapa.sql`:
  `bloky.servidor_datos` (cada servidor con el **nombre** del secreto que tiene su conexión, nunca la clave; la base lo
  impone con un CHECK) y `bloky.ubicacion` (el directorio y cada `cp_<id>`: servidor, esquema, estado). Reemplaza a
  `copropiedad.conexion`, que queda sin uso (se quita más adelante, expandir y contraer).
- **RN-273** registrar un servidor · **RN-274** fuera de `activa` (`mudandose`, `solo_lectura`) la copropiedad se consulta
  pero no se escribe: la consola recibe 423 y la transacción va `READ ONLY` en el propio PostgreSQL · **RN-275** mudar es
  cambiar el servidor de su fila, solo si está `mudandose` y su esquema ya está en el destino en la misma migración.
- Rutas: `GET /api/admin/mapa`, `POST /api/admin/mapa/servidores`, `…/ubicaciones/:pieza/estado`, `…/ubicaciones/:pieza/servidor`.
  La receta de la mudanza está en el README del middleware. El directorio no se muda desde ahí (su auditoría va en el núcleo).
- **Verificado en BLOKY Dev:** el verificador da todo en orden (servidor `principal`, las 3 copropiedades y el directorio en el
  mapa, ninguna clave guardada, solo lectura rechaza escrituras con 25006); la ruta rechaza un servidor con URL y mudar el
  directorio. LangFlow igual. `npm run probar`: todo pasa.
- Pendiente de ADR-0025 §4: entregar al entrar la dirección de una instancia propia del middleware (`api_url`), cuando un cliente la tenga.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · T-89 pasos 5 y 7: las personas de BOB al directorio y la copia apagada

- Herramienta `traer-personas-de-bob` (middleware `develop` `cab6b33`; solo mira, con `--aplicar` trae) y el interruptor
  `BLOKY_COPIA_DESDE_BOB`. Regla `planDeImportacion` (ya · adoptar · importar · choque; los choques no se traen) y prueba de
  ingreso con la copia apagada (`npm run probar`: todo pasa).
- **En BLOKY Dev:** «solo mirar» mostró 6 personas en BOB: 6 asignaciones a adoptar, 1 persona nueva (Justo Soto, sin
  asignaciones), 0 choques. Daniel aprobó; **aplicado**: 0 asignaciones quedan como copia de BOB. **Copia apagada**
  (`BLOKY_COPIA_DESDE_BOB=no` en `bloky-api.env`, middleware levantado de nuevo): el aviso de BOB responde 410; el directorio
  tiene 6 personas y 6 asignaciones, todas gestionadas por IDIKY. Ingreso comprobado por documento: Olga, María Camila, Sandra
  y Mary entran; Andrés no (Mirador de la Sabana está **suspendida** en BOB, RN-162); Justo no (sin asignaciones). LangFlow igual.
- Ojo: en BOB el nombre de Mary quedó «Mary Bermudeeez» y así pasó al directorio; se corrige en «Personas de IDIKY».
- Desde ahora, crear a alguien en «Persona» o «Asignación» de BOB **ya no da acceso**: se hace en el panel o en «Personas de IDIKY».
  `secretos.sh` deja la copia apagada en un servidor nuevo.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Filtros en «Personas de IDIKY» (T-105, RN-272)

Daniel: *que no solo pueda buscar, sino traer a todos los de una copropiedad y filtrarlos por su rol*.
- **RN-272**: listar a todas las personas de una copropiedad, filtradas por rol y estado; nunca todo el directorio (sin lugar
  hace falta texto). Middleware (`develop` `c4a79ec`): filtros `copropiedad`, `rol`, `estado` en `/api/admin/directorio/personas`,
  registrados en la auditoría. BOB (`main` `85038f2`): filtros Copropiedad (de las fichas de BOB), Rol y Estado, y con una
  copropiedad elegida, una **tabla** con una fila por persona y su rol ahí.
- Probado en local (Los Pinos: Ana finalizada por reemplazo, Bruno administrador y Carla delegada; vigentes y todas) y
  desplegado: middleware `2e03902.bloky-c4a79ec`, BOB `2e03902.gestion-85038f2` (con respaldo); LangFlow igual.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · «Personas de IDIKY» en BOB, con permisos (T-105, RN-270, RN-271)

Daniel: *no ocultemos nada (Persona y Asignación) hasta hablar con Justo… quiero una vista para gestionar los usuarios,
amarrada a roles de BOB: ver tiene un rol y ver y editar otro, para evitar fugas o manipulación.*
- **BOB** (`main` `2614bda`): página **«Personas de IDIKY»** en el menú (buscar por documento o nombre; todas las asignaciones
  de cada persona con enlace a la ficha; corregir datos) y **dos permisos por rol**: «Ver personas de IDIKY» y «Gestionar
  personas de IDIKY» (**RN-270**). Los exigen el menú, la página, el panel de la ficha y las rutas del servidor de BOB.
- **Middleware** (`develop` `f26f6d5`): `GET /api/admin/directorio/personas?q=` con firma; **cada búsqueda queda en la
  auditoría** con quién y qué buscó (**RN-271**); pide 3 letras o números y no acepta comodines (no se lista todo).
- Probado en local (BOB con SQLite temporal, middleware en memoria): 9 de 9 en permisos (solo ver: lista y busca 200, asignar,
  corregir y finalizar 403; sin permiso: 403; sin sesión: 401) y, en la pantalla, el usuario de solo consulta ve «Solo puedes
  consultar» sin el botón «Corregir datos». Se borró todo lo de la prueba.
- Rangos nuevos de integración: **RN-270…299** y **T-105…119**. Aviso 1 de Justo actualizado (no se ocultan Persona ni Asignación).
- **Desplegado:** middleware `58c9bb6.bloky-f26f6d5` y BOB `58c9bb6.gestion-2614bda` (con respaldo automático de la base de
  BOB); LangFlow igual; la ruta nueva sin sesión 401; BOB → búsqueda en el middleware 200.
- **Sigue:** en BOB Dev, crear los roles («Consulta de personas»: Ver; «Gestión de personas»: Ver y Gestionar) y darlos.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · T-89 tarea 3: el plugin «Personas del cliente» de BOB

- **Plugin `personas-del-cliente`** en `BOB-Idiky` (`develop` `cdac4f6`, aún no en `main`): un panel en la ficha de cada
  copropiedad para asignar, cambiar (reemplazo), corregir y finalizar al Administrador y al Delegado, con la historia. BOB
  no los guarda: el servidor del plugin (JavaScript directo, rutas de administración de Strapi con la sesión del panel)
  le habla a la entrada de administración del middleware con su clave, firmando con el correo de quien hizo clic (RN-269).
- **Red:** se comprobó en el servidor que BOB llega al middleware por la IP privada (`http://10.0.0.4:8083`: salud 200,
  administración 401 sin clave), igual que el middleware llega a BOB; por `10.0.2.2` los pods no se ven. No hay que tocar
  la red. `infra/gestion/conectar-al-middleware.sh` deja `BLOKY_URL` y `BLOKY_ADMIN_TOKEN` en los secretos de BOB copiando
  la clave dentro del servidor, sin mostrarla.
- **Probado en local** con BOB en `npm run develop` sobre SQLite temporal y el middleware en memoria: el panel aparece en la
  ficha, asigna, muestra el rechazo de RN-266 con su motivo, finaliza con motivo e historia y firma con el usuario. Se borró
  todo lo de la prueba.
- **Desplegado en BOB Dev** (Daniel: *despliega también los cambios de Justo*): `develop` → `main` de BOB (`f79393d`),
  `conectar-al-middleware.sh` (la clave copiada dentro del servidor), `desplegar.sh origin/main gestion` →
  `ef20026.gestion-f79393d`, con respaldo automático de la base antes de recrear el pod. Salieron también las dos entregas de
  Justo pendientes (T-81: assetlinks y apple-app-site-association, `RP_ID_HASH` temporal con valor por defecto; sin cambios
  de tablas). Comprobado: LangFlow igual; BOB sin el aviso de variables; BOB → middleware con clave 200; la ruta del plugin
  sin sesión 401; `/.well-known/assetlinks.json` y `apple-app-site-association` 200.
- **Sigue:** que Daniel pruebe el panel en BOB Dev con una copropiedad de prueba; después, el paso 5 de T-89 (pasar las
  personas y asignaciones que aún tiene BOB al directorio).
- Nota: el commit `dd7764f` («docs: T-89 tarea 3…») contiene en realidad una edición del diagrama
  `reuniones-y-usuarios.drawio` hecha a mano en draw.io; se subió tal cual.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · T-89: el directorio en su esquema y BOB asignando por el middleware

Tareas 1 y 2 del plan de T-89 ([ADR-0025](./adr/0025-directorio-unico-y-mapa-de-ubicaciones.md)), en `Bloky-Idiky` (`develop` `96c5d4e`):
- **Migración `comun/005-directorio.sql`**: crea el esquema `directorio` y **mueve** ahí `persona` y `membresia` (mismas filas
  y ids), que pasa a llamarse **`asignacion`**; agrega empresa, soporte, motivo de fin y `gestionada_por`; el catálogo
  `directorio.rol` (administrador y delegado entran a BLOKY; propietario, arrendatario, residente y colaborador no); la
  historia se permite (la misma persona puede volver a ser Administradora del mismo lugar).
- **Rutas de administración del middleware** (las que usará el módulo de BOB): buscar persona por documento, corregirla,
  listar las asignaciones de un lugar, asignar Administrador o Delegado (con reemplazo) y finalizar. **RN-265 a RN-269**.
- **El ingreso de hoy sigue igual**, con tres ajustes (Daniel: *si afecta cómo acceden hoy, hacer los ajustes*): la copia de
  BOB **no pisa** a una persona ni **revive** una asignación que IDIKY ya gestiona en el directorio; la persona se busca por
  documento (no por el id de BOB); y el estado del lugar (RN-162) se le pregunta a BOB también para las asignaciones del
  directorio. Solo administrador y delegado entran a la consola de BLOKY.
- `npm run probar`: todo pasa (incluidas 11 pruebas nuevas). La migración no se probó contra PostgreSQL en el Mac (Daniel no
  quiere bases locales): `verificar-capa-de-datos` tiene una sección 5 para comprobarla en el servidor.
- **Desplegado en BLOKY Dev** (`4263011.bloky-96c5d4e`): la migración corrió al arrancar; `verificar-capa-de-datos` en el
  servidor, **todo en orden** (esquema `directorio` con sus tres tablas, nada en `bloky`, 5 personas y 6 asignaciones
  movidas, la copia de BOB no duplica ni revive, la historia queda, un rol fuera del catálogo se rechaza). LangFlow igual.
  **Daniel entró con Olga por SMS: el ingreso real funciona igual.**
- **Sigue:** la tarea 3 (el plugin «Personas del cliente» de BOB). Rango de RN de integración agotado (RN-240…269).

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Vocabulario: asignación (no «membresía»)

Lo que une a una persona con un lugar y le da un rol ahí se llama **asignación** en todas partes, como en BOB (Daniel:
*mantener asignación… para evitar tener dos nombres para el mismo objetivo*). Explicado en ADR-0025 (con el ejemplo de
una persona con varias asignaciones); ajustados ADR-0022, RN-161, el tablero y el diagrama. La tabla `bloky.membresia`
del código se renombra a `directorio.asignacion` en la tarea 1 de T-89. Las entradas viejas de la bitácora citan el
nombre que tenía la tabla y se dejan así.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Vocabulario: el middleware de IDIKY

Daniel: *no llamemos algo «la API de IDIKY»; cada vez que nos refiramos a esto, es el **middleware** que será el punto
de acceso de BOB, la APP y cualquier cosa que quiera comunicarse con la capa de datos de IDIKY.*
- **El middleware de IDIKY** = el único punto de acceso a la capa de datos; nadie más se conecta a una base. Tiene la
  entrada de las apps y la **entrada de administración** (BOB, con token). Su código sigue en `Bloky-Idiky/apps/bloky-api`
  y el pod `idiky-bloky`; renombrar la carpeta queda para después (toca `infra/desplegar.sh`).
- Definido en ADR-0025 (§ Vocabulario) y en la tabla de nombres de `CLAUDE.md`. Cambiado en ADR-0015, ADR-0022, ADR-0025,
  RN-160, docs/06, docs/11, docs/16, `infra/README.md`, `docs/avisos/justo.md` y el diagrama (la capa de datos «solo la toca
  el middleware»; en la página 2 el carril se llama «Middleware de IDIKY (BLOKY)»). En los otros repos, en `develop`:
  `BOB-Idiky` `02d497e`, `App-Idiky` `8e41323`, `SmartContrat-Idiky` `9a7d305`, `Bloky-Idiky` `fd8caee` (README del
  middleware y `CLAUDE.md`). Las entradas viejas de la bitácora se dejan como estaban.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Avisos para Justo

Para que el agente de IA de Justo le avise al entrar: [`docs/avisos/justo.md`](./avisos/justo.md) con cuatro temas
abiertos por ADR-0025 (las personas salen de BOB; el plugin `cuentas-polygon`; las reuniones con video son de
BLOKY; ALICE usa el mismo directorio), cada uno con lo que no se debe construir mientras se habla. El aviso va al
inicio del `CLAUDE.md` de `BOB-Idiky`, `App-Idiky` y `SmartContrat-Idiky` (en `develop`: `6513d28`, `2784d73`,
`ec20a4d`) y en el §2 del de `idiky`. **Cuando se resuelva un tema**, Daniel lo marca ✅ en `docs/avisos/justo.md`
y, cuando no quede ninguno abierto, se quita el bloque de los `CLAUDE.md`.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · ADR-0025: una sola casa para las personas y el mapa

Daniel: *BOB crea y gestiona al Administrador y al Delegado, pero nunca los almacena: los accede y gestiona en un
módulo, para no tener registros duplicados. Y en la base, un esquema para los datos del usuario y otro que se duplica
por cliente, para poder llevar un cliente a otra infraestructura… ¿dónde guardamos esas rutas para que la APP,
BLOKY y BOB sepan llegar si se migran?*
- **[ADR-0025](./adr/0025-directorio-unico-y-mapa-de-ubicaciones.md)** (aceptada): todas las personas viven solo en el
  **directorio de BLOKY** (esquema `directorio`, con catálogo de roles); BOB las gestiona con un módulo «Personas del
  cliente» que escribe por la API de administración de BLOKY y no guarda copia (en BOB queda solo el trámite, con el id);
  se acaban la copia y la conciliación. La base queda en tres tipos de esquema: `directorio`, `bloky` (núcleo: ingreso y
  **mapa**) y `cp_<id>` por cliente. El **mapa** (`servidor_datos` + `ubicacion`) dice dónde vive cada pieza, guarda el
  nombre del secreto y nunca la clave, y **solo lo lee la API de BLOKY**: la app, ALICE y BOB nunca tocan una base, así
  que mudar un cliente es cambiar una fila. ALICE usa el mismo directorio (resuelve el abierto de ADR-0022).
- Ajustados: ADR-0015 y ADR-0022 (notas de modificación), RN-160, RN-161, RN-163, RN-164, docs/13 §1 y §3, docs/06,
  docs/16, CU-B-01, CLAUDE.md y el índice de ADR. Tablero: **T-89** (los siete pasos; agota T-75…T-89) y nota en T-87.
- Diagrama actualizado: página 1 con el «después» y página 3 nueva, «El mapa: dónde vive cada cliente».
- **Sigue:** revisar con Justo (sobre todo el plugin `cuentas-polygon`, que hoy guarda datos de la persona en BOB); ver si
  el módulo de BOB lo hace el equipo de BLOKY; empezar T-89 por el esquema `directorio` y el mapa. Pedir un rango de T nuevo.

### 2026-10-20 · Integración · Sesión de IA (Claude) con Daniel · Usuarios y reuniones con video: quién guarda qué

Justo propuso que BOB firme los pases de Jitsi (JWT) y entregue el enlace. Daniel aclaró: **las reuniones son de
BLOKY**; BOB solo dice si la copropiedad u oficina puede usarlas y **cuántas al mes**. La base de usuarios guarda tipo
y número de documento, teléfono, correo, a qué edificios u oficinas pertenece y su rol o roles en cada uno.
- Revisión de lo que hay: el directorio de BLOKY (`bloky.persona` + `bloky.membresia`, ADR-0022) ya tiene casi todo;
  falta un **catálogo de roles** (hoy texto libre), la **persona ↔ unidad** (CU-B-07), el **derecho y cupo de reuniones**
  en BOB (no existe en planes ni contrataciones) y todo lo de reuniones y Jitsi en BLOKY. ADR-0016 sigue en Propuesta.
- Diagrama para trabajarlo con Justo: [`docs/diagramas/reuniones-y-usuarios.drawio`](./diagramas/reuniones-y-usuarios.drawio)
  (dos páginas: quién guarda qué, y una reunión paso a paso; naranja punteado = lo que falta).
- **Sigue:** acordarlo con Justo sobre el diagrama; después, nota en ADR-0016 y un CU-B de reuniones.

### 2026-10-19 · Integración · Sesión de IA (Claude) con Daniel · Actividades en paralelo (CU-B-14, RN-264)

Daniel probó en BLOKY Dev: *al mover la actividad se convirtió en un turno; y no permite dos actividades en
paralelo… lo único que no puede estar en paralelo es dos turnos*.
- Error: al arrastrar, el tramo se rearmaba con día y horas y perdía nombre y color. Corregido.
- **RN-264** ajustada: las actividades van en paralelo con turnos y con otras actividades; solo dos turnos no
  se cruzan. API y prueba actualizadas (`npm run probar`: todo pasa). Las que se cruzan se dibujan lado a lado.
- Verificado en una copia aparte: arrastrar el almuerzo del lunes al martes 12–13 (sigue siendo «Almuerzo»)
  y una «Reunión» 12–14 en paralelo, sin aviso. **Sigue:** desplegar.

### 2026-10-19 · Integración · Sesión de IA (Claude) con Daniel · Actividades en el horario (CU-B-14, RN-264)

Daniel: *además de «Agregar turno», otro botón con la misma funcionalidad que permita ponerle un nombre
y un color, para el horario de comida o una actividad social*.
- **RN-264** (`docs/05`): un tramo con nombre y color es una actividad; puede caer dentro de un turno, no se
  cruza con otra actividad y no cuenta como horas de trabajo ni como «en turno». API: validación y prueba
  nueva (`npm run probar`: todo pasa). Sin migración: va dentro del mismo `turnos` (jsonb).
- App: «＋ Agregar actividad» y el selector Turno/Actividad en la tarjeta, con nombre, cinco sugeridas
  (Almuerzo, Pausa activa, Capacitación, Reunión, Actividad social) y nueve colores; se dibujan rayadas
  encima del turno; «Hoy» las muestra encima de la barra y la ficha dice «Almuerzo ahora».
- Verificado en una copia aparte: almuerzo 10–11 de lunes a viernes dentro del turno 6–14, «Cumpleaños
  de Rosa» el viernes 15–17 en rosado, editarla y que las horas sigan en 40. `Bloky-Idiky` `develop`
  `749da6e`. Rango: RN usadas hasta RN-264. **Sigue:** desplegar y que Daniel lo pruebe.

### 2026-10-19 · Integración · Sesión de IA (Claude) con Daniel · Horario fácil de ajustar (CU-B-14)

Daniel: *es muy difícil ajustar el horario: la franja no se deja cambiar de tamaño, y al dar clic no
puedo definir hora de inicio y de fin para no tener que hacerlo con el mouse*.
- Causa: el borde para estirar medía 8 px, solo existía abajo y calculaba «cuánto se movió»; un clic no
  hacía nada.
- Ahora: **tarjeta del turno** (clic en un turno: día, Desde, Hasta de media en media hora, Guardar, Quitar;
  clic en un hueco o «＋ Agregar turno»: uno nuevo en uno o varios días; avisa el cruce y el paso de la
  medianoche); **agarraderas arriba y abajo** que siguen al cursor; filas de 16 px.
- Verificado en una copia aparte: estirar 6–14 a 6–17, subir el inicio a 8:00, escribir 22:00–6:00, crear
  10–18 en tres días, el cruce que no deja guardar y mover un turno al sábado; todo se guarda.
  `Bloky-Idiky` `develop` `2c63512`. **Sigue:** desplegar y que Daniel lo pruebe.

### 2026-10-19 · Integración · Sesión de IA (Claude) con Daniel · Personajes hombre y mujer (CU-B-14)

Daniel: *al crear un personaje solo contempla tipos masculinos… hacerlo mixto (un vigilante, una
portera…); en el paso 2 se le da el sexo, con los peinados; y más peinados*.
- **RN-261**: parte nueva `cuerpo` (hombre o mujer; sin ella, hombre) y 9 peinados nuevos (18 en total).
  La API los valida (`npm run probar`: todo pasa).
- App: figura de mujer (cintura, pestañas, labios); el paso 1 muestra los cargos con hombres y mujeres
  mezclados; en el paso 2, «Hombre / Mujer» arriba de las galerías ordena los peinados (los suyos primero,
  «Más peinados» abajo) y quita la barba a la mujer; las miniaturas del cabello muestran hasta el pecho.
- Verificado en una copia aparte: crear a Marta Gómez (portería, mujer, trenza) y que se guarde.
  `Bloky-Idiky` `develop` `70c341f`. **Sigue:** desplegar y que Daniel lo pruebe.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · El creador de personajes por partes (CU-B-14)

Daniel: *en vez de una galería de personajes, una galería de accesorios, tipos de cabello, uniforme,
color de piel… como un juego para crear el avatar de cada colaborador, porque después el colaborador,
desde su app, podrá ajustar mejor su personaje*.
- **RN-261** ampliada (`docs/05`): la apariencia se arma por **partes con nombre fijo** (piel, ojos,
  boca, cabello y su color, barba, gafas, cabeza, ropa y su color, mano, insignia); lo que no viene sale
  del kit del cargo. La API valida cada parte (prueba nueva en `npm run probar`: todo pasa).
- App: `Personaje.tsx` dibuja desde las partes (9 peinados, 5 ojos, 4 bocas, 4 barbas, 4 gafas,
  8 cosas de la cabeza, 7 ropas, 10 de la mano, 4 insignias); `EditorAvatar.tsx` nuevo: galerías por
  pestaña, cada opción en miniatura sobre el mismo personaje (la cara, de cerca), 🎲 al azar y «Ropa de
  su cargo». El creador queda: nombre y cargo → el personaje → el horario; la ficha abre el mismo editor.
- Verificado en una copia aparte: crear a Luis con afro y gafas, editarlo desde la ficha (casco) y que
  se guarde con versión. `Bloky-Idiky` `develop` `895ef78`. **Sigue:** desplegar y que Daniel lo pruebe.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Tu equipo: colaboradores animados (CU-B-14)

Daniel: *crear, como a modo de juego, a los colaboradores (vigilantes, aseadoras, mantenimiento,
administradores, secretarios)… con su nombre… su horario, que puede cambiar en cualquier momento y
tiene que ser fácil de ajustar… y que tengan movimiento, algo divertido de crear y personalizar*.
- **CU-B-14** y **RN-261 a RN-263** (`docs/05`). API: migración `009-equipo.sql`,
  `GET/PUT /api/c/:id/equipo` (versión e historial), reglas y pruebas (`npm run probar`: todo pasa).
- App (`features/equipo/`): `Personaje.tsx` (SVG animado: respira, parpadea, camina, saluda, duerme;
  uniforme y accesorio por cargo), la sala, «Hoy», el creador en tres pasos y el horario de la semana
  (arrastrar para crear, mover y estirar; plantillas por días; nocturnos que pasan al día siguiente).
  Ficha «Equipo» en el menú de los dos negocios.
- Verificado en una copia aparte: crear a Don Carlos (mantenimiento, 5 turnos), la sala con seis,
  crear/mover/estirar un turno, el cruce que se rechaza y «Mañana 6–14» de lunes a viernes. Se corrigió
  un error al soltar en la grilla y que los personajes quedaran sobre el horario.
- `Bloky-Idiky` `develop` `ea1059b`. **Sigue:** desplegar (`009-equipo.sql` se aplica sola) y que
  Daniel lo pruebe. Rango: RN usadas hasta RN-263; CU-B-13 queda para las reservas.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Entrar a la estructura y menú de fichas (CU-B-02)

Daniel probó los dos negocios en BLOKY Dev (*quedó todo muy bien*) y pidió: (1) que al entrar lo
primero sea la estructura, para que el Administrador o el Delegado se ubique de forma gráfica; (2) un
menú menos denso, con la estética de «Arma tu copropiedad».
- Al abrir un cliente se va a su estructura (`/estructura` o `/planta`); «Primeros pasos» en `/pasos`.
- `MenuJuego.tsx`: barra de fichas con dibujos isométricos, la activa en blanco con brillo, el rol como
  insignia; lo que no existe aún vive en «Pronto» (panel de niveles bloqueados). En el teléfono, arriba.
- Verificado con la API simulada (copropiedad y cowork). `Bloky-Idiky` `develop` (merge posterior a
  `e1f5ab7`).
- Después, a pedido de Daniel: **las flechas mueven lo elegido**. En la planta, en la dirección de la
  pantalla (espacio de a 0,5 m con lo que tiene, Shift 2 m; puesto u objeto de a 0,1 m, Shift 0,5 m; si
  no cabe, avisa). En el terreno, también una agrupación entera. Daniel: *no se siente como un sistema de
  gestión serio sino algo cómodo, como un juego*. **Desplegado** en BLOKY Dev (`40d560f.bloky-e0cbaf4`); LangFlow igual.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Llevar los dos negocios a BLOKY Dev (RN-252)

Daniel: *llevarlo a BLOKY Dev; al entrar se presentan las unidades que se administran y, si es un
Coworking/Oficina, ese es el modelo; si es una Copropiedad, el de edificios y casas*.
- **BOB** (`BOB-Idiky`): verificado en local (`probar-bob.mjs`: 52 de 52) y la siembra en una base
  desechable; `feature/negocio-espacio-trabajo` → `develop` (`494eea8`) → `main` (`581faf5`). La
  siembra agrega **Cowork Centro 93** (NIT 901456789, `espacio_trabajo`), administrado por Olga
  Lucía Henao, la misma de Altos del Bosque.
- **BLOKY** (`develop` `e1f5ab7`): al entrar, «¿Qué vas a administrar?» en dos grupos (copropiedades
  y espacios de trabajo); herramienta `dist/herramientas/aprovisionar-por-nit.js <NIT>` (busca en
  BOB, aprovisiona y concilia el directorio, sin mostrar tokens).
- **Hecho en el servidor** (lo lanzó Daniel): `gestion` `2a10ec0.gestion-581faf5` (con respaldo
  previo de la base de BOB) y `bloky` `2a10ec0.bloky-e1f5ab7` (los esquemas en `008-sedes.sql`); siembra
  en BOB (solo se crearon el cowork y su asignación; el script se copió con `podman cp`, porque el
  contenedor no deja escribir en `/opt/app/scripts`); `aprovisionar-por-nit.js 901456789`: aprovisionado
  como `espacio_trabajo`. Olga Lucía Henao es administradora de Altos del Bosque y de Cowork Centro 93.
  LangFlow igual antes y después. **Sigue:** que Daniel entre como Olga y lo pruebe.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Sedes y parqueaderos (RN-259, RN-260, CU-B-12)

Daniel: *una empresa puede tener uno o más pisos en un edificio y oficinas en otros edificios, otras
ciudades u otros países… con el nombre de cada oficina; y parqueaderos para motos, carros o bicicletas*.
- **RN-259** sedes: la planta se guarda por sedes (nombre, edificio, dirección, ciudad, país y sus
  pisos). API: `motivoSedesInvalidas`, `PUT /planta {sedes, version}`, migración `008-sedes.sql`
  (expandir: lo anterior pasa a una «Sede principal»; la columna `pisos` se quitará después).
- **RN-260** parqueaderos de carros, motos y bicicletas: cupos calculados por tamaño
  (`cuposParqueo`), dibujados con líneas y vehículos; plantilla «Sótano de parqueo».
- Pantalla: selector de sede, «Datos de la sede», «＋ Nueva sede»; el resumen dice la sede, cuántas
  sedes en cuántas ciudades y países, y el parqueo.
- Verificado en una copia aparte: sede «Oficina Centro 93 · Torre 93 · Bogotá», piso coworking y
  sótano (20 carros, 15 motos, 16 bicicletas), sede «Oficina Lima · Perú» con oficinas con pasillo;
  lo guardado pasa `motivoSedesInvalidas`. `npm run probar` con RN-259 y RN-260. `develop` `1e4eac0`.
- Ojo: la API simulada guarda ahora por sedes; quien la tenga corriendo debe reiniciarla.
Rango de Integración: RN usadas hasta RN-260.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Duplicar y objetos para amoblar (RN-258, CU-B-12)

Daniel: *falta cómo duplicar los puestos… y un menú que me dé objetos como salas, mesitas para los
espacios de comer o de espera, los puestos y las salas de juntas aunque tengan diferente capacidad*.
- **RN-258** (`docs/05`): objetos con capacidad, girables, dentro de su espacio y sin chocar; la API
  los valida (`motivoObjetosInvalidos`) y los guarda con la planta (prueba de humo nueva).
- App: pestañas «Espacios | Objetos» con miniaturas; puesto y fila de 4 puestos (como puestos);
  **Duplicar** puesto, objeto o espacio (con sus puestos y objetos), botón o Cmd/Ctrl + D; el
  inspector del objeto cambia la capacidad en fichas y lo gira; un espacio con objetos ya no
  muestra los muebles de muestra.
- Verificado en una copia aparte (puerto 5174): duplicar puesto (P-62), sala de espera, comedor,
  mesa de juntas de 8 → 4 y girada, puestos negados en una sala, fila de 4 en la oficina,
  duplicar espacio con su mesa; lo guardado pasa las reglas de la API. `develop` `54860ff`.
Después, a pedido de Daniel: televisor, impresora, fotocopiadora, video proyector, mesa de comedor larga
(6 a 16), silla de lactancia, nevera y barra de café (2 a 4), con su dibujo y su prueba.
Rango de Integración: RN usadas hasta RN-258.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · La planta en isométrico (CU-B-12)

Daniel probó la planta en local: *no tiene la estética de las unidades residenciales; se siente de
cuadritos, sin ese aspecto de juego medio retro*. Se rehízo el dibujo (`features/planta/isometrico.tsx`):
losa con canto, fachada con ventanas, suelos con material por tipo, muros en corte en tramos de 1 m y
muebles por tipo de recinto, con los nombres flotando («🏷 Etiquetas» los oculta). Los datos y el
arrastre siguen en metros (proyección inversa). La API simulada y `npm run dev` aceptan
`BLOKY_API_PUERTO` para tener una copia aparte sin tocar la de quien prueba. Verificado: plantilla
Coworking, arrastrar encima (vuelve), esquina (ajusta), puesto fuera de su zona (vuelve), sin errores.
`Bloky-Idiky` `develop` `ed8abdc`. Luego, a pedido de Daniel, el catálogo se llama **«Espacios»**
(no «Recintos») y cada tipo lleva su miniatura isométrica, como las piezas del terreno; lo que ve la
persona dice «espacio» (`develop` posterior). **Sigue:** desplegar y que Daniel lo pruebe.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Dos negocios y la planta del espacio de trabajo (ADR-0024, CU-B-12)

Daniel quería trabajar la estructura «Oficina» con Spot (`spotvirtual.com`) como referencia. Se
revisó Spot por dentro (equipo de prueba «Prueba IDIKY» en la cuenta de Daniel, plantilla
Co-Working): elegir plantilla (13 de oficina), modo Construir → **Plano** (salas con nombre, muros
que se dibujan, esquinas que se arrastran, «Asignar sala») y muebles. Con Daniel se aclaró que
«oficina» eran **dos cosas**: en una copropiedad es una **unidad privada**; como negocio es un
**espacio de trabajo** (empresa o coworking) que se administra por reservas. *Una sola aplicación
que entiende las dos estructuras de negocio.*

- **ADR-0024** y **RN-252 a RN-257** (`docs/05`), **CU-B-12** (`casos-de-uso/bloky.md`).
- **BOB** (`BOB-Idiky`, rama `feature/negocio-espacio-trabajo`, `af6ba21`, sin pasar a `develop`
  porque no hay dependencias de Strapi en la Mac para verificar): campo `negocio`
  (`copropiedad` | `espacio_trabajo`, por defecto copropiedad) con su ayuda en el panel.
- **BLOKY** (`Bloky-Idiky` `develop` `8815a83`):
  - API: `negocio` en el catálogo (migración `comun/004`), lo lee de BOB sin pedirlo por nombre
    (si BOB aún no lo tiene, es copropiedad) y lo actualiza al volver a aprovisionar; llega a la
    sesión y al contexto. Planta: migración `copropiedad/007`, `GET/PUT /api/c/:id/planta` (solo
    espacios de trabajo, con versión e historial), reglas `motivoPlantaInvalida` y
    `centrosDePuestos`. `npm run probar`: todo pasa, con RN-252, RN-254, RN-255 y RN-256.
  - App: la consola y los primeros pasos según el negocio; «Edificio de oficinas» y «Bloque
    comercial» en el catálogo de la copropiedad (RN-253); el editor de planta
    (`features/planta/`): plantillas (piso abierto, oficinas con pasillo, coworking, vacío) con
    vista previa, recintos en metros que se mueven y ajustan por las esquinas sin salirse ni
    montarse, tipos con capacidad y reserva, puestos numerados y «Llenar de puestos», pisos y
    copia de piso, deshacer y guardado automático. Verificado con la API simulada; las cuatro
    plantillas, validadas con las reglas de la API en cinco tamaños de piso.

**Desplegado** en BLOKY Dev (`759d8b3.bloky-8815a83`, lo lanzó Daniel); LangFlow igual antes y después. En la base: `comun/004-negocio.sql` aplicada y los dos clientes en `007-planta.sql`, como `copropiedad`. `verificar-capa-de-datos` daba 4 falsas alarmas desde la migración 002 (esperaba `001-base.sql`): corregida en `develop` (`ca865fe`), sale en el próximo despliegue.

**Sigue:** (1) verificar BOB y pasar el campo a
`develop`/`main` y desplegar `gestion` (solo el responsable de integración); (2) marcar un cliente
de prueba como `espacio_trabajo` en BOB y volver a aprovisionarlo en BLOKY para probar en Dev;
(3) CU-B-13, las reservas. Rango de Integración: RN usadas hasta RN-257; ADR hasta 0024; CU-B
hasta CU-B-12.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Tamaño de las estructuras y agrupaciones estables (RN-247, CU-B-03)

Daniel probó RN-251 en BLOKY Dev (*mejoró muchísimo*) y pidió: achicar todas las estructuras desde
un control, que al acercar una a otra no salte de agrupación y que lo que se toca quede encima.
En `Bloky-Idiky` (`feature/CU-B-03-ajustes-terreno` `11a8ef0` → `develop` `0b36f39`):

- Control **«Tamaño»** junto al zoom (30 %–150 %; 100 % = escala real con plano): agranda o achica
  todas las estructuras; se recuerda en el navegador (`localStorage`, por copropiedad). Las
  etiquetas, el anillo de selección y la cercanía para entrar a una agrupación se ajustan con él.
- **Lo tocado pasa al frente** (orden de dibujo en memoria, no se guarda). Los nombres de las
  agrupaciones siguen encima de todo.
- **RN-247 ajustada** (`docs/05`): lo que ya está en una agrupación no cambia de agrupación por
  cercanía; solo soltándolo sobre el nombre de la otra o en «Está en».
- Verificado con la API simulada (dos etapas con torres juntas, al 50 %) y `npm run build`.

**Desplegado** en BLOKY Dev (`d9dd7a0.bloky-0b36f39`, lo lanzó Daniel); `verificar-vecino.sh` antes y después: LangFlow igual.

Después Daniel pidió un botón para ocultar los nombres: **«🏷 Etiquetas»**, junto a «Agrupaciones»
y igual a él (presionado = visibles). Oculta los nombres de agrupaciones, estructuras y espacios
con `visibility` (los dibujos no se mueven); el de lo elegido queda y los demás salen al pasar el
ratón; se recuerda en el navegador. **Desplegado** en BLOKY Dev (`9450234.bloky-990a452`, lo lanzó Daniel); LangFlow igual antes y después.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · El plano se ajusta al lote (RN-251, CU-B-09)

Se retomó el traspaso de abajo y se terminó el frontend de RN-251 en `Bloky-Idiky`
(`feature/CU-B-03-ajustes-terreno` `3727ee3` → `develop` `6f68e3b`). **Desplegado en BLOKY Dev**
(`08eda9a.bloky-6f68e3b`, lo lanzó Daniel); `verificar-vecino.sh` antes y después: LangFlow igual.

- **Arrastre sin scroll** (`Terreno.tsx`, `terreno.css`): visor fijo con `overflow:hidden`; el
  terreno va con `translate(pan) scale(zoom)`; arrastrar el fondo lo mueve (sin movimiento, suelta lo
  elegido); la rueda acerca alrededor del cursor (0,2×–3×). Sin plano, el terreno abre centrado.
- **Giro** (`plano.tsx`): `aPlano(m, θ)` y su inversa `dePlano`; `giroAutomatico` deja derecho el
  lado más largo del lote (entre −45° y 45°). ⟲ ⟳ de 15° y «Auto» junto al zoom; girar lleva las
  cosas a su mismo sitio del barrio en un solo cambio (se deshace) y guarda `demarcacion.rotacion`.
  Al abrir, si el giro nunca se fijó y hay lote, se gira solo. El norte se calcula con el giro.
- **Escala real** (`Sprite.tsx`): con plano, torre y oficina usan `huella` (por defecto
  ≈ √(porPiso·70) m); ancho y fondo se editan en el inspector.
- **Encajar**: al abrir el lote llena el visor; «⌖» lo vuelve a encajar; capa `evenodd` oscurece
  lo de afuera.
- **Error encontrado y corregido:** una respuesta vieja de `GET /ubicacion` (el doble efecto de
  desarrollo o el sondeo del barrio) pisaba un giro recién hecho: las torres quedaban giradas y el
  plano no. Ahora no se pisa lo demarcado mientras falte guardarlo o si la versión es vieja.
- Verificado con la API simulada (lote girado 30°), `npm run build` de las dos apps y
  `npm run probar` (todo pasa).

**Sigue:** que Daniel lo pruebe sobre el plano real; (d) calcar los bloques sobre el satélite y
asociarlos a las torres; calles de acceso; dirección de la escritura (CU-B-10); catastro. Nota: el
menú lateral de la consola es más alto que una pantalla de 900 px y deja un poco de scroll de página
(no es del plano). Rango de Integración: RN-240..269 (usadas hasta RN-251).

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · TRASPASO: el plano se ajusta al lote (RN-251, a medias — terminado arriba)

**Para retomar en un chat nuevo.** Rama `feature/CU-B-03-ajustes-terreno` de `Bloky-Idiky`
(empujada; aún **no** está en `develop` ni desplegada). Último commit: `aa37b5b`.

Daniel (sobre el plano real): *no logro encajar de forma estética las estructuras en el espacio
mapeado; la pantalla ocupa mucho y la zona queda muy pequeña.* Se acordó RN-251 (`docs/05`):
**(a)** girar el plano para que el lote quede derecho, **(b)** torres y oficinas a escala real,
**(c)** encajar el lote al abrir y oscurecer el barrio de afuera; y, con énfasis de Daniel: **la
pantalla no debe crecer ni hacer scroll de la página: el plano se arrastra con el mouse, como
Google Maps, y las estructuras se mueven con él**. Después, **(d)** calcar los bloques sobre el
satélite.

**Hecho (API, `apps/bloky-api`, 63 pruebas pasan):**
- `ubicacion/geo.ts`: `Demarcacion.rotacion?` (grados, −180..180) validada en `motivoDemarcacionInvalida`;
  `ubicacion/rutas.ts` la recibe y guarda en `PUT /ubicacion/demarcacion`.
- `dominio/tipos.ts`: `Elemento.huella?: [ancho, fondo]` en metros; `dominio/reglas.ts` la valida
  (5–200 m, solo torre/oficina); `estructura/rutas.ts` la deja pasar (`DATOS`).

**Falta (frontend, `apps/bloky/src`), en este orden:**
1. **Arrastre sin scroll** — `features/estructura/Terreno.tsx`: hoy el zoom es `transform: scale`
   + scroll del visor (`.arma__visor { overflow:auto }` en `terreno.css`, `.terreno-marco` de
   W×zoom, `cambiarZoom` y el centrado con `scrollTo`). Cambiar a visor `overflow:hidden` de
   tamaño fijo, estado `pan {x,y}` y `transform: translate(pan) scale(zoom)` (origen 0 0); arrastrar
   el fondo mueve (si no hubo movimiento, `setSel(null)`); la rueda hace zoom alrededor del cursor
   (`pan' = cursor − (cursor − pan)·z2/z1`); quitar `.terreno-marco`. Las conversiones de puntero
   que dividen por `zoomRef.current` sobre el rect del terreno siguen sirviendo. Añadir el visor
   a `pruebas/api-simulada.mjs` si hace falta.
2. **Giro (a)** — `features/ubicacion/plano.tsx`: `aPlano(m, θ)` gira los metros −θ antes de la
   proyección isométrica; la inversa: `a=(sx−W/2)/(4·0.894)`, `b=(sy−H/2)/(4·0.447)`, `e=(a+b)/2`,
   `n=(a−b)/2`, y desgirar. θ automático = el lado más largo del lote (o la calle más cercana);
   botones ⟲ ⟳ de 15° y «Auto»; se guarda en `demarcacion.rotacion` (`api.guardarDemarcacion`).
   Al cambiar θ, mover las posiciones de los elementos en un solo `cambiar`. `Norte` calcula su
   ángulo con el vector norte girado (hoy fijo en 63.4°). `MapaReal` no gira.
3. **Escala real (b)** — `Sprite.tsx`: con plano, la torre y la oficina usan `huella` (por defecto
   ≈ √(porPiso·70) m de lado); 4 px por metro en el plano.
4. **Encajar (c)** — al abrir con lote, zoom y pan para que el lote llene el visor; botón
   «⌖ Encajar el lote»; capa SVG `fill-rule="evenodd"` que oscurece todo lo que está fuera del lote.
5. Verificar en el preview (añadir temporalmente las entradas de bloky a `~/idiky/.claude/launch.json`
   y luego `git checkout` de ese archivo), `npm run build` de las dos apps, `npm run probar`,
   commit, merge a `develop`, desplegar `bloky` con `IDIKY_REF_BLOKY=origin/develop` y
   `verificar-vecino.sh` antes y después; actualizar esta bitácora y CU-B-09.

**Después:** (d) bloques calcados sobre el satélite y asociados a las torres; calles de acceso;
resaltar el bloque de la torre elegida; tomar la dirección de la escritura en CU-B-10; catastro.
Rango de Integración: RN-240..269 (usadas hasta RN-251); ADR hasta 0023.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Ubicar moviendo el mapa: ciudad, barrio y pin (CU-B-09)

En BLOKY Dev, buscar «Cra. 68 #74-80, Barranquilla» falló con «No se pudo completar»: el servidor
esperó a Overpass más de 30 s y el nginx cortó (504). Daniel: *¿no será más fácil solo ciudad y
barrio, y que el usuario mueva y amplíe el mapa hasta ubicar la dirección? Ellos conocen el lugar.*
Rehecho así: **ciudad y barrio** (Nominatim, rápido y estable) llevan el mapa a la zona; la persona
**mueve el mapa hasta que el pin fijo del centro quede sobre su conjunto** (satélite o calles); la
dirección queda como **atajo opcional** (con 8 s por servidor, para no pasar de los 30 s); y «Mi
conjunto está aquí» **guarda el punto al instante y descarga el barrio en segundo plano**: el terreno
avisa y se completa solo, o deja reintentar (`POST /ubicacion/vecindario`). Probado de punta a punta
con la API simulada: punto movido a mano guardado como «manual», aviso de descarga y barrio dibujado
sin recargar.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Demarcar el lote y las entradas en pantalla partida (RN-250)

Idea de Daniel: *como Google, una pantalla compartida partida a la mitad que el usuario hace más
ancha o delgada, y al terminar cerrar la mitad del mapa*. **Desplegado** `294e2eb.bloky-9283727`
(migración `006`): en el terreno, **«🗺 Ver el mapa»** parte la pantalla —el terreno y el **mapa
real**—, con una barra que se arrastra (25 a 75 %) y una ✕; en el teléfono van uno sobre otro.
Sobre el mapa se marca **el lote** (un recuadro que se ajusta moviendo sus esquinas; punto medio de
cada lado para agregar una, doble clic para quitarla) y **las entradas** (peatonal, vehicular,
portería) con nombre; una entrada puede volverse la portería o la entrada vehicular del terreno en
su sitio. Lo marcado **aparece al instante en el plano** (el lote demarcado reemplaza al de
OpenStreetMap) y **se guarda solo, con versión**, con quién y cuándo: lo ven todos los que entran.

**Decisiones (ADR-0017 §6):** fondo **«Satélite» de Esri World Imagery**, cuyas condiciones permiten
*trazar elementos para crear datos vectoriales* (con su crédito; a gran escala, confirmar con Esri),
y **«Calles» con los mosaicos de OpenStreetMap** (uso interactivo normal); **Google no**, porque
prohíbe calcar sus imágenes. **Mapa propio y liviano, sin librería** (mosaicos Web Mercator,
arrastrar, zoom, capa SVG). Probado con Oasis: la foto satelital cargó, el lote marcado y ajustado
se reflejó al instante en el terreno y quedó guardado (versión 2) con la portería.

**Lo que sigue:** los **bloques** (trazar el contorno de cada torre sobre la foto y asociarlo a la
Torre 1, 2…, para que el terreno las ponga en su sitio) y **las calles de acceso**; resaltar en el
mapa el bloque de la torre elegida en el terreno; comentarios sobre el mapa; y que «Armar desde
documentos» tome la dirección de la escritura.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · La copropiedad sobre su barrio real (CU-B-09, ADR-0017)

**Desplegado** `ea6d4a0.bloky-5285ee3` (migración `005`, tabla `ubicacion`). «Mi copropiedad →
**Ubicación**»: se escribe la dirección como en Colombia y la ciudad; BLOKY la lee (**RN-248**),
resuelve la ciudad con Nominatim, busca las vías con Overpass dentro de ella, calcula la esquina y
avanza los metros hacia la cuadra siguiente. **Probado con Oasis desde el servidor: exacta**
(«Carrera 68 con 74, 80 m hacia la 75»; en Barranquilla hay **dos** esquinas con ese nombre y se
tomó la que tiene la cuadra siguiente cerca). Al confirmar se descarga el vecindario (**RN-249**):
37 tramos de calle, 199 vecinos, 12 nombres de vías, guardados en metros; la primera vez la
copropiedad se centra en su punto. El terreno pasa a ser el barrio: isométrico a 4 px/m, 3200 × 2200,
calles con andén, rayas y nombre, vecinos en gris, lote en césped, zoom que conserva el centro,
norte y «© OpenStreetMap». ADR-0017 escrito (OpenStreetMap, no Google: Google no deja redibujar).

**Lo aprendido de los servidores gratuitos:** con varias pruebas seguidas, el Mac quedó bloqueado
un rato (todos respondían 500/504) y también el servidor por momentos; la consulta de la ciudad por
nombre dentro de Overpass se agotaba (por eso Nominatim). En producción: una sola descarga por
copropiedad, dos consultas livianas, varios servidores y reintentos. Si sigue fallando, la solución
de fondo es **una copia propia del mapa de Colombia en el servidor** (hay espacio).

**Lo que sigue:** **el límite del lote** (Oasis no está dibujado en OpenStreetMap: hoy es una elipse
centrada en la dirección, y la Carrera 68 la atraviesa): decir de qué lado de la calle está, o
dibujarlo moviendo las esquinas, o el catastro abierto; mover el lote si el punto quedó corrido; y
que «Armar desde documentos» tome la dirección de la escritura y ubique sola la copropiedad.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · La agrupación como capa de color (RN-247) y el plano real que viene

Daniel quiere **un plano con las calles de acceso reales** alrededor de la copropiedad (con la
dirección), y para eso las agrupaciones no pueden seguir siendo cajas donde se encajan las torres.
Primer paso, **desplegado**: **RN-247, la agrupación es una capa, no una caja**. Sus miembros se
ubican libres en el plano; la etapa es **una mancha suave de su color** bajo ellos y **un letrero
en el suelo** que, al arrastrarlo, mueve a todos juntos; el recuadro solo aparece al elegirla o con
«▢ Agrupaciones». Se entra soltando sobre la mancha o desde el panel; mover un miembro no lo saca.
Lo que venía encajado (posición 0,0 o repetida) **se acomoda solo** en fila donde estaba la caja, y
la API reparte en el plano las torres de cada etapa al confirmar una propuesta del reglamento.
Probado: terreno viejo acomodado y guardado; mover la etapa por su letrero (las 3 torres juntas);
la piscina soltada junto a la Torre 3 entró a la etapa.

**El plano real (lo que sigue), analizado con datos:** con OpenStreetMap se encontró la esquina
**Carrera 68 con Calle 74** de Barranquilla (Oasis); el número no está, pero la dirección
colombiana lo da: *Carrera 68 # 74-80* = sobre la Carrera 68, a 80 m de la esquina con la Calle 74.
Las calles y edificios vecinos salen de OpenStreetMap (se pueden redibujar con estilo propio,
citando «© OpenStreetMap»; **Google no lo permite**); los límites del lote, de OpenStreetMap si está,
del **catastro abierto** donde exista (Bogotá, Medellín, IGAC) o dibujados por el administrador.
Los servidores públicos gratuitos fallaron en la prueba: el barrio se descarga **una vez** y se
guarda. Es CU-B-09 (Ubicación); ADR-0017 se escribirá con OpenStreetMap y no Google. Daniel: cuando
se cargue un documento, el mapa y las estructuras tendrán que dibujarse solos sobre el plano.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · El edificio como pila de pisos por tramos, con terrazas (RN-242 a RN-244)

Daniel: *¿qué pasa si hay terrazas en algunos pisos o el último piso tiene terraza?* Eligió hacerlo
como **la pila de pisos completa** que pedían los casos reales del 2026-09-23 (el «paso 5»): en
Life72 el piso no existía como concepto y el conteo de unidades —base de los coeficientes— salía
mal (19×4 en vez de los pisos de vivienda). Tipos de terraza pedidos: **común en la azotea, común
en un piso intermedio y privada de un apartamento**; el retroceso queda abierto.

- **Definido** en `docs/05`: **RN-242** (tramos de abajo hacia arriba con rango —sótanos negativos,
  sin piso 0—, uso y cuántas por piso; las unidades salen de los tramos; sin tramos, todo como
  antes), **RN-243** (terraza común como tramo con sus espacios en un piso; terraza privada en
  vivienda como área privada libre, que pesa en el coeficiente solo si el reglamento lo pondera) y
  **RN-244** (la pila no se cruza ni deja huecos; el piso de un espacio existe). CU-B-03 paso 8.
- **Desplegado** `f027966.bloky-0692745`: la API valida y guarda `tramos` y `piso`; el dibujo apila
  cada tramo según su uso (sótanos bajo el suelo, locales con toldo, parqueaderos con aberturas,
  oficinas de vidrio, vivienda con balcones y matas si tiene terraza privada, terraza con baranda,
  sombrillas y columnas si es intermedia); el panel edita la pila **por cuántos pisos tiene cada
  tramo** (los rangos salen solos, sin huecos posibles) y «En qué piso» para los espacios dentro de
  un edificio. 5 pruebas nuevas (56 en total) con un Life72 de ejemplo: **55 unidades** en vez de 76.
- Probado en la app: el Life72 de ejemplo se dibuja con sus 10 tramos; al quitar la terraza de la
  azotea, el BBQ que estaba en ese piso pierde el piso y todo se guarda.

**Ojo:** «Armar por pisos» en una torre con «locales en el primer piso» la vuelve 1 local + vivienda
desde el piso 2: el conteo cambia (antes contaba el primer piso como apartamentos).

**El constructor del edificio (misma tarde):** Daniel: *es súper difícil armar el edificio por pisos;
el formulario es complicado*. Ahora, con **doble clic** en una torre u oficina (o «🏗 Construir
pisos»), la torre se abre en grande, piso por piso, y **se pinta** con bloques de una paleta (tocar o
pasar el dedo por varios pisos); las **manijas** crecen el edificio (los pisos nuevos entran debajo de
la terraza) y hacen sótanos; tocar un piso deja ajustar cuántas unidades tiene su tramo o su terraza
privada; hay **plantillas** (residencial, locales abajo, con terraza, mixto) y la vista isométrica se
actualiza en vivo. Por debajo son los mismos tramos: los pisos seguidos iguales se agrupan solos. El
formulario quedó como «modo avanzado». Probado: plantilla mixta, pintar dos pisos de oficinas de un
trazo, crecer a 12 pisos y guardar (8 tramos, 39 unidades).

**Pisos mixtos y el piso de cada espacio (misma tarde, RN-245 y RN-246):** un piso puede tener
varios usos a la vez (un tramo con su uso principal y lo que «también tiene», hasta cinco, con su
cantidad; las unidades salen de todas las partes). En el constructor: modos **Solo ver / Reemplaza /
Suma**, el piso dibujado en franjas por uso, y al tocarlo sus usos editables y **sus espacios**, con
«Ubicar aquí» cualquier espacio del edificio. **Al soltar un espacio sobre un edificio sale «¿En qué
piso de la torre está?»** con los pisos de colores. Desplegado `4549c4b.bloky-…`; probado: piso
mixto vivienda + oficinas + zona común (31 unidades), gimnasio ubicado en el piso 8 desde el
constructor y piscina soltada sobre la torre y puesta en el piso 8 con la pregunta.

**Lo que sigue:** el retroceso (pisos altos más angostos); que el alta desde documentos arme los
tramos desde los pisos de las unidades leídas; zoom del terreno.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · El terreno como un juego, en isométrico (CU-B-03)

Daniel: las cosas en el terreno *se veían súper feas y pequeñas*; quería que *se sienta lindo, como
un juego*. Eligió **isométrico 2.5D**. Desplegado `760c788.bloky-83cb40e` (`Bloky-Idiky`,
`apps/bloky/src/features/estructura/Sprite.tsx`):

- **Cada cosa se dibuja en isométrico con SVG propio, sin librerías.** La torre crece con sus pisos
  y lleva una ventana por apartamento (con vitrinas y toldos si tiene locales, y el tanque en el
  techo); oficina de vidrio, manzana de casitas a dos aguas, locales con toldos, depósito, piscina
  con agua y escalerilla, parque con árboles y arenero, parqueadero con rayas y su «P», portería
  con talanquera, entrada con reja, salón y gimnasio con letrero, «otro espacio» con su ícono.
- **El terreno es césped** con cuadrícula isométrica; **cada etapa es una parcela con cerca y su
  color**, que heredan las torres que tiene dentro. Aparecen con rebote, se levantan al pasar, lo
  elegido lleva un anillo en el piso, y los nombres van en **etiquetas flotantes**. **El catálogo
  muestra las piezas en 3D.** Se dibujan 1,6 veces sueltas y 1 vez dentro de una etapa.
- **No cambió** la posición por base central (RN-173), el arrastre, la contención, la asignación
  ni el guardado; se probó arrastrar (se guarda solo) y en celular.

**Ajuste (misma tarde):** Daniel notó que al soltar un espacio dentro de una torre el dibujo se
volvía una etiqueta. Ahora **lo que está dentro de una torre u oficina conserva su dibujo**, al lado
del edificio, **en su patio con cerca del color del edificio** (el lenguaje de las etapas), sin
correr el edificio; también se ven los espacios de las torres que están dentro de una etapa.
Probado sacar y volver a meter arrastrando.

**Lo que sigue:** zoom del terreno; y el resto de CU-B-03 (guías de alineación, asignar arrastrando).

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Documentos en R2 y su versión digital (CU-B-11, ADR-0019)

Daniel pidió que el documento que se sube **quede en los documentos de la copropiedad** y que se cree
**una versión digital** que el futuro chat de IA use de forma nativa. Eligió **Cloudflare R2**
([ADR-0019](./adr/0019-archivos-de-las-copropiedades-en-r2.md), escrito hoy: bucket privado, solo
`bloky-api` entra; la ficha y el texto en el esquema de cada copropiedad; firma S3 propia sin
librería de AWS; carpeta local en desarrollo). **Rango nuevo de reglas para la integración:
RN-240 … RN-269.** Definidos [CU-B-11](./casos-de-uso/bloky.md#cu-b-11), **RN-240** (todo documento
queda guardado; mismo archivo no se duplica; nada se borra) y **RN-241** (la versión digital:
transcripción fiel página por página en Markdown con índice de capítulos, artículos y parágrafos,
por tramos con la escalera Haiku → Sonnet; marcada como automática: manda el PDF). **RN-187 cambia:**
el documento del alta ya sí se guarda.

**Construido y desplegado** (`221a6fd.bloky-b9b2944`, migración `004`: `documento`,
`documento_pagina` con búsqueda en español, `propuesta.documento_id`): «Documentos» en el menú
(subir, buscar en todos, avance de la transcripción; lector con índice y una página a la vez, porque
todas juntas no se leen y en un reglamento largo pesan demasiado), y el alta guarda el reglamento y
lo transcribe después de la propuesta. **Probado:** la firma S3 contra el ejemplo oficial de AWS;
la transcripción real de Oasis (13 páginas, 2 tramos, **0,008 US$**; la caché del PDF abarata el
segundo tramo) con artículos, parágrafos y tablas fieles; las pantallas con la API simulada.

**R2 en el servidor:** las variables ya estaban puestas hoy a las 17:05 (bucket **`idiky-dev`**);
una consulta de solo lectura respondió `404 NoSuchKey`: credenciales y bucket válidos. La API dice
`"archivos": "r2"`.

**Lo que sigue:** Daniel prueba subir el reglamento en BLOKY Dev y ver su versión digital; luego
**el terreno isométrico 2.5D** (Daniel lo eligió: torres con su altura y ventanas, «como un juego»).

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Disco del servidor a 128 GB; CU-B-10 desplegado con IA

**El disco del servidor dejó de ser el cuello de botella.** El despliegue de CU-B-10 se negó (quedaban
2.986 MB y el mínimo es 3.000). Daniel amplió en Azure el disco del sistema operativo de la VM
(`VM-DAFC-IAOFERTA-QA`, Prosperidad Social, autorizado): IP pública confirmada **estática**,
instantánea `antes-de-ampliar-2026-10-11` (incremental), VM desasignada, disco de **30 GiB (P4) a
128 GiB (P10, 500 IOPS)**, iniciada. Ubuntu agrandó la partición solo: **124 GB, 99 GB libres**.
Los 17 contenedores de IDIKY arrancaron solos y LangFlow responde igual (solo cambiaron PID y
reinicios, como se espera tras apagar); se tomó foto base nueva (16:49 UTC). Costo aproximado: de
~5 a ~20 US$ al mes en esa suscripción.

**Desplegado `68c8b19.bloky-9ab02d8`** desde `develop` de `Bloky-Idiky` (merge `9ab02d8` de
`feature/CU-B-03-ajustes-terreno`): las dos copropiedades recibieron la migración `003`
(`propuesta`, `unidad`). Daniel puso `ANTHROPIC_API_KEY` en `~/.config/idiky/secretos/bloky-api.env`
(con `ssh -t` y `read -s`: la clave no pasó por el chat ni quedó en pantalla) y tras redesplegar
`/api/salud` dice **`"ia": true`**. **CU-B-10 está disponible en BLOKY Dev.**

**Lo que sigue:** que Daniel lo pruebe en **Torres del Parque** (terreno vacío) con el PDF de Oasis
(copiado a su Escritorio); lo abierto de CU-B-10 (unir con un terreno armado, varios documentos,
partir los grandes, marcar en el terreno lo que vino de la IA); y con espacio de sobra, retomar
CU-B-04.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · «Armar desde documentos» construido (CU-B-10, T-86)

Lo que el experimento probó ya es parte de BLOKY, en `Bloky-Idiky`, rama
`feature/CU-B-03-ajustes-terreno` (`5979f5c`), **aún sin desplegar**:

- **Definido aquí primero:** [CU-B-10](./casos-de-uso/bloky.md#cu-b-10), **RN-187** (lo que lee la IA
  es una propuesta con la fuente de cada unidad; se confirma solo si pasa la validación y sobre un
  terreno sin estructuras; el PDF no se guarda), **RN-188** (la validación sin IA, Ley 675 arts.
  25-26: coeficientes 100 %, áreas contra el total, coherencia área-coeficiente con aviso si el
  reglamento pondera, repetidas, dudosas) y **RN-189** (la escalera Haiku → Sonnet → Opus, una
  lectura a la vez, vencida a los 20 min), y las entidades `Propuesta` y `Unidad` en `docs/05`.
  **El rango RN-160 … RN-189 quedó agotado.**
- **API:** `src/ia/` (el proveedor de modelo y el lector de Anthropic con salida estructurada),
  `src/alta/rutas.ts` (subir, consultar, confirmar, descartar; la lectura va en segundo plano
  porque el nginx corta a los 30 s), la migración `003` (`propuesta`, `unidad`), el costo en
  `consumo` y `ANTHROPIC_API_KEY` opcional. nginx acepta 32 MB solo en la subida.
- **App:** «Armar desde documentos» desde la cabecera del terreno: subir, «Leyendo…» con reloj,
  controles con ✓/✗/!, filas dudosas destacadas, unidades por estructura con su página, confirmar
  (con «Cancelar» por defecto) y descartar.
- **Verificado:** `npm run build` en las dos apps, 41 pruebas (12 nuevas con la lectura real de
  Oasis), **el lector real contra la API** (Haiku pasó al primer peldaño, 320 unidades, 0,02 US$)
  y la pantalla de punta a punta con la API simulada (Oasis queda como 2 etapas y 5 torres de
  8 × 8, «5 torres · 320 unidades»; un segundo intento sobre el terreno ya armado se niega con su
  motivo).

**Lo que sigue:** (1) crear la clave de la API en la organización de IDIKY y ponerla en
`~/.config/idiky/secretos/bloky-api.env` como `ANTHROPIC_API_KEY`; (2) integrar a `develop` y
desplegar; (3) probarlo en BLOKY Dev con Torres del Parque (terreno vacío); (4) lo abierto de
CU-B-10: unir con un terreno ya armado, varios documentos por paquete, partir los grandes y marcar
en el terreno lo que vino de la IA.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · El experimento de ADR-0023 acierta el 100 %; ADR aceptado

Se probó leer con IA un reglamento real: el capítulo VII del reglamento del **Conjunto Residencial
Oasis** (Barranquilla), 13 páginas de escritura **escaneada**, publicado por el conjunto. Un
programa fuera de BLOKY (SDK de Anthropic, `claude-opus-5-5`, formato fijo, validación sin IA)
sacó **320 apartamentos de 5 torres**: la suma de áreas da exactamente los **20.187,79 m²**
declarados, los coeficientes 100 % (redondeo de la tabla), cero repetidas o incoherentes, y la
única fila tapada del escaneo quedó reconstruida y **marcada para revisión**. **171 s y 0,60 US$.**
Detalle en [ADR-0023 §5](./adr/0023-bloky-nativo-para-agentes.md).

**[ADR-0023](./adr/0023-bloky-nativo-para-agentes.md) queda Aceptada**, y gana el §6: **el proveedor
de modelo**, una sola pieza por la que pasa toda la IA de BLOKY, que elige por tarea el modelo más
económico que pase la validación (Claude Opus, Claude Haiku, otro proveedor o un modelo abierto en
servidor propio) y mide el costo por copropiedad. Daniel pidió que no sea solo para un modelo
local, sino para buscar economía en modelos más baratos.

**Cuenta de la API:** el experimento corrió en la organización «DanielObed's Individual Org»
(ohernandez83@gmail.com, perfil `idiky` de `ant`), con crédito propio; la suscripción de Claude
no da saldo a la API. Para producción: organización y clave de IDIKY en los secretos del servidor.

**Modelos económicos (misma tarde):** el mismo experimento con **Sonnet 5.5** (121 s, 0,29 US$) y
**Haiku 5.5** (93 s, **0,018 US$**, 33 veces menos que Opus) dio **los mismos 320 × 5 datos, sin
una diferencia**, y los dos pasan la validación. Un paquete de alta completo (150 a 400 páginas)
costaría con Haiku unos **0,05 a 0,11 US$ por copropiedad**. Queda en ADR-0023 la escalera
Haiku → Sonnet → Opus según la validación. Jev (TypeSafe) se revisó: decide y clasifica muy barato,
pero no lee PDF ni genera listas; queda para clasificar solicitudes de residentes, con experimento.

**Lo que sigue:** definir en `docs/05` el estado «propuesta» (borrador con fuente por dato);
construir «Arma con IA» en `Bloky-Idiky` (rama `feature/CU-B-03-ajustes-terreno`): subir el PDF,
el proveedor de modelo, el borrador y la revisión en el terreno; probar el mismo experimento con
documentos más difíciles (planos, usos mixtos), donde sí se notará la diferencia entre modelos; y conseguir un reglamento completo (bienes comunes, parqueaderos, depósitos).

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · BLOKY nativo para agentes (ADR-0023, propuesta)

Daniel siente que el terreno de «Arma tu copropiedad», aunque funciona, es un editor *de hace 5 o 7
años*: el administrador arma todo a mano. Partiendo de un artículo sobre oficinas virtuales en 2D
(Xataka, 2021: lo que quedó de esa moda es **el plano como forma de ubicar las cosas**), se definió
un camino que hace a BLOKY difícil de comparar:

- **Armar desde los documentos.** El reglamento de propiedad horizontal (Ley 675) ya lista cada
  unidad con su área y coeficiente. Un agente lo lee (con los planos y el Excel) y **propone** la
  copropiedad; el administrador la revisa y confirma en el terreno. A mano, mixto y asistido son
  **una sola vía**: la propuesta.
- **El agente propone, el dominio decide**: formato fijo, fuente por dato (página), validación con
  las reglas puras y borrador hasta que alguien lo confirma.
- **BLOKY habla MCP**: sus herramientas se exponen al agente propio y a los asistentes de cada
  administrador, con el rol comprobado en cada llamada; primero solo lectura.
- **El plano vivo** (mora, reservas y pendientes en su sitio) y el flujo de uso armado desde una
  frase (CU-B-04) quedan como siguientes pasos con el mismo patrón.

Quedó escrito como **[ADR-0023](./adr/0023-bloky-nativo-para-agentes.md), en estado Propuesta**.
**Lo que sigue:** el experimento con el reglamento real de una copropiedad (Daniel lo consigue);
si acierta en más del 90 % de unidades y coeficientes, se acepta el ADR, se define el estado
«propuesta» en `docs/05` y se construye «Arma con IA» en `Bloky-Idiky`, rama
`feature/CU-B-03-ajustes-terreno`.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · BLOKY sin la clave del entorno (CU-B-01)

Daniel pidió quitar el «doble factor» de BLOKY: antes del ingreso, el navegador pedía **la clave del
entorno** (usuario `equipo`, `auth_basic` de nginx) y después el código por SMS o Google/Microsoft.
El nginx de BLOKY (`Bloky-Idiky/infra/bloky/nginx.conf`) ya no hace
`include /etc/nginx/idiky/*.conf;`; su puerta es su propio ingreso (CU-B-01). La API de
administración sigue cerrada al túnel (Cf-Ray → 404). La PWA, la contable y los demás servicios
**conservan** la clave.

Antes de desplegar se comprobó que la API corre en `produccion` (`/api/salud`): SMS real por Twilio
Verify, sin códigos simulados que la API devuelva. Rama `feature/bloky-sin-clave-del-entorno` →
`develop` → desplegado `b5164c4.bloky-a60318f`; `https://bloky-dev.idiky.com` responde 200 sin clave
y LangFlow sigue igual que en la foto base. Actualizados `infra/README.md` §6 y los README de BLOKY.

**Ojo:** BLOKY Dev ahora está abierto en internet hasta su puerta de ingreso. Si algún día la API
vuelve a `desarrollo` en el servidor, el envío simulado devolvería el código en la respuesta: el
servidor debe seguir en `produccion`.

### 2026-10-11 · Integración · Sesión de IA (Claude) con Daniel · Traspaso: dónde quedó BLOKY y cómo retomarlo

Daniel cierra una sesión larga (2026-10-03, ver las entradas de ese día) y abre otra. **Esto es lo
que una IA nueva necesita para seguir con BLOKY.**

**Qué hay construido y desplegado** (`edea76b.bloky-817429b`, `https://bloky-dev.idiky.com`):
ingreso sobre el directorio de acceso (CU-B-01, ADR-0022), un esquema PostgreSQL por copropiedad
con catálogo, migraciones en bucle y API de administración (ADR-0015, T-77 pasos 1 y 2), consola en
`/c/<id>` con menú agrupado e Inicio con los seis primeros pasos (CU-B-02), y el terreno de «Arma
tu copropiedad» con arrastre por eventos de puntero, contención, asignación, deshacer, quitar con
Suprimir y confirmación, y guardado con control de versión (CU-B-03, T-83). **Altos del Bosque** y
**Torres del Parque** están aprovisionadas; las 5 personas de prueba de BOB, en el directorio. Se
entra con la persona de prueba **Olga Lucía Henao** (administradora de Altos del Bosque); el código
llega por SMS al celular registrado en BOB.

**Cómo retomar:**
1. En `Bloky-Idiky`: `CLAUDE.md`, el **README de la raíz** (el ciclo: `feature/` → `develop` →
   desplegar `develop` con `IDIKY_REF_BLOKY=origin/develop` y la foto de LangFlow antes y después) y
   los README de `apps/bloky-api` (cómo está armado el acceso a datos: todo por `catalogo.para(id)`;
   rutas, variables, verificación contra la base real) y `apps/bloky` (la API simulada para ver la
   app sin base: `node apps/bloky/pruebas/api-simulada.mjs`).
2. Los casos de uso en `docs/casos-de-uso/bloky.md` (CU-B-02 a CU-B-09), las reglas RN-160 a RN-186
   en `docs/05`, ADR-0015, ADR-0021 y ADR-0022, y el prototipo `docs/prototipos/arma-tu-copropiedad/`
   (abrir `index.html#demo`; es la referencia visual del módulo).
3. El acceso al servidor sigue `infra/guia-de-despliegue.md`.

**Lo que sigue, en orden:**
1. **Que Daniel arme Altos del Bosque en el terreno** y diga qué ajustar.
2. **CU-B-04, el flujo de uso**: el popup (General con condiciones; Flujo de uso con bloques) y el
   intérprete puro `apps/bloky-api/src/dominio/flujo.ts` (ADR-0021, RN-174 a RN-183), guardado en
   `elemento.configuracion`. Es el módulo más grande: el prototipo lo tiene completo.
3. **Lo que falta de T-77:** la impersonación de soporte (ADR-0022 §5), respaldar y eliminar
   (ADR-0015 §4-§5); y en **BOB-Idiky**: el botón «Aprovisionar en BLOKY», **el aviso a BLOKY al
   cambiar una asignación**, el permiso «Puede entrar como soporte» y el informe de consumo (BOB se
   despliega solo desde `main` y con cuidado: Strapi borra lo que su código no tenga).
4. **Lo que falta de CU-B-03:** importar desde Excel (con CU-B-06), guías de alineación, asignar
   parqueaderos arrastrando.
5. **CU-B-05** (Pendientes) y **CU-B-06 a CU-B-09** (unidades y coeficientes, propietarios, equipo,
   ubicación y fotos).
6. **Los cuatro casos reales del 2026-09-23** (Life72, Altos del Cacique, Residencias Familiares,
   copropiedad militar), rescatados el 2026-10-11 (ver su entrada): son **la fuente de requisitos del
   módulo** y traen lo que el terreno de BLOKY todavía no tiene: **la estructura como pila de pisos
   por tramos** (usos distintos por piso, sótanos, base común con torres encima: sin eso el conteo de
   unidades —base de los coeficientes— sale mal), **cuartos útiles** asignados a un apartamento de
   otro piso (en propiedad o alquiler), la relación **«se bloquea con»** (reservar el salón bloquea la
   piscina), la **Agrupación que pertenece a una estructura** (tipo Piso), **las agrupaciones anidadas**
   (prototipadas ahí: resuelve esa decisión de T-85), la **Oficina en planta con puestos fijos o
   reservables**, y **el acceso como capa** (perímetro → portería → edificio → entrada propia), con
   la pregunta para Mary de si entra la categoría **«trabajador»**. Verlos en
   `docs/prototipos/arma-tu-copropiedad/casos-reales.html` antes de seguir con CU-B-03 y CU-B-04.
7. **Decisiones abiertas:** T-85 (el bloque «¿Está en mora?», si el Delegado arma flujos, plazo
   para refutar una multa, depósito con la cuota, agrupaciones anidadas) y **si ALICE usa el mismo
   directorio** (con Justo, T-80).
8. ~~**El disco del servidor**~~: resuelto el 2026-10-11, ampliado a 128 GB (99 GB libres).

**El equipo al 2026-10-11:** **Mary** está integrada en `main` (asambleas: votaciones desde la
consola, quórum al instalar, segunda convocatoria y poderes, RN-212 a RN-218); le queda **T-84**
(conocer CU-B-04/05 y RN-179: en BLOKY la multa se carga directo y se refuta en la app). **Jeimy**
tenía **un cambio sin integrar** desde el 2026-10-02 (`6def143`, su guía de despliegue de la
contable al día): **Daniel lo integró a `main` el 2026-10-11**. Su rama sigue atrás de `main`; el
aviso de inicio de su próxima sesión se la trae.

### 2026-10-15 · Mary + IA (Claude) · La tasa del mes la carga IDIKY, no el administrador (T-47)

Mary: *«el administrador carga el interés, pero ¿es necesario hacerlo? ¿no es %?»*. Es un
porcentaje, pero cambia cada mes: 1,5 veces el interés bancario corriente que certifica la
Superintendencia Financiera. Decidido: lo **carga IDIKY una vez al mes para todos los
edificios, desde BOB**; el administrador solo registra una tasa inferior si su asamblea la
aprobó. Anotado en CU-A-25, en §3 quinquies del levantamiento y como **T-47** en el tablero,
para Daniel (BOB) y Jeimy (la contable). Solo documentación.

### 2026-10-13 · Mary + IA (Claude) · El interés de mora lo causa la ley (CU-A-25 corregido)

Mary preguntó si es correcto que cada edificio configure si cobra interés de mora. **No**: la
Ley 675, art. 30, dice que el retardo **causará** intereses de 1,5 veces el interés bancario
corriente, y que la asamblea puede aprobar uno **inferior**. Se corrigió CU-A-25 (ahora
«Registrar la tasa de interés de mora»), RN-42 y RN-43, el catálogo y §3 quinquies del
levantamiento. Solo documentación: el cálculo **no se construye todavía**, porque la cartera la
comparte la contable de Jeimy y las reglas tienen que quedar iguales en las dos.
**Para el abogado:** si la asamblea puede bajar la tasa a cero.

### 2026-10-13 · Mary + IA (Claude) · Unanimidad, y la mayoría se escoge al convocar (RN-224)

Mary: *«agregamos la opción de unanimidad»*. Un punto puede exigir **unanimidad**: todo el
edificio a favor (100 % del coeficiente, o todas las unidades si se vota por unidad). Al revisar
apareció que el formulario de convocar **no dejaba escoger la mayoría** de cada punto (solo la
traía la semilla): ahora cada punto que se vota escoge simple, calificada (70 %) o unanimidad.
La consola, la papeleta del residente y el acta lo dicen con su fuente (ley o reglamento).
Archivos: `apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/features/admin/{AsambleasAdminPage,VotacionPunto}.tsx`,
`apps/pwa/src/features/residente/AsambleaDetallePage.tsx`, `apps/pwa/src/componentes/HojaActa.tsx`.

**Pruebas:** `apps/pwa/pruebas/navegador/unanimidad.spec.ts` (2 nuevas); **57 en verde**.

**Con esto, la asamblea queda completa en el demo.** Solo sigue abierta, para el abogado, cómo
vota un edificio mixto.

### 2026-10-13 · Mary + IA (Claude) · Empate, como lo determina la ley (CU-A-18 A2)

Mary: *«empate como lo determina la ley»*. Un empate **no aprueba**: la mayoría exige superar la
mitad (art. 45; RN-74). No se agrega opción por edificio. El demo ya lo hacía; se cierra la
pregunta en `docs/casos-de-uso/administrador.md` (CU-A-18 A2).

### 2026-10-13 · Mary + IA (Claude) · Los días hábiles saltan los festivos (RN-223)

Mary: *«sí, vamos con los festivos»*. `sumarDiasHabiles` ya salta sábados, domingos **y festivos
de Colombia**, calculados con la Ley 51 de 1983 para cualquier año (comprobado contra los
calendarios oficiales de 2025 y 2026). Cambia la fecha que propone la segunda convocatoria y el
plazo de 20 días hábiles del acta. Ejemplo real: una asamblea del viernes 9 de octubre de 2026 sin
quórum va al **jueves 15**, no al miércoles 14, porque el lunes 12 es festivo. Mary confirma
además que **todos votan aunque estén en mora**, salvo que el edificio active la restricción
(RN-221).
Archivos: `apps/pwa/src/dominio/reglas.ts`; pruebas en
`apps/pwa/pruebas/navegador/festivos.spec.ts` (nueva) y `asambleas.spec.ts` (la fecha esperada).
**55 en verde.**

### 2026-10-13 · Mary + IA (Claude) · El orden del día no se cambia después de convocar (CU-A-12 A2)

Decidido con Mary: no se construye «cambiar el orden del día». Si hubo un error, se cancela la
asamblea con motivo y se convoca de nuevo, con citación y antelación propias. Anotado en
`docs/casos-de-uso/administrador.md` (CU-A-12 A2) y `docs/casos-de-uso/residente.md` (CU-R-20 A2).

### 2026-10-13 · Mary + IA (Claude) · Corregir coeficientes mal cargados (CU-A-21, RN-222)

Mary: *«los coeficientes no se pueden cambiar, no obstante puede ser un error del administrador,
en ese caso los puede modificar desde su perfil»*. En la consola, **Unidades → Corregir
coeficientes**: tabla editable con la suma a la vista; no guarda si no da 100 % (RN-19), si falta
el motivo o si hay una asamblea instalada. Cada unidad corregida guarda el historial y lo muestra
en su detalle. Lo votado no cambia (RN-37). «Su perfil» se tomó como la consola del
administrador, que es donde están las unidades.
Archivos: `apps/pwa/src/features/admin/CorregirCoeficientes.tsx` (nuevo),
`apps/pwa/src/features/admin/UnidadesPage.tsx`, `apps/pwa/src/dominio/{tipos,reglas}.ts`,
`apps/pwa/src/datos/repositorio.ts`.

**Pruebas:** `apps/pwa/pruebas/navegador/coeficientes.spec.ts` (2 nuevas); **54 en verde**.

### 2026-10-13 · Mary + IA (Claude) · Tope de poderes y voto en mora, por edificio (RN-220, RN-221)

Mary: *«en la configuración del edificio … cuántos poderes se puede por persona»* y
*«normalmente un propietario en mora puede votar, pero dejemos la opción en la configuración del
edificio»*. En Asambleas de la consola hay dos tarjetas nuevas: **Poderes por persona** (sin
tope, o de 1 a 50; Idiky no deja otorgar, enviar ni registrar uno más, contando también los que
están en trámite) y **Unidades en mora** («Votan», por defecto, o «No votan: lo dice el
reglamento»; T-633 de 2003). Con la restricción, la unidad en mora —también por apoderado— ve
los botones deshabilitados con el motivo, y el repositorio lo rechaza igual. CU-A-19 pasa a ✅.
También: Mary confirma que **el correo cuenta como dirección** para la citación (art. 39).
Archivos: `apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/datos/repositorio.ts`,
`apps/pwa/src/features/admin/AsambleasAdminPage.tsx`,
`apps/pwa/src/features/residente/AsambleaDetallePage.tsx`.

**Pruebas:** `apps/pwa/pruebas/navegador/configuracion-asamblea.spec.ts` (3 nuevas); **52 en verde**.

**Decidido (Mary, 2026-10-13):** la unidad en mora **cuenta para el quórum** aunque el reglamento le quite el voto: la mora no la inhabilita.

### 2026-10-12 · Mary + IA (Claude) · La citación a asamblea (CU-A-12, RN-33, RN-219)

Mary: *«si, construye la citación»*, sobre la propuesta de cinco puntos. Al convocar, Idiky
**emite la citación** (`CIT-AAAA-NNNN` con código): fecha, hora, modalidad, lugar o enlace, el
orden del día, el aviso de la segunda convocatoria (art. 41) y la nota de poderes. Va a **cada
propietario** (art. 39): en la app, al correo si lo tiene y, sin correo, **impresa** para
entregar en mano; queda la **constancia** de a quién, cuándo y por dónde, y se fija en la
cartelera. La **ordinaria exige 15 días calendario** de antelación (RN-33); la extraordinaria
solo avisa. La segunda convocatoria lleva su propia citación. Las asambleas del demo se citan
con «Emitir la citación». El propietario la ve e imprime desde su app (CU-R-20). Además: la
citación **no pide confirmar asistencia** (Mary: *«no se requiere o exige confirmación de
asistencia»*).
Archivos: `apps/pwa/src/componentes/HojaCitacion.tsx` y
`apps/pwa/src/features/admin/CitacionAsamblea.tsx` (nuevos), `apps/pwa/src/dominio/{tipos,reglas}.ts`,
`apps/pwa/src/datos/repositorio.ts`, `apps/pwa/src/features/admin/AsambleasAdminPage.tsx`,
`apps/pwa/src/features/residente/AsambleaDetallePage.tsx`.

**Pruebas:** `apps/pwa/pruebas/navegador/citacion.spec.ts` (3 nuevas); en `asambleas.spec.ts`
las asambleas de prueba convocadas para hoy pasaron a extraordinarias (la ordinaria ya no se
puede citar para el mismo día). **49 en verde.**

**El correo cuenta como dirección** (Mary, 2026-10-13).

### 2026-10-11 · Mary + IA (Claude) · El poder lo acepta el apoderado y lo recibe la administración (T-46, RN-217, RN-218)

Mary: *«para el punto dos solo aplica si al que le dan el poder hace parte de la copropiedad o
tiene la APP por ser usuario en alguna copropiedad, pero si no tiene la app no puede aceptar»*.
El poder dado desde la app (CU-R-23) queda **en trámite**: si el apoderado tiene la app (un
vínculo vigente en cualquier copropiedad), lo **acepta o no** desde una tarjeta en su inicio
(`PoderesPorAceptar.tsx`); en todos los casos la administración lo **da por recibido** en la
consola («Por recibir»). Mientras falte un paso vota el propietario, como con el poder por
validar (RN-96). Si el apoderado no acepta, el documento se anula, el propietario ve el motivo
y puede dar otro. Los poderes de papel y los de la semilla no cambian.
Archivos: `apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/datos/repositorio.ts`,
`apps/pwa/src/features/residente/{PoderesPorAceptar,InicioPage,AsambleaDetallePage}.tsx`,
`apps/pwa/src/features/admin/AsambleasAdminPage.tsx`.

**Pruebas:** `apps/pwa/pruebas/navegador/poderes.spec.ts` (2 nuevas); **46 en verde**.

**Decidido (Mary, 2026-10-11):** el poder enviado en foto (CU-R-31) **se deja así**: solo lo
valida la administración (RN-96), sin aceptación del apoderado. *«lo dejamos así … porque si lo envía en papel debe ser que no tiene app»*.

**Para revisar:** el «aviso» es en pantalla (no hay notificaciones push en el demo).

### 2026-10-11 · Mary + IA (Claude) · Sin quórum, segunda convocatoria (RN-216)

Mary: *«el quórum debe ser el 50 + 1»* —ya lo era: más del 50 % del coeficiente, art. 45; se
aclaró que «50 + 1» en coeficiente es «más de la mitad» y Mary confirmó (*«tienes razón»*)— y *«en el
caso que no se cumpla se debe citar una nueva asamblea»*.

**Ley 675 de 2001, art. 41**, verificada con el buscador (fuentes:
[Ley 675 en la SIC](https://www.sic.gov.co/sites/default/files/normatividad/Ley_675_2001.pdf),
[Actualícese](https://actualicese.com/archivo/ley-675-de-03-08-2001-ii-parte/),
[Tribunal Superior de Cundinamarca](https://www.ramajudicial.gov.co/documents/23584402/79978598/25290-31-03-001-2019-00241-01++++++Impugnacion+actos.+Art.+41+y+45+ley+675+de+2001.pdf/22d79e4d-554b-4bfe-be05-089a2caf7bab)):
la nueva reunión es **el tercer día hábil siguiente a las 8:00 p. m.**, salvo que el reglamento diga otra
cosa, y **sesiona con cualquier número plural de propietarios**.

**Lo construido:** en la consola, el día de la asamblea y sin quórum, aparece **«¿No se reunió el
quórum?»** con la fecha y la hora de la ley puestas y el botón **Citar segunda convocatoria**. La
primera queda «Sin quórum», la segunda se crea con el mismo orden del día y se publica fijada en la
cartelera. El texto del quórum ahora dice «la mitad más uno de los coeficientes: más del 50 %».
Archivos: `apps/pwa/src/features/admin/SegundaConvocatoria.tsx` (nuevo),
`apps/pwa/src/features/admin/AsambleasAdminPage.tsx`, `apps/pwa/src/dominio/{tipos,reglas}.ts`,
`apps/pwa/src/datos/repositorio.ts`, `apps/pwa/src/componentes/Etiquetas.tsx`.

**Pruebas:** 3 nuevas en `apps/pwa/pruebas/navegador/asambleas.spec.ts`; **44 en verde**.

**Poderes (Mary, 2026-10-11):** *«los poderes para cada asamblea son independientes»*: los de la
primera no pasan a la segunda; la pantalla y el aviso de la cartelera lo dicen (RN-31).

**Resuelto el 2026-10-13:** los días hábiles saltan los festivos (RN-223).

---

### 2026-10-11 · Mary + IA (Claude) · Votaciones desde la consola y el quórum al instalar (CU-A-18, RN-212 a RN-215)

Mary: *«sí, vamos con el 1»* (CU-A-18) y, a mitad del trabajo, *«la asistencia es el quórum y se
verifica al inicio de la asamblea»*.

**Votaciones desde la consola (CU-A-18 ✅):** en el detalle de la asamblea, cada punto que se vota
tiene su votación (`apps/pwa/src/features/admin/VotacionPunto.tsx`):
- **Preparar** (RN-213): pregunta, opciones y **económica o no, escogido siempre**: sin escogerlo, no
  se guarda. Ahí mismo dice si se contará por coeficiente o una unidad, un voto (RN-211).
- **Abrir** (RN-212): con la asamblea instalada y si la sesión puede tomar la decisión (RN-94).
- **Abierta:** cuántas unidades han votado y cuánto coeficiente suman, **sin quién votó qué**.
- **Cerrar:** resultado, opción por opción, y sobre qué base se contó.
- **Anular** (RN-34): con motivo; queda en el historial del punto y **el acta deja constancia**. El
  punto se puede votar de nuevo.
- **La asamblea no se cierra con votaciones abiertas** (RN-214).

**El quórum se verifica al instalar (RN-215).** Antes el demo instalaba primero y la asistencia se
marcaba después. Ahora: la asistencia se registra el día de la asamblea, **solo se instala con
quórum** (el botón dice qué falta) y **el quórum de ese momento queda guardado**; las votaciones no lo
vuelven a medir, y si alguien se va después, lo votado sigue valiendo (eso resolvió la pregunta
abierta A1 de CU-A-18). En la semilla (v35), la asamblea en curso se instaló con 6 unidades y el
51,8 %.

**Archivos:** `apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/datos/{repositorio,selectores,semilla}.ts`,
`apps/pwa/src/features/admin/{AsambleasAdminPage,VotacionPunto}.tsx`,
`apps/pwa/src/features/residente/AsambleaDetallePage.tsx`, `apps/pwa/src/componentes/HojaActa.tsx`.

**Pruebas:** 3 nuevas en `apps/pwa/pruebas/navegador/asambleas.spec.ts`; **41 en verde**.

**Sigue abierto:** el empate cuando el reglamento prevé algo distinto (A2) y la unanimidad como
mayoría; T-46 (el poder que aprueba el apoderado).

---

### 2026-10-19 · ALICE + BOB · Sesión de IA (Cursor) con Justo · RP ID bob-dev.idiky.com para firmar el alta

**Decisión:** el `rpId` de las passkeys de ALICE en BOB Dev es `bob-dev.idiky.com`
(`RP_ID_HASH=0xfab6a761f3eb155407ddadfba5200a1004a18bb075d69da61fb17e158453933f`).

**Qué se hizo**

- `App-Idiky` (`feature/CU-R-01-alta-qr-passkey`): defaults `ALTA_QR_BASE_URL=https://bob-dev.idiky.com`
  y `ALTA_QR_RP_ID=bob-dev.idiky.com`; JWT solo por `--dart-define` / `.vscode/alta_qr.local.json`
  (gitignorado); entitlements iOS `webcredentials:bob-dev.idiky.com`; mensaje claro para
  `NoCreateOptionException`.
- `BOB-Idiky` (`feature/T-81-plugin-cuentas`): nginx del proxy sirve
  `/.well-known/assetlinks.json` (package `com.example.app_idiky`, huella debug) y
  `apple-app-site-association`; docs y `.env.example` con el `RP_ID_HASH` anterior.

**Avance 2026-10-19 (misma sesión, Justo):** las dos fábricas de Amoy ya tienen
`rpIdHash = 0xfab6a761…` (`actualizarRpIdHash` desde el owner; txs
`0x25aaf8b7…` día y `0x35174782…` financiera). Script reutilizable:
`BOB-Idiky/apps/gestion/scripts/fijar-rp-id-hash-amoy.mjs`. También se copió
`assetlinks.json` a `apps/gestion/public/.well-known/` (Strapi lo sirve sin
cambiar nginx).

**Qué falta para firmar de punta a punta**

1. **Desplegar BOB** para que `https://bob-dev.idiky.com/.well-known/assetlinks.json`
   responda 200 (hoy 404). Basta con publicar `gestion` con `public/.well-known/`
   o la imagen proxy. Sin esto Android lanza `NoCreateOptionException`.
2. En el servidor, `RP_ID_HASH=0xfab6a761…` en `gestion-strapi.env` y recrear el pod
   (`cargar-cadena-amoy.sh`).
3. En iOS, sustituir `TEAMID` en `apple-app-site-association`.
4. Probar en teléfono físico (mejor que emulador) con `ALTA_QR_JWT`.

### 2026-10-18 · BOB · Sesión de IA (Cursor) con Justo · Amoy listo para cargar en BOB Dev, con custodia temporal explícita

**Qué se hizo** (repo `BOB-Idiky`, rama `feature/T-81-plugin-cuentas`):

- El plugin `cuentas-polygon` quedó configurado en local contra las fábricas y el paymaster
  desplegados en Polygon Amoy. Las llaves de owner, cambio y movimiento se comprobaron contra
  sus direcciones; no se escribieron en Git.
- `infra/gestion/cargar-cadena-amoy.sh` toma únicamente las variables blockchain de
  `apps/gestion/.env`, las valida, las envía por `stdin` de SSH y las mezcla sin mostrarlas en
  `~/.config/idiky/secretos/gestion-strapi.env`. Al recrear el pod, Strapi puede registrar las
  cuentas y cofirmar movimientos de prueba desde `bob-dev.idiky.com`.
- La documentación de BOB y del plugin declara que esta custodia en variables de entorno es
  **solo para BOB Dev / Amoy y no es apta para producción**. El destino es
  `llaveMovimiento` y `llaveCambio` en KMS/HSM e identidades separadas, operador de privilegio
  mínimo y owner en multisig con timelock; Strapi solicita firmas y nunca recibe las privadas.
- `npm run build` de Strapi pasó. El código está en `origin/main` de `BOB-Idiky`
  (`ed05ea4`) y en `develop`. Falta desplegarlo: esta máquina no tiene `IDIKY_SERVIDOR` ni
  `IDIKY_LLAVE`. Después del despliegue hay que correr `cargar-cadena-amoy.sh`; las llaves no
  viajan en Git.

**Bloqueo antes del primer alta real:** las dos fábricas de Amoy conservan `rpIdHash = 0`.
Hay que decidir el `rpId` de ALICE, publicar las asociaciones de Android/iOS y fijar su
`sha256` en ambas fábricas antes de crear cuentas; las cuentas ya creadas no heredan cambios
posteriores de la fábrica.

---

### 2026-10-15 · ALICE · Sesión de IA (Cursor) con Justo · CU-R-01: acceso con celular y cédula, y alta por QR de las cuentas Polygon con passkey

**Qué se hizo** (repo `App-Idiky`, `feature/CU-R-01-alta-qr-passkey`):

- **Acceso:** la puerta pide celular y cédula y confirma con un código de 6 números por SMS
  (en el demo el código se muestra en pantalla; 10 min de vigencia, 5 intentos). Reglas puras en
  `lib/dominio/reglas/acceso.dart`; el repositorio suma `identificarResidente`, `enviarCodigo`
  y `verificarCodigo`.
- **Alta por QR** (instrucciones de BOB del mismo día): «Leer código QR» abre la cámara
  (`mobile_scanner`), consulta la operación en BOB (`GET /api/cuentas-polygon/operaciones/{id}`),
  muestra descripción y vencimiento, crea una passkey ES256 con verificación obligatoria (huella,
  rostro o PIN), firma el challenge con un WebAuthn *get* y envía x, y y la firma (r y s en low-s,
  `challengeIndex`, `typeIndex`, `authenticatorData`, `clientDataJSON` exacto). Muestra y guarda
  `cuentaDia` y `cuentaFinanciera`. El `credentialId` queda en el almacenamiento seguro.
  Servicio en `lib/servicios/alta_qr/`; 400, 409 y 410 piden un QR nuevo y nunca se reintenta.
- Configuración por `--dart-define`: `ALTA_QR_BASE_URL`, `ALTA_QR_RP_ID`, `ALTA_QR_JWT`
  (opcional) y `ALTA_QR_TIPO_AUTENTICADOR` (por defecto `dispositivo`).
- Dependencias nuevas: `http`, `flutter_secure_storage`, `cbor` (más `passkeys` y
  `mobile_scanner`, ya agregadas). Android: `minSdk` 26 por Jitsi, permiso de internet y HTTP sin
  cifrar solo en debug. iOS: `Runner.entitlements` con `webcredentials:`.
- Pruebas: 37 en verde (hex, base64url, DER a r y s con low-s, índices, x e y del
  `attestationObject`, el servicio con `MockClient` y la pantalla).

**Qué falta para probarlo de punta a punta:**

- El dominio del RP ID tiene que publicar `/.well-known/assetlinks.json` (Android) y
  `apple-app-site-association` (iOS) con la firma de la app; sin eso el teléfono no crea la passkey.
- BOB tiene que aceptar el origen `android:apk-key-hash:…` en el `clientDataJSON`.
- **Decidir `tipoAutenticador`:** las passkeys de Google y Apple se sincronizan con la nube,
  así que la llave no vive solo en el chip del teléfono y «dispositivo» no describe bien eso.
  Propuesta de ADR en [`adr/propuesta-passkey-sincronizada-alta-qr.md`](./adr/propuesta-passkey-sincronizada-alta-qr.md)
  (número por asignar).
- El proxy de `f:\dani\pruebas` necesita `STRAPI_TOKEN` en su `.env`, y el puerto 5173 lo ocupa otra
  app de Vite en esta máquina (se puede usar `PUERTO=5174`).

**Qué sigue:** probar en un teléfono real con el dominio asociado; el ADR de Flutter (T-80).

### 2026-10-08 · ALICE · Sesión de IA (Cursor) con Justo · App-Idiky cumple 01/02 al producto

**Qué se hizo** (repo `App-Idiky`, `feature/estructura-atomic-design`):

- Las convenciones `docs/01-atomic-design.md` y `docs/02-capa-de-datos.md` se
  alinearon con la PWA: pestañas Inicio · Cuenta · Solicitudes · Asambleas ·
  Cartelera; `asambleas` y `proyectos` en `BaseDatos`; `consulta.dart` como
  snapshot que aplica las `RN-xx`.
- El repositorio es la única puerta de la UI. Las pantallas ya no calculan
  mora ni vigencia. CU-R-01 entra por perfiles demo; el inicio orquesta
  piezas atómicas (`TarjetaSaldo`, `RejillaAccesos`, `ResumenDia`).
- Fase 1–5 del plan: `ConsultaResidente` resuelve cargos, autorizaciones y
  obras; las vistas de cuenta, pago, reservas, PQRS, cartelera, visitantes,
  correspondencia, solicitudes (`FiltroSegmento`), paz y salvo
  (`HojaPazYSalvo`), asambleas (CU-R-20) y proyectos (CU-R-32) solo pintan
  piezas del inventario.

**Qué sigue:** conectar el adaptador a la API de BLOKY cuando exista el
contrato; voto en asamblea (CU-R-13) y el ADR de Flutter (T-80).

### 2026-10-03 · BLOKY · Sesión de IA (Claude) con Daniel · T-77, paso 1: un esquema por copropiedad, en el servidor

**Qué se hizo** (repo `Bloky-Idiky`, `feature/T-77-capa-de-datos` → `develop`, desplegado como
**`58231ef.bloky-c3815ed`**, LangFlow igual antes y después):

- **Migraciones en dos carpetas** (ADR-0015 §3): `comun/` y `copropiedad/`. La `002` creó el
  esquema **`bloky`** y movió ahí las tablas del ingreso (las 8 sesiones quedaron intactas), más el
  **catálogo** de copropiedades, el **consumo** y la **auditoría**. La `001` de cada copropiedad crea
  su **bitácora** (con «actuando como», para la impersonación de ADR-0022 §5).
- **`para(id)`**, la única puerta a los datos de una copropiedad: el esquema sale del catálogo, cada
  operación va en una transacción con **tiempo máximo por consulta** (15 s), y **`pesado()`** admite
  **un solo proceso pesado a la vez por copropiedad** (bloqueo consultivo), con 5 min y medido en
  `bloky.consumo` (ADR-0022 §6).
- **API de administración** (`/api/admin/…`, token `BLOKY_ADMIN_TOKEN`, que `secretos.sh` agregó al
  servidor sin mostrarlo): catálogo, aprovisionar (solo lo que existe en BOB; idempotente y en una
  transacción), retirar y consumo. En el nginx va sin la clave del entorno y **cerrada al túnel**
  (lo que trae `Cf-Ray` recibe 404): desde `bloky-dev.idiky.com` no se alcanza.
- **Verificado contra el PostgreSQL real**, con `podman exec idiky-bloky-api node
  dist/herramientas/verificar-capa-de-datos.js` (no deja rastro): esquemas por copropiedad,
  aislamiento, el segundo proceso pesado rechazado (y en otra copropiedad sí corre) y la consulta
  descontrolada cortada. Y por la API: **Altos del Bosque** y **Torres del Parque aprovisionadas**
  (`cp_bkwwzdh1272t066z3w32b836`, `cp_m45gtff6o0g32sjji5txmppe`); Mirador de la Sabana, suspendida
  en BOB, no.

**Decidido con Daniel:** BLOKY Dev se despliega desde **`origin/develop`** de `Bloky-Idiky`
(`IDIKY_REF_BLOKY=origin/develop`); `main`, para las entregas. Quedó en la guía de despliegue y en
`CLAUDE.md`. **El disco** tiene 3,1 GB libres (mínimo 3 GB): en el espacio de `idiky` no hay nada
que limpiar (las 14 imágenes están en uso); las salidas son ampliar el disco en Azure o quitar
Jitsi (~2,1 GB) si no se usa todavía.

**Paso 2, el mismo día** (desplegado como **`f3a2c08.bloky-5b4df6f`**, LangFlow igual): el
**directorio de acceso** (`comun/003`: `bloky.persona` y `bloky.membresia`, con origen BOB o
BLOKY; lo que BOB ya no tiene queda finalizado). **CU-B-01 lee el directorio** y lo refresca desde
BOB en cada ingreso; **si BOB no responde en 4 s, se entra con el directorio**. BOB avisará por
`/api/admin/directorio/sincronizar` (BLOKY vuelve a leer a la persona en BOB, no confía en el
aviso) y hay **conciliación cada 15 minutos**. Toda ruta `/api/c/<copropiedad>/` comprueba el rol en
el directorio **en cada petición**, y la app pasó a **`/c/<id>`** con selector en la barra. La prueba
de humo tiene 23 pasos (8 nuevos: otro rol en otra copropiedad, copropiedad ajena 403, BOB quita
el rol y el acceso se corta, BOB caído y el ingreso sigue). En el servidor: migración `003`
aplicada y **las 5 personas de BOB sincronizadas** con sus roles (Olga y María Camila en Altos del
Bosque, Jorge y Sandra en Torres del Parque, Andrés en Mirador, que está suspendida).

Daniel entró con la cédula de Olga (administradora de Altos del Bosque) y vio la consola vacía.

**T-83, el mismo día** (desplegado como **`3570cb9.bloky-77343fb`**, LangFlow igual): **el terreno
de «Arma tu copropiedad» dentro de BLOKY**. En la API, la migración de copropiedad `002`
(`elemento`, con `dentro_de`, el croquis y la configuración; `estructura_version`), que **la API
aplicó sola al arrancar a las dos copropiedades** (la migración en bucle de ADR-0015, funcionando);
las reglas RN-169, RN-170, RN-172 y RN-186 como funciones puras (`motivoEstructuraInvalida`, con
pruebas); y `GET/PUT /api/c/:id/estructura` por `para()`, con **control de versión** (si otra
persona cambió el terreno, 409 y no se pisa nada) y la bitácora. En la app, el terreno con
**arrastre por eventos de puntero** (ratón, tableta y dedo), cae donde se ve, cuadrícula de 10,
flechas, contención al soltar encima, asignación con líneas, deshacer, guardado automático, «Otro
espacio» con sus 53 íconos y la Oficina; el **menú agrupado** y el **Inicio con los seis primeros
pasos** (CU-B-02). Probado en local con una API simulada (arrastres, contención, asignación,
guardado y el tamaño teléfono) antes de desplegar.

**Qué sigue:** que Daniel arme Altos del Bosque en el terreno; en BOB-Idiky, el aviso al cambiar una
asignación y el botón de aprovisionar; y CU-B-04, el popup con el flujo de uso.

### 2026-10-03 · BLOKY · Sesión de IA (Claude) con Daniel · El primer módulo, refinado: puesta en marcha, terreno y flujos de uso (CU-B-02 a CU-B-05)

**Qué se hizo:** sobre el prototipo **«Arma tu copropiedad»** (v4 del 2026-09-21) se refinó con
Daniel, en una sola sesión, el alcance del primer módulo de BLOKY, y se documentó para llevarlo
al producto. El prototipo quedó en `c3a4f3a` (`docs/prototipos/arma-tu-copropiedad/`, abrir
`index.html#demo`; con el navegador de la app, el servidor `prototipos` de `.claude/launch.json`).

**Lo que cambió en el prototipo**, en el orden en que Daniel lo pidió:
- Lo que está dentro de una torre o agrupación **se toca y se configura ahí mismo** (era un error
  del boceto); una relación equivocada se deshace con la ×, arrastrando fuera, con «Está en» o con
  **Deshacer**.
- **Configurar cada cosa** en un popup (doble clic, clic derecho o «⚙ Configurar») con dos
  pestañas: **General** (nombre, relación, descripción, **condiciones y reglas de uso**) y **Flujo
  de uso**. Las **estructuras no se reservan**: solo General.
- El **flujo de uso** como juego de bloques, «como un workflow» (Daniel): preguntas con caminos
  Sí/No, reserva y uso, autorizaciones, **pagos** (antes, con soporte que **aprueba la
  administración**, o con la cuota, sin revisión; en línea por IDIKY, después), **alertas** por
  medio, destinatario (incluidos **grupos de colaboradores**) y tiempo, **código de acceso**
  (portería hoy; cerraduras y torniquetes después), y el camino **después de reservar**: cancelar
  tarde y no llegar liberan la zona y pueden tener **multa**, que **se carga directo y el residente
  puede refutar** en la app. Plantillas, misiones y **Probar**: una persona recorre el flujo y se
  ven el veredicto, los pagos, la línea de tiempo de las alertas y la multa como la ve el residente.
- **«Otro espacio»** con 53 íconos en nueve grupos; la estructura **Oficina** (pisos, puestos de
  trabajo, oficinas cerradas); mover sin saltos (se recuerda el punto de agarre, cuadrícula de 10,
  flechas para afinar).

**Lo que quedó escrito:** CU-B-02 (primeros pasos y menú), CU-B-03 (terreno), CU-B-04 (espacio y
flujo de uso, con la tabla de qué bloque corresponde a cada regla de zonas comunes del demo),
CU-B-05 (Pendientes) y los números de CU-B-06 a CU-B-09; **RN-168 a RN-186**; **ADR-0021** (los
flujos como datos, con un intérprete puro que usan por igual «Probar» y las reservas); T-83, T-84
y T-85 en el tablero.

**Decidido con Daniel:** el menú se agrupa por tarea (Inicio · **Pendientes** · Mi copropiedad ·
Convivencia · Dinero · Gobierno); la puesta en marcha tiene seis pasos; los módulos quedan
**abiertos con aviso**, pero lo que mueve plata exige estructura, coeficientes y propietarios
(pasos 1, 2 y 3); lo que espera decisión va a una bandeja única, **Pendientes**.

**Para Mary (T-84):** en BLOKY las reglas de las zonas comunes son bloques y ninguna del demo se
pierde, pero **la multa por no asistir se carga directo y se refuta** (RN-179), distinto del proceso
sancionatorio del demo (RN-110, RN-39). Y falta el lado del residente en ALICE: cargar el soporte,
ver y refutar la multa, ver el código y las alertas.

**La infraestructura de datos, revisada con Daniel ([ADR-0022](./adr/0022-directorio-de-acceso-impersonacion-y-consumo.md)):**
el esquema por copropiedad (ADR-0015) se confirma. Se agrega un **directorio de acceso** en el
esquema común (quién puede entrar a dónde, con qué rol; BOB avisa los cambios y el ingreso deja de
depender de BOB), la copropiedad activa **en la dirección** (una pestaña por copropiedad), el rol
comprobado **en cada petición**, y la **impersonación de soporte** con permiso de BOB: entra con el
rol y su propia firma, solo lectura por defecto, vence a las dos horas y se le avisa al
administrador. Sobre el rendimiento, Daniel decidió **medir antes de gastar**: sin cola de tareas
por ahora; BLOKY registra el consumo por copropiedad y **BOB lo muestra** para decidir cuándo mudar
una copropiedad a su propia base o escalar. Abierto: si ALICE usa el mismo directorio (con Justo).

**Qué sigue:** **T-77** (la capa de datos) y **T-83** (menú, primeros pasos y terreno en
`Bloky-Idiky`); las decisiones abiertas de T-85 no lo bloquean.

### 2026-10-03 · Integración · Sesión de IA (Claude) con Daniel · Jitsi documentado y con cuentas para la prueba (T-78)

**Lo que quedó:** Jitsi responde en **`https://jitsi-dev.idiky.com`** (ver las dos entradas del
2026-10-02) y tiene tres cuentas para abrir salas: `daniel` (la de prueba de la instalación),
**`ohernandez83`** (Daniel Obed Ortega Hernandez) y **`ju2484s`** (Justo Soto Bueno). Las creó
Daniel en su terminal con `prosodyctl adduser`, que pide la contraseña sin mostrarla; **la IA no
crea cuentas con contraseña en el servidor** y las contraseñas no se escriben en ningún
documento. Se comprobó que las tres existen con `user:list`, sin ver las claves.

**Dos cosas que conviene saber**, ya escritas en la guía: **el usuario no puede ser un correo**
(la cuenta es `usuario@meet.jitsi` y esa parte no admite `@`; se usa lo que va antes del `@`), y
**sin `https://` el navegador no presta cámara ni micrófono**.

**Documentación nueva:** [`infra/guia-de-jitsi.md`](../infra/guia-de-jitsi.md) —cómo entrar, las
cuentas y los comandos para crearlas, cambiarlas y borrarlas, cómo está armado (túnel, puertos,
`8085 → 8090`, UDP), cómo comprobarlo y lo que ya falló—. Al día: ADR-0016 (estado de los cuatro
pendientes), `infra/README.md`, la guía de despliegue, el mapa de repositorios, el tablero y
`CLAUDE.md`.

**Qué sigue:** la reunión de prueba entre Daniel y Justo desde redes distintas; si se ven y se
oyen, T-78 pasa a hecha en lo técnico. Queda la decisión de fondo frente a ADR-0007.

### 2026-10-02 · Mary + IA (Claude) · Votaciones: por coeficiente o una unidad, un voto (RN-211)

Mary: *«las votaciones están definidas por la Ley 675 de 2001, que entiendo que es solamente por
coeficiente; sin embargo, hay una sentencia que para decisiones no económicas tiene en cuenta el
voto por cabeza… revisar la norma y estructurar desde la parametrización del edificio»*.

**La norma, revisada:** Ley 675 de 2001, art. 37 (el voto vale el coeficiente) y **Corte
Constitucional, sentencia C-522 de 2002**, que lo dejó vigente con una condición: en inmuebles
**de vivienda**, el coeficiente cuenta **solo en las decisiones de contenido económico**; las demás,
**un voto por unidad privada**. Fuentes consultadas:
[C-522/02, Corte Constitucional](https://www.corteconstitucional.gov.co/relatoria/2002/C-522-02.htm),
[SISJUR Bogotá](https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=6926),
[Actualícese](https://actualicese.com/archivo/decisiones-no-economicas-en-p-h-residenciales-un-bien-un-voto-y-no-por-coeficiente/).
**Ojo:** el texto completo de la sentencia no se pudo abrir desde el entorno de la sesión (la red lo
bloquea); se verificó con el buscador y fuentes que la citan. **Que lo confirme el abogado.**

**Decisiones de Mary:** en residencial queda **fijo por ley** (*«sí»*) y **la administración escoge
siempre** si cada votación es económica (*«sí, debe seleccionar»*).

**Lo construido (RN-211):**
- `Votacion.contenidoEconomico` y `baseDeVoto`: económica → coeficiente; no económica → por unidad en
  residencial, coeficiente en comercial y, en mixto, lo que escoja la administración.
- Las mayorías por unidad se miden en unidades (simple: las representadas; calificada: las del
  edificio). El quórum sigue por coeficiente.
- **Asambleas** (consola): tarjeta «Cómo se cuentan los votos»; en mixto, con la opción.
- **App del residente:** cada punto dice cómo se cuenta antes de votar, y el conteo se muestra en votos
  o en coeficiente. Se corrigió el texto viejo que decía que «el equipo todavía tiene que definir»
  las mayorías.
- **El acta** dice, por punto, cómo se contó y con qué fundamento.
- **Semilla v34:** las cuatro votaciones del demo son económicas; la asamblea en curso trae una que
  no lo es: **mascotas en las zonas comunes**.
- **Pruebas:** `apps/pwa/pruebas/navegador/asambleas.spec.ts` (5); **38 en verde**.

**Para el abogado:** cómo votar en los **mixtos**, y si la **mayoría calificada** de una decisión no
económica se mide sobre el total de unidades.

**Sigue:** CU-A-18 (crear, abrir y cerrar votaciones desde la consola), donde la administración
escoge «económica / no económica» al crear la votación; y T-46.

---

### 2026-10-02 · Mary + IA (Claude) · Cada edificio decide la aprobación del propietario (RN-210)

Mary, sobre las preguntas abiertas de usuarios: *«voy a cambiar el tema de aprobación del familiar o
visitante, dejemos una opción para que el administrador parametrice si en ese edificio se hace o
no»* y, del visitante frecuente, *«lo hace quien reside en la propiedad»*. Primera regla del rango
nuevo (RN-210 … RN-239).

- **RN-210:** en **Registros** de la consola, la administración escoge «Sí, lo aprueba» o «No hace
  falta». Activada (así viene), un familiar o visitante **temporal** de más de 7 días que el
  arrendatario registra o alarga espera al propietario; apagada, no. Solo la cambia la administración.
- **El visitante frecuente** lo registra quien vive en la unidad (propietario residente o
  arrendatario), sin aprobación; el propietario no residente no lo registra.
- Dónde: `apps/pwa/src/dominio/{tipos,reglas}.ts`, `apps/pwa/src/datos/repositorio.ts`
  (`configurarAprobacionPropietario`), `apps/pwa/src/features/admin/RegistrosPage.tsx`,
  `apps/pwa/src/componentes/{Registro,CambiarEstadia}.tsx`, `apps/pwa/src/features/residente/PersonasPage.tsx`.
- **Pruebas:** 3 nuevas en `apps/pwa/pruebas/navegador/usuarios.spec.ts`; **33 en verde**.

**Lo único que queda de usuarios:** cuánto tiempo se guardan las fotos de los documentos (pregunta
jurídica) y la delegación del administrador (T-08, con los perfiles de BLOKY).

---

### 2026-10-02 · Mary + IA (Claude) · Las pruebas de navegador, dentro del repositorio (T-42)

Mary: *«sí, haz el 1»* (traer sus pruebas al repositorio antes de que se pierdan con la sesión).
Sobre la base que dejó Daniel (ADR-0020, `apps/pwa/pruebas/navegador/base.ts`), se trajeron las
suites que vivían en el directorio de la sesión:

| Archivo | Pruebas | Qué cubre |
|---|---|---|
| `apps/pwa/pruebas/navegador/reservas.spec.ts` | 12 | Zonas comunes y reservas (RN-104 a RN-129, CU-A-10, CU-A-29, CU-A-30) |
| `apps/pwa/pruebas/navegador/usuarios.spec.ts` | 11 | Crear, cambiar e inhabilitar personas (RN-57 a RN-68) |
| `apps/pwa/pruebas/navegador/cartera.spec.ts` | 2 | Estado de cuenta y paz y salvo (CU-R-18, CU-A-13) |
| `apps/pwa/pruebas/navegador/pantallas.spec.ts` | 1 | Las 36 pantallas de los tres perfiles |

**Resultado: 30 pruebas en verde en 1,9 minutos** (`npm run probar:navegador`), con las 4 de
humo de Daniel. **«Autocierre» y «seis», que fallaban de noche, ya pasan siempre**: corren con el
reloj fijo (viernes 2026-10-09, 10:00, Bogotá). Las fechas que las pruebas calculaban con el reloj
real ahora usan `AHORA_PRUEBAS`. Las dos que solo imprimían resultados (`usuarios`, `herencia`)
ahora los comprueban con `expect`. T-42 queda hecha.

**Ojo para quien las corra en la nube de Claude Code:** el Chromium preinstalado ahí es de otra
versión que la de `@playwright/test`; se apunta a él con `PLAYWRIGHT_BROWSERS_PATH`. En un
computador normal basta `npm run probar:navegador:instalar` una vez.

---

### 2026-10-02 · Integración · Sesión de IA (Claude) con Daniel · Jitsi encendido: la regla UDP ya existe (T-78)

**Lo que cambió:** Daniel consiguió en Azure la regla **`Dev-Udp` — 10000/UDP desde cualquier
origen**, que era el bloqueo n.º 1 de ADR-0016. La regla `Dev` ya incluía el 8085.

**Lo que se hizo:** los secretos de Jitsi (`secretos.sh`, con `PUBLIC_URL=https://jitsi-dev.idiky.com`
y `JVB_ADVERTISE_IPS` = la IP pública; las claves no se mostraron), foto de LangFlow y
`desplegar.sh origin/main jitsi`. **El primer intento falló** en lo que el README de Jitsi
anunciaba como no probado: `jitsi/web` **ignora `HTTP_PORT`** —su plantilla trae `listen 80`
fijo— y chocaba con el nginx de Idiky en el 80 del pod. Se invirtió: `jitsi/web` se queda con el
80 y el proxy de Idiky pasa al **8090 del pod**, que se publica en el 8085. Corregido con Git
Flow en `Jitsi-Streaming-Idiky` (`hotfix/0.1.1` → `main` con etiqueta `v0.1.1` y `develop`) y en
`levantar.sh`. **Segundo intento sano:** los cinco contenedores arriba, videobridge
`/about/health` 200, `10000/udp` escuchando, `http://20.55.251.120:8085/salud` 200 desde
internet. LangFlow: igual. Disco: 3,3 GB libres (el mínimo es 3 GB: **el próximo despliegue
que construya algo puede quedarse corto**).

**Qué falta para usarlo:** **1)** el nombre `jitsi-dev.idiky.com` → `http://10.0.2.2:8085` en el
panel del túnel `idiky-dev` (Daniel, Cloudflare): **sin HTTPS los navegadores no prestan cámara
ni micrófono**, así que por `http://<ip>:8085` la sala abre pero no sirve; **2)** la primera
cuenta, con `prosodyctl` (la crea Daniel con su clave); **3)** una reunión de prueba con dos
personas y video, que es lo único que confirma de verdad el UDP a través de `slirp4netns`;
**4)** la decisión de fondo frente a ADR-0007.

**Mismo día, después:** Daniel creó la ruta `jitsi-dev.idiky.com` en el túnel. La primera vez
quedó con servicio `https://` y el túnel respondía 502 (*«first record does not look like a TLS
handshake»*): Jitsi habla HTTP dentro del servidor y el certificado lo pone Cloudflare. Con
`http://10.0.2.2:8085`, `/salud`, `/config.js` y una sala responden 200 y el WebSocket de XMPP,
101. Cuenta `daniel` creada con `prosodyctl` (la clave la puso Daniel en su terminal). **Queda
la reunión de prueba con video.**

### 2026-10-02 · Integración · Sesión de IA (Claude) con Daniel · Lo que Mary dejó pendiente: la solicitud #3, su rango de reglas, T-43 y T-42

**1. Solicitud #3 integrada** (`bf05bc6`, rama `claude/repository-review-c0p1wd` → `main`). Trae:
cuando sale un **propietario** sale su familia, y su arrendatario y sus visitas los hereda el
siguiente dueño (RN-65); el **familiar mayor de edad** registra visitas de un día, y el menor a
nadie (RN-60). Revisado antes de integrar: la regla se comprueba en el repositorio
(`crearRegistroPersona` llama a `puedeRegistrar` con la edad y la condición), no solo en la
pantalla; el familiar queda limitado a «de un día» también frente al visitante frecuente y el
temporal, que son otras condiciones; `05-modelo-de-datos.md` cambió con el código. A la rama le
faltaban dos commits de `main` (solo documentación): la fusión se probó aparte, entró sin
conflictos y **`npm run build` pasó sobre el resultado**.

**2. Rango nuevo para Mary: RN-210 … RN-239**, para T-46 y CU-A-18 (el suyo, RN-98…129, se
agotó). RN-190…209 es de Justo.

**3. T-43 hecha:** la rama de Mary trajo `main` y quedó integrada.

**4. T-42 decidida** ([ADR-0020](./adr/0020-pruebas-de-navegador-de-la-pwa.md)): las pruebas de
navegador viven en `apps/pwa/pruebas/navegador/`, con **Playwright Test** como dependencia de
desarrollo (1.63) y `npm run probar:navegador`; no entran en el build. **Ninguna prueba depende
de la hora**: `base.ts` fija el reloj del navegador (viernes 2026-10-09, 10:00, Bogotá) y cada
prueba puede pedir la suya con `test.use({ ahora })` —así se traen «autocierre» y «seis»—.
Montado y probado: `humo.spec.ts`, 4 casos en 6 s. **Falta que Mary traiga sus ~25 suites.**

**5. Dos preguntas de Mary, anotadas sin construir nada** en
[`12-levantamiento-pendiente.md`](./12-levantamiento-pendiente.md): si las estadías largas de la
familia del arrendatario y de su visitante frecuente necesitan aprobación del propietario (§4,
nueva), y cuánto se guardan las fotos de los documentos (§3 sexies, ya estaba: es pregunta
jurídica, punto 2 para el abogado).

También se corrigió el índice de ADR: la fila del de repositorios decía «0017» y enlazaba al 0018.

**Qué sigue:** Mary trae sus suites a `pruebas/navegador/` (T-42) y sigue con T-46 y CU-A-18 en
su rango nuevo.

### 2026-10-02 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · Un repositorio por sistema; `idiky` es el arnés (T-79, ADR-0018)

**Lo que pidió Daniel:** que `idiky` sea el arnés y el contexto de todo el desarrollo, y que
alcance los cinco repositorios que se crearon para cada sistema: `App-Idiky`,
`SmartContrat-Idiky`, `Jitsi-Streaming-Idiky`, `Bloky-Idiky` y `BOB-Idiky`.

**Lo que se encontró:** `App-Idiky` es la plantilla de Flutter para ALICE, con un buen README que
ya apunta a `idiky`; `SmartContrat-Idiky` tiene código real (login ERC-4337 en Polygon, con
pruebas); los otros tres **estaban vacíos** mientras su código seguía aquí. Ningún documento de
`idiky` los nombraba.

**Lo que se hizo:**

- Antes de mover nada se hizo commit del trabajo de Jitsi que estaba sin guardar (T-78).
- **BLOKY y BOB se mudaron con su historial** (`git filter-repo`): `Bloky-Idiky` recibe
  `apps/bloky`, `apps/bloky-api` e `infra/bloky` (18 commits); `BOB-Idiky`, `apps/gestion` e
  `infra/gestion` (13). `infra/jitsi` pasó a `Jitsi-Streaming-Idiky` en un commit. **Las rutas
  son las mismas que tenían aquí**, para no tocar `levantar.sh`.
- **`infra/desplegar.sh`** arma la carpeta del despliegue con `idiky` y, encima, las rutas del
  repositorio de cada servicio externo, traído de GitHub a `~/.cache/idiky/repos/`. Sale de su
  `origin/main` (o de `IDIKY_REF_<SERVICIO>`); el candado de BOB mira el `main` de `BOB-Idiky`.
  **Probado con un `ssh` falso**: lo que llega al servidor es idéntico, archivo por archivo, a
  lo que llegaba antes; desplegar `pwa` no toca los repos externos; un commit que no existe se
  rechaza antes de subir nada.
- Documentación: [ADR-0018](./adr/0018-un-repositorio-por-sistema-e-idiky-como-arnes.md), el
  [mapa de repositorios](./16-mapa-de-repositorios.md), `CLAUDE.md`, `README.md`, `06`, las guías
  de `infra/` y las rutas de los documentos vivos. La bitácora y los ADR anteriores **no se
  reescribieron**: sus rutas son historia y se leen dentro de cada repositorio.
- Cada repositorio de sistema recibió un `CLAUDE.md` que manda a leer `idiky` primero, y los
  enlaces de sus README apuntan a `idiky` en GitHub.
- Los seis repositorios están clonados juntos en `~/Documents/WorkSapce/` en la máquina de Daniel.

**El despliegue desde los repositorios nuevos, el mismo día (T-79).** Antes se comprobó que el
código publicado y el de los repos eran el mismo (en BOB, solo cambian el README y el script de
siembra manual; el modelo de Strapi es idéntico, así que la base no corría riesgo). Foto de
LangFlow antes, y después: **«el vecino sigue igual»**.

- **BOB (`gestion`) quedó publicado desde `BOB-Idiky`** y sano: `cd35dd8.gestion-23d978e…`.
- **BLOKY (`bloky`) quedó caído, por dos causas:**
  1. **Un error del cambio de `desplegar.sh`:** el `tar` de macOS agrega un archivo `._<nombre>`
     por cada archivo con metadatos del sistema. En la imagen apareció `._001-inicial.sql`, la
     API lo corrió como migración y PostgreSQL respondió `08P01 invalid message format`. La
     migración falló dentro de su transacción: **la base no se tocó**. Se reprodujo en un pod de
     prueba aparte y se corrigió con `COPYFILE_DISABLE=1` (commit `75f9a8f`); el paquete sale
     ahora sin ningún `._`. La prueba con `ssh` falso no lo vio porque se extrajo en la misma Mac.
  2. **El disco:** el intento fallido no llegó a la limpieza de imágenes del final, y el segundo
     despliegue se detuvo con 3,0 GB libres (el mínimo es 3 GB). **Falta limpiar las imágenes
     sin uso del usuario `idiky` y volver a desplegar `bloky`**; la IA no tuvo permiso para
     limpiar.
- Quedó una carpeta de despliegue con archivos `._` en `~/despliegues/20261002-210714-…`; se
  borra sola cuando haya tres despliegues más nuevos.

**Reglas de trabajo (T-82, [`17`](./17-reglas-de-trabajo.md)).** Daniel fijó quién trabaja
dónde: **Mary y Jeimy siempre en `idiky`**, cada una en su rama, y al terminar la IA hace el merge
a `main` (si choca, se aborta y se avisa a Daniel); **Justo** se encarga principalmente de la
APP (`App-Idiky`) y **Daniel** de BLOKY, los dos con **Git Flow** en cualquier repositorio de
desarrollo. Hecho: `docs/17`, `CLAUDE.md` §5, el aviso de inicio de sesión de `idiky` (ahora
avisa si se abre en `main`), rango de identificadores para Justo (RN-190…209, T-90…104), y en
los cinco repos de desarrollo la rama `develop` (en GitHub), la sección Git Flow del `CLAUDE.md`
y un aviso de rama propio. **Justo aparece por primera vez en la documentación.**

**Cierre del despliegue, el mismo día.** Daniel limpió las imágenes sin uso del usuario `idiky`
(`podman image prune --all`; el disco pasó de 3,0 a 4,7 GB libres). Después se desplegó
`bloky` (`e71c429.bloky-5766873`: API sana, `https://bloky-dev.idiky.com/api/salud` 200, la imagen
ya sin `._`) y **se volvió a publicar `gestion`** para que BOB no siguiera con la imagen del
primer intento, que llevaba esos archivos (`e71c429.gestion-bf7c9a6`, respaldo previo
`gestion-predespliegue-2026-10-02_212646.sql.gz`). LangFlow: igual antes y después de cada uno.
**T-79 queda cerrada.**

**Qué sigue:** darle acceso a Justo;
los ADR de ALICE en Flutter (T-80) y de los contratos inteligentes (T-81).

### 2026-10-02 · Mary + IA (Claude) · La familia sale con el propietario que vende, y el familiar adulto registra visitas

Mary: *«sí, haz 1 y 4»*, de las preguntas abiertas de usuarios. Antes se trajo `main` a la rama
(ya con la integración de la solicitud neuroneter/idiky#1 y el traslado de BLOKY, BOB y Jitsi a
sus repositorios, T-79); sin choques. **Sin números nuevos** (revisiones de RN-60 y RN-65).

| # | Qué | Dónde |
|---|---|---|
| 1 | Cuando sale un propietario (p. ej. cambio de propietario), **sale su familia**; su arrendatario y sus visitas los hereda el nuevo dueño. Si sale alguien que no es propietario, se revocan las visitas que registró | `datos/repositorio.ts` (`cerrarLoQueDejo`) |
| 4 | El **familiar mayor de edad registra visitas de un día**, y nada más; el menor, a nadie. La pantalla se lo dice | `dominio/reglas.ts` (`categoriasQuePuedeRegistrar`, `condicionesQuePuedeRegistrar`, `puedeRegistrar`), `componentes/Registro.tsx` (`soloDeUnDia`), `features/residente/PersonasPage.tsx` |

**Siguen abiertas** (preguntas 2, 3 y 5): si las estadías largas de la familia del arrendatario y su
visitante frecuente necesitan aprobación del propietario, y cuánto tiempo se guardan las fotos
(pregunta jurídica).

**Pruebas:** nueva `prueba-unoycuatro` (en el repositorio y en pantalla, con la hija mayor de edad);
las de usuarios y la de humo, en verde. `prueba-autocierre` y `prueba-seis` siguen dependiendo de la hora.

---

### 2026-10-02 · Mary + IA (Claude) · Familia, menores, visitante frecuente, fotos en cadena y aviso de fin de estadía

Mary: *«sí a las 5 propuestas»*. **Sin números nuevos** (revisiones de RN-60, RN-62 y RN-67).

| # | Qué | Dónde |
|---|---|---|
| 1 | Tipo **Familiar o acompañante** (rol `familiar`): lo registran propietario y arrendatario; residente o temporal; no vota ni registra. Sale con el arrendatario | `dominio/tipos.ts`, `dominio/reglas.ts`, `componentes/Registro.tsx`, `cerrarLoQueDejo` |
| 2 | **Menores de edad**: sin celular obligatorio; tarjeta de identidad o registro civil | `TIPOS_IDENTIFICACION`, `admiteMenor`, `faltaContacto` |
| 3 | **Visitante frecuente**: días de la semana y fecha de fin, con fotos; la portería lo deja entrar solo esos días | `estadoRealVisitante`, `crearVisitanteDeRegistro`, `features/residente/VisitantesPage.tsx` |
| 4 | **Fotos en cadena**: el propietario ve los soportes de lo que registró su arrendatario | `puedeVerSoportes`, `responsablesDeRegistro` |
| 5 | **Aviso dos días antes** del fin de una estadía temporal, a quien la registró; «Termina pronto» en la lista | `avisarFinesDeEstadia`, `features/residente/PersonasPage.tsx` |

**Pruebas:** nuevas `prueba-cinco` (19 casos) y `prueba-cinco-ui` (9, en pantalla). Las de
usuarios siguen en verde. **Ojo:** `prueba-autocierre` y `prueba-seis` (reservas) fallan a esta
hora del día **también con el código anterior** (se comprobó contra `569bd23`): dependen de que
las reservas de hoy de la semilla todavía no hayan pasado. No las causó este cambio; conviene
hacerlas independientes de la hora.

---

### 2026-10-02 · Mary + IA (Claude) · Inhabilitar en cadena, cambiar sin repetir el trámite y contacto obligatorio

Mary respondió las preguntas abiertas sobre crear e inhabilitar usuarios: *«sí, 1, 3, 4 y 6»*,
*«para el 2 debe inhabilitar el que lo creó o por orden ascendente el propietario o
administrador según sea el caso»* y *«no existe un propietario temporal»*. **Sin números nuevos**:
revisiones de RN-60, RN-65 y RN-68 en `docs/05-modelo-de-datos.md`.

| # | Qué | Dónde |
|---|---|---|
| 1 | Al inhabilitar a un arrendatario salen sus visitantes (temporales y visitas por venir) y se anulan sus registros en curso | `datos/repositorio.ts` (`cerrarLoQueDejo`) |
| 2 | Inhabilita quien registró o, subiendo, el propietario o la administración; también para revocar la visita de un día | `datos/selectores.ts` (`responsablesDelVinculo`, `responsablesDeVisita`), `revocarVisitante`, `features/residente/VisitantesPage.tsx` |
| 3 y 4 | Botón **Cambiar**: condición o fecha de salida sin repetir el trámite; si el arrendatario alarga a su visitante a más de 7 días, aprueba el propietario | `componentes/CambiarEstadia.tsx`, `cambiarEstadia`, `decidirCambioComoPropietario`, `features/residente/PersonasPage.tsx`, `features/admin/UnidadesPage.tsx` |
| 5 | Ya no hay propietario temporal: residente o no residente | `dominio/reglas.ts` (`condicionesPosibles`) |
| 6 | Celular o correo obligatorio para propietario y arrendatario | `dominio/reglas.ts` (`faltaContacto`), formulario y repositorio |

**Pruebas:** nuevas `prueba-cambios` (18 casos) y `prueba-cambios-ui` (7, en pantalla); las
anteriores siguen en verde.

---

### 2026-10-02 · Mary + IA (Claude) · Quién es y cómo se queda: el registro con condición de residencia

Mary: *«cuando se crea a un propietario, arrendatario y/o visitante se debe seleccionar si es
residente, no residente o residente temporal»* y *«con este cambio el usuario denominado residente
temporal ya no va»*. **No se gastaron números**: se revisaron RN-57, RN-60, RN-62 y RN-68 (con
fecha, en `docs/05-modelo-de-datos.md`).

**Lo que cambió en el registro** (`apps/pwa/src/componentes/Registro.tsx`):
- Se escoge **quién es** (propietario, arrendatario o visitante) y **cómo se queda** (residente,
  no residente o residente temporal). Solo se ofrece lo que aplica: **no residente, solo el
  propietario** (*«el arrendatario no puede tener la categoría de no residente»*); el visitante,
  **de un día o temporal**.
- La **visita de un día puede llevar fotos** si quien la registra las pide (*«para el visitante
  también debe existir la opción de las fotos»*). A todos los demás se les piden siempre.
- **El arrendatario registra visitantes temporales**; si se quedan **más de 7 días**, el
  propietario aprueba la estadía antes de que el arrendatario la autorice (*«si es más de una
  semana debe ser aprobado por el propietario»*). Le llega un aviso; si no la aprueba, escribe
  por qué y el registro queda rechazado.

**Dónde:** `dominio/tipos.ts` (`CategoriaRegistro`, `CondicionRegistro`, `pedirFotos`,
`aprobacionPropietario`), `dominio/reglas.ts` (`condicionesPosibles`, `marcaResidente`,
`requiereAprobacionPropietario`, `esperaAlPropietario`), `datos/repositorio.ts`
(`crearRegistroPersona`, `autorizarRegistro`, `decidirEstadiaComoPropietario`),
`features/residente/PersonasPage.tsx` y `features/admin/RegistrosPage.tsx`.

**Semilla v32:** las unidades 301 y 502, de las arrendatarias Sandra y Diana, ahora tienen
propietario **no residente** (Gustavo Mejía y Beatriz Franco). Antes no tenían dueño, y no había
a quién pedirle la aprobación. Al abrir el demo, los datos se reinician. **Gustavo está en la lista de perfiles del demo** (semilla v33), para entrar como él y aprobar la estadía.

**Pruebas:** nuevas `prueba-condicion` (todas las combinaciones, la aprobación y las fotos
opcionales) y `prueba-condicion-ui` (10 casos en pantalla); las 19 anteriores siguen en verde.

---

### 2026-10-02 · Mary + IA (Claude) · Revisión de la creación de usuarios y el cambio de propietario

Mary: *«podemos revisar la creación de usuarios»*. Se probó el trámite completo y se ajustó a sus
reglas: *«el propietario lo crea el Administrador de la Copropiedad, si hay más de un propietario
los crea el usuario creado por el administrador»*, *«arrendatarios los crea el propietario»*,
*«los visitantes los crea el propietario y/o arrendatario»* y *«para inhabilitar funciona de la
misma manera»*. **No se gastaron números**: se hicieron cumplir RN-61, RN-63 y RN-65.

**Lo que no se cumplía, y queda corregido:**

| # | Falla | Arreglo | Dónde |
|---|---|---|---|
| 1 | La administración podía registrar un segundo propietario | Solo el primero; los demás los registra él | `datos/repositorio.ts`, `dominio/reglas.ts` (`motivoNoRegistraAdministracion`), `features/admin/RegistrosPage.tsx` |
| 2 | La administración podía crear arrendatarios | El formulario de la consola ya no ofrece el título | `componentes/Registro.tsx` (`rolFijo`) |
| 3 | «Vincular» en Unidades creaba a cualquiera sin fotos ni autorización de datos | Se quitó; queda un enlace a Registros | `features/admin/UnidadesPage.tsx` |
| 4 | El residente temporal no podía entrar a la app | La puerta mira la vigencia, no si tiene fecha de fin | `features/auth/perfil.ts` |
| 5 | La misma persona podía quedar dos veces en la unidad | Se impide al registrar y al autorizar | `datos/repositorio.ts` |
| 6 | Quien se inhabilitaba seguía activo hasta el otro día | Deja de estar el mismo día | `datos/repositorio.ts` (`desvincularResidente`) |
| 7 | Inhabilitar no revisaba quién lo pedía | RN-65 en el repositorio; nadie se inhabilita a sí mismo | `datos/repositorio.ts` |

**El cambio de propietario** (idea de Mary: *«colocar una opción cuando se vaya a inhabilitar al
propietario que sea por cambio de propietario»*). En **Unidades**, al inhabilitar a un
propietario se escoge el motivo, con una explicación opcional (p. ej. la escritura). Si la unidad
queda sin dueño, el sistema lleva a **Registros** con la unidad escogida. **Los arrendatarios
siguen** (*«puede ser posible que continúe con los mismos arrendatarios»*) y **los hereda el nuevo
propietario**: puede dejarlos o inhabilitarlos. Lo que el anterior dejó en curso se anula con ese
motivo. El motivo queda guardado en el vínculo (`Residencia.cierre`).

**Pruebas:** nuevas `prueba-usuarios` (13 casos), `prueba-venta` (7, en la pantalla) y
`prueba-herencia` (4); las anteriores siguen en verde.

---

### 2026-10-02 · Mary + IA (Claude) · Auditoría de reglas y limpieza del código

Mary: *«aprovechemos este tiempo para hacer esta auditoría al proyecto, así el código estará más
limpio»* y *«sí, haz A, B y C»*. **No se gastaron números nuevos ni cambió lo que ve el usuario.**

**A · Reglas repetidas o desactualizadas** (`docs/05-modelo-de-datos.md`):
- **RN-07 retirada**: decía lo mismo que RN-77 (el pago se aplica a la cuota más antigua). Las
  referencias en `casos-de-uso/residente.md` y `administrador.md` ahora citan RN-77.
- **RN-11 retirada**: la reemplazaron RN-110, RN-112 y RN-128 (multa, horario y plazo para cancelar).
- **RN-09 corregida**: el choque de horario solo aplica a zonas exclusivas; las compartidas tienen aforo (RN-111).
- **RN-52 corregida**: la portería ve también las reservas del día y sus invitados (RN-116, RN-126).
- RN-01, RN-31, RN-32 y RN-71 ya se cumplían, pero el código no lo decía: ahora lo cita.

**B · RN-60 se cumple también por dentro** (`apps/pwa/src/datos/repositorio.ts`): antes solo la
pantalla impedía que un arrendatario registrara a un residente; ahora el repositorio lo rechaza
aunque se salte la pantalla. La administración sí puede registrar. Igual para RN-67: solo quien
creó el registro o la administración ven los soportes.

**C · Limpieza sin cambio de comportamiento:**
- Se borraron funciones que nadie usaba: en `apps/pwa/src/dominio/reglas.ts` (`esperaAplicacion`,
  `aclaratoriasDe`, `unidadesRepresentadas`, `sancionesPorResolver`, `registrosPorAutorizar`),
  en `apps/pwa/src/datos/selectores.ts` (`pagoPorId`, `asambleaVigente`) y la interfaz
  `Consentimiento` en `apps/pwa/src/dominio/consentimiento.ts`.
- Lo repetido quedó en un solo lugar: `inicioDeReserva` y `finDeReserva` (8 copias de la misma
  fecha), `avisarAPersona` en el repositorio (5 copias del aviso) y los selectores
  `propietariosDeUnidad` y `administradorDe` (3 pantallas).
- `apps/pwa/src/features/porteria/ResidentesPage.tsx`: además del menú, la pantalla misma
  revisa que quien entra pueda ver rostros.

**Pruebas:** las 15 pruebas del navegador en verde (incluida una nueva de RN-60 y RN-67) y las 36
pantallas de los tres perfiles abren sin errores.

**Queda recomendado, sin hacer:** partir `reglas.ts` y `repositorio.ts` por módulo, y guardar las
pruebas del navegador en el repositorio (conversarlo con Daniel).

---

### 2026-10-02 · Mary + IA (Claude) · Puesta al día del catálogo de asambleas

Mary: *«sí, empieza con el catálogo»*. Antes de construir las votaciones desde la consola
(CU-A-18) se revisó cada caso de uso de asambleas contra el código. **No se escribió código ni se
gastaron números.**

**Lo que estaba desactualizado:**

| CU | Decía | Queda | Por qué |
|---|---|---|---|
| CU-S-07 Quórum en vivo | ⬜ | ✅ | La consola ya muestra, en la asamblea instalada, unidades, coeficiente reunido (presentes y por poder) y cuánto falta (`hayQuorum`, `faltaParaQuorum`) |
| CU-S-08 Resultado ponderado | ⬜ | 🟡 | Se calcula con la mayoría y la base de la ley (RN-74) y se ve en la app del residente y en el acta; falta en la consola mientras se vota, que llega con CU-A-18 |
| CU-S-09 Vencer los poderes | ⬜ | ✅ | Por construcción (RN-31): cada poder está atado a una sola asamblea, y en una cerrada no se registra ni se otorga |
| CU-R-22 Otorgar poder | ⬜ | ⛔ retirado | Lo cubren CU-R-23 (desde la app), CU-R-31 (foto) y CU-A-19 (papel); lo abierto es jurídico (§3 bis) |
| CU-R-13 Votar | «✅ Hecho» | ✅ Demo | Se igualó la etiqueta; vota también el apoderado |

**Un número repetido.** `casos-de-uso/residente.md` tenía **dos secciones CU-R-23**: la primera
versión («recibir y ejercer poderes») y la construida («dar poder para que otro vote por mi
unidad»). La primera quedó marcada como versión anterior, con lo que sí existe de ella (el
apoderado vota por cada unidad) y lo que **no**: **aceptar o rechazar el poder recibido**. Mary
distinguió los dos casos y decidió (**T-46**, por construir): *«si es usuario de Idiky lo debería
aprobar y la administración debe darlo como recibido»*. Si el apoderado no usa Idiky, basta con
que la administración lo reciba. A los dos les llega un aviso. Necesita una regla nueva: espera el
rango.

**Lo que sigue pendiente de verdad, confirmado en el código:**
- **CU-A-18** (⬜): no existe forma de crear, abrir ni cerrar una votación desde la consola. Las
  del demo vienen de la semilla. **Es lo siguiente**, con el rango nuevo de reglas.
- **CU-R-20** (🟡): no se confirma la asistencia antes de la asamblea.
- **CU-A-12** (🟡): falta el documento de citación.
- **CU-A-21** (⬜): no se administran los coeficientes desde la consola.
- **CU-A-19** (🟡): el tope de poderes espera la respuesta jurídica (RN-30, §3 bis).

---

### 2026-10-02 · Mary + IA (Claude) · Revisión de reservas: hasta cuándo se cancela y cierre automático (RN-128, RN-129)

Mary: *«antes de esto quiero revisar si en reservas todo está bien o falta algo»*.

**Cómo se revisó.** Las 10 pruebas de reservas (122 comprobaciones) pasaron; solo una había
quedado vieja, porque contaba tres pestañas y desde el informe son cuatro. Además se probaron
los casos límite llamando directamente al repositorio, y ahí salieron **dos errores reales**:
1. Se podía cancelar una reserva con el turno ya pasado, si era del mismo día, o llamando al
   repositorio. Así se esquivaban el cobro por uso y el «no se presentó».
2. Una reserva ya cerrada se podía volver a cancelar. El cobro quedaba en el estado de cuenta y
   la reserva decía «cancelada».

**RN-128 — hasta cuándo se cancela.** Mary: *«debe ser posible cancelar antes, y el
administrador debe tener un campo en el que parametrice este dato y que este se vea en la vista
de la reserva al residente»*.
- Cada zona tiene **«Se puede cancelar hasta (horas antes)»**; en 0, hasta que empiece.
- El residente lo ve en la información de la zona y en cada reserva suya, con fecha y hora.
- El límite se copia a la reserva al crearla y entra en las condiciones que acepta.
- Mary confirmó: una reserva cerrada, rechazada o cancelada no se cancela, y tampoco una
  vencida.
- La administración cancela solo antes del turno (punto 3, aprobado); después, la cierra.
- El cierre por mantenimiento y la desactivación ya no tocan reservas empezadas ni cerradas.
- El repositorio lo revisa, no solo el botón.

**RN-129 — cierre automático.** Mary: *«de acuerdo con el punto 4, las demás quedan cerradas»*.
«Por cerrar» muestra solo las reservas que mueven plata. Las gratis se cierran solas como usadas
al terminar el turno, sin cobro ni mensaje.

**Semilla 31:** el salón se cancela hasta 12 horas antes.

**Verificado:**
- 10 comprobaciones del límite: los dos errores rechazados, la vencida, el límite al minuto, la
  administración solo antes, el campo del administrador con su validación (0 a 720) y lo que ve
  el residente.
- 5 del cierre automático.
- Las 13 pruebas anteriores, en verde (147 comprobaciones).

`npm run build` y la ortografía, en verde.

**Rango agotado.** Con RN-129 se acabó el rango de reglas de Mary (RN-98 a RN-129). **Antes de
la próxima regla hay que pedirle a Daniel uno nuevo.**

---

### 2026-10-01 · Mary + IA (Claude) · El paz y salvo desde la consola (CU-A-13)

El segundo de los pendientes cortos de la fase 1.

**Qué hace.** En la consola, **Cartera** tiene ahora dos pestañas: «Cartera» y «Paz y salvo».
El certificado se emite donde se ve si la unidad debe, sin agregar entradas al menú.
- Se busca la unidad o el propietario y se ve el saldo **antes** de emitir.
- Con saldo cero, se emite (`PS-AAAA-NNNN`, con código), a nombre de la administración, y se
  imprime o se guarda en PDF.
- Con saldo, no se ofrece emitir: se ofrece ver la deuda.
- Todos los emitidos se listan, también los que sacó el propietario. Se pueden **anular con
  motivo**: no se borran, y el propietario ve el anulado con su motivo en su app (ADR-0006 §5,
  O3).

**Sin regla nueva:** RN-26, RN-36 y ADR-0006. Queda **una sola regla del rango de Mary
(RN-129)**: antes del próximo módulo hay que pedirle a Daniel un rango nuevo.

**Verificado.** 10 comprobaciones con Playwright:
- Las pestañas y el menú marcado.
- El saldo antes de emitir.
- La emisión con consecutivo y la hoja.
- La unidad con deuda, que no deja emitir.
- La anulación, que pide motivo, no se borra y la ve el propietario.

Siguen en verde las del estado de cuenta, la plata de la reserva, los avisos, el informe y las
zonas compartidas. `npm run build` y la ortografía, en verde.

---

### 2026-10-01 · Mary + IA (Claude) · El estado de cuenta descargable (CU-R-18, RN-127)

Mary escogió seguir con los dos pendientes cortos de la fase 1. El primero es el estado de
cuenta.

**Qué hace.** En «Estado de cuenta», el botón «Descargar estado de cuenta» abre una pantalla
donde se escoge el rango de meses y se ve el resumen antes de emitir. El documento sale con
número `EC-AAAA-NNNN` y código de verificación, y se imprime o se guarda en PDF desde el
teléfono, igual que el paz y salvo (revisión de ADR-0006: sin servidor ni librerías). Los
emitidos antes se vuelven a imprimir **tal como se emitieron**.

**RN-127, cómo se cuenta:**
- Saldo anterior.
- Cargos: las cuotas del rango, de todo tipo.
- Abonos: solo los pagos **aplicados**, nunca los informados sin aplicar (RN-79) ni los anulados
  (RN-78).
- Saldo final, con el saldo corrido en cada renglón.

El documento guarda lo que afirmó y dice que no es un paz y salvo.

**Lo que corrigió la prueba.** El rango por defecto terminaba en el mes actual, pero una unidad
puede tener facturada la cuota del mes siguiente, y el «valor adeudado» la incluye (RN-26). Ahora
el rango llega hasta el último mes facturado, y el documento cuadra con lo que la persona ve en
pantalla.

**De paso:** la lista «Emitidos antes» del paz y salvo mostraba todos los documentos de la
unidad. Ahora muestra solo los paz y salvo.

**Verificado.** 9 comprobaciones con Playwright, en celular:
- El saldo final cuadra con el valor adeudado ($3.234.000).
- El consecutivo, la tabla y el pie con el código.
- Lo congelado en el documento.
- El rango sin movimientos, que no se emite.
- El paz y salvo, que no mezcla estados de cuenta.
- La reimpresión.

`npm run build` y la ortografía, en verde.

---

### 2026-10-01 · Mary + IA (Claude) · El informe de uso de las zonas comunes (CU-A-30)

Mary: *«me gusta la idea del informe del uso de las zonas comunes»*.

**Qué es.** Reservas tiene una cuarta pestaña, **Informe**. Muestra:
- Un periodo: este mes, el mes anterior u otras fechas.
- Cuatro cifras: reservas tomadas, ocupación, cobrado y recaudado por uso, y cuántos no se
  presentaron.
- Una fila por zona.
- Las unidades que más reservan.

**«Descargar para Excel»** baja un CSV con punto y coma y la marca BOM, porque Excel en español
lo necesita para abrirlo con columnas y tildes. Se hace sin dependencias
(`utilidades/descarga.ts`). En el demo publicado, el visor de claude.ai no deja bajar archivos
con un enlace: allí la descarga pasa por su capacidad `downloads`, que primero pide
confirmación. Por eso el artefacto se publica declarándola.

**Dónde se usa.** Mary: *«el reporte es para descargar en la versión web»*. Así quedó: vive en la
consola web del administrador y baja directo en el navegador; la confirmación aparece solo en el
visor de claude.ai. **Pendiente para BLOKY (T-45):** llevar allá las reservas y las zonas comunes,
con este informe en la consola del administrador.

**Sin regla nueva.** El informe suma lo que ya registran RN-107, RN-108, RN-112, RN-114, RN-115 y
RN-119 (`informeDeUsoDeZonas`). No se gastó ningún número del rango de reglas, que ya casi se
agota.

**Verificado.** 9 comprobaciones con Playwright:
- La pestaña y las cifras.
- Lo cobrado del mes cuadra con las reservas cerradas ($110.000).
- El ranking de unidades.
- El CSV (BOM, punto y coma, tildes) y el nombre del archivo con el periodo.
- Las fechas al revés, que se avisan.
- El mes anterior.
- En celular, sin desborde.

`npm run build` y la ortografía, en verde.

---

### 2026-10-01 · Mary + IA (Claude) · Las reglas de la reserva también se revisan por dentro

Mary: *«sí, haz el 1»* (el punto 6 de la revisión de reservas). Hasta hoy la mora (RN-08), la
anticipación (RN-10) y el cupo mensual solo los revisaba la pantalla del residente.
`crearReserva` en `datos/repositorio.ts` confiaba en ella.

Ahora `crearReserva` llama a `validarReserva`, la misma función que usa la pantalla, así que
las dos revisiones dicen siempre lo mismo. Revisa:
- que la zona esté activa y abra ese día (RN-107, RN-108, RN-114);
- la mora (RN-08);
- que el turno esté libre o tenga cupo (RN-09, RN-111, RN-113);
- la anticipación (RN-10) y el cupo mensual.

La hora de fin ya no se toma de quien llama: sale del turno de la zona. No hay regla nueva: es
la defensa que pide ADR-0003 para que un backend real herede las reglas completas.

**Verificado.** 5 comprobaciones llamando al repositorio directamente, sin la pantalla:
- rechaza la mora, la anticipación, el cupo mensual y más personas que cupos;
- crea la válida con el fin correcto.

Las 104 de reservas anteriores siguen en verde. `npm run build` y la ortografía, en verde.

---

### 2026-10-01 · Mary + IA (Claude) · Reservas: solicitudes que vencen, avisos, condiciones aceptadas e invitados (RN-122 a RN-126)

Mary preguntó *«¿nos falta algo más de reservas?»* y aprobó los cinco puntos: *«implementar del 1
al 5»*.

1. **La solicitud sin respuesta vence en su turno (RN-122, CU-S-03 ✅).** El turno se libera y al
   residente se le avisa, sin cobro. El tablero del administrador alerta las que vencen en menos
   de 48 horas.
2. **El residente recibe la respuesta (RN-123):** un mensaje al aprobar, o al rechazar con el
   motivo.
3. **Condiciones aceptadas (RN-124).** Si la zona cobra, pide depósito o tiene multa, el
   residente marca que las acepta antes de reservar. Se guarda el texto tal como lo leyó, con la
   hora, y cada condición con su respaldo. Los hechos de un proceso por la multa lo citan.
4. **Recordatorio el día antes (RN-125),** una sola vez, con el depósito si falta.
5. **Lista de invitados (RN-126).** El residente la escribe al reservar o después, hasta que
   empieza el turno; caben las personas declaradas menos él. Portería la ve en las reservas de
   hoy.

**Cómo corre lo automático.** El demo no tiene servidor. El vencimiento y el recordatorio los
aplica `aplicarProcesosDelSistema` (en `datos/repositorio.ts`) cada vez que se abre la app o se
reinicia el demo. En la fase 2 lo hará un servidor a su hora.

**Semilla 30:**
- Una solicitud del salón ya pasada, que vence al abrir.
- Una de la terraza para mañana, que sale en la alerta del tablero.
- La reserva de hoy con tres invitados.

**Verificado.** 13 comprobaciones con Playwright:
- El vencimiento y su mensaje.
- El recordatorio, una sola vez.
- La alerta del tablero.
- Los mensajes al aprobar y al rechazar.
- Las condiciones, que sin aceptarlas no dejan reservar y quedan guardadas.
- Que no caben más invitados que los declarados, que la lista se edita y que portería la ve.

Las 91 de reservas anteriores siguen en verde. Además se corrigió la redacción de la aceptación,
que atribuía la multa al artículo del reglamento del cobro: ahora cada condición cita su propio
respaldo. `npm run build` y la ortografía, en verde.

---

### 2026-10-01 · Mary + IA (Claude) · La plata de la reserva: cobro por uso, depósito y multa (RN-118 a RN-121)

Mary: *«sigamos con el 8»*. Hasta hoy el cobro, el depósito y la multa se configuraban y se
informaban, pero no pasaba nada con la plata.

- **RN-118:** el valor y el depósito se copian a la reserva al crearla; un cambio de precio
  posterior no cambia lo pactado.
- **RN-119:** el cobro por uso se genera **al cerrar la reserva**, después del turno. Si se usó o
  si no se presentó, va al estado de cuenta como cuota `uso_zona`, con su justificación y su
  respaldo, y vence a los diez días. **Decisión de diseño:** cobrar al confirmar obligaría a
  anular cuotas cuando alguien cancela, y eso toca las reglas de cartera que se comparten con la
  contable. Cobrando al cerrar, una reserva cancelada nunca deja cobro.
- **RN-120:** «Recibí el depósito». Al cerrar se anota cómo quedó la zona, con una foto opcional,
  y se devuelve completo o se retiene una parte, con novedades descritas y un motivo que el
  residente lee.
- **RN-121:** si no se presentó o canceló fuera de plazo, la administración puede abrir el
  proceso por la multa del catálogo, con los hechos ya redactados. Es un solo proceso por reserva
  y sigue el debido proceso de siempre.

**En la consola:** Reservas tiene el filtro nuevo «Por cerrar», los botones «Recibí el
depósito», «Cerrar» y «Abrir proceso», y la hoja de cierre (`features/admin/CerrarReservaHoja.tsx`)
muestra lo que se mueve antes de confirmar. **El residente** ve en «Mis reservas» el depósito
por entregar, el cobro, lo que le devuelven o retienen, y el proceso si se abrió.

**Aviso para Jeimy (T-17):** hay un tipo de cuota nuevo, `uso_zona`. Su cartera también tendrá
que reconocerlo cuando se crucen los datos.

**Semilla 29:** las reservas llevan sus valores, y hay dos turnos ya pasados por cerrar: el salón
con el depósito recibido y la terraza.

**Verificado.** 14 comprobaciones con Playwright:
- Las validaciones del cierre: novedades sin describir, retener más que el depósito.
- La retención de $90.000 sobre $200.000.
- La cuota con su justificación y su respaldo, y el cobro en el estado de cuenta del residente.
- El «no se presentó» con cobro.
- El proceso por cancelar fuera de plazo, uno solo.

Otras 3 cubren el «no se presentó» con proceso al cerrar. Las 74 anteriores de zonas comunes
siguen en verde. `npm run build` y la ortografía, en verde.

**Con esto se cierran los ocho puntos de la revisión de zonas comunes.**

---

### 2026-10-01 · Mary + IA (Claude) · El calendario de ocupación de las zonas (CU-A-29)

Mary escogió el punto 7 de la revisión de zonas comunes: *«con el 7»*.

**Qué es.** En la consola, Reservas tiene ahora tres pestañas: Reservas, **Calendario** y Zonas
comunes. El calendario muestra la semana de una zona, con los días en columnas y los turnos en
filas. Cada casilla dice en palabras qué hay: «Libre», la unidad con sus personas, «5 de 8» en
el turno compartido, «Mantenimiento» o «—» si ese día no abre a esa hora. El color ayuda, pero
nunca va solo. Una línea arriba resume la semana: turnos con reserva y, en la compartida, cupos
usados. Al tocar una casilla reservada se ve quién la tiene. Se navega por semanas.

**Por qué no hay regla nueva.** Es una vista: junta RN-09, RN-108, RN-111, RN-113 y RN-114, y la
casilla sale de una sola función (`celdaCalendario` en `dominio/reglas.ts`).

**Verificado.** 9 comprobaciones con Playwright:
- La pestaña y el resumen de la semana.
- La casilla del salón con la unidad y las personas, y su detalle.
- El gimnasio en «5 de 8», y el domingo por la tarde en «—».
- El cierre por mantenimiento de la cancha.
- El cambio de semana.
- En celular, la tabla se desliza sin desbordar la página.

`npm run build` y la ortografía, en verde.

**Lo que sigue:** ~~mover la plata (punto 8)~~ → hecho (RN-118 a RN-121).

---

### 2026-10-01 · Mary + IA (Claude) · Zonas compartidas, horario por día, aviso al cancelar, portería y aviso masivo (RN-111 a RN-117)

Mary preguntó *«¿crees que nos falta algo más en zonas comunes?»* y aprobó los puntos 1 a 6 de
la revisión. Después pidió el aviso masivo del cierre.

1. **Uso exclusivo o compartido (RN-111).** Había un error de funcionamiento: una familia
   apartaba el gimnasio (aforo 8) por dos horas. Ahora el administrador escoge en cada zona.
   En la compartida, varias unidades toman el mismo turno hasta el aforo y el residente ve
   «quedan N».
2. **Aviso antes de cancelar fuera de plazo (RN-112).** La app muestra la multa, su valor y su
   respaldo antes de confirmar. Si el residente cancela de todos modos, la reserva queda
   marcada «fuera de plazo» y la consola lo ve. No se multa sola.
3. **Cuántas personas van (RN-113),** en toda reserva: llena el turno compartido y no pasa del
   aforo en la exclusiva.
4. **Portería ve las reservas de hoy (RN-116)** en la pantalla del turno, sin costos.
5. **La administración cancela una sola reserva (RN-115),** con motivo y mensaje.
6. **Días y horario de cada día (RN-114),** que define el administrador (*«los horarios y días
   los debe parametrizar el administrador»*).

**El aviso masivo del cierre (RN-117).** Mary: *«es importante que el administrador tenga la
opción, si el área común se cierra por mantenimiento, de seleccionar esta opción y que se
genere un mensaje masivo… imagínate una copropiedad de 500 unidades enviar mensaje por
propiedad»*. Al cerrar, la casilla «Avisar a toda la copropiedad» viene marcada. Con una sola
acción publica un comunicado en la cartelera y deja un mensaje a cada residente vigente, uno
por persona. A quien ya le cancelaron la reserva no le llega un segundo mensaje.

**Cobro y depósito, «aplica o no».** Mary: *«no hay que coordinar, hay copropiedades que cobran
el depósito; hay que dejar la opción para que el administrador seleccione si aplica o no»*. El
formulario ya no pide los valores en 0 cuando no aplican. Tiene dos casillas, «Se cobra por
usarla» y «Pide depósito de garantía», y al marcar una pide el valor; marcada sin valor no deja
guardar (13 comprobaciones de costos en verde).

**Semilla 28:** gimnasio y coworking compartidos; horario del gimnasio por día; reservas con
personas; una de hoy (para portería), dos que comparten el gimnasio mañana y el salón de mañana
de María Camila (para ver el aviso de multa).

**Verificado:** 20 comprobaciones de los seis puntos y 8 del aviso masivo, con Playwright.
Además siguen en verde las 24 de zonas (una ajustada: el gimnasio ahora dice «compartida hasta
10 personas») y las 11 de costos. `npm run build` y la ortografía, en verde.

**Lo que sigue:**
- ~~Calendario de ocupación por zona~~ → hecho (CU-A-29).
- Mover la plata: generar el cobro por uso en la cartera, registrar la devolución del depósito
  y marcar «No se presentó».

---

### 2026-10-01 · Mary + IA (Claude) · Costo, depósito y multa por no cancelar en cada zona (RN-109, RN-110)

Mary: *«incluir la opción para que cuando el administrador esté parametrizando las zonas comunes
incluya el cobro por uso, el depósito si aplica y la multa por no cancelar»*, y *«de igual
manera se debe ver en la información de cada zona común»*. Responde la pregunta abierta de
`12-levantamiento-pendiente.md` §3.

**En el formulario de la zona:**
- **Valor por reserva** y **depósito de garantía**, los dos opcionales. Si alguno tiene valor,
  se pide el documento que lo autoriza, como a todo cobro (RN-45 → **RN-109**).
- **Multa por no cancelar**, escogida del **catálogo de multas**, que ya trae su valor y su
  respaldo, con el plazo en horas para cancelar sin multa (**RN-110**). Si el catálogo no tiene
  multas activas, el formulario lo dice y lleva a Multas.

**Dónde se ve:** un solo componente (`componentes/CondicionesZona.tsx`) pinta lo mismo en la
tarjeta de la consola y en la app del residente. El residente lo ve resumido en la lista y en
detalle antes de escoger la fecha, incluido que la multa se impone con proceso sancionatorio.

**Lo que no hace todavía:**
- No genera el cobro en el estado de cuenta.
- No registra la devolución del depósito.
- No marca «No se presentó».

Por ahora se parametriza y se informa.

**Semilla 27:** el salón social cuesta $80.000, pide $200.000 de depósito (reglamento, art. 42)
y tiene la multa nueva del catálogo, «Reserva no cancelada a tiempo» ($50.000, manual art. 25),
con 48 horas para cancelar. La terraza cobra $30.000, sin depósito.

**Verificado.** 11 comprobaciones con Playwright:
- La tarjeta muestra el cobro, el respaldo y la multa.
- El cobro sin respaldo se rechaza.
- Agregar cobro y multa a una zona, o quitarle el cobro, queda guardado.
- El residente ve el resumen en la lista y el detalle antes de la fecha.

Las 24 de la entrada anterior siguen en verde. `npm run build` y la ortografía, en verde.

---

### 2026-10-01 · Mary + IA (Claude) · Las zonas comunes, completas: crear, cerrar por mantenimiento y desactivar (CU-A-10, RN-105 a RN-108)

Mary: *«terminemos de configurar zonas comunes»*. Hasta hoy el administrador solo cargaba fotos
y especificaciones (RN-104); el nombre, el horario, el aforo y el cupo venían de los datos de
ejemplo, y ninguna zona se podía crear ni cerrar.

**Dónde vive.** Dentro de Reservas (*«lo de reservas va dentro de reservas»*): la consola tiene
ahora dos pestañas, «Reservas» y «Zonas comunes» (`/admin/reservas/zonas`). Las fotos y las
especificaciones se mudaron a la tarjeta de cada zona.

**Las herramientas del administrador** (*«debemos darle al administrador todas las herramientas
para gestionar de una forma fácil y rápida»*):

- **Crear y editar** una zona, con los turnos a la vista tal como los verá el residente.
  **RN-105** valida: nombre sin repetir, horario en horas en punto y turnos que caben exactos.
  **RN-106**: cambiar las reglas no toca lo ya reservado.
- **Cerrar por mantenimiento** entre dos fechas, con motivo (**RN-108**). Mary: *«me gusta lo de
  mantenimiento, es una opción para el administrador»*. La zona se sigue viendo con el aviso,
  no se reserva en esas fechas y vuelve sola al terminar; «Levantar» la abre antes.
- **Desactivar** sin fecha de regreso (**RN-107**). Mary: *«le debe llegar un mensaje al que
  reservó con la justificación de la cancelación»* y *«puede ser que no se vuelva a activar»*.
  El motivo es obligatorio, desaparece para el residente, y «Reactivar» queda como opción.

En los dos cierres, la consola muestra **antes de confirmar** qué reservas se cancelan y el
mensaje exacto que le llega a cada persona. El mensaje queda escrito (RN-64, motivo nuevo
`reserva_cancelada`) y el residente ve el motivo junto a su reserva en «Mis reservas». Nada se
borra: la zona desactivada y los cierres levantados quedan en la historia.

**Fuera, a propósito:** el depósito y la sanción por no cancelar siguen como pregunta abierta
(`docs/12-levantamiento-pendiente.md`). La semilla no cambia de versión: los campos nuevos son
opcionales.

**Verificado.** 24 comprobaciones con Playwright: el turno que no cabe y el nombre repetido se
rechazan; crear, editar, cerrar y desactivar funcionan; los dos mensajes quedan escritos; la
tabla de la consola muestra el motivo. En la app del residente, la zona desactivada no aparece,
el cierre se avisa en la lista y bloquea esas fechas, y la reserva cancelada muestra su motivo.
También se probó levantar el cierre y reactivar la zona. `npm run build` y la ortografía en
verde.

---

### 2026-10-01 · Mary + IA (Claude) · Las fotos de la zona antes de reservar (RN-104)

Mary: *«en reservas debe ser posible ver la foto o fotos de la zona que el residente quiere
reservar»*. Hasta hoy la zona era un nombre, un horario y un aforo; se reservaba a ciegas.

**RN-104.** Cada zona común lleva hasta cinco fotos, reducidas como todas (ADR-0009). El
residente ve la primera en la lista de zonas —con «2 fotos» si hay más— y, al abrir la reserva,
la galería completa antes de la fecha: se mira y después se reserva; al tocar una se amplía. El
administrador las carga y las quita desde `Reservas` en la consola, en una sección nueva,
porque la pantalla de zonas (CU-A-10) todavía no existe: queda 🟡, solo con las fotos. Son
configuración, no registro: quitar una no borra ninguna historia.

**Y las especificaciones generales**, que Mary pidió enseguida (*«incluir también unas
especificaciones generales de cada zona, estas también las debe cargar el administrador»*):
qué incluye, qué no y cómo se usa, en texto libre con un renglón por punto, hasta 1200
caracteres. Texto libre a propósito: el salón tiene cocineta y el gimnasio horario de aseo, y
un formulario de campos fijos dejaría fuera justo lo que importa. El administrador las escribe
en la misma sección de la consola; el residente las lee como lista, bajo las fotos, antes de la
fecha.

**La semilla** (versión 26) trae fotos ilustrativas del salón, la terraza y el gimnasio —un
dibujo rotulado «Foto ilustrativa del demo», no una fotografía, de menos de 1 KB cada uno— y
sus especificaciones, para que la galería y la lista se vean con algo hasta que la
administración cargue lo real. La sala de coworking queda sin nada a propósito, para mostrar el
caso vacío.

**Verificado.** 7 comprobaciones del repositorio (tope de cinco, la sexta se rechaza, quitar
libera cupo), 10 con Playwright para las fotos (miniatura y conteo en la lista, galería y foto
grande en la reserva, agregar y quitar desde la consola, el residente viendo la nueva) y 9 para
las especificaciones (la lista en la reserva, el caso vacío, escribir desde la consola con el
contador, y el residente viéndolas). `npm run build` y la
ortografía en verde.

---

### 2026-10-01 · Mary + IA (Claude) · El botón «Recibido»: la entrega la cierra quien recibe (RN-103)

Mary: *«en la vista del propietario o arrendatario, en paquetes, incluir el botón Recibido»*.
Hasta hoy la correspondencia en la app era de solo lectura: portería registraba y entregaba, y
el residente miraba. Faltaba la otra mitad de la cadena de custodia (RN-52): que quien recibe
lo diga.

**RN-103.** En la app, cada paquete o carta trae el botón **Recibido** mientras el residente no
haya confirmado. Si portería ya lo había entregado, la app dice «Entregado a X, según portería»
hasta que confirme; si no lo había marcado, la confirmación **es** la entrega, con el nombre
del residente. Puede confirmar cualquier residente vigente de la unidad —el paquete es de la
unidad, y quien lo recogió puede no ser quien tiene la app en la mano—, una sola vez. Portería
ve «Confirmado por el residente». Con las dos constancias, «a mí nunca me llegó» deja de ser
una discusión.

**Verificado.** 8 comprobaciones del repositorio (otra unidad no puede; pendiente confirmado
queda entregado con el nombre de la residente; entregado confirmado conserva lo que anotó
portería; no se confirma dos veces) y 8 con Playwright: los dos botones, el «según portería»,
la confirmación, el contador en cero y portería viendo la confirmación. `npm run build` y la
ortografía en verde.

---

### 2026-10-01 · Mary + IA (Claude) · El ingreso sin clave: código por SMS o por correo (CU-R-01, RN-54)

Mary, al repasar cómo entra un usuario: *«no, necesitamos que el ingreso sea con su correo
autenticado o con SMS, como funciona ahora la mayoría de ingresos»*. Se rehízo la puerta.

**Tres pasos y ninguna clave.** Quién eres —documento, celular o correo, **un solo campo**,
porque la persona no tiene por qué saber con cuál la registraron—; por dónde recibes el código
—SMS o correo, solo los canales registrados, enmascarados (···2233, m···a@gmail.com)—; y el
código de 6 números, que vale 10 minutos y admite 5 intentos. La primera vez, eso activa la
cuenta: **se retiran CU-R-25 y la clave de 4 números (RN-55)**, y con ellas «Activar mi
cuenta» y «Olvidé mi clave». La huella (RN-56) sigue como atajo en el teléfono donde se
registró y se ofrece ya adentro, con la identidad confirmada por el código. Si el teléfono
recuerda a alguien, muestra su nombre y ofrece huella o «Enviarme un código».

**Por qué está bien retirar la clave corta.** Lo que la sostenía —adultos mayores que no
teclean contraseñas— lo cumple mejor un código que no hay que recordar. Y es lo mismo que BLOKY
ya hace con el administrador (CU-B-01): las dos aplicaciones entran igual.

**Lo que arrastra.** La marca «No obligatorio» (RN-97) ya no necesita el código de registro
para entrar: esa persona entra como todos, y el detalle del registro lo dice. Y **cada persona
necesita celular o correo registrados**; si no los tiene, la puerta se lo dice y le pide que
quien la registró los agregue (RN-53).

**Sigue simulado** (ADR-0004): el código se muestra en pantalla. En la versión real lo envía el
servidor por el proveedor de T-18, que pasa a ser la puerta entera. Google y Microsoft con el
correo llegan con el backend (ADR-0008); sin botones falsos mientras tanto.

**Verificado** con Playwright: sin clave ni «activar»; desconocido con el mensaje de RN-53;
documento con puntos; canales enmascarados según los datos; código malo con conteo de
intentos; cinco fallos devuelven a pedir otro; entra; el teléfono la recuerda y ofrece «Enviarme
un código»; «No soy yo»; por correo también; y las rutas viejas redirigen. `npm run build` y la
ortografía en verde.

---

### 2026-10-01 · Mary + IA (Claude) · La alerta del proyecto callado (RN-102)

Mary pidió *«en el tablero del administrador, una alerta de reportar avance si han pasado dos
semanas sin actualización»*. Es la otra mitad del tablero de proyectos: registrar avances
sirve mientras alguien los registre, y un «40 %» de hace un mes no le dice al propietario si
la obra sigue, se paró o se olvidó.

**RN-102.** A los 14 días sin avance, el tablero de la copropiedad (`/admin`) abre con la
alerta: cada proyecto callado con sus días y el botón «Reportar avance». La lista de proyectos
marca la tarjeta y el detalle lo dice antes del botón de registrar. Se resuelve registrando un
avance, aunque sea «sigue igual, esperando el material». Desde cuándo se cuenta: en marcha,
desde el último avance; planeado con fecha de inicio ya pasada, desde esa fecha —debió empezar
y no ha dicho nada—; planeado sin fecha o con fecha futura, nada; terminado, nunca. Es una
alerta al administrador y no un aviso al propietario, porque quien puede resolverla es él.

**La semilla** (versión 24) trae ahora una segunda obra, la pintura de fachadas, con tres
semanas sin avance: el tablero del administrador abre con la alerta desde el primer ingreso
(Mary pidió verla sin esperar los 14 días).

**Verificado.** 8 comprobaciones de la regla (esbuild + node: el umbral exacto de 14, planeado
con y sin fecha, terminado, orden) y 6 con Playwright: sin alerta con la semilla reciente, la
alerta al envejecer los avances, el chip en la lista, la nota en el detalle y la alerta que
desaparece al registrar un avance. `npm run build` y la ortografía en verde.

---

### 2026-10-01 · Mary + IA (Claude) · Cómo le llega una actualización al usuario

Mary preguntó *«cuando hay una actualización en la app o en la web, para el usuario cómo va a
funcionar»*. La respuesta quedó escrita en [`06-arquitectura.md`](./06-arquitectura.md), por
cada forma de entrar: la consola en el navegador se actualiza al recargar; la PWA instalada baja
la versión nueva sola al abrirse con internet (el *service worker* pide al servidor primero);
las apps de las tiendas (fase 3) se actualizan por la tienda para el envoltorio y desde el
servidor para el contenido; y los datos, en el producto, viven en el servidor y una
actualización nunca los borra.

**Dos cosas que faltaban y se construyeron** (`servicios/version.ts`): la app **muestra su
versión** al pie de la pantalla de ingreso —paquete, día de compilación y la revisión que el
servidor publicó en `revision.txt`—, y **avisa cuando sale una nueva** a quien la tiene abierta:
compara la revisión del servidor cada diez minutos y al volver a la pestaña, y muestra «Hay una
versión nueva» con el botón «Actualizar». No recarga sola. En el demo empaquetado y en
desarrollo, sin servidor, el pie dice «demo en este dispositivo» y no hay aviso.

**Verificado** con Playwright: el pie muestra la revisión del servidor, al cambiar
`revision.txt` y volver a la pestaña aparece el aviso con la revisión nueva, «Actualizar»
recarga y el pie la muestra, y el demo en un archivo dice que no hay servidor. `npm run build` y
la ortografía en verde.

---

### 2026-09-30 · Mary + IA (Claude) · Los avances a la vista, y las fotos de obra se quedan

Mary revisó el tablero: *«me gusta, pero ¿dónde veo los avances?»*. Estaban debajo del
formulario en la consola y plegados en la app, o sea, escondidos. **Ahora son lo primero**: en
la consola la sección «Avances (N)» va antes del formulario y la tarjeta dice cuántos hay; en la
app la primera obra viene con sus avances abiertos; en el inicio se ve el último y cuántos van.

Después preguntó si **las fotos pesan demasiado** y si convendría ir borrando las viejas. Con
números: cada foto se guarda reducida a unos 60 KB (ADR-0009); en el demo, que vive en el
navegador con unos 5 MB para todo, caben decenas; en el producto van a un archivo (R2, T-77) y el
peso no importa. **Se decidió no borrarlas**: la foto de cada avance es la prueba de la obra ese
día, no es dato personal y no tiene plazo. Quedó escrito en ADR-0009 y en RN-100, para que el
proceso que un día borre las fotos de cédula no se lleve las de obra.

Lo que sí se agregó: **un aviso en el demo** cuando el navegador va al 80 % de su capacidad
(`ocupacionDelDemo`, medido sobre lo que se guardaría), porque hasta hoy al llenarse dejaba de
guardar en silencio y al recargar se perdía lo último, que es lo peor que puede pasar en medio
de una demostración.

**Verificado.** Las 24 comprobaciones del tablero con Playwright, `npm run build` y la
ortografía en verde.

**Lo que sigue:** Mary no pudo abrir el enlace del demo publicado en claude.ai (de este lado
carga sin errores; el artefacto es privado y solo abre con la cuenta que lo publicó). Quedó el
demo como archivo `demo-idiky.html`, que se abre con doble clic. Y para verlo en el servidor,
el responsable de integración lleva la rama a `main` y despliega `pwa`.

---

### 2026-09-29 · Mary + IA (Claude) · El tablero de proyectos: la obra, su avance y el aviso (CU-A-28, CU-R-32)

Mary pidió *«un tablero para el administrador y los propietarios en la que el administrador
registra un proyecto y va registrando el avance; a los propietarios les llega un mensaje con
los avances y pueden entrar a ver un tablero»*. Es el módulo de las obras: lo que más plata
mueve en una copropiedad y lo que menos se ve desde un apartamento.

**Lo que se construyó.** En la consola, `Proyectos`: se crea la obra (nombre, qué se va a
hacer, quién la ejecuta, fechas, presupuesto) y se le registran avances con el porcentaje de
toda la obra, qué se hizo, un detalle y una foto. En la app, el tablero (`/app/proyectos`), la
sección «Obras en marcha» del inicio y el enlace desde la cartelera. **Es el mismo tablero en
las dos caras** (`componentes/TableroProyecto.tsx`), por la misma razón que la hoja del poder:
un tablero común sobre el cual discutir.

**Dos reglas, del rango de Mary.** RN-100: el avance es **el último registrado** —no un promedio
ni el máximo—, retroceder se admite pero exige explicación, y nada se edita ni se borra: se
corrige con otro avance. RN-101: **registrar un avance es publicarlo**: comunicado en la
cartelera (categoría nueva, *Proyecto*, enlazado al tablero) y mensaje al celular de cada
propietario vigente, uno por persona. La pantalla dice a cuántos les llegó y cuántos no tienen
celular. No hay un paso aparte de «avisar» a propósito.

**Lo que se reutilizó en vez de inventar.** La cartelera (CU-R-09) y los mensajes salientes
(RN-64) ya existían; el proyecto solo les da un motivo nuevo. La foto usa `CapturaFoto`
(ADR-0009). El estado del proyecto se deriva de los avances, como el del acta.

**La semilla** (versión 23) trae la impermeabilización de cubiertas al 40 %: la misma obra de la
cuota extraordinaria y de la asamblea en curso, para que el demo cuente una sola historia.

**Verificado.** 18 comprobaciones directas sobre el repositorio (esbuild + node: validaciones
del proyecto, RN-100 con retroceso sin y con explicación, terminado al 100, comunicado y
mensajes sin repetidos) y 19 con Playwright recorriendo las dos caras: crear, registrar con
foto, el aviso con el número de avisados, el bloqueo del retroceso, el inicio, el tablero y la
cartelera del propietario. `npm run build` y la ortografía en verde.

**Lo que sigue:** cruzar el presupuesto con lo recaudado y gastado en esa destinación es de la
contable (T-17). Y cuando exista quién envíe mensajes (T-18), el aviso del avance sale por ahí.

---

### 2026-09-28 · Mary + IA (Claude) · Vimeo como opción, con sus salvedades (RN-98, RN-99)

Mary retomó las asambleas: *«quiero incluir el tema de Vimeo como servicio para conectarse»*, y
al oír las salvedades, *«incluyámoslo como una opción dejando las salvedades»*. Entra **sin
tocar ADR-0007**: Idiky sigue enlazando, no transmitiendo; un enlace de Vimeo es un enlace.

**Lo que sí cambia es que una transmisión no es una reunión** (RN-98). La herramienta se
reconoce por el enlace —Zoom, Meet, Teams, Vimeo, YouTube— sin preguntarle nada al
administrador. Zoom, Meet y Teams son de dos vías; **Vimeo y YouTube son de una sola**: los
conectados ven y oyen, intervienen por el chat de la transmisión y votan en Idiky. La salvedad
legal quedó escrita en las tres capas: el art. 42 de la Ley 675 exige que en la reunión no
presencial los copropietarios puedan **deliberar**, y con una transmisión de una vía eso depende
del chat. Quien convoca ve la salvedad en el formulario, cuando todavía puede cambiar de
herramienta o de modalidad; el copropietario ve «Ver la transmisión en Vimeo» y cómo intervenir;
y el acta dice por qué medio fue la sesión, «de una sola vía, con intervenciones por su chat».
Se dice, no se impide (mismo criterio que el tope de poderes, RN-30), y **si el chat basta para
deliberar quedó como pregunta para el abogado** (§3 bis).

**Y la grabación dejó de ser pregunta** (RN-99). Vimeo la guarda sola; el administrador enlaza
la grabación cuando la sesión ya empezó, y **el acta la cita como soporte**. No reemplaza la
asistencia ni los votos: es soporte, no acta. Con eso se cierra lo que T-14 y CU-A-17 A2 tenían
abierto desde el 10 de septiembre.

**Numeración.** Primera sesión con el rango reservado de Mary (§0 del tablero): RN-98 y RN-99.
Las reglas de la sesión anterior quedaron renumeradas por el integrador al entrar a `main`
(RN-92 a RN-97).

**Verificado.** 17 comprobaciones con Playwright: Meet no muestra salvedad y Vimeo sí, la
salvedad desaparece al pasar a presencial, la asamblea se convoca con el enlace, el detalle
nombra la transmisión, la grabación se rechaza sin `http` y se guarda con él, el propietario ve
el botón y la nota de Vimeo, y el acta cita el medio y la grabación. `npm run build` y la
ortografía en verde.

**Lo que sigue:** la pregunta del abogado sobre el chat como deliberación se suma a las siete
de datos personales; y CU-A-12 sigue 🟡 por el documento de citación, no por esto.

---

### 2026-09-26 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · Jitsi escrito y apagado: falta un puerto UDP que no es nuestro (T-78, ADR-0016)

**Lo que pidió Daniel:** otro contenedor en el servidor, para instalar
[Jitsi](https://jitsi.org/), **para las asambleas virtuales**. Y preguntó si hacía falta algún
permiso para conectarme.

**El permiso no era el problema.** El acceso al servidor ya estaba (`ssh -i ~/.ssh/id_rsa.pem
idiky@20.55.251.120` responde). Lo que se midió antes de escribir una línea sí lo fue:

- **Jitsi no es una aplicación web más: lleva audio y video en tiempo real.** Su *videobridge*
  necesita **`10000/udp` alcanzable desde internet**. La regla `Dev` de Azure solo deja pasar
  **TCP 8080–8083**: comprobado desde fuera, el **8085 no llega**. Y **ADR-0014 ya dejó escrito
  que el equipo no administra la suscripción de Azure**.
- **El túnel de Cloudflare no lo salva.** Lleva HTTP con certificado; el medio va por UDP, y el
  `jvb` ya no trae el respaldo por TCP. El túnel puede dar la página, no el video.
- **El servidor va apretado**: 2 núcleos y 5 GB para *todo* `idiky`, y `jicofo` y `jvb` son dos
  JVM que de fábrica piden hasta 3 GB de heap cada una. En disco quedan **4,3 GB**, y las cuatro
  imágenes de Jitsi pesan ~1,2 GB: el disco queda justo en el mínimo de 3 GB que `levantar.sh`
  exige para construir.
- **Y hay una decisión previa**: **ADR-0007 dice que Idiky no transmite video**, que enlaza el
  Zoom o el Meet que la copropiedad ya use. Jitsi propio la reabre, y el porqué lo tiene que
  poner Daniel.

**Qué se hizo:** el servicio completo, escrito y registrado, **apagado hasta que exista la regla
UDP**. `infra/jitsi/` (pod `idiky-jitsi` de cinco contenedores: nginx + web + prosody + jicofo +
videobridge, en el **8085** y **`10000/udp`**), con versión fija `stable-11031`, los heaps
recortados a mano para que quepan bajo el techo de 5 GB, `secretos.sh`, `comun.env`, su
[README](../infra/jitsi/README.md) y [ADR-0016](./adr/0016-jitsi-propio-para-las-asambleas-virtuales.md)
en estado **Propuesta**. Registrado en `levantar.sh`, `desplegar.sh`, las tablas de puertos y la
guía de despliegue; **`todo` no lo incluye**, como el túnel.

**Dos decisiones del diseño que vale la pena recordar:** **1)** **sin la clave del entorno**, por
lo mismo que BOB —Jitsi habla por WebSocket y `auth_basic` lo rompe—: la puerta es que **sin
cuenta no se puede abrir una sala** (`ENABLE_AUTH=1`, cuentas creadas con `prosodyctl`), y para
entrar a una sala abierta basta el enlace; **2)** **solo persiste `prosody`**, porque ahí viven
esas cuentas.

**Qué sigue, en orden:** **1)** pedir a quien administre Azure la regla **`10000/udp`**; **2)**
que Daniel declare el porqué frente a ADR-0007, para que ADR-0016 pase de Propuesta a Aceptada;
**3)** el disco. Y una advertencia que quedó escrita: **con 2 núcleos compartidos esto sirve para
probar y para reuniones pequeñas**; una asamblea de verdad, con decenas de cámaras, pide la VM
propia. **No se tocó el servidor**: solo se leyó su estado.

### 2026-09-23 · BLOKY Dev · Sesión de IA (Claude) con el responsable de integración · «Arma tu copropiedad»: la manzana que no crecía y la Oficina con reserva de puestos

> **Rescatada el 2026-10-11.** Esta sesión trabajó en una copia local del repositorio (`idiky/idiky/`)
> y nunca se subió; se encontró al limpiar esa copia. La rama original quedó en GitHub como
> `claude/arma-tu-copropiedad-espacios` (`96fd538`) y su versión del prototipo en
> [`casos-reales.html`](./prototipos/arma-tu-copropiedad/casos-reales.html). El prototipo vigente
> (`index.html`, 2026-10-03) siguió por otro camino: lo de aquí que **no** tiene está en el traspaso
> del 2026-10-11.

Sobre el prototipo vigente [`docs/prototipos/arma-tu-copropiedad/index.html`](./prototipos/arma-tu-copropiedad/README.md),
sin tocar la PWA ni la contable (son bocetos clicables, no código de producto).

**Lo que Daniel notó mirándolo:** al agregarle casas a una **manzana** no pasaba nada en el
dibujo, mientras que a la torre sí se le veían subir los pisos. Era un error real: la manzana
dibujaba una sola casa fuera cual fuera el contador, y solo cambiaba el texto. Ahora pone una
casa por casa, con la misma animación escalonada de los pisos, y un bloque `+N` cuando pasa de
ocho.

**Lo que pidió:** un objeto **Oficina** al que se le agregan **puestos de trabajo**, pensando en
oficinas que administran la **reserva de puestos**, con la referencia de
[Wiser XP](https://wiserxp.com/es-solucion-completa-e-intuitiva/) (oficinas → plantas → zonas →
puestos; puestos dedicados frente a flexibles; salas de reunión; reserva, *check-in* y analítica).

**Cómo quedó, y por qué la mecánica es distinta:** la torre y la manzana se configuran con
contadores; la Oficina se configura **tocando la planta**. Se dibuja **vista desde arriba**
—salas de reunión arriba, puestos abajo—, y **cada puesto se toca para volverlo fijo** (tiene
dueño, no entra a la reserva) **o reservable** (cualquiera lo aparta por día). Esa es la
distinción de la que vive una aplicación de reserva de puestos, y es lo primero que un
administrador necesita declarar. El inspector muestra puestos, salas y el conteo de reservables
contra fijos, con atajos «Todos reservables» / «Todos fijos». La Oficina entra dentro de una
torre o de una Agrupación como cualquier otra cosa, se duplica, y suma **una unidad** a la
copropiedad; sus puestos se cuentan aparte en el encabezado.

**Lo cuarto, y lo más importante de la sesión: cuatro construcciones reales para probar el modelo.**
Daniel las fue dando una por una, pidiendo que se pensara cada una antes de escribir código:

| Caso | Forma | Lo que destapó |
|---|---|---|
| **Life72** | Un edificio de 19 pisos | El piso no existe como concepto. La torre es `pisos × porPiso`, y aquí hay seis usos repartidos en la altura (recepción, parqueaderos, zonas comunes, oficinas, apartamentos, terraza). `unidades()` cuenta 19×4=76 apartamentos cuando son trece pisos: **el conteo de unidades es la base de los coeficientes**, así que no es cosmético |
| **Altos del Cacique** | Tres torres sobre un edificio base, con tres sótanos | La pila de pisos **se ramifica**: base común abajo, torres distintas arriba, y baja a sótanos. Aparecen el uso **con reserva y pago** (3 parqueaderos de carga eléctrica), los **bienes con acceso independiente** (locales comerciales), **coeficientes distintos entre apartamentos**, y los **cuartos útiles**: están en los pisos 2–8 pero se asignan a un apartamento de cualquier piso, **en propiedad o en alquiler** —y eso cambia si entran al coeficiente o son ingreso de la copropiedad— |
| **Residencias Familiares** | Etapas y cuadras de casas | La estructura horizontal **ya funcionaba** (una Agrupación recibe manzanas). Lo nuevo es todo de uso: **reservar el salón de fiestas bloquea la piscina**, con solicitud si ya hay reserva; aforo, invitados, tarifas por hora o franja, aseo, reglamento con sanción, y **reservas comerciales** para eventos ajenos. La zona de correr que cruza todas las etapas es el caso donde «no marcar nada» (bien común general) es la respuesta correcta |
| **Copropiedad militar** | Un complejo que contiene un conjunto, oficinas, restaurantes, clínica y cancha de golf | **El acceso es una capa, no una puerta**: perímetro militar → portería del conjunto → entrada del edificio → entrada propia de la clínica. La clínica tiene dos accesos con dos audiencias. Y el domiciliario le da propósito al croquis: **el nombre de cada agrupación es parte de la dirección** |

**La conclusión:** las cuatro formas salen de las mismas piezas —Agrupación anidable, estructura
como pila de pisos, espacios—, así que después del segundo caso no apareció ninguna primitiva nueva.
Lo que sí quedó claro es que hay **tres dimensiones**, y el tablero solo tenía una:

| | Qué responde | Dónde vive | Estado |
|---|---|---|---|
| **Estructura** | dónde está cada cosa | el croquis | existe; le falta la pila de pisos por tramos |
| **Uso** | cómo se reserva y cuánto cuesta | **`ZonaComun` y `Reserva`, que ya existen** en `docs/05` con aforo, ventana operativa, `duracionBloqueHoras`, anticipación, cupo mensual y `requiereAprobacion` | sin conectar al croquis |
| **Acceso** | quién puede pasar por dónde | — | **no existe**. `Persona`, `Residencia` y `Visitante` sí están, pero el modelo asume **una** portería, y las categorías son `residente`, `residente_temporal` y `visitante`: **no hay ninguna para quien trabaja**, y este caso arranca diciendo «quienes viven **o trabajan** dentro» |

Al croquis solo va lo que se entiende viéndolo —dónde está, de quién es, qué bloquea a qué, por
dónde se entra—. Tarifas, franjas, aforo y reglamentos se abren desde ahí pero no se dibujan: si se
meten al tablero vuelve a ser un formulario, que es justo lo que Daniel no quería.

**Lo que se construyó (pasos 1 y 2 del plan, aprobados por Daniel):** el **Espacio con nombre libre
e ícono a elegir** —el catálogo fijo de ocho amenidades no alcanzaba para las treinta que nombran
los casos—, **las Agrupaciones anidadas** —se dibujan como caja dentro de caja, al soltar gana la
más interna, y no se puede meter una dentro de lo que ya contiene— y la **tercera relación, «se
bloquea con»**, en línea blanca punteada con una × (no roja: `tokens.css` reserva el rojo para la
plata). Además el nombre se escribe en el inspector en vez de un `prompt()`.

**Y el paso 3, en la misma sesión: el croquis ya habla con el modelo de reservas.** Un interruptor
**«Se reserva»** en el inspector; encendido, la zona queda con una **marca de reloj en el croquis**
—se ve cuáles se reservan sin abrir nada— y se abre su **ficha**, una hoja encima del tablero. Los
campos de la ficha son **literalmente los de `ZonaComun`**, con el mismo nombre. Lo que los casos
pidieron y el modelo no tiene va en tres grupos aparte (Quién puede, Costo, Reglas), y la hoja lo
advierte al pie: así **la decisión de qué agregarle a `ZonaComun` se toma mirando la ficha**. Nada
de eso se dibuja en el croquis, a propósito.

**Lo que falta, en orden:** (4) los accesos —portería y entrada son adornos hoy: no saben a qué
recinto dan paso ni quién lo cruza—; (5) abrir el edificio: la pila de pisos por tramos, con
sótanos y ramificada, que rehace buena parte del dibujo. **Y una decisión que no es del prototipo:
¿entra la categoría «trabajador» al dominio?** Toca el registro de personas y la portería, que son
de Mary.

**Lo tercero que pidió, en la misma sesión:** «un agrupador en los espacios, ya que se puede tener
un piso completo o una zona completa con diferentes amenidades, y que este agrupador se pueda
después relacionar con una estructura». No se creó un concepto nuevo —la Agrupación ya era general
por pedido suyo—: **se puso la misma Agrupación también en la pestaña Espacios**, naciendo distinta
según de dónde se saque (de Estructura, «Etapa 1»; de Espacios, «Zona común 1»), con los tipos
nuevos **Piso** (con «¿qué piso?»), Zona común, Terraza y Sótano. Lo que de verdad faltaba era la
relación: **una Agrupación solo podía recibir cosas, no pertenecer a nada**. Ahora tiene
**«pertenece a»** con la misma mecánica de líneas de los parqueaderos —en el inspector, «¿De quién
es?» con un interruptor por torre, manzana o agrupación, y vacío significa «de toda la
copropiedad»—, y no se deja relacionar con algo que ya tiene adentro.

**Cuatro errores que salieron al revisar:** tocar algo **dentro de una Agrupación** no abría el
inspector (el id se guardaba como texto en los manejadores en línea y como número en los del
terreno, y la búsqueda comparaba con `===`); **Duplicar** dejaba la copia compartiendo con el
original la lista de parqueaderos asignados; los conteos decían «1 casas»; y el título de una
Agrupación repetía el tipo («Etapa · Etapa 2») cuando el nombre ya lo decía. Corregidos.

**Qué sigue:** decidir si la Oficina entra al alcance de BLOKY o es otro producto —la reserva de
puestos no es propiedad horizontal—; si entra, falta lo que viene después de armar el espacio:
atributos por puesto (doble pantalla, zona o «barrio»), cabinas telefónicas y **el flujo de
reserva**, que es otro caso de uso. Sigue pendiente de la v4: la versión táctil con eventos de
puntero y la ruta experta con Excel.

### 2026-09-21 · BLOKY Dev · Sesión de IA (Claude) con el responsable de integración · Cómo se siente el primer día: «Arma tu copropiedad» (prototipo)

**La preocupación de Daniel:** que crear un edificio, un conjunto o sus unidades sea difícil para
un administrador. Quiere algo sencillo, novedoso e interactivo, «como un juego», que no se sienta
como configurar.

**La idea:** en vez de formularios, **una pregunta por pantalla con tarjetas grandes**, y a la
izquierda la copropiedad **se dibuja sola** con cada respuesta, con las siluetas del trazo de la
marca (BLOKY = bloques). Flujo: ¿qué es tu copropiedad? (edificio, torres, casas, mixto) → ¿cómo
está organizada? (patrones, no conceptos) → ¿cuántas torres, pisos, apartamentos por piso? (con
contadores, «todas iguales» por defecto y vista previa de los nombres) → **recompensa**: «96
apartamentos creados» y el edificio termina de construirse → ajustes finos sobre el dibujo
(tocar una torre, marcar locales en el primer piso, parqueaderos y depósitos como zona aparte) →
un **anillo de avance** con lo que falta (coeficientes, ubicación, fotos, régimen), todo
aplazable. Para las grandes, la **ruta experta**: arrastrar la hoja de Excel y ver el árbol antes
de confirmar. Lo que lo hace juego sin ser infantil: respuesta visual inmediata, hitos
celebrados, deshacer siempre y «puedes cambiarlo después». Sin motor de juegos: React, CSS y SVG.

**Tres prototipos clicables** en [`docs/prototipos/arma-tu-copropiedad/`](./prototipos/arma-tu-copropiedad/README.md)
(HTML sin dependencias, doble clic), en el orden en que se pensaron en la misma sesión:
`preguntas.html` (asistente de preguntas), `catalogo.html` (catálogo como armar un avatar, idea
de Daniel) e **`index.html`, la vigente: un terreno cuadriculado donde se arrastran torres,
manzanas, locales, parqueaderos y zonas comunes desde el catálogo, se sueltan donde van, y se
tocan para configurar** (pisos, apartamentos por piso, locales en el primer piso, cantidades),
mover, duplicar o quitar; anillo de avance y ruta experta «Importar». Encaja con el dominio: los
tipos de agrupación y de bien ya son catálogos de datos (docs/13 §6).

**Decisiones sobre la v3** (Daniel, misma sesión): **1)** el terreno es un **croquis que se
guarda**: la posición de cada torre, portería, entrada y zona común se conserva y servirá después
para el mapa, la portería y las fotos por zona; **2)** para las grandes bastan **Duplicar** e
**Importar desde Excel** (sin «agregar N torres»); **3)** el arrastre funciona **en computador,
tableta y teléfono**, con eventos de puntero (el prototipo, HTML5, solo sirve con ratón).
**A Daniel le gustó** («es lo que estaba pensando, se está haciendo divertido») y pidió
**asociaciones**: una zona común puede estar suelta o dentro de una estructura, varias zonas
comunes pueden formar una zona, los parqueaderos y locales pueden estar dentro de un edificio o
no, y los apartamentos se asocian a sus parqueaderos; y que se vea gráficamente. **Versión 4**
(`index.html`): dos relaciones con gestos distintos. **«Está dentro de»** (contención): soltar
encima de una torre o de una **Zona** lo mete dentro y se dibuja pegado. **«Pertenece a»**
(asignación): al tocar parqueaderos o depósitos se dibujan líneas hacia las torres asignadas,
con cantidad por torre y el resto de visitantes; el puesto por puesto queda para la ficha del
apartamento o el Excel. Encaja con docs/13 §6: un bien puede colgar de cualquier nivel, y un
parqueadero es bien privado o común de uso exclusivo asignado a una unidad. Daniel: «está muy bueno como lo
interpretaste». Pidió que **el agrupador sea general**: no solo zonas sociales, también torres,
manzanas y locales, porque en conjuntos muy grandes sirve para crear etapas y sectores. Hecho
en la misma versión: la **Agrupación** recibe cualquier cosa, tiene tipo (etapa, sector, bloque,
zona social, zona comercial) y tamaño ajustable, y muestra en miniatura lo que contiene. Es el
«nivel del árbol de cualquier profundidad» de docs/13 §6. Pendiente: la reacción de Daniel y
tres decisiones (dónde se asigna puesto por puesto; si al crear parqueaderos se pregunta su
naturaleza legal; si las agrupaciones se anidan) para escribir el caso de uso «Armar la
estructura».

### 2026-09-21 · Integración · Sesión de IA (Claude) con el responsable de integración · El primer módulo con datos: «Configurar la copropiedad», decisiones

**Alcance acordado** (Daniel): lo que un administrador hace el primer día. Cinco piezas, en este
orden porque cada una necesita a la anterior: **1)** aprovisionar desde BOB (T-77, ADR-0015);
**2)** el **régimen legal como datos**: país + régimen; Colombia se siembra desde la Ley 675 de
2001 con el artículo citado en cada parámetro (tipos, usos, naturaleza de los bienes, cálculo de
coeficientes arts. 26-27, tolerancia del 100 %, consejo obligatorio art. 53, quórums); otro país
es otra fila; **3)** la **estructura y los bienes**: agrupaciones de cualquier profundidad y bienes
con tipo, naturaleza, área, matrícula y coeficiente, con **carga masiva desde hoja de cálculo**
(nadie escribe 1.200 apartamentos a mano); el coeficiente legal se captura del reglamento y el
sistema calcula una propuesta por área para comparar y valida la suma; **4)** **ubicación** en
mapa (lat/long ya está en la ficha de BOB), afinar el punto, marcar entradas y portería;
**5)** **galería de imágenes** con etiquetas (fachada, entrada, zona común, torre) reutilizables.

**Decisiones de herramientas** (cada una con su ADR al construirla):

- **Archivos: Cloudflare R2** (S3 compatible, sin cobro por descargas, sirve para fotos y
  documentos privados, ya viven en Cloudflare). Se descartó Cloudinary: cómodo para transformar
  imágenes, pero cobra por créditos que los documentos consumen igual y ata las URL. **Un bucket,
  una carpeta por copropiedad** (`copropiedades/<id>/galeria/…`, `…/documentos/…`): eliminar una
  copropiedad es borrar su carpeta, sin tocar las demás (pedido expreso de Daniel). Un bucket por
  copropiedad no sirve: R2 limita los buckets por cuenta. Miniaturas las hace BLOKY al subir.
- **Mapas: Google Maps** (proyecto IDIKY de Google Cloud, llave restringida por sitio).
- **El régimen de Colombia lo redacta la IA y lo revisa después alguien con criterio jurídico**
  al que se le dará acceso a BLOKY; los ajustes se aplican como migración de datos.

**R2 quedó configurado el mismo día** (Daniel, guiado): bucket `idiky-dev` (ubicación automática,
quedó en ENAM), acceso público desactivado, política CORS para `https://bloky-dev.idiky.com` y
`http://localhost:5173` (GET, PUT, HEAD), token `bloky-dev` de **lectura y escritura de objetos
solo en ese bucket**, sin vencimiento. Comprobado desde la Mac con una petición S3 firmada
(SigV4): lista el bucket, 200. Las cinco variables (`R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`,
`R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_ENDPOINT`) están en `bloky-api.env` del servidor (copia
previa `.antes-r2`); la API las usará cuando exista el módulo de archivos (ADR-0016).

**Google Maps quedó configurado el mismo día** (Daniel, guiado): proyecto `IDIKY` de Google
Cloud, **Maps JavaScript API** y **Geocoding API** habilitadas, llave restringida al sitio
`https://bloky-dev.idiky.com/*` (falta agregar `http://localhost:5173/*` para probar en local).
Comprobado: con ese sitio como referente, Google entrega la librería de mapas sin errores.
**Hallazgo:** una llave restringida por sitio **no sirve para los servicios de servidor** de
Google (la Geocoding API por HTTP responde «API keys with referer restrictions cannot be used
with this API»); en el navegador, la geocodificación se hace con el `Geocoder` de la propia
Maps JavaScript API, que sí la acepta. Si la API de BLOKY necesitara geocodificar del lado del
servidor, se crea una segunda llave restringida por IP. `GOOGLE_MAPS_API_KEY` está en
`bloky-api.env` del servidor (copia previa `.antes-maps`): la API la entregará a la app cuando
exista el módulo de ubicación (ADR-0017).

**Qué sigue:** la próxima sesión escribe los casos de uso del módulo, ADR-0016 (archivos en R2) y
ADR-0017 (Google Maps), y siembra el régimen de Colombia. Todo lo externo está resuelto.

### 2026-09-21 · Integración · Sesión de IA (Claude) con el responsable de integración · La capa de datos de BLOKY, decidida (ADR-0015, T-77)

**La pregunta de Daniel:** con el ingreso listo, ¿el stack aguanta todo lo que sigue, hace falta
un *middleware*, y cómo se manejan las dos fuentes (BOB para lo comercial, una base por
copropiedad para la operación) sin que los datos de una unidad se mezclen con los de otra?

**Respuesta y decisión** ([ADR-0015](./adr/0015-capa-de-datos-de-bloky-un-esquema-por-copropiedad.md)):

- **La API ya es el *middleware***: la app no toca BOB ni la base; `apps/bloky-api` combina las
  dos fuentes. No hace falta otra capa; hace falta que esta crezca con orden. El stack (Node +
  Fastify + PostgreSQL, ADR-0008) cubre todo el alcance; lo que irá llegando con su ADR son
  tareas programadas, archivos, PDF/correo y PostgreSQL administrado.
- **Un esquema de PostgreSQL por copropiedad**, estructuralmente idéntico, más un esquema común
  con las sesiones y el **catálogo de copropiedades**. El repositorio se abre por copropiedad y el
  esquema sale del catálogo, nunca de la petición. Las grandes pueden mudarse a una base propia
  sin cambiar código (Daniel espera más de 500 copropiedades, muy diversas).
- **Se aprovisiona desde BOB con un botón** en la ficha de la copropiedad, que llama a una API de
  administración de BLOKY (token propio). Aprovisionada, el botón da paso a «Respaldar» y, si
  está retirada, «Eliminar» con código de un solo uso al superadministrador y respaldo previo.
  «Nada se borra» sigue: retirar es lo normal; eliminar, la excepción controlada.

**Cerrado en la misma sesión:** el superadministrador es el rol Super Admin de BOB (quien pide la
baja elige a quién va el código); la retención del respaldo la elige quien pide la baja (6
meses, 1 o 2 años); y la estructura evoluciona con migraciones versionadas por esquema, con la
disciplina de *expandir y contraer* y respaldo antes de migrar. La higiene de secretos y el túnel
sobrante quedan como pendientes de bajo riesgo por ser entorno de desarrollo.

**Qué sigue:** documentar los casos de uso (aprovisionar en BOB; estructura y
unidades en BLOKY) y construir T-77 junto con el primer módulo de datos.

### 2026-09-21 · BLOKY Dev · Sesión de IA (Claude) con el responsable de integración · Yahoo probado; iconos en las opciones de ingreso (CU-B-01)

**Yahoo funcionó** con una cuenta real en `https://bloky-dev.idiky.com`: los cuatro canales
(SMS, Google, Microsoft, Yahoo) están probados de punta a punta. Credenciales de Yahoo cargadas
en `bloky-api.env` (copia previa `bloky-api.env.antes-yahoo`).

**Iconos en «¿Cómo quieres confirmar que eres tú?»** (pedido de Daniel: que la elección sea
visual). `componentes/IconoCanal.tsx` dibuja los cuatro como SVG, del mismo tamaño, con las
marcas que cada proveedor permite en su botón de ingreso y el SMS en el azul de IDIKY. Sin
imágenes descargadas ni dependencias: no dependen de la red y escalan con la letra. La opción
pasa a fila (icono · texto · flecha), con foco visible.

**El panel de marca, rehecho** (Daniel: «falta algo»): BLOKY grande como nombre de la aplicación,
«El sistema de tu copropiedad» debajo, la frase de valor, los cuatro módulos como etiquetas y
«Una aplicación de idiky» como firma pequeña; siluetas más grandes. En el celular solo el nombre,
el lema y la firma.

**Dos pasos en vez de tres** (Daniel): «Documento» y «Autenticación». El «Código» del SMS no
era un paso aparte, es parte de autenticarse; con Google, Microsoft o Yahoo ni siquiera existe.

**Higiene pendiente (Daniel):** borrar el túnel sobrante en Cloudflare; regenerar los tres
secretos (Google, Microsoft, Yahoo), que pasaron por el chat de la sesión.

### 2026-09-21 · BLOKY Dev · Sesión de IA (Claude) con el responsable de integración · Yahoo, el tercer proveedor del ingreso (CU-B-01)

**Por qué:** Daniel quiere cubrir «los tres correos más usados en Latinoamérica»: Gmail,
Hotmail/Outlook y Yahoo. Outlook ya estaba cubierto por la aplicación de Microsoft (es la misma
cuenta personal que Hotmail, Live y MSN, y RN-167 ya los reconocía).

**Qué se hizo:** Yahoo entra como proveedor OpenID Connect igual que los otros dos
(`oidc.ts`: `request_auth`, `get_token`, `certs`, emisor `api.login.yahoo.com`). Diferencias
que quedaron resueltas: Yahoo se identifica ante su servidor de tokens con `Authorization:
Basic` (los otros lo hacen en el cuerpo; nunca las dos a la vez), y **no acepta retornos a
`localhost`**, así que solo se prueba en el entorno con dominio. `YAHOO_CLIENT_ID` y
`YAHOO_CLIENT_SECRET` en la configuración, ruta `/api/acceso/yahoo`, botón «Entrar con Yahoo»
en la puerta, RN-167 reconoce `yahoo.*`, `ymail.*` y `rocketmail.*`. La guía tiene su sección
«2 bis». Pruebas: dieciséis, todas pasan; la base no cambia (las columnas son texto).

**Estado:** desplegado sin credenciales (el botón no aparece hasta que existan). Pendiente:
Daniel registra la aplicación en developer.yahoo.com, se cargan los dos valores y se prueba con
un correo de Yahoo en una persona de prueba.

### 2026-09-21 · BLOKY Dev · Sesión de IA (Claude) con el responsable de integración · Los tres canales del ingreso funcionan: SMS, Google y Microsoft (CU-B-01 completo)

**Qué se hizo:** Daniel registró la aplicación en Microsoft Entra (pantalla por pantalla, con
la guía): registro `BLOKY` para «todos los usuarios de cuentas Microsoft» (lo que deja entrar a
Hotmail y Outlook), las dos direcciones de retorno y un secreto a 24 meses. Se cargaron
`MICROSOFT_CLIENT_ID`, `MICROSOFT_CLIENT_SECRET` y `MICROSOFT_TENANT_ID=common` en
`bloky-api.env` (copia previa `bloky-api.env.antes-microsoft`) y se reinició el pod. Con un
Hotmail como correo de la persona de prueba María Camila Restrepo (CC 1000000002), **entró a
BLOKY con Microsoft** desde `https://bloky-dev.idiky.com`. Antes, en la misma sesión, había
entrado con Google (Olga, CC 1000000001) y por SMS.

**Estado de CU-B-01:** completo en el entorno de desarrollo, con los tres canales probados con
cuentas reales y la regla RN-167 (solo el proveedor del correo). Google sigue «en pruebas» en
su consola: solo entran los correos de la lista de usuarios de prueba, hasta que se publique.

**Pendientes de higiene, no urgentes:**
- **Regenerar los dos secretos** (Google y Microsoft) y reemplazarlos en `bloky-api.env`:
  durante el registro pasaron por el chat de la sesión de IA. Un minuto en cada consola.
- Borrar en Cloudflare el túnel que se creó por error (no es `idiky-dev`), si aún existe.
- El secreto de Microsoft vence en septiembre de 2028: anotado en T-76.

### 2026-09-21 · BLOKY Dev · Sesión de IA (Claude) con el responsable de integración · Entrar con Google funciona; solo se ofrece el proveedor del correo (RN-167)

**Qué pasó:** con el dominio y HTTPS listos, Daniel registró la aplicación en Google Cloud
siguiendo `infra/bloky/credenciales-google-microsoft.md` (proyecto `IDIKY`, pantalla de
consentimiento externa «en pruebas», cliente web con los dos retornos). Las credenciales se
cargaron en `bloky-api.env` del servidor (copia previa `bloky-api.env.antes-google`), se reinició
el pod y la puerta ofreció «Entrar con Google». Con su Gmail como correo de la persona de
prueba en BOB y como usuario de prueba en Google, **entró a BLOKY con Google** desde
`https://bloky-dev.idiky.com`. Primera sesión real por un proveedor externo.

**Regla nueva, RN-167** (pedida por Daniel al ver la pantalla): a la persona se le ofrece
**solo el proveedor de su correo**: Gmail → Google; Hotmail, Outlook, Live o MSN → Microsoft;
otro dominio → solo SMS. Antes, con las dos aplicaciones configuradas, todo el mundo habría
visto los dos botones. `proveedorDelCorreo` en `reglas.ts`, documentada en `docs/05`, dos
pruebas nuevas en `pruebas/humo.ts` (catorce en total, todas pasan).

**Qué sigue:** registrar la aplicación de Microsoft (paso E de la guía) y cargar sus valores;
poner un Hotmail u Outlook en una persona de prueba para verlo. Yahoo es posible (OpenID
Connect) y queda para cuando haya una persona real con Yahoo. Un dominio de empresa no se
sabe si es de Google Workspace o de Microsoft 365 mirándolo: si aparece el caso, se puede
deducir del registro MX.

### 2026-09-21 · Integración · Sesión de IA (Claude) con el responsable de integración · BLOKY Dev ya tiene HTTPS: `https://bloky-dev.idiky.com` (T-76, ADR-0014)

**Qué se hizo, en el orden en que pasó**

1. **DNS de idiky.com a Cloudflare** (Daniel, guiado paso a paso). Antes de mover: el dominio
   solo tenía la `A` de la web (`20.83.154.178`), sin correo ni `TXT`, así que el riesgo era
   mínimo. En Cloudflare quedaron `idiky.com` y `www` en «DNS only» (la web sigue directa) y
   se quitó el `CNAME _domainconnect` de GoDaddy. Servidores de nombres: `dale` y `olga`
   `.ns.cloudflare.com`. Propagó en minutos; Cloudflare lo marcó «Active» en menos de una hora.
2. **Túnel `idiky-dev`** creado en Zero Trust (Daniel). El token se guardó en el servidor con
   `infra/tunel/secretos.sh` (corregido: el script se copia primero y el token va por la
   entrada estándar; con `sh -s < script` se pisaban). Se probó la red antes de desplegar:
   `10.0.2.2` solo llega al servidor con `allow_host_loopback=true`; la IP privada de la VM
   llega con cualquier red. `levantar_tunel` quedó con esa opción.
3. **Desplegado** con `infra/desplegar.sh origin/main tunel`: `idiky-tunel` «Healthy» en el
   panel, cuatro conexiones con Cloudflare, `/ready` en `127.0.0.1:8084`. LangFlow igual
   antes y después.
4. **Ruta** `bloky-dev.idiky.com` → `http://10.0.2.2:8083` (Daniel, en el panel). Comprobado
   desde fuera: `/salud` 200, `/api/salud` 200, `/` 401 (la clave del entorno sigue),
   certificado válido de Cloudflare.
5. **`BLOKY_URL_PUBLICA=https://bloky-dev.idiky.com`** en `bloky-api.env` (copia previa en
   `bloky-api.env.antes-tunel`) y reinicio del pod. Desde ahora la cookie de sesión es
   `Secure`: **el ingreso solo funciona por el nombre**, no por `http://20.55.251.120:8083`
   (esa dirección sigue sirviendo la página, pero la sesión no se guarda).

6. **BOB también por nombre:** ruta `bob-dev.idiky.com` → `http://10.0.2.2:8082` en el mismo
   túnel (Daniel). Sin tocar el servidor: Strapi no tiene grabada su dirección y el nginx del pod
   pasa el `Host`. Comprobado: `/admin` 200 con sus recursos relativos, `/_health` 204, la API
   sin token 403. BLOKY sigue hablando con BOB por dentro (`10.0.0.4:8082`).

**Qué sigue:** registrar las aplicaciones de Google y Microsoft
(`infra/bloky/credenciales-google-microsoft.md`), cargar los cuatro valores en `bloky-api.env`,
reiniciar el pod y probar los tres canales. La PWA y la contable pueden tener nombre igual,
con una ruta más cada una, cuando Mary y Jeimy lo pidan.

### 2026-09-21 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · Camino a Google y Microsoft: HTTPS con túnel de Cloudflare (T-76, ADR-0014)

**Qué pasó:** al probar el ingreso a BLOKY en el servidor con los datos de prueba, la puerta solo
ofrece «Código por SMS». El responsable de integración quiere que la persona pueda entrar también
con su cuenta de Gmail o de Hotmail/Outlook (no un código al correo). Ese ingreso **ya está
construido** (CU-B-01, ADR-0008) y se enciende solo con las credenciales de las dos aplicaciones;
lo que lo tiene apagado es que Google y Microsoft **exigen `https://`** para devolver a la
persona, y BLOKY Dev vive en `http://20.55.251.120:8083`.

**Restricciones:** los puertos 80 y 443 son de LangFlow; no se puede configurar nada dentro de
Azure (la suscripción no es del equipo); sí se puede configurar `idiky.com`, que está en GoDaddy
apuntando a otra máquina (la página web).

**Qué se decidió y se dejó listo** ([ADR-0014](./adr/0014-https-para-bloky-dev-con-tunel-de-cloudflare.md)):

- **Un túnel de Cloudflare** como servicio nuevo del entorno, `infra/tunel/` (`cloudflared`
  con versión fija, sin puertos hacia internet, token en `~/.config/idiky/secretos/tunel.env`).
  Publica BLOKY Dev en **`https://bloky-dev.idiky.com`** sin abrir puertos, sin Azure y sin
  depender de la IP. Registrado en `levantar.sh` y `desplegar.sh` (`infra/desplegar.sh
  origin/main tunel`, solo el responsable de integración); su salud es `/ready` en
  `127.0.0.1:8084`. **Todavía no está desplegado**: falta el token.
- **La guía para registrar las aplicaciones** en Google Cloud y Microsoft Entra:
  `infra/bloky/credenciales-google-microsoft.md`. Microsoft se registra para «cualquier
  organización y cuentas personales», que es lo que deja entrar a Hotmail y Outlook.com.

**Qué sigue, y quién:**

1. Daniel: crear la cuenta de Cloudflare, agregar `idiky.com`, **revisar que queden la web y el
   correo (MX, TXT)** y cambiar los servidores de nombres en GoDaddy.
2. Daniel: cuando Cloudflare diga «activo», crear el túnel `idiky-dev` (Zero Trust → Networks →
   Tunnels), agregar el nombre público `bloky-dev.idiky.com` → HTTP `10.0.2.2:8083`, y pasar el
   token por canal privado.
3. Daniel: registrar las aplicaciones con la guía y pasar los cuatro valores por canal privado.
   Con ellos se prueba el flujo completo **en local** (`http://localhost:5173`) sin esperar el
   dominio.
4. Integración: `secretos.sh` del túnel, desplegar `tunel`, poner `BLOKY_URL_PUBLICA=https://bloky-dev.idiky.com`
   y las credenciales en `bloky-api.env`, redesplegar `bloky`, probar los tres canales.

### 2026-09-21 · BLOKY Dev · Sesión de IA (Claude) a pedido del responsable de integración · La puerta se adapta al aparato (CU-B-01, CU-R-26)

**Por qué:** al probar el ingreso en el servidor, la puerta era una tarjeta centrada sobre el
degradado, igual en todos los tamaños: en el computador quedaba pequeña y con mucho vacío, y no
decía qué es BLOKY ni en qué paso va la persona. El responsable de integración pidió una puerta
«súper bien diseñada para todos los dispositivos», manteniendo los colores.

**Qué se hizo** (`apps/bloky/`, sin dependencias nuevas, solo CSS y los tokens de ALICE):

- **Una sola puerta que cambia de forma** (`features/acceso/Puerta.tsx` + `estilos/base.css`):
  en el **celular**, la marca compacta arriba y el formulario como hoja blanca pegada al borde
  de abajo, con zonas seguras; en la **tableta** (desde 700 px), tarjeta centrada; en el
  **computador** (desde 960 px), dos paneles: la marca con una frase de valor y las siluetas a
  la izquierda, el formulario sobre blanco a la derecha.
- **Los tres pasos** (Documento · Cómo entras · Código) arriba del formulario, con el activo en
  fucsia y los hechos en azul.
- **Tamaño de la letra** (CU-R-26) en la puerta, como en ALICE: `estado/preferencias.ts`,
  `componentes/ControlTamanoTexto.tsx` y `componentes/SiluetaTorres.tsx` se copiaron del demo
  (ADR-0013). Misma clave de almacenamiento: quien escogió la letra en ALICE la encuentra igual.
- Comprobado con capturas a 390, 768 y 1440 px. `npm run build` pasa.

**Qué sigue:** desplegar `bloky` desde `main` cuando se integre; probar en un teléfono real el
comportamiento con el teclado abierto; y, en el interior, el control de letra en el perfil.

### 2026-09-21 · BLOKY Dev desplegado y probado · Sesión de IA (Claude) a pedido del responsable de integración · T-75 cerrada

**Qué se hizo:** se probó el ingreso a BLOKY (CU-B-01) en el servidor de desarrollo, contra el
BOB real y con las tres copropiedades de prueba sembradas esa misma tarde. Commit desplegado:
`dfc061e` (`/revision.txt`); el `205919c` que vino después solo toca documentación. El pod
`idiky-bloky` tiene sus tres contenedores arriba y `/api/salud` dice `ok`, entorno `produccion`,
canal `sms`. El 8083 responde desde afuera (Azure ya lo deja pasar).

**Qué respondió cada prueba** (por la API del pod, desde el contenedor de nginx):

| Prueba | Esperado | Respondió |
|---|---|---|
| Identificar CC 1000000001 (Olga Lucía Henao) | 200, rol `administrador`, canal `sms` con pista | 200 · «Conjunto Residencial Altos del Bosque» · `administrador` · pista `••• 0001` ✅ |
| Identificar CE 1000000004 (Sandra Milena Ortiz) | 200, rol `delegado` | 200 · «Edificio Torres del Parque» · `delegado` · pista `••• 0004` ✅ |
| Identificar CC 1000000005 (copropiedad suspendida, RN-162) | 403 `sin_acceso` | 403 `sin_acceso` ✅ |
| Identificar CC 999 (no existe) | 404 `no_registrado` | 404 `no_registrado` ✅ |
| Enviar código por SMS a CC 1000000001 | Falla: el celular es ficticio y el entorno es `produccion` | 500 `interno`; en el registro, «Twilio Verify respondio 403 al enviar el codigo». **Esperado**, no se insistió |
| `GET /api/sesion` sin cookie | 401 | 401 `sin_sesion` ✅ |
| nginx sin la clave del entorno: `/`, `/ingreso`, `/api/acceso/identificar` | 401 | 401 en los tres ✅ (la puerta del entorno sigue puesta; `/salud`, `/revision.txt` y `/api/salud` pasan sin clave, como está previsto) |

El tramo que en el servidor no se puede recorrer con un celular inventado —código correcto,
cookie `bloky_sesion` httpOnly, `GET /api/sesion` con cookie, `POST /api/salir` y el bloqueo
al quinto error (RN-166)— se recorrió en la Mac con `npm run probar` sobre el mismo commit,
contra un BOB simulado: **todo pasó**. `verificar-vecino.sh` después de las pruebas: LangFlow
sigue igual.

**Lo que no se hizo:** las pruebas por nginx **con** la clave del entorno. La clave no está en
claro en ningún sitio (solo su hash en `htpasswd`, README de infra §6), así que se probó la API
por dentro del pod y, por fuera, solo que nginx la exige. El recorrido en el navegador
(`/ingreso`) queda para cuando alguien con la clave lo abra.

**Qué sigue:**
- **Regenerar el token «bloky-api» en BOB** (Configuración → API Tokens): el actual se compartió
  por chat. Al cambiarlo, actualizar `BOB_API_TOKEN` en `~/.config/idiky/secretos/bloky-api.env`
  del servidor y redesplegar solo `bloky` (`infra/desplegar.sh origin/main bloky`).
- Para recibir el SMS de verdad, volver a correr `sembrar-pruebas.mjs` con las variables
  `PRUEBA_*` y un celular real (los datos reales quedan solo en BOB).
- Sugerencia menor para la API: cuando Twilio rechaza el envío, el registro guarda solo el
  código HTTP; guardar también el cuerpo de la respuesta ahorraría un viaje al panel de Twilio.
- Google y Microsoft siguen a la espera de credenciales y HTTPS (ADR-0008).

### 2026-09-21 · Datos de prueba en BOB · Sesión de IA (Claude) a pedido del responsable de integración · Tres copropiedades sembradas

**Qué se hizo:** se corrió `apps/gestion/scripts/sembrar-pruebas.mjs` (T-75, commit `5d41eca`)
dentro del contenedor `idiky-gestion-strapi` del servidor de desarrollo, contra el PostgreSQL de
BOB. Se eligió la opción de **datos ficticios**: la Administradora de la copropiedad activa es
una persona inventada, con un celular que no existe, así que ningún SMS sale de verdad. Todo se
creó a la primera (exit 0); el contenedor se mantuvo en ~190 MB de los 1,5 GB de tope.

**Qué quedó en BOB** (verificado por la API con el token de solo lectura y visible en
`/admin` → Content Manager → Copropiedad):

| Copropiedad | Estado | Perfiles raíz vigentes |
|---|---|---|
| Conjunto Residencial Altos del Bosque (Bogotá) | activa | Administradora Olga Lucía Henao (CC 1000000001) · Delegada María Camila Restrepo (CC 1000000002) |
| Edificio Torres del Parque (Medellín, con consejo) | en_implementacion | Administrador Jorge Enrique Valencia (CC 1000000003, empresa Administra Bien SAS) · Delegada Sandra Milena Ortiz (CE 1000000004) |
| Conjunto Mirador de la Sabana (Chía) | suspendida | Administrador Andrés Felipe Gómez (CC 1000000005) |

Además: cinco personas, el plan «Básico por unidad» y una contratación vigente de Altos del
Bosque. Los NIT, documentos y celulares son inventados (rangos 1000000001-5 / 3000000001-5).

**Para probar el ingreso a BLOKY (CU-B-01):** CC 1000000001 y CE 1000000004 deben entrar;
CC 1000000005 no debe entrar (copropiedad suspendida, RN-162). El código por SMS se ve en el
registro de la API mientras el entorno lo simule.

**Qué sigue:** el script es idempotente; si hace falta cambiar la Administradora de Altos del
Bosque por una persona real (para recibir el SMS), se vuelve a correr con las variables
`PRUEBA_*` y los datos reales quedan solo en BOB, nunca en el repositorio.

### 2026-09-21 · Incidente: BOB caído · Sesión de IA (Claude) a pedido del responsable de integración · No estaba caído

**Síntoma reportado:** Firefox decía «No se puede conectar» en `http://20.55.251.120:8082/admin`,
con la regla `Dev` del grupo de seguridad de Azure ya abierta para 8080-8083.

**Qué se revisó, como `idiky` y sin sudo:** el servidor lleva 59 días encendido (no se reinició),
tiene 4,9 GB libres y 12 GB de memoria disponible, `Linger=yes`. Las siete unidades de Idiky están
activas desde el 2026-09-10 con **cero reinicios**; `podman pod ps` muestra el pod `idiky-gestion`
corriendo con sus tres contenedores; en el servidor `/salud` responde 200 en 8080, 8081 y 8082 y
`/_health` de Strapi 204; `/revision.txt` dice `d6e05f2`, el último despliegue registrado. El
proxy de BOB tiene tráfico de internet en todas las horas del día (rastreadores incluidos) y
ningún error de nginx. Desde la Mac del responsable, `/admin` en el 8082 da **200**, doce
conexiones en paralelo dan 200, y el proxy registra esa misma IP pública llegando bien.

**Causa raíz:** no hubo caída de BOB ni del servidor. Lo que Firefox vio fue algo del lado del
cliente o del camino: lo más probable es que la prueba se hiciera **antes de que la regla `Dev`
terminara de aplicarse** (Azure tarda entre segundos y unos minutos en propagar un cambio del
grupo de seguridad) o desde una red que bloquea puertos altos.

**Qué se hizo:** nada en el servidor. No se reinició el pod porque estaba sano y la evidencia no
lo justificaba. `verificar-vecino.sh` antes y después: LangFlow sigue igual.

**Qué queda:** si a Daniel le vuelve a fallar, probar en una ventana privada de Firefox y, si
persiste, comparar con `curl -sI http://20.55.251.120:8082/admin` desde la misma máquina y red.
Dato aparte: en el 8083 no hay nada escuchando todavía (BLOKY Dev no se ha desplegado); la regla
ya lo permite.

### 2026-09-10 · Sesión de IA (Claude), a pedido de Jeimy · Lista para desplegar

**Qué se hizo**

Documentar la contable para que alguien que no la escribió pueda **publicarla en el servidor
de desarrollo** sin preguntar nada: [`14-despliegue-de-la-contable.md`](./14-despliegue-de-la-contable.md).

Lo que quedó escrito, y por qué cada cosa:

| Tema | Lo que hay que saber |
|---|---|
| Qué se publica | La carpeta `apps/contable/` **tal cual**. No hay construcción, y agregársela "ya que estamos publicando" rompe la única condición que la hace utilizable ([ADR-0010](./adr/0010-stack-aplicacion-contable.md)) |
| Qué necesita el servidor | Servir archivos estáticos y mandar `Cache-Control: no-cache`. Nada más: no necesita reescritura de rutas ni CORS |
| **La caché** | Los archivos no llevan hash en el nombre. Sin `no-cache`, después de desplegar la aplicación **abre, se ve bien y se comporta como la versión anterior** — un síntoma peor que un error |
| Los datos | `localStorage`, clave `idiky.contable.bd`: cada quien tiene los suyos, desplegar no los toca, y lo hecho con doble clic no aparece al entrar por HTTP (son orígenes distintos) |
| La semilla | Si cambia de forma, **subir `VERSION_ESQUEMA`** en `js/datos.js`, en el mismo commit: así cada navegador siembra de nuevo solo |
| Qué revisar después | Seis puntos de cinco minutos. El que importa: estado de situación financiera con **descuadre 0** — si no lo está, algún `js/` no llegó o llegó viejo, y la consola dice cuál |

**Un arreglo de despliegue.** Al servir la aplicación por HTTP, cada visita dejaba un `404`
de `favicon.ico` en el registro del servidor: el navegador lo pide solo cuando la página no
declara icono. Ahora `index.html` trae el icono **incrustado como SVG**, con los colores de
marca: no es una petición más, y el registro queda limpio.

**Verificación** — las ocho suites de Chromium siguen pasando. Además, servida bajo una
subruta (`/idiky/contable/`) en un servidor HTTP de verdad: carga, concilia un abono, emite
el recibo, los estados cuadran y **no pide ni un archivo que no exista**.

**Lo que apareció al revisar las ramas**

- La rama de Mary ya estaba **integrada en `main`** por completo.
- **`infra/` no está en `main`**: vive en la rama de infraestructura
  (`claude/infra-podman-1wkn5z`), junto con ADR-0011 (entorno en contenedores) y ADR-0012
  (BOB, el back office con Strapi). Ahí ya está previsto el contenedor de la contable, con su
  `nginx.conf` y el `no-cache` puesto, y el script `infra/desplegar.sh` que publica un commit.
- Por eso, al cerrar esta sesión, `main` tiene la contable al día pero **todavía no tiene con
  qué desplegarla**. Falta integrar la rama de infraestructura (T-35).

**La numeración, después de integrar.** Esta rama traía la numeración anterior de la contable
y adopta la de `main`: **RN-26…RN-42 son RN-75…RN-91**, **T-10…T-22 son T-20…T-32**,
CU-R-18 es CU-R-30, CU-A-18 es CU-A-27 y **ADR-0006 es ADR-0010**. Las tareas nuevas de esta
sesión entran en el rango libre: **T-40** (menú de tres entradas) y **T-41** (guía de
despliegue). Integrar la infraestructura y desplegar ya tenía número: es **T-35**.

**Qué sigue**

1. Integrar la rama de infraestructura en `main` y desplegar (T-35).
2. Declarar y pagar a la DIAN las retenciones acumuladas en `2365` y `2368` (T-31).
3. Crear y editar tipos de comprobante desde la pantalla (T-29).

### 2026-09-10 · Sesión de IA (Claude), a pedido de Jeimy · Un solo módulo de Contabilidad

**Qué se hizo**

El menú pasó de **ocho entradas a tres**: Cartera · Contabilidad · Reportes.

Cada documento tenía su propia ventana —recaudos, recibos de caja, gastos, pagos, ajustes,
plan de cuentas— y el administrador tenía que saber en cuál estaba lo que buscaba. Ahora se
agrupan por **lo que uno hace**, no por el tipo de documento:

| Sección de Contabilidad | Qué reúne |
|---|---|
| **Recaudos** | Los abonos por conciliar arriba y el libro de recibos abajo, **en la misma página**. Conciliar un abono y revisar su recibo es un trabajo, no dos ventanas. |
| **Pagos** | El ciclo completo de la plata que sale: gastos causados → cuentas por pagar → comprobantes de egreso → proveedores. |
| **Ajustes** | Igual que antes. |
| **Plan de cuentas** | Igual que antes. |

Cartera y Reportes se quedaron fuera a propósito: son de **consultar**, no de registrar, y
son lo que más se abre. Meterlas dentro las habría enterrado un nivel.

**Un detalle que apareció al juntar:** en la sección de Pagos convivían una pestaña "Por
pagar" y un filtro "Por pagar" de la lista de gastos, en la misma pantalla. La pestaña se
renombró a **"Cuentas por pagar"**. También se quitó la fila de indicadores del libro de
recibos, que repetía lo que ya dice la de arriba en la página combinada.

**Verificación** — ocho suites en Chromium, todas pasan. La nueva comprueba que el menú
quede en tres entradas, que Contabilidad agrupe las cuatro secciones, que en Recaudos se
pueda conciliar un abono y ver su recibo aparecer en el libro de abajo sin cambiar de
ventana, que en Pagos se registre un gasto y quede en cuentas por pagar, y que los enlaces
que cruzan de un módulo a otro abran la sección correcta. Los estados siguen cuadrando.

**Nota técnica:** `vista-contabilidad.js` no pinta nada por su cuenta — lleva la sección
activa y le pasa el contenedor a la vista que corresponde. Cada pantalla sigue viviendo en su
propio archivo, así que esto fue una reorganización del menú, no una reescritura.

**Qué sigue**

1. Declarar y pagar a la DIAN las retenciones acumuladas en `2365` y `2368` (T-31).
2. Crear y editar tipos de comprobante desde la pantalla (T-29).
3. Abono parcial a un gasto: hoy o se paga completo o no se paga.
### 2026-09-10 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · Cada quien despliega lo suyo desde main (T-35)

**El pedido:** *«documenta todo para que tanto Mary como Yei puedan desde sus espacios de trabajo
pedir cargar lo que llevan en main y desplegar directamente en el servidor»*. Con una precisión
que ordena todo: *«lo que Yei y Mary están haciendo son mockups; no serán los espacios de
desarrollo, estos no están creados todavía»*.

**Antes de documentar hubo que arreglar el despliegue**, porque no era seguro que cada una lo
usara sola:

- **`desplegar.sh` publicaba los tres servicios a la vez.** Mary, al publicar su maqueta, habría
  reconstruido BOB con lo que tuviera su rama.
- **Y eso podía borrar datos.** Se verificó en el código de Strapi: su comparación de esquemas
  **elimina las tablas y columnas** que el código con el que arranca no tiene. Desplegar BOB desde
  una rama sin sus tipos de contenido se habría llevado copropiedades, personas y contratos.
- **Dos despliegues simultáneos** pisaban la misma carpeta del servidor.

**Cómo quedó:**

| | |
|---|---|
| **Por servicio** | `infra/desplegar.sh <rama> <pwa\|contable\|gestion\|todo>`: los servicios que no se nombran no se tocan |
| **BOB solo desde `main`** | Se niega a publicar `gestion` desde un commit que no esté en `origin/main`; forzarlo exige `IDIKY_GESTION_FUERA_DE_MAIN=si` |
| **Respaldo antes de recrear BOB** | Si el respaldo falla, no se toca el pod. Los previos al despliegue se guardan aparte (5) de los diarios (7) |
| **Un despliegue a la vez** | `flock` en el servidor: el segundo se detiene sin tocar nada |
| **Registro** | `~/despliegues/registro.tsv`: fecha, persona, rama, commit, servicios y resultado. Se guardan las últimas 3 copias |
| **Acceso** | `autorizar-llave.sh` agrega la llave **pública** de una persona, sin sudo y sin repetirla |

**Probado en el servidor, una cosa por vez:** los tres rechazos (sin servicio, servicio
desconocido, BOB fuera de `main`); publicar solo `pwa`, con la contable y BOB conservando su
revisión y **el pod de BOB sin reiniciarse**; un segundo despliegue frenado por el candado; BOB con
el permiso explícito, con **respaldo previo de 44 KB** y los datos intactos; y una llave de prueba
que se autorizó, entró, se quitó y dejó de entrar. LangFlow, igual a la foto base al final.

**La guía**, [`infra/guia-de-despliegue.md`](../infra/guia-de-despliegue.md), está escrita para
que Mary y Jeimy —o su IA— la sigan paso a paso: quién despliega qué, la llave SSH de la primera
vez, la foto de LangFlow antes y después, qué hacer con cada mensaje de error, qué no se hace, y la
frase para pedírselo a Claude Code. `CLAUDE.md` le recuerda a cualquier IA las tres reglas: solo el
servicio de quien lo pide, solo desde `main`, y LangFlow antes y después.

**Lo que se dejó escrito para no confundirse:** `pwa` y `contable` son **maquetas**. **BLOKY y
ALICE todavía no tienen espacio de desarrollo**; cuando se creen, tendrán su propio servicio,
puerto y responsable.

**Qué falta para que Mary y Jeimy desplieguen:**

1. **Integrar esta rama a `main`.** Hoy `infra/`, BOB y la guía viven en
   `claude/infra-podman-1wkn5z`, que se integra sin conflictos. Sin eso, desde `main` no hay qué
   desplegar.
2. **Sus llaves públicas**, autorizadas con `autorizar-llave.sh`.
3. **La dirección del servidor y la clave del entorno**, por un canal privado.
4. **Jeimy puede no tener `git` ni `ssh`** (ADR-0010): mientras no exista el despliegue automático,
   el responsable de integración despliega por ella.

---

### 2026-09-10 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · BOB ya crea copropiedades, perfiles raíz, planes y contratos (T-37, T-39)

**El pedido:** *«generemos los ajustes ahora en BOB para que podamos ver un poco cómo se crean
estos perfiles, la creación de los planes, etc., lo que pertenece a BOB»*.

**Qué quedó en BOB.** Ocho tipos de contenido —tipo de bien, plan, servicio adicional,
copropiedad, persona, asignación, contratación y solicitud— y dos componentes, ubicación y bien
por tipo. Todo sale de [`13-bob-copropiedades-y-contratos.md`](./13-bob-copropiedades-y-contratos.md)
y el detalle está en `apps/gestion/README.md`.

**Las reglas viven en el servidor**, en un middleware del Document Service, no en los
formularios. Se cumplen igual si el registro llega por el panel, por la API o por otro código:

- **El dígito de verificación del NIT** se comprueba con el algoritmo de la DIAN.
- **Las unidades que se cobran se calculan** del resumen de bienes: parqueaderos, depósitos y
  bodegas no suman.
- **Un solo Administrador y un solo Delegado vigentes por copropiedad**, que no pueden ser la misma
  persona. El soporte del Delegado depende del check de consejo, y solo el Administrador puede
  ser una empresa.
- **Lo firmado se copia al contratar y no se edita**: subir la tarifa del plan no cambia una
  contratación. Se calculan el total, el prorrateo con meses de 30 días y la fecha de fin.
- **El cambio de Delegado solo entra por `operaciones@idiky.com`.**
- **Nada se borra.**

**Cómo se probó antes de tocar el servidor.** Strapi se levantó en local sobre una base SQLite
desechable, con `better-sqlite3` instalado sin guardarlo en el proyecto, y un script recorrió las
reglas: **52 de 52 comprobaciones**, cada una aceptando lo válido y rechazando lo inválido con su
mensaje. El script quedó en `apps/gestion/scripts/probar-bob.mjs` para repetirlo al cambiar una
regla. La prueba encontró un error de tipos antes del despliegue, no después.

**Verificado en el servidor:** Strapi respondió en 5 s; están las diez tablas nuevas; los nueve
tipos de bien quedaron sembrados (se cobran apartamento, casa, local, oficina y consultorio); las
etiquetas en español y las columnas quedaron guardadas en el panel; la API pública de los tipos
nuevos responde 403; y LangFlow sigue igual a la foto base.

**Decisiones de implementación que quedaron escritas en docs/13 §8:** los 12 meses cuentan desde
el día del contrato; el prorrateo usa la convención comercial (el 1 es mes completo y el 31 cuenta
como 30); una contratación solo edita su estado, sus notas y el contrato firmado; y el lote quedó
sin cobro mientras se decide.

**Las etiquetas del panel están en código** (`src/bob/panel.ts`) y se aplican en cada arranque:
lo que se cambie desde el panel vuelve a lo que dice el código.

**Qué sigue:** que el equipo cree en BOB una copropiedad de prueba con sus dos perfiles raíz, un
plan y una contratación, y diga qué sobra o falta; resolver lo abierto de docs/13 §7 (los dos
choques con reglas existentes, IVA, renovación, bordes del prorrateo); y el módulo de auditoría
(T-38).

---

### 2026-09-10 · Integración · Sesión de IA (Claude) con el responsable de integración · BOB, BLOKY y ALICE, y lo que BOB tiene que saber de una copropiedad

**Los nombres.** Al hablar de «el administrador de IDIKY» y «el administrador de propiedades»
la conversación se enredó: eran dos sistemas con casi el mismo nombre, y llegó a parecer que
Strapi usaría Twilio. El responsable propuso bautizarlos, y quedaron así:

| | Qué es | Quién entra y cómo |
|---|---|---|
| **BOB** | El *back office* de IDIKY (Strapi, `apps/gestion`) | El equipo de IDIKY, con el login de Strapi. **No usa Twilio** |
| **BLOKY** | El sistema de las copropiedades (por construir; backend en ADR-0008) | Administrador, Delegado y los perfiles que ellos creen: **un código por SMS o por correo, o Google o Microsoft** |
| **ALICE** | La app del propietario y residente (hoy, el demo de `apps/pwa`) | Propietarios y residentes |

Se descartó «NIDO» para BLOKY (el responsable quería algo que aludiera a las unidades) y
«BLOCK» tal cual, porque en programación es una palabra corriente y confunde las búsquedas.
**BLOKY** sale de «bloque» y de la terminación de IDIKY. La página web será **IDIKY**, y todo
se presenta como aplicaciones de IDIKY.

**El panel de Strapi pasó a llamarse BOB**: la pestaña dice «BOB», el menú «BOB · IDIKY» y el
login «BOB · ingresa con tu cuenta» (antes, «IDIKY Gestión» y «Sistema de gestión»). Se
publicará en **`bob.idiky.com`**; en palabras del responsable, *«funcionalmente el usuario ya lo
entenderá»*. El dominio y HTTPS siguen pendientes (T-35).

**Lo que se decidió sobre cómo entra una copropiedad a BOB** (refinamiento en curso):

- **Planes**: nombre, condiciones y modalidad **por unidad** o **valor fijo**. **Servicios
  adicionales** (asesoría financiera, legal…) con valor mensual y **12 meses** de duración. El
  precio **se copia al contratar**, como en el resto del proyecto (RN-37, RN-85).
- **Se cobra solo por unidades residenciales o comerciales.** Parqueaderos, depósitos y zonas
  comunes no cuentan, siguiendo el criterio de la Ley 675 (art. 53).
- **BOB crea solo dos perfiles por copropiedad: el Administrador y el Delegado.** «Delegado»
  porque la Ley 675 **no crea la figura de presidente del consejo**, y el consejo solo es
  obligatorio en comerciales y mixtas de más de 30 bienes privados: la copropiedad lleva un check
  «tiene consejo de administración», y con él el Delegado es el presidente del consejo; sin él,
  lo nombra la asamblea (verificado en la norma).
- **El Delegado puede pedir desde BLOKY el retiro o bloqueo del Administrador**, pero **el nuevo
  lo crea IDIKY en BOB**. Al construir esa solicitud debe cumplir la ley: el administrador lo
  remueve la asamblea, o el consejo si existe (art. 50), así que va con el acta.
- **Un administrador puede tener varias copropiedades**, y en pocos casos ser además propietario
  o residente: la persona existe una vez y tiene asignaciones por copropiedad.
- **BOB guarda la ficha y el resumen** (cuántos bienes de cada tipo, para cotizar y cobrar);
  **el árbol completo hasta la unidad nace en la implementación y es de BLOKY**.
- **Ubicación**: dirección, geolocalización, **DIVIPOLA de 8 dígitos** (departamento, municipio,
  centro poblado), estrato (1 a 6, solo uso residencial) y fotos.
- **Jerarquía propuesta**: agrupaciones de cualquier profundidad (etapa, torre, bloque, manzana,
  piso…) con tipos que son datos, y bienes con su **naturaleza**: un parqueadero puede ser bien
  privado con coeficiente o bien común de uso exclusivo sin él (art. 22).
- **Ingreso a BLOKY**: **un solo código por intento**, por el canal que la persona elija, para
  no pagar dos envíos. Las credenciales de Twilio Verify ya están en el servidor
  (`infra/servidor/cargar-integraciones.sh`) y **un SMS de prueba salió desde allá**; todavía
  no las usa ningún servicio.

**Y en la misma sesión se respondieron las cinco preguntas que quedaban**, y todo quedó reunido
en [`13-bob-copropiedades-y-contratos.md`](./13-bob-copropiedades-y-contratos.md):

- **El cambio del Delegado se pide a `operaciones@idiky.com`**: como es el superusuario de
  BLOKY, no hay quién lo pida desde adentro.
- **Se cobra por las unidades del contrato.** Si el contrato fija un rango y el plan lo
  restringe, **BLOKY no deja cargar unidades facturables por encima del máximo**.
- **Todo plan dura 12 meses**, y el primer mes se **prorratea con meses de 30 días**.
- **El Administrador crea en BLOKY todos los perfiles internos**; el Delegado tiene lo mismo, más
  la solicitud de cambio o bloqueo del Administrador.
- **Oficinas y consultorios se cobran; bodegas, parqueaderos y zonas comunes no.**

**Dos de esas respuestas chocan con reglas que ya existen**, y quedaron como pendientes en vez de
darse por hechas: si «lo mismo que el Administrador» alcanza los actos que el repo reserva al
administrador (RN-49, el debido proceso de CU-A-23), y si «todos los perfiles internos» quita al
propietario el registro de las personas de su unidad, que Mary ya construyó (CU-R-27, RN-63).
Siguen abiertos también el IVA, la renovación y los bordes del prorrateo.

**Dos cuidados con Twilio:** el servicio de Verify se llama «OKMor» y así firma los SMS, así que
conviene uno llamado IDIKY; y el Auth Token pasó por la conversación al quedar en la plantilla,
así que conviene regenerarlo (o pasar a una API Key) y volver a subirlo.

---

### 2026-09-10 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · El panel de Strapi con la marca de IDIKY (T-37)

**El pedido:** con el puerto 8082 ya abierto y el superadministrador cambiado por sus datos, el
responsable pidió *«que este login parezca de IDIKY no de Strapi, lo mismo con el ícono tanto
de la página de inicio como de la pestaña del explorador»*, revisando los estilos de Mary. Al
ver el primer resultado agregó: *«poner el mismo fondo que usa Mary en la página de acceso de
la PWA»*.

**Qué quedó.** Todo sale de la identidad de Mary (`tokens.css`, `Logotipo.tsx`, la puerta de la
PWA); los productos no comparten código, así que se copió y se dejó dicho de dónde viene:

| | |
|---|---|
| **Pestaña** | El ícono de la PWA (`favicon.png`) y el título «IDIKY Gestión» en vez de «Strapi Admin» |
| **Login** | El logotipo (la casa con la puerta fucsia y «idiky»), «Bienvenido a IDIKY», «Ingresar»; el degradado y las torres de la puerta de la PWA, la tarjeta redondeada y el botón violeta en píldora |
| **Menú** | El ícono de la PWA como logo, y «IDIKY · Sistema de gestión» |
| **Todo el panel** | Los colores de Mary con sus papeles: azul en enlaces, foco y selección; violeta en el botón principal; los fondos y bordes de la PWA. Español por defecto, en tú, sin recorridos ni avisos de pago de Strapi |

**Lo que no se pudo igualar:** en la PWA el logotipo va en blanco **encima** de la tarjeta; en
Strapi va **dentro**, porque ese lugar lo decide su código y no los estilos.

**Verificado con Chrome sin ventana**, con perfil limpio: el título de la pestaña, los textos en
español, que el favicon servido es byte a byte el de IDIKY, y capturas del login antes y
después. LangFlow, sin cambios. **El celular no quedó verificado**: Chrome en macOS no deja
achicar la ventana por debajo de unos 500 px, y la captura sale cortada también sin los
estilos.

**Dos trampas, y las dos costaron un despliegue** (quedaron en `apps/gestion/README.md`):

- **El logotipo no se dibujaba.** Su comentario XML decía `--color-marca`, y un comentario XML no
  puede llevar dos guiones seguidos: el SVG era inválido. Se vio en una vista previa local antes
  de desplegar.
- **El fondo no aparecía, aunque el CSS estaba en la compilación.** Con `import './marca.css'`
  Strapi saca el CSS a una hoja aparte que su HTML nunca enlaza. Ahora se importa como texto
  (`?raw`) y el panel lo inyecta al arrancar.

**Hay que saberlo al subir de versión de Strapi:** logos, colores y textos son configuración
oficial; el título de la pestaña y el fondo del login se apoyan en la estructura de la página.
Si una versión nueva la cambia, el panel sigue funcionando pero el login vuelve a verse de
Strapi, y se revisa `src/admin/extensions/marca.css`.

**De paso se cerraron dos pendientes:** 8082 está en la regla `Dev` de Azure, y nginx registra
la IP pública real de quien llega, así que el límite de intentos de login de Strapi cuenta por
persona.

**Qué sigue:** el responsable del sistema y sus primeras entidades; el disco de datos y sacar
los respaldos del servidor antes de datos reales; el módulo de auditoría (T-38).

---

### 2026-09-10 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · El sistema de gestión, instalado (T-37)

**El pedido:** *«subamos el tope de idiky y realicemos la instalación en el contenedor de la
base de datos Postgres y los dos servicios»*.

**Qué quedó en el entorno**

- **Un pod, `idiky-gestion`**: nginx (el único con puerto, 8082), Strapi 5.53 sobre Node 24 y
  PostgreSQL 17, hablándose por `localhost`. PostgreSQL y Strapi **no tienen puerto en el
  servidor**.
- **El techo de `idiky` subió a 2 núcleos y 5 GB.**
- **`apps/gestion/`**, el proyecto Strapi en TypeScript, sin el plugin de Strapi Cloud. Apaga
  el registro abierto de usuarios en cada arranque y confía en la IP que le pasa nginx.
- **Secretos generados en el servidor**, fuera del repositorio; **respaldo diario** con
  `pg_dump`; y **un freno de disco**: `levantar.sh` no construye nada con menos de 3 GB libres.

**Lo que se comprobó, porque aquí nada se da por hecho**

| | |
|---|---|
| **LangFlow** | 200 en todas las muestras durante la construcción (2–4 ms); `verificar-vecino.sh` sin cambios después del despliegue y después del redespliegue |
| **Recursos** | `idiky` llegó a 4,6 GB construyendo, dentro de su techo; en reposo Strapi usa 137 MB y PostgreSQL 92 MB. Disco: de 6,2 a 4,9 GB libres |
| **Nadie se adelanta** | El superadministrador se creó antes de abrir el puerto, y un segundo registro de administrador se rechaza |
| **Por HTTP** | El login funciona: la cookie de sesión de Strapi no exige HTTPS |
| **Cerrado** | La API pública responde 403; el registro abierto está apagado en la base y nginx lo bloquea |
| **Persistencia** | Los datos sobreviven a reiniciar el pod (vuelve en 7 s) y a un redespliegue que lo recrea |
| **Respaldo** | Íntegro, con las 41 tablas y el administrador |

**Dos cosas que salieron distinto de lo escrito, y quedaron corregidas en ADR-0012**

- **La clave del entorno no va delante de Strapi.** Yo había escrito que protegería `/admin`, y
  era un error: el panel de Strapi manda su propio token en la cabecera `Authorization`, la
  misma de la clave. La puerta es el login de Strapi.
- **Se instaló sin el disco de datos de Azure**, que sigue sin agregarse. En su lugar, el freno
  de 3 GB. Antes de cargar datos reales, el disco propio sigue siendo necesario.

**Tres hallazgos que quedaron en «Trampas conocidas» (`infra/README.md` §10):** `du` dice que la
base pesa 4 KB porque `idiky` no puede leerla por fuera (`podman unshare du` dice 50 MB); con
`NODE_ENV=production`, `npm ci` omite TypeScript y la compilación falla; y los errores
`relation … does not exist` de PostgreSQL en el primer arranque son Strapi creando su esquema.

**La receta se actualizó con lo probado.** `infra/nuevo-servicio.md` §5 ya no dice «sin
probar» sobre pods, volúmenes, secretos, orden de arranque, servicios que no son nginx ni
tareas programadas: el sistema de gestión es el ejemplo a copiar.

**Qué sigue**

1. **Agregar 8082 a la regla `Dev` de Azure** y comprobar desde internet que Strapi ve la IP
   real de quien llega.
2. **El responsable del sistema y sus primeras entidades.** Se modelan en local y van a git.
3. **El disco de datos de Azure** y **sacar los respaldos del servidor**, antes de datos reales.
4. **El módulo de auditoría** (T-38).

---

### 2026-09-10 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · Un tercer producto: el sistema de gestión de IDIKY (ADR-0012)

**De dónde sale.** El responsable de integración planteó que, además del producto para las
copropiedades, **la empresa necesita gestionar su propio negocio**: *«un sistema general que
será quien desde la compañía IDIKI gestione el negocio; este no es para las propiedades»*. Y
aclaró que la PWA y la contable desplegadas hoy **son el demo**, que Mary y Jeimy siguen
trabajando; los servicios de desarrollo de verdad se irán creando a partir de aquí.

**La decisión: Strapi 5 con PostgreSQL 17**, en `apps/gestion/`. Él propuso Strapi y
PostgreSQL; antes de construir nada se comparó con **Directus**, que no conocía y que en lo
técnico encajaba mejor en varios puntos (tablas SQL normales, auditoría incluida, sin
compilar). **Se eligió Strapi por la licencia**: la de Directus cambió en mayo de 2026 y su uso
gratuito depende de un umbral que se revisa cada año; la de Strapi es MIT. En sus palabras:
*«si bien no trae la auditoría la podemos crear y se dejaría realizar este módulo; me gusta
mucho Directus pero el tema de la licencia me preocupa un poco»*.

**Lo que quedó escrito en [ADR-0012](./adr/0012-sistema-de-gestion-strapi.md):**

- **Qué es y qué no.** No es contabilidad ni facturación DIAN, y **no es el backend del
  producto** (ADR-0008 sigue pendiente). Se escribió explícito, porque un sistema con API y base
  de datos tiende a volverse el backend de todo por acumulación.
- **El modelo de datos se diseña en local y va a git.** El *Content-Type Builder* de Strapi solo
  funciona en modo desarrollo; algo modelado dentro del contenedor del servidor se perdería en
  el siguiente despliegue.
- **El diseño del módulo de auditoría (T-38), verificado contra la documentación de Strapi 5**:
  se engancha en el *Document Service* y no en los *lifecycle hooks*, que en v5 se disparan
  varias veces por operación. Queda escrito lo que no cubre —cambios directos a la base y, por
  ahora, GraphQL— y que sus registros no se editan ni se borran.
- **Cinco condiciones para el entorno de desarrollo**, porque es el primer servicio con datos:
  disco de datos propio en Azure, techo de `idiky` a 2 núcleos y 5 GB, *pod* con PostgreSQL sin
  puerto hacia afuera, la clave del entorno solo sobre `/admin` y datos ficticios.

**Identificadores:** ADR-0012, T-37 (el sistema) y T-38 (la auditoría), tomados después de
comprobar los máximos en la rama.

**Qué sigue** (T-37 está bloqueada por esto):

1. **Agregar el disco de datos en Azure** (32 GB).
2. **Autorizar el techo de `idiky` en 2 núcleos y 5 GB.**
3. **Definir quién es responsable del sistema de gestión y cuáles son las primeras entidades**
   (p. ej. copropiedades cliente, contratos, planes).

---

### 2026-09-10 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · Cómo crear otro servicio, escrito para quien venga después (T-35)

**El pedido:** *«documentemos como quedo todo en el repositorio indicando como esta configurado
el contenedor para que si requiero crear otro servicios la IA pueda leer esto y entender como
crear otro servicios»*.

**Qué se escribió**

| Archivo | Para qué |
|---|---|
| `infra/README.md` (reescrito) | **Cómo está armado**: del commit al contenedor, el camino de una petición, los techos de recursos, la unidad de systemd tal como quedó en el servidor, las imágenes, la clave, cómo operar, **lo que vive fuera de git** y las trampas que ya costaron tiempo |
| `infra/nuevo-servicio.md` (nuevo) | **La receta**: la lista previa, el contrato de un servicio (puerto 80, `/salud`, `/revision.txt`, clave, imágenes con versión fija), los puertos libres (8082–8099), cómo registrarlo en `levantar.sh`, cómo verificarlo y qué documentar |
| `infra/servidor/verificar-vecino.sh` (nuevo) | La verificación de LangFlow, que hasta hoy vivía fuera del repositorio |
| `CLAUDE.md` §4 y `docs/06-arquitectura.md` §7 | Los punteros para que un agente llegue a lo anterior |

**Dos decisiones que conviene conocer:**

- **La verificación de LangFlow pasó a ser un script del repositorio, no una lista de pasos.**
  Una lista se salta; un script que dice «sigue igual» o sale con error, no. Corre como `idiky`,
  sin `sudo`, y no lleva la IP ni el dominio del servidor. Se probó en los dos sentidos: la foto
  base de hoy **coincide con la de antes de instalar nada** (mismos PID, cero reinicios, mismos
  códigos), y contra una foto alterada **detecta el cambio y sale con error**.
- **Lo que no está resuelto quedó escrito como no resuelto.** Datos persistentes, contenedores
  que se hablan entre sí, servicios que no son nginx y secretos tienen cada uno un camino
  sugerido **marcado «sin probar»**, con la instrucción de que quien lo haga primero lo pruebe y
  quite la marca. Un agente que lee «así se hace» sobre algo que nunca se hizo lo da por hecho.

**El comando de la clave elegida se documentó probándolo.** Así se puso la clave actual. Se
corrió tal como quedó escrito, con la misma clave, y las dos apps siguieron respondiendo 401 sin
ella y 200 con ella.

**Qué sigue:** lo mismo de la entrada anterior. HTTPS y dominio, y el pipeline.

---

### 2026-09-10 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · El entorno de desarrollo, sin tocar al vecino (T-35, ADR-0011)

**De dónde salió.** El pedido fue preparar la infraestructura de desarrollo «según lo acordado
en la bitácora del 2026-09-10». **La bitácora no tenía ese acuerdo**: solo nombraba T-35 como
siguiente paso. La decisión se tomó en esta sesión, con el responsable de integración, y quedó
escrita en [ADR-0011](./adr/0011-entorno-de-desarrollo-en-contenedores.md) para que no vuelva a
pasar.

**La restricción que manda todo.** El único servidor disponible es una VM compartida donde
corre LangFlow, de otro proyecto, con servicios que lo consultan. En palabras del responsable:
*«hay que garantizar que langflow siga funcionando en los puertos y rutas que usa ya que hay
servicios que lo consultan»*.

**Qué se construyó**

| | |
|---|---|
| **Motor** | Podman 3.4 **sin root**, el de Ubuntu 22.04. Se descartaron Docker (daemon root que reescribe `iptables` en un servidor ajeno) y el LXD que ya estaba instalado (no deja una receta reproducible en el repositorio) |
| **Aislamiento** | Un usuario propio, `idiky`, que no puede leer los archivos de LangFlow. La red va en espacio de usuario: no toca `iptables` |
| **Contenedores** | `idiky-pwa` compila con `npm run build` y sirve con nginx. `idiky-contable` **copia la carpeta tal cual**, así que ADR-0010 queda intacto: sigue abriéndose con doble clic |
| **Publicación** | Primero solo en `127.0.0.1`, por túnel SSH. **Al final del día, abierto al equipo con clave** (ver abajo) |
| **Despliegue** | `infra/desplegar.sh` sube **un commit** con `git archive` y reconstruye en unos 30 s. `/revision.txt` dice qué está publicado |

**Cómo se comprobó que LangFlow no cambió.** No bastaba con decir que Idiky no toca nginx:

- **Se tomó una línea base antes de instalar nada**: estado y PID de los servicios, qué
  proceso escucha en cada puerto, y el código de respuesta de 12 rutas desde dentro del
  servidor —con el nombre del sitio— y 6 desde internet. Se repitió después de cada cambio y
  **salió idéntica todas las veces**.
- **Durante la primera construcción se midió `/health` cada 6 s**: 48 de 48 respuestas 200,
  entre 2 y 4 ms.
- **No se ejecutaron flujos reales** para probar, porque tendrían efectos. Se revisó el log de
  nginx.
- **Dos alarmas, con su explicación**, porque así hay que buscarlas la próxima vez: los
  `OPTIONS` sin `POST` eran del propio verificador (`curl`), y los seis errores 500 en la hora
  del cambio eran de un endpoint de LangFlow que **ya fallaba igual el 2 de septiembre**: el
  servicio externo que consulta tiene un certificado inválido.

**Lo que el paquete hizo por su cuenta, y se deshizo.** Ubuntu habilita solos la API de Podman
como root, el auto-update, el arranque de contenedores root y la API para todos los usuarios.
Idiky no usa nada de eso, así que `preparar-servidor.sh` lo apaga.

**La huella en el servidor:** 11 paquetes nuevos, sin actualizar ninguno de los existentes; el
usuario `idiky` con *linger*; unos 200 MB de disco. `iptables` no cambió: el ruleset de nft
solo cambió en los contadores del agente de Azure. Cómo deshacerlo todo está en
[`infra/README.md`](../infra/README.md).

**Lo que hay que saber a partir de ahora**

- **Todo lo de Idiky vive dentro del usuario `idiky`.** Quedó como regla en `CLAUDE.md` §6.
- **Abrirlo a la red no es cambiar un número.** Sobre `http://<ip>` el navegador apaga el
  *service worker* y la huella, que exigen contexto seguro. Hace falta HTTPS, y no por el nginx
  de LangFlow.
- **Sin backend no hace falta Compose.** Cuando ADR-0008 traiga una base de datos se revisa
  ADR-0011: el disco es escaso, y los datos nunca van en `/mnt`, que en Azure se borra al
  apagar la VM.
- **El reinicio del servidor no se probó**, porque tumbaría a LangFlow. Los servicios están
  habilitados con *linger* y deberían volver solos; la primera vez que el servidor se reinicie,
  hay que mirarlo.

**Y en la misma sesión, abierto al equipo con clave.** En Azure se agregó la regla `Dev`
(prioridad 340, TCP 8080 y 8081), y **tuvo que quedar abierta a cualquier origen**: Mary y
Jeimy no tienen IP fija. Con la red abierta, la protección tiene que estar en otro sitio, y se
puso **antes** de escuchar hacia afuera:

- **Una clave de acceso en los dos nginx** (`clave-acceso.sh`). Sin clave, todo responde 401
  salvo `/salud`, `/revision.txt` y el manifest. El responsable la aprobó: *«si me gusta lo de
  la clave para llegar al demo»*. **No es la autenticación de la app**, que sigue como dice
  ADR-0004: es la puerta del entorno. La clave no está en el repositorio.
- **Un techo de un núcleo y 3 GB para todo el usuario `idiky`**, puesto por systemd. Sin root,
  Podman no puede limitar la CPU, y el tráfico que llegue a 8080 y 8081 lo atienden procesos de
  `idiky`. Si el entorno se satura, choca contra su techo y no contra LangFlow.
- **El despliegue se vigiló a sí mismo:** si al abrir el demo hubiera respondido sin clave, lo
  volvía a cerrar en el acto. Respondió 401.

**Verificado desde internet:**
- Sin clave y con clave equivocada, las dos apps responden 401. Con la correcta, 200, y
  también sus archivos.
- nginx arranca aunque la carpeta de la clave no esté montada.
- LangFlow, otra vez **idéntico a la línea base**.

**Qué sigue**

1. Compartir el usuario y la clave con Mary y Jeimy por un canal privado. Las llaves SSH solo
   hacen falta para desplegar.
2. HTTPS y dominio (resto de T-35). Sin eso la clave viaja sin cifrar y la PWA no tiene
   *service worker* ni huella. No se hará por el nginx de LangFlow.
3. El pipeline: desplegar al integrar en `main`, en vez de a mano.

---

### 2026-09-10 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · Las dos ramas en una

**Qué se hizo**

Hasta hoy el trabajo vivía en dos ramas que nunca se habían juntado: la de Mary
(`claude/repository-review-c0p1wd`, 89 commits: identidad visual, acceso, asambleas,
sanciones, registro de personas, paz y salvo, portería) y la de Jeimy
(`claude/repository-review-1fbujq`, 11 commits: la aplicación contable y el módulo de pagos
con abonos parciales en la PWA). Se integraron las dos en `claude/idiky-work-review-ugp3xj`,
en este orden:

1. **Merge de la rama de Mary** sobre la base común (sin conflictos: la base no había cambiado).
2. **Renumeración de los identificadores de la rama de Jeimy** en un commit propio, antes de
   mezclar, porque las dos numeraron en paralelo y chocaron con significados distintos:
   RN-26…42 → **RN-75…91**; T-10…22 → **T-20…32**; CU-R-18 → **CU-R-30**; CU-A-18 →
   **CU-A-27**; ADR-0006 (stack de la contable) → **ADR-0010**. Se conservó la numeración de
   la PWA porque es la más extensa y la que más documentos citan.
3. **Merge de la rama de Jeimy** con 18 archivos en conflicto, resueltos así:
   - **Modelo de pagos: se adoptó el de Jeimy.** La cuota lleva `saldo` y el estado `abonada`;
     el pago lleva `imputaciones`, `recibo` de caja y estados `reportado | aplicado | anulado`
     (RN-75 a RN-79). Desaparecen `Cuota.pagoId`, `Pago.cuotaIds`, `Pago.comprobante` y el
     consecutivo `comprobante`, que ahora es `recibo`. Todo lo de Mary que dependía del saldo
     (paz y salvo, sanciones, extraordinaria con respaldo) se calcula ahora sobre `cuota.saldo`.
     La cuota que crea una sanción en firme nace con `saldo = valor`.
   - **`VERSION_ESQUEMA` sube a 21**, para que el navegador de cada quien regenere la semilla.
   - **Bre-B** (medio de pago que agregó Mary) entra también en las pantallas de Jeimy:
     bandeja de pagos del administrador e informar abono del residente.
   - **La ortografía del texto visible** de las pantallas de Jeimy (24 palabras sin tilde) se
     corrigió con la herramienta de Mary, que es parte de la definición de «terminado».
   - En los documentos se conservaron **las dos versiones completas**: las reglas RN-75…91,
     los casos de uso CU-R-30 y CU-A-27, las tareas T-20…32 y todas las entradas de bitácora
     de las dos ramas, **ordenadas por fecha** (abajo se mezclan las de Mary y las de Jeimy).
4. `npm run build` y `revisar-ortografia.py` pasan sobre el resultado.

**Lo que hay que saber a partir de ahora**

- **Esta rama es la base de todo lo que sigue.** Las ramas originales de Mary y Jeimy quedan
  como historial; no se sigue trabajando en ellas. Cada nueva rama sale de la integrada.
- **`main` se creó a partir de esta rama** el mismo día, por decisión del responsable de
  integración. Hasta entonces el repositorio no la tenía, aunque toda la documentación la
  nombraba. Falta marcarla como rama por defecto en GitHub (Settings → Branches).
- **Antes de inventar un identificador nuevo (RN, CU, T, ADR), mirar el máximo en la rama
  integrada.** Si dos personas van en paralelo, se reservan rangos y se anotan en el tablero.
  Fue lo que causó los choques que hoy tocó deshacer.
- Jeimy va a encontrar que su bitácora decía que «asambleas, paz y salvo y portería no
  existen»: **ya existen**, los construyó Mary en su rama. Y Mary va a encontrar un módulo de
  pagos nuevo en `/admin/pagos` y una cuenta con abonos por conciliar.
- Hay **dos herramientas de empaquetado** del demo (`empaquetar-demo.py` de Mary,
  `empaquetar.mjs` de Jeimy). Las dos funcionan; unificarlas queda en T-34.

**Qué sigue**

1. El responsable de integración marca `main` como rama por defecto en GitHub y avisa al equipo.
2. Mary y Jeimy recorren el demo integrado y validan la cartera sobre el modelo de saldo
   (T-33): paz y salvo, sanciones y abonos parciales en la misma unidad.
3. Despliegue de infraestructura (T-35) y, con él, el ADR-0008 del backend.
4. T-17: definir qué intercambian la PWA y la contable; hoy la contable siembra los abonos.
### 2026-09-21 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · BLOKY Dev nace con su puerta (CU-B-01)

**El pedido:** *«definir la primera parte de BLOKY… dejar el BLOKY demo que ya tenemos y crear
BLOKY Dev, basada en los casos de uso del demo, sin afectar la demo ni traernos todo, solo lo
que vayamos desarrollando. El primer módulo es el ingreso: la copropiedad ya tiene que existir en
BOB y existir el Administrador y el Delegado, o como mínimo uno de los dos».*

**Tres decisiones, tomadas con el responsable de integración:**

1. **El backend de BLOKY es una API propia** ([ADR-0008](./adr/0008-backend-de-bloky.md), el que
   llevaba pendiente desde agosto): Node 22 + TypeScript + Fastify con PostgreSQL, en su propio
   pod. **Lee BOB con un token de solo lectura y nunca lo escribe.** Se descartó meter el ingreso
   dentro de Strapi: BLOKY entero (cartera, asambleas, residentes) habría terminado viviendo dentro
   del back office de la empresa.
2. **BLOKY Dev se construye aparte del demo, módulo por módulo** ([ADR-0013](./adr/0013-bloky-dev-separada-del-demo.md)):
   `apps/bloky/` (React + Vite) y `apps/bloky-api/`. Del demo se traen los casos de uso, las reglas,
   `tokens.css` y el logotipo; **no** las pantallas ni la semilla. El demo no se toca.
3. **Cómo se entra** (decisión del responsable de integración): la persona escoge **código por
   SMS al celular registrado en BOB**, o **Google/Microsoft con el correo registrado en BOB**. No
   hay contraseña. El código por correo de Twilio salió: el correo entra por el proveedor.

**Qué se construyó** (CU-B-01, [`casos-de-uso/bloky.md`](./casos-de-uso/bloky.md)):

| Pieza | Dónde | Qué hace |
|---|---|---|
| Reglas | `apps/bloky-api/src/dominio/reglas.ts` | RN-160 a RN-166: identidad en BOB, asignación vigente, copropiedad activa o en implementación, código al celular de BOB, correo del proveedor igual al de BOB, sesión de 12 h revocable, cinco intentos |
| Cliente de BOB | `apps/bloky-api/src/bob/cliente.ts` | Lee `personas` con sus asignaciones y copropiedad por la API REST de Strapi 5 |
| Ingreso | `apps/bloky-api/src/acceso/` | Twilio Verify por REST (o simulado en desarrollo), OpenID Connect con Google y Microsoft verificando el `id_token` con las llaves del proveedor, sesión en cookie httpOnly con JWT |
| Datos propios | `apps/bloky-api/src/datos/` | Repositorio con dos adaptadores (memoria y PostgreSQL) y migraciones SQL que se aplican al arrancar: `sesion`, `intento_ingreso`, `estado_oauth` |
| La app | `apps/bloky/src/features/acceso/` e `inicio/` | Documento → ¿por dónde? → código → adentro, con la o las copropiedades y el rol. El interior está vacío a propósito |
| Servicio | `infra/bloky/`, `levantar.sh`, `desplegar.sh` | Pod `idiky-bloky` en el **8083**: nginx (app + `/api`), API y PostgreSQL. Secretos con `infra/bloky/secretos.sh` |

**Verificación:** `npm run probar` en la API recorre el caso de uso completo contra un BOB de
mentira: 12 comprobaciones (404, 403, 409, pistas, código simulado, código malo, sesión y cookie,
salir, bloqueo al quinto intento, Google sin configurar). `npm run build` pasa en las dos apps.
El flujo por SMS también se recorrió en Chromium con la app de verdad.

**Lo que no se pudo hacer desde esta sesión: desplegar.** El entorno remoto de Claude Code no
tiene salida al servidor (ya estaba comprobado el día 10). Queda para hacerlo desde la Mac del
responsable de integración, en este orden:

1. En BOB, crear un **token de API de solo lectura** (Configuración → API Tokens).
2. `ssh idiky@<ip> 'sh -s' < infra/bloky/secretos.sh` y completar en
   `~/.config/idiky/secretos/bloky-api.env`: `BOB_API_TOKEN`, `BLOKY_URL_PUBLICA=http://<ip>:8083`
   y, si no venían de `integraciones.env`, las `TWILIO_*`.
3. Agregar el **8083** a la regla `Dev` del grupo de seguridad de Azure.
4. `IDIKY_SERVIDOR=idiky@<ip> IDIKY_LLAVE=~/.ssh/<llave> infra/desplegar.sh origin/main bloky`,
   con `verificar-vecino.sh` antes y después.
5. Comprobar que la API alcanza BOB desde dentro del pod (`BOB_URL=http://10.0.2.2:8082`, el host
   de slirp4netns; si no responde, la IP privada de la VM).

**Lo que queda abierto**

- **Google y Microsoft exigen HTTPS** para volver a BLOKY: en `http://<ip>:8083` solo funciona el
  SMS. Darle dominio y certificado a BLOKY es tema del entorno (ADR-0011 §6). En local
  (`http://localhost:5173`) sí se pueden probar con las aplicaciones registradas.
- Los perfiles internos (portería y los que creen el Administrador y el Delegado) entrarán por la
  misma puerta cuando existan en BOB o en BLOKY (docs/13 §3.5).
- `tokens.css` está copiado: un cambio de identidad en el demo hay que copiarlo a BLOKY.

---

### 2026-09-21 · Integración · Sesión de IA (Claude) a pedido del responsable de integración · Infraestructura y Mary entran a `main`

**Qué se hizo**

Once días después de la primera integración, `main` había avanzado solo por un lado (Jeimy trajo
`main` a su rama y la adelantó) y dos ramas se habían quedado fuera:

1. **La rama de infraestructura** (`claude/infra-podman-1wkn5z`, 23 commits del 2026-09-10):
   `infra/` con un contenedor por producto bajo Podman sin root (ADR-0011), **BOB** en
   `apps/gestion/` con Strapi 5 y PostgreSQL 17 (ADR-0012), la guía de despliegue por servicio y
   los nombres BOB, BLOKY y ALICE. Entró con conflictos solo en `CLAUDE.md`, esta bitácora, el
   tablero y el índice de docs; se conservaron las dos versiones.
2. **La rama de Mary** (`claude/repository-review-c0p1wd`, 7 commits del 10 al 17): asistencia
   virtual y comisión verificadora, mayoría calificada, el poder enviado en foto y la marca
   «No obligatorio» en el registro. **Siguió sobre su base anterior a la integración**, así que
   volvió a numerar en paralelo y chocó con `main`: sus RN-75…80 eran ya las reglas de pagos de
   la contable, y su CU-R-30 era «informar un abono». Se renumeró en un commit propio antes de
   mezclar, igual que con Jeimy el día 10: **RN-75…80 → RN-92…97**, **CU-R-30 → CU-R-31**, su
   tarea T-20 → **T-42**, y su resumen de rama pasa de `docs/13` a
   [`docs/15`](./15-resumen-de-la-rama-de-mary.md) porque el 13 ya lo usa BOB.
   Conflictos en la semilla y cuatro documentos, resueltos conservando ambos lados.
3. `VERSION_ESQUEMA` sube a **22**: Mary y la integración habían llamado 21 a cambios distintos.
4. `npm run build`, `revisar-ortografia.py` y la prueba de humo en Chromium pasan.

**Estado del catálogo tras el recuento:** 70 casos de uso (38 ✅, 10 🟡, 21 ⬜, 1 ⛔) y 97 reglas
(RN-41 retirada).

**Lo que hay que saber a partir de ahora**

- **Mary y Jeimy siguen en sus ramas de larga vida** (decisión del responsable de integración,
  2026-09-21): no se borran ni se reemplazan. Lo que cambia es el ciclo: **antes de cada sesión
  traen `main` a su rama** con `git merge origin/main`, y el integrador lleva la rama a `main`.
  Jeimy lo hizo así el día 10 y su trabajo entró sin fricción; Mary lo tiene pendiente (T-43).
  La rama `claude/infra-podman-1wkn5z` queda como historial.
- **Cada quien tiene un rango de identificadores reservado** (tabla en el
  [tablero](./11-tablero-de-trabajo.md) §0). Es lo único que evita una tercera renumeración.
- `infra/` está en `main`: la PWA, la contable y BOB se publican con
  [`infra/guia-de-despliegue.md`](../infra/guia-de-despliegue.md).

**Qué sigue**

1. Mary crea su rama desde `main` y valida que sus pantallas de asambleas y registros se ven
   igual sobre la semilla 22 (T-43).
2. T-33: validar la cartera integrada (paz y salvo, sanciones, abonos) en el demo publicado.
3. ADR-0008, el backend de BLOKY: ya hay entorno donde ponerlo.

---

### 2026-09-17 · Mary + IA (Claude) · Las preguntas para el abogado, consolidadas

Mary preguntó qué debe revisar el abogado sobre datos personales. Quedaron **siete puntos** en
[`12-levantamiento-pendiente.md`](./12-levantamiento-pendiente.md) §3 sexies, ordenados por
peso: el rostro como dato biométrico, el plazo de conservación de las fotos y el consentimiento
del apoderado son los tres que **bloquean producción**; el texto de la política, el
almacenamiento, quién ve qué (RN-67) y la marca «No obligatorio» (RN-97) se resuelven con
texto o configuración. Se agregó la fila de RN-97 a la tabla. Sin cambios de código.

**Lo que sigue:** enviarle la lista al abogado y volcar sus respuestas en la tabla de §3 sexies.

---

### 2026-09-17 · Mary + IA (Claude) · La marca «No obligatorio»: el administrador exime de las fotos (RN-97)

El equipo pidió, *«revisando con el equipo y la experiencia»*, una opción para el administrador:
**una marca «No obligatorio»** para que quien no quiera adjuntar la foto ni el documento no lo
haga, y entre *«con la contraseña que le asigna Idiky cuando el administrador o propietario lo
crea»*.

**Es una excepción a RN-57, y se construyó como excepción, no como interruptor.** Tres límites:
la pone **solo el administrador** —al crear el registro, con una casilla, o después desde el
detalle—; se pone **sobre un registro concreto**, no sobre la copropiedad, porque un ajuste
general dejaría RN-57 sin efecto de un clic; y **queda escrito quién la puso y cuándo**. Con la
marca el registro no espera nada de la persona: pasa directo a «falta autorizar», quien lo creó
lo autoriza sin fotos, y la marca se ve en la tabla y en el detalle —también en la app del
propietario, que autoriza los suyos sabiendo que el administrador eximió a esa persona—. Se
quita mientras el registro está en curso; sin fotos, vuelve a esperarlas.

**«La contraseña que le asigna Idiky» ya existía: es el código de registro.** Hasta hoy servía
solo para adjuntar (RN-58). Ahora, con el registro autorizado, **también activa la cuenta**: la
pantalla de activación lo acepta en lugar del código de un solo uso, y el detalle del registro
marcado lo muestra como lo que es —la clave para entrar—. Sigue sin autenticar nada de verdad
(ADR-0004); lo que cambia es que la persona sin fotos tiene un camino completo hasta adentro.

**Al visitante no le aplica**, y se dice: ya no lleva fotos desde RN-57. El equipo lo nombró en
la lista y por eso queda anotado, no porque haya que hacer nada.

**Verificado.** 15 comprobaciones directas sobre el repositorio (esbuild + node: nace por
autorizar con la marca, se autoriza sin fotos, el código activa solo autorizado, marcar y quitar
mueven el estado, con fotos quitar no retrocede, decidido no se marca, visitante no aplica) y
18 con Playwright: el administrador crea con la casilla y autoriza, la persona activa su cuenta
con el código de registro y entra, y un registro que esperaba fotos se marca y se desmarca.
`npm run build` y la ortografía en verde.

**Lo que sigue:** con dos reglas nuevas en el mismo día sobre quién ve qué documento (RN-96 y
RN-97), la revisión del abogado sobre datos personales (§4 del levantamiento) es lo que más
pesa.

---

### 2026-09-17 · Mary + IA (Claude) · La tercera puerta del poder: el propietario envía la foto (CU-R-31, RN-96)

Mary preguntó cómo llega el poder —*«lo genera el propietario desde la app o lo envía»*— y al
oír que el de papel solo lo registraba la administración, pidió la tercera puerta: que el
propietario **lo envíe él, «adjuntando una foto del documento»**. **Con foto y no con PDF, a
propósito**: es lo que el teléfono ya sabe hacer (ADR-0009) y no deja bloqueantes; recibir
archivos sigue esperando al backend.

**Lo que la distingue de las otras dos puertas es quién vio el papel.** En CU-A-19 lo tuvo el
administrador en la mano; en CU-R-23 no hay papel, respalda la sesión. Aquí lo vio el
propietario, y lo que hace válido un poder en papel es que la administración lo vea. De ahí
RN-96: el poder nace **«por validar»** y **mientras espera no representa** —la unidad la vota
su propietario como si el poder no existiera, y los botones de votar siguen habilitados—. Sí
**ocupa el lugar**: no se admite otro poder para esa unidad hasta retirarlo, o habría dos
representantes en cola. La administración lo ve arriba, con número, lo abre con la hoja y la
foto delante y lo **valida** o lo **rechaza con motivo**; el rechazo se conserva (RN-61) y el
propietario lo lee tal cual, para corregir y reenviar. Al validar se vuelve a comprobar que no
llegó otro por la puerta de papel entre el envío y la decisión.

**Un formulario para las dos puertas del propietario.** Los datos del apoderado son los mismos;
cambia lo que se pide —la foto, primero, como en la puerta del administrador— y lo que se dice:
que no vale hasta que lo validen. La hoja del poder lo lleva escrito en el pie: pendiente,
validado o rechazado por la administración.

**Verificado.** 22 comprobaciones directas sobre el repositorio (esbuild + node: sin foto no se
envía, solo el propietario, esperando no representa pero ocupa el lugar, rechazo sin motivo no
vale, el rechazado libera el lugar y se conserva, validar dos veces no, retirado no se valida,
carrera con un poder en papel) y 25 con Playwright recorriendo las dos caras: envío, rechazo
con motivo, motivo a la vista del propietario, reenvío, validación y unidad representada.
`npm run build` y la ortografía en verde.

**Lo que sigue:** la pregunta de §4 sobre el apoderado como titular de datos pesa más ahora,
porque sus datos y su firma los sube el propietario desde su teléfono. Y notificar al
propietario del rechazo por fuera de la app (SMS o WhatsApp) va con T-18.

---

### 2026-09-17 · Mary + IA (Claude) · La comisión tiene plazo, y lo pone el administrador (RN-95)

Mary cerró la pregunta chica que había dejado RN-93: *«para la revisión del acta debe existir
un plazo máximo que lo define el administrador»*. No es del reglamento: es **por acta**, y lo
escribe el administrador al marcar a la comisión. Y hacía falta, porque la comisión opcional
tal como quedó tenía un agujero: **un solo miembro que no revisara dejaba el acta en borrador
para siempre**, y con ella las decisiones de la asamblea. Una figura que existe para garantizar
el acta no puede ser la que la bloquee.

**Lo que el administrador decide y lo que no.** Decide la fecha. Alrededor hay dos cosas fijas:
**no puede pasar del término del art. 47** —el acta tiene que estar a disposición en esos veinte
días hábiles con o sin revisión, y un plazo de comisión más largo obligaría a incumplir la ley
para respetarlo— y **con comisión el plazo es obligatorio**: sin él, no se aprueba. Si el
término legal ya pasó cuando se designa la comisión (la asamblea cerrada de la semilla, por
ejemplo), el tope deja de aplicarse: el acta ya va tarde y acortar más a la comisión no lo
remedia; la pantalla lo dice en vez de dejar un campo sin fecha posible.

**Vencido el plazo, la espera termina y no se borra nada.** Las revisiones que faltan dejan de
detener el acta, **ya no se registran** —un plazo máximo que admite revisiones después no es
máximo— y la hoja dice quién no revisó dentro del plazo y hasta cuándo lo tuvo (RN-61). El
estado derivado vuelve a `borrador`, no se queda en `en_verificacion`. Todo se exige en el
repositorio, no solo en el `max` del campo (T-16).

**Un error que salió de la prueba y no del razonamiento.** Con el plazo vencido, el campo
mostraba «no puede estar en el pasado» —estaba juzgando el plazo ya guardado como si el
administrador lo estuviera escribiendo—. Ahora solo se valida lo que cambia; lo vencido se
dice aparte, como lo que es.

**Verificado.** 15 comprobaciones directas sobre el repositorio (esbuild + node: rechaza el
pasado, rechaza más allá del art. 47, rechaza la revisión tardía, aprueba con el plazo vencido
y conserva al verificador) y 23 con Playwright sobre la pantalla del administrador y la hoja.
`npm run build` y la ortografía en verde.

**Lo que sigue:** de §3 bis quedan dos preguntas —el tope de poderes del reglamento y la mixta
para el abogado— y la del apoderado como titular de datos (§4). Que el miembro de la comisión
revise **desde su propia app** sigue siendo la extensión natural de CU-A-20.

---

### 2026-09-10 · Mary + IA (Claude) · La mayoría calificada, y una puerta cerrada que no teníamos (RN-94)

Mary respondió lo que faltaba de mayorías: *«considero que se utiliza mayoría simple, no es
necesario mayoría calificada»*. Como respuesta al levantamiento es buena y cierra la pregunta:
**el reglamento de esta copropiedad no agrega puntos** a la lista del art. 46, y en la práctica
casi todo va por simple — que es además lo que la app hace por defecto.

**Lo que no se puede hacer es tratarla como opcional**, y conviene dejarlo escrito. El art. 46
cierra diciendo que lo adoptado en contravención suya es *absolutamente nulo*, y que las
mayorías superiores que ponga un reglamento **se tienen por no escritas**. O sea que el umbral
no está a disposición de nadie: una copropiedad no lo rebaja, solo se encuentra con que casi
nunca le aplica. Por eso la lista legal se queda en el código (RN-74) aunque el reglamento no
agregue nada.

**Y al verificar el artículo apareció algo que no teníamos, que es lo que valió la pena.** Su
parágrafo dice:

> «Las decisiones previstas en este artículo **no podrán tomarse en reuniones no presenciales**,
> ni en reuniones de segunda convocatoria, salvo que en este último caso se obtenga la mayoría
> exigida por esta ley».

No es un umbral más alto: es una **puerta cerrada**. Y el demo la estaba cruzando: su asamblea
estrella es **mixta** y su punto 2 —la extraordinaria de $40.000.000 para la cubierta— exige
mayoría calificada. Idiky abría la votación, sumaba coeficientes y el acta habría reportado
«se APRUEBA» una decisión que nace nula. Es el peor error posible en este módulo, porque nadie
se entera hasta que alguien impugna, y para entonces el acta firmada es la prueba en contra.

Arreglado en RN-94, y en las tres capas: el orden del día se lo advierte al administrador
**cuando todavía puede llevar el punto a una sesión presencial**; al copropietario los botones
le quedan deshabilitados —no escondidos, como pidió Mary para los poderes— con el motivo a la
vista; **el repositorio lo rechaza igual** aunque se le quite el `disabled` al botón (T-16, y
está comprobado quitándoselo); y el acta deja la constancia del parágrafo en vez de reportar
una aprobación.

**Dos precisiones del alcance.** La segunda convocatoria **no** se bloquea: la ley la admite si
aun así se obtiene el 70 %, y eso ya lo exigía `resultadoVotacion`. Y **la mixta se trata como
no presencial por deducción, no por cita**: el art. 46 dice «no presenciales» y en 2001 no
existía la mixta; quien la trae al caso es el Decreto 398 de 2020. Se tomó el camino
conservador —restringe, no habilita— y quedó anotada como pregunta para el abogado: si una
mixta con quórum presencial suficiente sí puede, se afloja en una línea.

De paso, **CU-R-13 pasó a ✅**: su ficha seguía diciendo que faltaban la mayoría, el quórum y
los poderes, y las tres cosas entraron entre ayer y hoy.

**Verificado con Playwright, 14 comprobaciones nuevas** (`calificada`, `calificada2`), más las
nueve suites anteriores en verde.

**Lo que sigue:** de §3 bis queda **una** pregunta del reglamento —si fija tope de poderes por
apoderado— más dos nuevas que salieron de construir: el término propio de la comisión
verificadora, y la de la mixta para el abogado.

---

### 2026-09-10 · Mary + IA (Claude) · Dos preguntas de §3 bis, respondidas (RN-92, RN-93)

Mary respondió dos de las cuatro preguntas que quedaban abiertas del levantamiento, y las dos
se pudieron cerrar el mismo día porque **ninguna pedía inventar nada**: una tenía norma detrás
y la otra pedía justamente que la app no impusiera una.

**«La asistencia virtual pesa igual que la presencial» (RN-92).** Se verificó contra la norma
antes de tocar código, como con el quórum, y la norma dice lo mismo por dos lados: la
**Ley 675 art. 42** admite la reunión no presencial *«de conformidad con el quórum requerido
para el respectivo caso»* —el mismo quórum, no uno propio— y el **Decreto 398 de 2020, art. 1**
lo escribe para las mixtas: las reglas de convocatoria, quórum y mayorías de las presenciales
*«serán igualmente aplicables»*. Así que la suma de coeficientes es **una sola**. El reparto
presencial/virtual se sigue llevando, pero por otra razón: **el acta lo exige** (art. 47). Al
copropietario conectado la pantalla se lo dice —*«conectado cuentas igual que en el salón»*—
porque es exactamente la duda de quien participa desde el sofá.

**«La comisión verificadora déjala como una opción… a veces hay revisión» (RN-93).** Es la
respuesta correcta y la Ley 675 la respalda por omisión: el art. 47 pide presidente y
secretario y **no menciona ninguna comisión**. La designa la asamblea o la exige el
reglamento, así que la app no puede ni imponerla ni ignorarla. Quedó como una lista que **puede
estar vacía**: sin nadie marcado el acta se aprueba directo, como siempre; con gente, no se
aprueba hasta que todos revisen.

Lo que salió al construirla, y es la parte que valía la pena: **una revisión vale sobre el
texto que se revisó**. Si el acta se edita después, esa revisión queda sin efecto. Lo contrario
—recoger las firmas y cambiar el texto luego— es precisamente el fraude que una comisión existe
para impedir. Y **no se borra nada** (RN-61): la revisión queda con su fecha y la hoja dice
«revisó el tal día; el texto se modificó después». Guardar sin cambiar nada **no** cuenta como
edición, o un clic distraído tumbaría el trabajo de la comisión.

También se dice, sin impedirlo, cuando quien presidió o hizo de secretario **también revisa**:
vacía la figura, pero lo decidió la asamblea al designar y ninguna norma lo prohíbe. Mismo
criterio que el tope de poderes — Idiky pone el dato delante, no inventa la prohibición.

**Dos textos que ya eran falsos y se corrigieron de paso.** La pantalla de poderes seguía
diciendo *«falta el tope que fija la Ley 675»* cuando la revisión del día anterior había
establecido que **la ley no fija ninguno** —lo puede fijar el reglamento—; y un comentario del
panel de asistencia seguía diciendo que el umbral estaba sin decidir cuando ya se declaraba el
quórum citando el artículo. Tres comprobaciones de Playwright afirmaban también lo viejo y se
actualizaron.

**Verificado con Playwright, 31 comprobaciones nuevas** (`comision`, `mixta`) más las siete
suites anteriores en verde: que la comisión sea de verdad opcional; que designar bloquee la
aprobación y diga por qué; que la observación entre en la hoja; que editar deje las revisiones
sin efecto y que guardar sin cambios no; que la hoja muestre lo invalidado en vez de
esconderlo; y que el acta de una sesión no presencial cite el art. 42 y el Decreto 398.

**Lo que sigue:** de §3 bis quedan **dos** preguntas, las dos del reglamento de esta
copropiedad: qué puntos somete a mayoría calificada, y si fija tope de poderes por apoderado.
Apareció una tercera, más chica: si el reglamento le da a la comisión un término propio para
revisar (hoy corre el supletorio de 20 días hábiles del art. 47). Y quedó anotada la extensión
natural del CU-A-20: que el miembro de la comisión revise **desde su propia app**, la misma
forma de dos puertas que ya tiene el poder.

---

### 2026-09-10 · Mary + IA (Claude) · El acta, y lo que la norma ya había respondido (CU-A-20)

Antes de escribir una línea, verifiqué el **artículo 47 de la Ley 675** — la costumbre que
Mary instaló el día anterior con *«revisa la norma»*. Y la norma resultó ser **casi un
inventario de lo que Idiky ya tenía**:

| El art. 47 exige | De dónde sale |
|---|---|
| Si fue ordinaria o extraordinaria | `Asamblea.tipo` |
| La forma de la convocatoria | `Asamblea.citacion` |
| El orden del día | `Asamblea.ordenDelDia` |
| Nombre y calidad de los asistentes, su unidad y su **coeficiente** | `Asistencia` |
| Los **votos emitidos en cada caso** | `Voto` |

**Ahí se cobró una decisión vieja.** Copiar el coeficiente al marcar asistencia y al votar
(RN-37) parecía redundante —está en la unidad, ¿para qué duplicarlo?—. Es **exactamente lo que
hace que el acta valga**: si mañana cambia el coeficiente de una unidad, el acta sigue diciendo
con cuánto se contó. Y por eso el acta **no congela una copia de nada**: la asamblea cerrada ya
no admite asistencia ni votos nuevos, y cada dato guarda su propio número. Lo que se congela es
**el texto y el estado**, que es lo único que una persona podría cambiar después.

**Lo único que faltaba: presidente y secretario**, que la firman. Se eligen **solo entre quienes
asistieron** — ofrecer toda la copropiedad dejaría firmar como presidente a alguien que no fue.

**La hoja se ve mientras se edita**, no un formulario a un lado. Un acta es un documento que
alguien va a leer entero; escribirla a ciegas en campos sueltos es cómo salen las actas que no
cuadran con lo que pasó.

**Un problema que se vio en la primera captura, y era serio.** El acta decía *«no se verificó el
quórum»* y a renglón seguido reportaba puntos **aprobados**. Sin quórum no hay decisiones
válidas: un acta que dice las dos cosas se contradice a sí misma, y es justo la que se anula.
Ahora, sin quórum, dice que la asamblea **no quedó habilitada para adoptar decisiones** y ningún
punto sale aprobado — cada votación queda «como constancia de lo actuado, sin producir efectos».

**Y dos plazos que la norma trajo**: la verificación y la puesta a disposición tienen el término
del reglamento y, en su defecto, **20 días hábiles**. Hizo falta `sumarDiasHabiles`, que salta
sábados y domingos pero **no festivos** —eso exige el calendario colombiano de cada año, que la
app no tiene—, así que calcula **el plazo más corto posible**: nunca dice que hay más tiempo del
que hay.

**Aprobada, no se edita** (RN-35). Para corregirla se emite un **acta aclaratoria** que la
referencia; la original no se toca. Es la misma idea que la sanción archivada y el poder
revocado: lo que ya produjo efectos se explica, no se borra.

**Verificado con Playwright, 20 comprobaciones**: que no se ofrezca acta antes de cerrar; que al
levantarla ya traiga quórum, asistentes y votos con su artículo; que aprobar quede bloqueado
diciendo qué falta; que al aprobar se numere y se congele; que el copropietario la lea **a
disposición** desde su app con las dos firmas; y que sin quórum ningún punto salga aprobado.

**De paso, RN-32 quedó marcada como implementada**: quien otorgó poder no vota esa unidad, y ya
estaba construido desde ayer.

**Lo que sigue:** de §3 bis quedan cuatro preguntas, y **ninguna es de derecho general**: son de
esta copropiedad —qué puntos exigen mayoría calificada según su reglamento, si fija tope de
poderes, si designa comisión verificadora— más si la asistencia virtual pesa igual que la
presencial. El módulo de asambleas, con eso, está completo hasta donde la ley alcanza.
*(Las dos últimas quedaron respondidas al día siguiente — ver la entrada de arriba.)*


---

### 2026-09-10 · Mary + IA (Claude) · La asamblea parte de su modalidad (ADR-0007)

ADR-0007 llevaba desde el 26 de agosto pendiente, planteado como *«elegir proveedor de
transmisión: costo por minuto, grabación, ancho de banda»*. **Dos frases de Mary lo dieron
vuelta, y la decisión terminó siendo que no hay proveedor que elegir.**

La primera: *«las asambleas se pueden hacer por Zoom o por Meet»*. Si la copropiedad ya tiene
con qué, ese costo no es de Idiky y esa complejidad tampoco.

La segunda, y es la que ordena todo: *«una asamblea puede ser virtual o presencial; debemos
partir de ahí»*. Yo había saltado a **cómo** hacer el video cuando la pregunta anterior era
**qué tipo de asamblea es**. `modalidad` ya existía en el modelo y se estaba diseñando como si
todas fueran virtuales.

Puestas al lado, las tres modalidades dicen solas la respuesta: **la asistencia es la
constante; el video es la variable.** Solo existe en dos de las tres, y en ninguna es el
sistema de registro. Por eso puede ser de un tercero sin que Idiky pierda nada — y al revés,
**Zoom no conoce los coeficientes y nunca los va a conocer**.

**La decisión que parecía la más cara resultó la más barata**: enlazar una reunión es un
enlace, no un SDK. Sin dependencias nuevas, sin costo por minuto, sin backend.

**Lo que se construyó:**

- **Consola del administrador → Asambleas** (nueva). Convoca preguntando **primero la
  modalidad**, porque decide qué más hace falta: presencial exige lugar, virtual exige enlace,
  mixta los dos. El botón se deshabilita diciendo qué falta, y `convocarAsamblea()` lo vuelve a
  comprobar. Instala, ve la asistencia llegar con su coeficiente, y cierra.
- **Sala del copropietario**, que cambia con la modalidad: dónde es, el botón para entrar a la
  reunión, o los dos. Y **marcar asistencia diciendo cómo** — en el salón o conectado.
- La entidad `Asistencia`, con su forma y su coeficiente copiado (RN-37).

**Cuatro decisiones que conviene revisar:**

- **Asiste la unidad, no la persona** (RN-27): dos copropietarios del mismo apartamento no
  suman dos veces. Y si alguien se pasa del salón a la reunión, **se corrige la forma, no se
  duplica** — en una mixta es normal.
- **El arrendatario puede entrar pero no cuenta** (RN-51), y la pantalla se lo dice en vez de
  esconderle el botón.
- **Se suma, pero no se declara quórum.** Registrar quién asistió y sumar coeficientes es
  aritmética y se puede hacer hoy; el umbral, si lo virtual pesa igual que lo presencial y cómo
  entran los poderes son derecho, y están sin decidir (RN-28). Las dos pantallas lo dicen.
- **Se nombra el costo de la decisión en vez de taparlo.** Al abrir Zoom en el celular, Idiky se
  va al fondo; la sala avisa *«las votaciones se hacen aquí, no en la reunión»*. Con push (fase
  2) mejora; mientras tanto, se dice.

**Verificado con Playwright, 30 comprobaciones** entre las dos caras: que la modalidad decida
qué se pide al convocar (presencial no pide enlace, virtual no pide lugar, mixta los dos), que
el bloqueo diga qué falta, que instalar abra el panel de asistencia, que marcar sume el
coeficiente correcto (43,2 % → 51,4 %), que el arrendatario vea la explicación y no el botón, y
que en ninguna pantalla se afirme que hay quórum.

**De paso, un arreglo en el revisor de ortografía.** Entre dos cadenas vacías seguidas
—`{ titulo: '', descripcion: '' }`— la heurística de «prosa entre comillas» tomaba el código de
en medio por texto y pedía tildar el nombre de un campo. Comprobado que el arreglo no lo ciega:
una tilde de verdad sigue saliendo.

**CU-A-17 y CU-R-21 cambiaron de nombre**, porque los dos suponían que Idiky ponía el video:
ahora son «Instalar la asamblea y llevar la asistencia» y «Entrar a la asamblea y marcar mi
asistencia».

**Y en la misma sesión, los poderes** (CU-A-19). Mary aportó cuatro cosas seguidas, y tres de
ellas **confirmaron lo que ya estaba construido**: *«la asamblea es para propietarios»*
(RN-51), *«el quórum cuenta por unidad: pueden participar 3 propietarios pero solo es un voto»*
(RN-28) y *«igual con las votaciones de cada punto: un voto por unidad»* (RN-29, que el
repositorio ya rechazaba). La cuarta era nueva: **«puede entrar un externo si tiene poder»**.

**El apoderado casi nunca tiene cuenta en Idiky**, y de ahí salió todo lo demás: lo registra el
administrador, y si esa persona no existe **se le crea un usuario temporal de asamblea**. Lo
bonito del modelo es que «temporal» **no es un campo ni un estado**: es que su única vinculación
con la copropiedad es el poder, y el poder muere con la asamblea. Lo que caduca por
construcción no hay que acordarse de apagarlo.

**Aquí me equivoqué de camino y conviene dejarlo escrito.** Mary dijo primero que el poder se
creara *en la app* y se descargara sin salir del flujo; alcancé a construirlo así —documento
emitido con consecutivo, como el paz y salvo— y después ella corrigió: *«este poder se da por
fuera de la aplicación»*. Y me preguntó cuál era mi propuesta. La respuesta que dimos, y que
sostiene lo construido: **los dos caminos existen, pero solo uno funciona hoy**. Un poder ante
notario se produce fuera de Idiky y la app no puede exigirle al mundo que use la app; y el
otorgamiento desde la app depende de si la ley admite firma electrónica —pregunta abierta de
§3 bis— y aun entonces el PDF esperaría al backend (ADR-0006). Así que se construyó el de
papel, y el otro queda escrito para cuando el abogado responda.

**Lo que el sistema no hace:** aplicar un **tope** de unidades por apoderado. Escribí que «la
cifra la fija la Ley 675 y no la tenemos», y **eso resultó falso**: al revisar la norma al día
siguiente quedó claro que **la ley no fija ningún tope**. Lo puede fijar el reglamento —la
práctica común son tres o cuatro— y este no lo ha hecho. La pantalla **pone el acumulado
delante** de quien registra y dice que no está rechazando a nadie.

**Y una consecuencia que conviene no dejar pasar:** el poder lleva nombre, documento y firma de
alguien **que no es residente**, y hoy no se le pide autorización de tratamiento de datos — lo
trae el administrador, no él (RN-66). Quedó anotado en §3 sexies, que dejó de llamarse «las
cédulas del registro de personas» para llamarse «los documentos con datos personales».

**De paso, dos arreglos de interfaz:** el detalle de la asamblea **se esconde mientras se
registra un poder** —dos modales encimados dejan dos fondos oscurecidos y un «cerrar»
ambiguo—; y quité de la app una afirmación mía que no era de Mary: la modalidad mixta decía que
*«las dos formas suman al mismo quórum»*, y eso es **justo una de las preguntas abiertas**.
Ahora dice lo que sí hace: llevar las dos cuentas por separado.

**Y enseguida la segunda puerta.** Mary, al ver la comparación: *«me gusta la opción de que el
propietario lo haga en la APP, perdón, no pensé en ese camino»*. Así que **conviven las dos**,
que era lo que yo había propuesto: no compiten, y lo que cambia es **qué respalda cada poder**.

| | `papel` | `app` |
|---|---|---|
| Quién lo da de alta | El administrador | El propietario, desde su teléfono |
| Qué lo respalda | La firma del documento adjunto | **Su autenticación**: es su voto y lo cede él |
| Qué guarda Idiky | La foto del papel | Un documento con consecutivo y código (RN-36) |

La de papel **no se quita**: un poder ante notario se produce fuera de Idiky. La de la app
existe porque no hay razón para obligar a imprimir algo cuando quien lo otorga ya está
autenticado. El administrador ve las dos en la misma lista, marcadas por origen.

**La validación común se extrajo a una función aparte** (`prepararPoder`), y no por elegancia:
si mañana cambia quién puede otorgar, o la regla de una unidad un representante, tiene que
cambiar en los dos caminos a la vez o **uno se vuelve el hueco por donde se cuela lo que el
otro impide**.

**Dos errores encontrados al construirlo, y el segundo salió del primero:**

- **La propietaria que ya había dado poder seguía viendo los botones de votar.** Se vio en una
  captura. Si votaba ella y luego el apoderado, el segundo se rechazaba — pero el primero no
  debió permitirse: serían dos personas con derecho al mismo voto, ganando quien llegue primero,
  que es justo lo que un poder resuelve. Arreglado **en el repositorio**, no escondiendo el
  botón (T-16), y la pantalla dice por qué no están.
- Al arreglarlo apareció el otro: la comprobación de RN-51 corría antes y **el apoderado no
  tiene residencia**, así que nunca habría podido votar. Las dos comprobaciones ahora viven
  juntas porque son **una sola pregunta**: ¿quién puede votar por esta unidad?

**Verificado con Playwright, 17 comprobaciones** en esta parte: que el formulario del
propietario no pida foto, que emita el documento con número y código, que al otorgar
desaparezcan los botones de votar y se explique por qué, que el administrador lo vea marcado
como «Otorgado en la app», y que revocar anule el documento y devuelva el voto.

**Y faltaba lo más obvio, que Mary encontró enseguida:** *«debe ser posible que el propietario
que da el poder y el administrador que lo recibe lo pueda ver, no encuentro en dónde verlo»*.
Tenía razón — el número del documento aparecía, pero **el documento no se podía abrir en
ninguna de las dos caras**. Registrar un poder que después nadie puede leer no sirve el día que
alguien lo impugne.

Ahora existe `HojaPoder`, con el patrón del paz y salvo: se lee en pantalla y sale al imprimir.
**Es la misma hoja en las dos caras**, y eso es deliberado: el apoderado llega mostrando algo y
la administración tiene que estar leyendo eso mismo. Dice a quién representa, **con qué
coeficiente** —que es lo que se está cediendo— y cómo se otorgó; y cuando llegó en papel, la
consola muestra debajo **la foto del documento firmado**.

**Y los botones de votar quedan deshabilitados, no escondidos** (Mary: *«si el propietario da
poder no puede votar, es decir que los botones quedan inhabilitados»*). Yo los había escondido;
su palabra es mejor: a la vista pero sin pulsarse, quien dio poder **sigue viendo qué se está
decidiendo en su unidad**, que es información suya aunque no sea su voto.

**Un detalle del documento que conviene notar:** decía *«identificado con documento»*, la
fórmula notarial de siempre — y se lo decía a una mujer. El sistema no sabe el género de nadie,
así que ahora dice **«con documento»**: lo mismo, y no se equivoca nunca.

**Y al final del día, el quórum.** Mary: *«el quórum por normativa el 50 + 1, pero revisa la
norma»* — y revisarla dio tres correcciones, una de ellas mía:

| Lo que se decía | Lo que dice la Ley 675 (verificada el 2026-09-10) |
|---|---|
| «el quórum es 50 + 1» | El 50 + 1 es la **mayoría decisoria**, no el quórum — y sobre lo **representado en la sesión**, no sobre el total (art. 45) |
| «o el 51 % de la sumatoria» | El quórum es **«más de la mitad»**: 50,5 % alcanza. Y exige además **número plural** de propietarios |
| *(mío)* «el tope de poderes que fija la Ley 675» | **La ley no fija ningún tope.** Lo puede fijar el reglamento. Lo había escrito en la app y en los documentos |

**La tercera es la que más importa como lección:** afirmé que una cifra la fijaba la ley y no la
teníamos, cuando lo que pasaba es que **la ley no la fija**. No es lo mismo «falta un dato» que
«no hay dato que buscar»: lo primero deja una tarea abierta para siempre, lo segundo convierte
la pregunta en una **decisión de la asamblea**. Corregido en los dos sitios.

**Tres precisiones que de memoria se repiten mal**, y por eso quedaron escritas en el código:

- **Son dos condiciones, no una.** «Número plural» significa mínimo dos propietarios: una sola
  unidad con el 60 % del edificio **no hace quórum**. Es lo que impide que un dueño mayoritario
  sesione solo.
- **Se supera la mitad, no se alcanza.** Con 50 exacto no hay quórum; con 50,5 sí. El «51 %»
  deja fuera asambleas válidas.
- **Las dos mayorías se miden sobre bases distintas.** La simple, sobre lo representado; la
  calificada, sobre el edificio entero. Confundirlas es lo que anula una votación.

**Lo construido:** `hayQuorum` con la segunda convocatoria del art. 41 —que sesiona con
cualquier número plural, y es lo que impide que una copropiedad quede paralizada porque la
gente no va—, `resultadoVotacion` con las dos bases, y `Asamblea.numeroConvocatoria`. Las dos
pantallas **dejaron de decir «no puedo afirmar el quórum» y lo afirman citando el artículo**:
un veredicto sin su regla es un número que nadie puede comprobar.

**Y la mayoría de cada punto se ve antes de votar, no después.** Saber que la extraordinaria
necesita el 70 % del edificio cambia cómo se lee la papeleta: es la diferencia entre «opino» y
«esto no va a pasar sin más gente».

**Verificado con Playwright, 10 comprobaciones**: que con 43,2 % diga que no hay quórum y
cuánto falta; que al superar la mitad lo haya; que en segunda convocatoria baste un número
plural citando el art. 41; y que cada punto muestre su mayoría sobre la base correcta.

**Lo que sigue:** de las once preguntas de §3 bis quedan **cinco**. Y la que más pesa ya no es
de derecho sino de esta copropiedad: **qué puntos de su reglamento exigen mayoría calificada**,
y **si fija un tope de poderes** — que resultó ser una decisión suya, no un dato que buscar.

---

### 2026-09-09 · Mary + IA (Claude) · El debido proceso sancionatorio (CU-A-23, CU-R-29)

Mary desbloqueó lo que llevaba desde el 27 de agosto detenido: *«el debido proceso ya está
reglamentado, genera una vista para administrador y propietario del debido proceso»*.

**Lo que esa frase resolvió no fue el flujo, fue de quién es la decisión.** El bloqueo no era
técnico: era que la app no podía inventar los pasos ni los plazos de un proceso con
consecuencias jurídicas. La respuesta es que **ya están escritos, en el reglamento de cada
copropiedad**. Así que `diasDescargos` y `diasImpugnacion` son **parámetros de la
copropiedad**, no constantes del código (RN-69) — la app lleva el proceso, no lo define.

**Seis etapas, y cada una con un turno**: notificada y resuelta esperan al copropietario; en
estudio e impugnada, a la administración; firme y archivada no esperan a nadie. Las dos
pantallas se ordenan por eso, no por fecha ni por valor. Un proceso en el que los dos creen que
espera al otro es un proceso que se vence solo, y un plazo vencido es una multa que se cae.

**Los dos lados leen el mismo expediente** (`componentes/Expediente.tsx`): los mismos hechos,
las mismas actuaciones, el mismo orden. Si cada uno viera su propia versión, el día que
discutan no habría un documento común sobre el cual discutir. Lo que cambia entre la consola y
la app es **qué se puede hacer**, no **qué se ve**.

**Tres decisiones que conviene revisar:**

- **El plazo se copia al imponer**, no se lee del parámetro de hoy. Si la copropiedad cambia el
  término mañana, los expedientes abiertos conservan el que se les notificó. Cambiar las reglas
  a mitad del proceso es exactamente lo que el debido proceso prohíbe.
- **La cuota nace en un solo sitio del sistema**: `darFirmezaSancion`. Ni al imponer, ni al
  resolver. No hay ningún camino del expediente a la cartera que se lo salte, y eso es lo que
  separa una sanción de un cobro (RN-39).
- **Resolver antes de que venza el plazo de descargos se permite, pero se advierte.** Prohibirlo
  sería suponer un reglamento que no conocemos; hacerlo en silencio sería ayudar a anular la
  sanción. La pantalla lo dice con todas las letras.

**En la app del residente se dice en voz alta que todavía no hay nada que pagar.** Mientras el
proceso vive, la multa no es una deuda. Por eso el enlace también está en el estado de cuenta,
que es donde la persona viene a mirar qué debe: confundir las dos cosas es lo que hace que la
gente pague por miedo en vez de defenderse.

**El menú del administrador quedó con dos entradas, no una:** *Multas* es el catálogo
—parametrizar— y *Procesos* es imponer y resolver. Son dos cosas distintas y por eso son dos
sitios (RN-49).

**Verificado con Playwright, la cadena completa**: el propietario ve el proceso en su inicio,
presenta descargos y el expediente pasa a «Descargos por revisar» → la administración lo
resuelve con motivación y arranca el plazo de impugnación → el propietario impugna → la
administración resuelve la impugnación y da firmeza → **y ahí, y solo ahí, la multa aparece en
su estado de cuenta con el radicado** (el saldo pasó de $ 4.466.000 a $ 4.646.000).

**Y en la misma sesión Mary cerró las cinco preguntas que quedaban** de §3 quater:

- *«La multa la impone el administrador de acuerdo con las multas aprobadas en asamblea, en el
  reglamento de propiedad horizontal, etc.»* → el administrador **aplica**, no decide. De ahí
  salió un campo nuevo: `Sancion.respaldo` **copia la norma al imponer** y la muestra en la
  cabecera del expediente, en las dos caras, junto a los hechos. Una multa se comprueba por sus
  dos mitades; sin la cita, «te multaron por ruido» es la palabra del administrador contra la
  del copropietario. El administrador también la ve **antes** de abrir el proceso, al elegir la
  conducta: para saber qué está aplicando.
- *«Quien hace el debido proceso es el administrador»* → el mismo de principio a fin. Que
  imponga y resuelva no es un descuido: no está decidiendo sobre la norma sino sobre si los
  hechos ocurrieron. Lo que lo controla es que todo quede escrito y que se pueda impugnar
  (RN-69).
- *«Una multa no se anula porque para eso existe el debido proceso»* → **RN-70**, y disuelve la
  pregunta por la multa anulada después de pagada: no puede haberla. El momento de deshacerla
  es archivarla durante el proceso; el código no tiene ninguna transición que salga de `firme`.
  Es la consecuencia de tomarse el debido proceso en serio — si la multa se pudiera anular al
  final, las cinco etapas serían decorativas.
- *«Las multas como las cuotas ordinarias o extraordinarias cuentan como mora»* → **RN-71**.
  Ya funcionaba así, porque ninguna regla de mora filtra por tipo de cuota, pero era un
  supuesto; ahora es una decisión. Una multa que no cuenta como mora es una multa que no se
  cobra.

**Y la quinta, en la misma sesión:** *«la multa por reincidencia debe estar avalada por la
asamblea, reglamento de propiedad horizontal, etc.»* → **RN-72**, que es RN-38 aplicada al
agravante. Tiene dos mitades y la segunda importa igual que la primera:

- Si el catálogo tiene la reincidencia parametrizada —**con su propia cita**, que puede ser un
  documento distinto del de la multa base—, a partir de la segunda vez se impone el valor
  agravado y el expediente dice que lo es.
- **Si nadie la parametrizó, la multa no sube**, por muchas veces que se repita. La app no
  agrava por su cuenta. Y eso se dice en pantalla al abrir el proceso: «esta unidad ya fue
  sancionada una vez por esta conducta, pero el valor no cambia: ningún documento dice que esta
  multa suba al repetirse». Sin ese aviso, quien lo viera creería que el sistema se olvidó de
  aplicarlo.

**Solo cuentan las sanciones en firme.** Una archivada terminó en que **no hubo infracción** y
una abierta no ha establecido nada; contar cualquiera de las dos sería agravar una multa con
hechos que nadie probó, que es justo lo que el debido proceso existe para impedir.

**Y la caducidad, que había dejado abierta, Mary la cerró en la misma sesión:** *«la
reincidencia caduca al año»*. Un antecedente deja de agravar pasada la ventana, que es un
**parámetro de la copropiedad** (`mesesReincidencia`) por lo mismo que los plazos del debido
proceso: la fija el reglamento, no la app. Una multa de hace cuatro años no dice nada sobre
quien vive allí hoy.

**La ventana se cuenta desde la imposición del antecedente, no desde su firmeza**, y es la
decisión de esta parte que conviene mirar dos veces. Si contara desde la firmeza, un proceso
largo —con descargos e impugnación— alargaría la ventana, y **quien se defendió quedaría
expuesto más tiempo que quien no dijo nada**. Defenderse no puede costar caro.

También hubo que cambiar el texto: «esta unidad ya fue sancionada una vez por esta conducta»
pasó a decir **«…en el último año»**. Sin la ventana, la frase invita a creer que cuenta
cualquier antecedente, que es justo lo que dejó de ser cierto.

**Verificado con Playwright en los tres bordes**: un antecedente de hace 3 meses agrava
($ 360.000); uno de hace 13 meses no agrava, vuelve a $ 180.000 y **ni se menciona**; y uno de
hace ~11,6 meses todavía agrava.

**Y con la última respuesta se cerró todo lo que bloqueaba las multas:** *«el administrador no
puede ajustar el valor»*. Era **el límite entre parametrizar e imponer** (RN-49) y quedó del
lado correcto: el valor sale del catálogo y se copia tal cual. Lo confirmé en el código y no es
una restricción de pantalla — **`imponerSancion` no recibe un valor**, así que no hay por dónde
pasarlo. Una regla que solo esconde un campo se salta el día que alguien llame a la función
desde otro sitio.

**Y la última no se respondió: se disolvió.** Mary primero dijo *«las cuotas adicionales se
estipulan en la asamblea de propietarios»* y enseguida *«me retracto, las cuotas adicionales
son lo mismo que cuotas extraordinarias»*. Las dos frases llevan al mismo sitio: si lo estipula
la asamblea, **ya es la extraordinaria** — la que ella aprueba (RN-46), con destinación
específica (RN-48) y prorrateada por coeficiente (RN-05).

**RN-73 no agrega nada al modelo: le quita.** `TipoCuota` nunca ganó el valor `'adicional'`,
**CU-A-24 se retiró** y **RN-41 se retiró con él**. Alcancé a escribir el caso de uso corregido
sobre la premisa de que eran dos figuras distintas; lo dejé en el documento tachado, con qué
decía y por qué era un error, porque quien lea el histórico se va a topar con RN-41 y con
menciones a un tipo de cuota que nunca existió y tiene que poder saber por qué desaparecieron.

Dos nombres para una figura obligan a quien los lee a preguntarse en qué se diferencian, y aquí
la respuesta era «en nada». La retractación **simplificó el modelo**.

**Lo que queda vivo de ese encargo** es el trabajo que la figura inventada estaba tapando: que
la cuota extraordinaria **exija el acta que la aprobó** (RN-46). Hoy `generarCuotas()` la crea
sin pedirla, y es lo que tiene a CU-A-05 en 🟡.

Con esto **§3 quater es la primera sección del levantamiento que se cierra entera**.

---

### 2026-09-09 · Mary + IA (Claude) · La extraordinaria exige su acta (CU-A-05 → ✅)

Lo que la «cuota adicional» estaba tapando. RN-46 y RN-47 llevaban desde el 27 de agosto
escritas y sin implementar: `generarCuotas()` creaba extraordinarias sin pedir el acta.

**La ordinaria sigue sin pedir nada, y eso es la regla, no una excepción.** Es la del mes, la
que el reglamento autoriza de una vez y para siempre. Todo lo demás es un cobro que alguien
decidió en algún momento, y el copropietario tiene derecho a saber quién y cuándo (RN-45).

**No basta con marcar «asamblea»: hace falta cuál acta y para qué.** «Aprobado en asamblea» sin
fecha no se puede comprobar, y sin destinación no se puede reclamar el día que la plata se va a
otra cosa (RN-47, RN-48). Por eso son dos campos y los dos son obligatorios.

**Tres decisiones que conviene revisar:**

- **El botón se deshabilita diciendo qué falta**, en vez de dejar pulsar y contestar «falta el
  acta». Un formulario que rechaza después de intentar enseña a escribir cualquier cosa con tal
  de pasar.
- **La comprobación vive en el repositorio, no solo en el formulario.** `generarCuotas()`
  rechaza la extraordinaria sin respaldo aunque la llamen desde otro sitio. Una regla que solo
  esconde un campo se salta el día que alguien no pase por esa pantalla — es lo mismo que ya
  hacía `imponerSancion` con el valor.
- **El respaldo viaja en cada cuota, no en un encabezado aparte.** Duplica el texto doce veces,
  y aun así es lo correcto: quien reclama lo hace desde **su** línea del estado de cuenta, no
  desde una tabla de lotes de facturación que nunca va a ver.

En la app del residente se lee plegado, bajo **«¿Por qué se cobra?»**. Cerrado por defecto:
quien viene a ver cuánto debe no necesita leer el acta, pero quien se pregunta «¿y esto qué
es?» tiene que encontrarla sin salir de la pantalla.

**Verificado con Playwright los cuatro estados**: la ordinaria no pide acta y genera; la
extraordinaria sin acta queda bloqueada y dice por qué; con acta pero sin el «para qué» sigue
bloqueada; completa, genera — y el copropietario ve la justificación y la cita del acta en su
estado de cuenta.

**Con esto RN-45, RN-46, RN-47 y RN-48 dejan de estar pendientes**, y CU-A-05 sale de 🟡. La
cartera queda con un solo hueco de respaldo: **el interés de mora** (RN-43), que sigue esperando
la respuesta de §3 quinquies.

**Lo que sigue:** ADR-0007 (transmisión en vivo), sin bloqueos.

---

### 2026-09-09 · Mary + IA (Claude) · El catálogo de multas (CU-A-22)

Construido en la consola del administrador, con el modelo que quedó corregido ayer: **el
administrador parametriza, no decide**.

**Dos decisiones ordenan la pantalla:**

- **El respaldo se pregunta primero**, antes que la conducta y el valor. Es lo que decide si el
  concepto puede existir (RN-38); un formulario que lo pregunta de último invita a escribir la
  multa primero y buscarle sustento después.
- **Cada origen pide lo suyo.** El reglamento y el manual piden artículo, el acta pide fecha, y
  «otro documento» pide además cuál es. Pedir «referencia» a secas deja que cada quien escriba
  una cosa distinta, que es lo que hace que después nadie pueda comprobar nada. La forma de
  cada cita vive en `ORIGENES_RESPALDO`, no repartida por la interfaz.

**Los inhabilitados siguen a la vista**, en su propia sección y con la fecha en que dejaron de
ofrecerse. Esconderlos haría creer que se borraron, y las multas impuestas los citan (RN-40).
Se pueden habilitar de nuevo: a veces la reforma que dejó un concepto sin sustento se revierte.

**Y se llaman así por decisión de Mary**: *«dar de baja por Inhabilitar y reactivar por
Habilitar»*. Es el mismo verbo que ya usan las personas (RN-61), y tiene que serlo — es
exactamente lo mismo que pasa: el registro queda, deja de estar disponible. Dos palabras para
una sola idea obligan a quien las lee a preguntarse si son cosas distintas.

**La semilla trae cuatro conceptos del manual de convivencia y uno del reglamento**, más uno
inactivo que salió de un acta. Es a propósito: el catálogo de sanciones vive en el manual en la
práctica, y el inactivo hace visible de entrada que dar de baja no borra.

**Dos cosas que decidí y conviene revisar:**

- **No se editan los conceptos.** Para corregir uno se da de baja y se crea de nuevo, que es lo
  que ya exigía el flujo A4 cuando cambia el documento. Editar en sitio sería cómodo para
  arreglar una palabra y peligroso para todo lo demás: el valor y el respaldo son lo que la
  multa copia al imponerse (RN-37).
- **Se quitó `justificacion` de la entidad.** A diferencia de la cuota extraordinaria —donde la
  justificación explica **para qué** se aprobó el cobro, un dato que no está en ningún otro
  campo—, aquí el «para qué» ya es la descripción de la conducta y el respaldo son `origen` y
  `referencia`. Un campo de prosa que repite lo que las columnas dicen se llena con lo primero
  que se le ocurra a quien lo llena.

De paso, un arreglo que toca toda la app: **los botones ya no parten su texto en dos líneas**.
«Agregar concepto» salía en dos renglones dentro de una fila apretada; un botón es una acción,
no un párrafo. Verificado que no rompe ninguna otra pantalla.

**Verificado con Playwright**: el catálogo lista activos e inactivos con su respaldo a la vista;
«otro» sin nombrar el documento no crea el concepto y dice por qué; con el documento sí; dar de
baja mueve el concepto a su sección en vez de borrarlo; y un nombre repetido entre los activos
se rechaza.

**Lo que sigue:** CU-A-23, imponer una multa — que necesita el debido proceso de la Ley 675
(RN-39, sin resolver).

---

### 2026-09-08 · Mary + IA (Claude) · El manual de convivencia, y quién define las multas

Al proponerle el catálogo de multas resumí mal la regla: dije que *«el administrador define las
infracciones y sus montos»*. Mary corrigió: **«el administrador no define las multas, estas las
define la asamblea normalmente, o están ya establecidas en el reglamento de propiedad
horizontal o el manual de convivencia»**, y luego: **«de acuerdo, el administrador
parametriza»**.

La documentación ya lo decía bien —RN-38 exige el respaldo desde el 2026-08-27— así que el
error fue de mi resumen, no del modelo. Pero la corrección destapó algo que sí faltaba.

**El manual de convivencia no estaba en el modelo.** El respaldo admitía «reglamento o acta», y
son dos documentos distintos:

- El **reglamento de propiedad horizontal** es el constitutivo: se eleva a escritura pública y
  se registra, y define coeficientes, bienes comunes y órganos.
- El **manual de convivencia** lo adopta la asamblea para regular el día a día —horarios,
  mascotas, ruido, uso de zonas comunes—, y **en la práctica el catálogo de sanciones suele
  vivir ahí**.

Obligar a citar «reglamento» donde la conducta está en el manual haría que la referencia **no
se pudiera comprobar**, que es justo lo que el principio del respaldo existe para evitar. Los
tres se citan distinto: reglamento y manual por **artículo**, acta por **fecha**. Y el manual,
aunque lo apruebe la asamblea, se cita como manual: quien quiera verificar la multa busca el
artículo, no el acta que adoptó el documento hace seis años.

**Y quedó dicho lo que RN-49 daba por entendido:** parametrizar no es decidir. La facultad de
operar el catálogo es del administrador; la de crear la sanción, no. Es la misma distinción que
ya regía la extraordinaria —el administrador la traslada del acta, no la escribe— aplicada a
las multas.

**Y un cuarto origen, «otro documento»** (Mary: *«tal vez pueden existir otros documentos que
establezcan estas multas»*). Es cierto —una resolución del consejo, un reglamento interno de
una zona común, un convenio— y una lista cerrada obligaría a forzar el caso raro dentro de una
opción que no le corresponde, que es peor que admitirlo.

**Con una condición que es la que lo hace útil en vez de peligroso: «otro» exige nombrar el
documento.** Sin ese campo obligatorio sería la puerta por donde se escapa el principio entero
—bastaría marcarlo para no justificar nada, y el respaldo dejaría de ser comprobable—.
«Resolución del consejo N.º 12 del 3 de marzo, artículo 4» se puede ir a buscar; «otro» a
secas, no. Es la misma forma de la decisión sobre el concepto de la extraordinaria: **el campo
es abierto, el dato no es discrecional**.

Se agregaron dos flujos alternativos a CU-A-22: **si se reforma el manual**, los conceptos
afectados se dan de baja y se crean de nuevo citando el artículo nuevo —no se editan en sitio,
porque una multa impuesta bajo el manual anterior tiene que seguir apuntando al texto que la
respaldaba (RN-37)—; y si se escoge «otro» sin escribir cuál, **el concepto no se crea**.

Sin cambios de código: CU-A-22 sigue sin construirse, y ahora arranca con el modelo correcto.

---

### 2026-09-07 · Mary + IA (Claude) · La marca de residente

Justo después de precisar que «residente» es una marca y no un título, Mary la convirtió en una
decisión del producto: **al crear un propietario se ofrecen las dos opciones, vive aquí o no**.
Y completó la tabla en tres mensajes seguidos: el **arrendatario** la trae por defecto, el
**residente temporal** también, y el **visitante** nace sin ella.

Tiene sentido en cuanto se dice en voz alta: un propietario puede tener su apartamento
arrendado o vacío y **sigue siendo propietario** —vota, recibe la cuota, registra gente—; lo
único que cambia es que no vive ahí. El arrendatario arrienda para vivir ahí, y al temporal se
le llama temporal precisamente porque vive ahí un tiempo.

**Para qué sirve, en concreto:** decide **quién aparece en la lista de rostros de la portería**
(CU-P-03). El portero tiene que reconocer a quien entra a diario, no a quien viene dos veces al
año, y llenarle la lista de caras que no va a ver hace más difícil encontrar las que sí.

**Y una corrección de alcance que mejoró el resultado:** yo había puesto «· no vive aquí» en la
lista de personas de la unidad. Mary: *«la marca solamente se debe ver cuando se crea el
usuario, en las demás vistas es innecesaria»*. Tiene razón — la marca hace su trabajo por
detrás, y repetirla en cada lista es ruido que no cambia ninguna decisión de quien la lee.

**Y una precisión sobre dónde se ve:** el selector aparece en **las cuatro categorías**, para
que quien registra sepa qué marca va a quedar antes de crear a la persona; pero **solo se puede
cambiar en el propietario**, porque en las demás no hay nada que decidir. En las otras se ve el
valor, deshabilitado, con la razón escrita al lado.

La regla de qué marca lleva cada categoría vive en una sola función (`marcaResidente`), para
que no se conteste distinto en cada pantalla.

---

### 2026-09-07 · Mary + IA (Claude) · «Residente» es una marca, no un título

Mary precisó algo del modelo que el glosario tenía mal escrito: *«la denominación de residente
es una marca que se le coloca a los usuarios con rol de propietario o arrendatario»*, y
*«residente no es otro usuario»*.

El código ya lo hacía bien —`RolUsuario = 'residente'` es con qué cara de la app entra la
persona, y `Residencia.rol` es su título— pero **el glosario decía que «Residente / Tenedor»
equivalía a `Residencia.rol = 'arrendatario'`**, que es justo confundir la marca con el título.
Un documento que dice eso lleva a un error concreto: creer que «residente» es lo contrario de
«propietario» y escribir un permiso al revés.

Quedó separado en tres sitios:

- **El glosario** distingue las dos entradas: «Arrendatario / Tenedor» es un título; «Residente»
  es la marca que llevan por igual el propietario y el arrendatario.
- **Los tipos** lo dicen donde se van a leer: `RolUsuario` explica que la marca no es el título,
  y `RolResidencia` explica por qué «residente» no aparece entre los títulos.
- **Los perfiles del demo** se nombran por su título: «Propietaria al día», «Propietario en
  mora», «Propietario sin deuda». Antes decían «Residente al día», que es la ambigüedad de la
  que salió esta conversación — y de la pregunta de Mary sobre qué significaban.

En el formulario de registro la categoría «Residente» se queda, porque ahí sí es la marca: al
escogerla, lo siguiente que se pregunta es el título.

---

### 2026-09-07 · Mary + IA (Claude) · Quién ve la foto, y qué queda cuando la ve

Mary aprobó las dos propuestas que le hice sobre el acceso a los soportes, y **corrigió una**.
La corrección es la parte interesante.

**Lo aprobado:** la administración puede ver la foto del documento después de autorizada,
**con registro**. Así quedó: mientras se decide, las fotos están a la vista —compararlas *es*
autorizar, y pedir un clic extra ahí sería estorbo—; ya autorizado se guardan, y abrirlas es un
acto deliberado que deja constancia de quién y cuándo. No por desconfiar de la administración,
sino para que el día que un titular pregunte «¿quién vio mi documento?» la respuesta exista.

**La corrección:** yo había concluido que la portería no necesitaba ver fotos. Mary:
*«corrige, pero la portería debe poder ver la foto porque, ¿cómo reconoce al que ingresa?»*.

Tenía razón y mi razonamiento estaba al revés: un portero que nunca vio la cara de quien vive
ahí no puede distinguirlo de un desconocido, y menos de noche o en un turno nuevo. Yo había
tomado «la ve a diario» como si el portero fuera siempre el mismo y conociera a todos, que es
justo lo que no pasa en un puesto donde rota el personal.

Así que la portería tiene su pantalla (CU-P-03) y **ve el rostro, nunca el documento**. Es la
diferencia entre *reconocerte* y *tener tu identidad*: para lo primero basta una cara; lo
segundo suele quedar en manos de personal de una empresa externa. Su consulta no deja
constancia individual, y es deliberado — mirar caras es su trabajo de todo el día, y registrar
cada mirada sería ruido que esconde los accesos que sí importan.

**Un efecto secundario que hay que tener presente:** desde que el visitante no lleva fotos
(RN-57), el portero **no tiene cara que comparar con un visitante**; a ellos los valida por
código y documento. La foto sirve para los residentes, que son los que entran a diario.

**Dos hallazgos de la revisión:**

- El campo `fotoPersona` del visitante quedó muerto al quitarle los soportes y **se eliminó**.
  Un campo que nunca se llena miente sobre el modelo.
- La pantalla de la portería **no mostraba a los residentes temporales**: los filtré por «sin
  fecha de salida» en vez de por vigencia. Es la tercera vez que aparece el mismo error, y son
  justo los que el portero no conoce de vista.

---

### 2026-09-07 · Mary + IA (Claude) · El consentimiento de tratamiento de datos

Mary pidió implementar la autorización de tratamiento de datos y su aceptación. Es la primera
de las cinco preguntas de habeas data del ADR-0009, y la única que se podía responder desde la
app.

**Los tres requisitos de la Ley 1581, y cómo quedó cada uno:**

| | |
|---|---|
| **Informada** | Cinco puntos: quién responde, qué datos, para qué, cuánto se guardan, qué derechos tiene. El responsable es **la copropiedad, con su NIT** — no Idiky, que es la herramienta |
| **Expresa** | Una casilla que nace **sin marcar**. Nada de «al continuar aceptas»: eso no es autorización, es una trampa con letra pequeña |
| **Registrada** | Queda la versión aceptada y la fecha. Guardar solo «aceptó» deja sin saber **qué** aceptó; con la versión, el día que cambie el texto se sabe a quién volver a preguntarle |

**Va antes de las cámaras, no debajo del botón.** Quien ya tomó las dos fotos no vuelve a leer
nada, y una casilla al final de un formulario largo se marca sin mirar. Aquí se lee primero y
se decide antes de sacar la cédula.

**La política va plegada pero completa**, no resumida: el resumen de una política de datos es
la política que nadie puede leer entera.

**Y una corrección de Mary que resolvió el choque que estaba anotado.** El texto que escribí
prometía que las fotos se eliminan al inhabilitar a la persona, cosa que el sistema no hace.
Al señalarlo, ella precisó: *«me refería a conservar el registro; la documentación se debe
guardar el tiempo que la normatividad lo permita»*.

Eso desarma la contradicción que llevaba anotada desde la mañana entre RN-61 («nada se borra»)
y el habeas data: **el registro y la documentación no son lo mismo**. El registro se conserva
como constancia; los soportes tienen plazo legal. Ninguna de las dos reglas cede, y RN-61 quedó
precisada así.

Y lo completó con la pieza que faltaba del ciclo: *«si el registro se habilita nuevamente y ya
no tenemos los documentos, se solicitan nuevamente»*. O sea **rehabilitar es volver a
registrar, no deshacer la inhabilitación** — el trámite pide las fotos otra vez si ya no están.
El modelo ya lo permitía sin saberlo: el bloqueo de registros duplicados solo mira los que
están *en curso*, no los cerrados. Ahora está escrito, y la política se lo advierte a la
persona, que merece saber por qué se los podrían pedir dos veces.

**Lo que falta, y es importante decirlo:** el texto **es un borrador de trabajo, no un
documento revisado por un abogado**. Sirve para que el equipo discuta sobre algo concreto en
vez de sobre una idea. El punto más delicado: **la foto del rostro puede considerarse dato
biométrico**, y los datos sensibles tienen requisitos adicionales —el titular no está obligado
a autorizarlos y hay que decírselo—. También falta el plazo concreto de conservación y el
proceso que borra las fotos cuando se cumple.

---

### 2026-09-07 · Mary + IA (Claude) · El aviso por mensaje, y quién puede inhabilitar

Dos reglas nuevas que cierran huecos del registro de personas.

**RN-64 — cuando el registro queda autorizado, la persona recibe un mensaje de texto.** Era el
hueco que quedaba: la persona adjuntaba sus documentos y nunca se enteraba del desenlace.

Está hecho con el mismo patrón de la huella: **una interfaz propia**
(`servicios/mensajeria.ts`) que redacta el mensaje de verdad y lo deja escrito, pero no lo
envía — en la fase 2 solo se cambia el cuerpo por el proveedor que se elija (T-18, sin
decidir). No se simula un «enviado ✓» que no ocurrió; la app muestra el texto exacto que
saldría, que es lo que permite revisarlo antes de que exista quien lo mande.

Tres decisiones que vale la pena que queden:

- **El texto se redacta en el servicio, no en la pantalla.** Un SMS no tiene dónde volver a
  preguntar: quien lo recibe está en la calle, sin contexto, y el mensaje tiene que traer las
  tres cosas que le permiten actuar —de qué copropiedad le hablan, qué pasó y qué hace ahora—.
  Suelto en cada pantalla, en dos meses hay cuatro versiones y una olvida el código.
- **El texto cambia con la categoría**, porque lo que la persona tiene que hacer después es
  distinto: el visitante recibe su código de portería; el residente, que ya puede activar su
  cuenta. Mandarle a los dos «tu registro fue aprobado» los deja igual de perdidos.
- **El aviso vive en el repositorio, no en la interfaz**: es parte de autorizar. Si dependiera
  de que cada pantalla lo llame, la primera que se olvide deja a alguien esperando un mensaje
  que nunca sale. Y **los mensajes se guardan**: uno que se manda y no queda escrito es uno que
  nadie puede probar que se mandó, y «yo nunca recibí nada» es la discusión más común de una
  copropiedad. Sin celular no sale mensaje, y la pantalla lo dice para que quien registró avise
  por su cuenta.

**RN-65 — quién inhabilita depende de quién creó.** *«Lo que crea el propietario lo puede
inhabilitar el propietario o el administrador de la propiedad, y lo que crea el administrador
lo puede inhabilitar el administrador o quien este designe con el perfil»* (Mary).

Es **la cadena de RN-63 leída al revés**: se crea hacia abajo y se inhabilita hacia arriba,
nunca hacia abajo. Lo que impide es concreto: **un propietario no puede sacar de la unidad a un
copropietario que registró la administración** — si pudiera, dos dueños del mismo apartamento
tendrían cada uno el botón para borrar al otro y ganaría el que llegara primero.

**Y por qué inhabilitar y no borrar, dicho por Mary:** *«el residente puede pasarse a vivir a
otro edificio que opere Idiky, por eso lo de inhabilitar nada más»*. Eso fija el modelo: la
persona y su vínculo con la unidad son entidades distintas, e inhabilitar cierra el vínculo con
**esta** unidad mientras la persona sigue existiendo. Por eso al autorizar un registro la
persona se reutiliza **por documento y sin limitarse a la copropiedad**: quien se muda de un
conjunto a otro es la misma persona, no una nueva.

**Pendiente:** «o quien este designe con el perfil». Delegar la facultad exige un modelo de
perfiles que todavía no existe (T-08); hoy la administración la ejerce directamente.

---

### 2026-09-07 · Mary + IA (Claude) · Quién mete gente a una unidad, y con qué soportes

La pieza más grande desde que arrancó el demo. Mary pidió que el propietario pueda **crear y
dar de baja propietarios y arrendatarios**, que el residente pueda hacer lo mismo con
**visitantes**, que en todos los casos se exija **foto del documento y foto de la persona**,
que haya una **categoría** —residente, residente temporal o visitante—, que **los soportes los
adjunte la propia persona registrada desde su app**, y que después de eso **el propietario o
arrendatario autorice**.

**Lo que corrigió sobre la marcha, y cambió el modelo:**

1. *«Tienen razón, no se borran, se inhabilitan»* — le había marcado que «eliminar» choca con
   la regla del proyecto. Ahora es RN-61 y es la palabra que usan los botones: **Inhabilitar**,
   no «desvincular», que no le dice nada a quien lo lee.
2. *«El administrador de Idiky crea al administrador del edificio, el administrador del
   edificio crea a un propietario, y el propietario a otros propietarios de su propiedad»* —
   esto resolvió la tensión que le había planteado con RN-53. **No se le quita la facultad a la
   administración: se delega por eslabones** (RN-63). Y de paso apareció un actor que el modelo
   no tenía: **el operador de Idiky**, por encima de la copropiedad. Su consola es de otra
   fase; el eslabón queda escrito para que no se olvide.

**La tesis del diseño:** registrar a alguien **son tres actos con tres actores**, no un
formulario. Registrar (quien responde por la unidad), adjuntar (**la propia persona**) y
autorizar (quien registró, después de mirar las fotos). El rodeo tiene una razón concreta:
*una foto de cédula que sube un tercero no prueba nada sobre quién la subió*. Que la traiga la
propia persona es lo que convierte el trámite en un soporte.

De ahí salen dos decisiones que se notan en la interfaz:

- **Las dos esperas no se juntan en un «pendiente».** En `esperando_soportes` la pelota la
  tiene la persona registrada; en `esperando_autorizacion`, quien la registró. Decirle
  «pendiente» a los dos es la forma segura de que ninguno haga nada.
- **La pantalla de adjuntar vive fuera de la sesión.** Quien tiene que subir sus documentos no
  es nadie todavía para la copropiedad. Pedirle que active una cuenta para poder subir los
  soportes que hacen falta para autorizarle la cuenta es un círculo, y es donde el trámite se
  muere. Se identifica con su documento y el código, como el paz y salvo.

**Un trámite, tres consolas.** El administrador registra propietarios, el propietario registra
residentes y arrendatarios, el arrendatario registra visitantes: cambia quién escoge qué
categoría, no el trámite. Vive en `componentes/Registro.tsx` — dos formularios distintos para
lo mismo acaban pidiendo cosas distintas, y el modelo de datos diría que los dos traen soportes.

**El visitante entra por aquí, pero sin fotos y en un solo paso.** Vale dejar el camino
completo, porque la conclusión no fue la primera respuesta y el recorrido es la parte útil.

Se le planteó a Mary que para una visita de una tarde el trámite completo es pesado y que cabía
una vía rápida; respondió *«no, déjala así»*. Al revisarlo ella misma vio lo que faltaba: **el
caso pesado que tenía en mente —el apartamento de un propietario que está en Airbnb— no es un
visitante, es un residente temporal**, y esa categoría ya existía. De ahí salió el criterio, en
sus palabras: **«el trámite le corresponde a quien se queda a dormir»**, precisado después como
*«el trámite del documento de identidad y la foto son para los usuarios con marca de residente
y residente temporal»* y *«el visitante no requiere de fotos»*.

Así quedó RN-57. **Y la razón de fondo es de seguridad, no de comodidad**: pedirle cédula
fotografiada a quien viene a almorzar es el requisito que hace que la gente deje de registrar
visitas y las meta sin avisar. Un trámite que se evade protege menos que uno liviano que se
cumple. El huésped de Airbnb sí duerme ahí, usa las zonas comunes y la portería lo ve a diario:
ahí las dos fotos valen lo que cuestan.

**Y el visitante es de un solo día**, lo que cierra la regla: se escoge el día en que viene, no
un rango. Sin ese tope, una autorización «del 5 al 20» sería un residente temporal sin sus
soportes, y por ahí se colaría lo que RN-57 le exige a quien se queda a dormir. Es también lo
que hace barato no pedirle fotos — *una autorización que caduca esta misma noche no es una
llave*. En el formulario eso es **un solo campo de fecha**, no dos: dos campos donde solo cabe
una fecha invitan a poner un rango y después rebota la regla.

**El visitante sigue dejando registro** —queda escrito quién lo dejó entrar y cuándo—; lo que
se alivió es el requisito, no el rastro. En el código el registro de un visitante nace
`autorizado` y crea el visitante en el acto, así que hay un solo camino de entrada a la unidad
y una sola tabla que responde «¿quién autorizó a esta persona?».

Los dos ejemplos de Mary —el huésped de Airbnb y la visita de una tarde— pasaron al texto que
la gente lee al escoger. La ayuda decía «se queda un tiempo definido», que obliga a traducir el
caso propio; ahora se reconoce de una.

**Las fotos:** [ADR-0009](./adr/0009-soportes-fotograficos.md). Se capturan con
`<input type="file" capture>` —el HTML de siempre, cero dependencias, funciona igual dentro de
Capacitor— y se reducen a 720 px antes de guardarse: el demo entero vive en `localStorage`, que
da unos 5 MB, y dos fotos de cámara sin reducir llenan la cuota en el primer registro. Ahí la
app deja de guardar **en silencio**.

**Y lo que de verdad es difícil de esta funcionalidad no es la foto, es el dato.** Una cédula
es un dato personal cubierto por la Ley 1581 de 2012. Cuánto se conserva, quién la ve, y qué
pasa al inhabilitar a alguien —donde RN-61 «nada se borra» **choca de frente** con el derecho a
que sí se borre— está sin decidir y queda en el levantamiento (§3 sexies). No bloquea el demo;
bloquea producción.

**Tres fallos que solo aparecieron al probarlo en el navegador**, y los tres valen como nota:

- El registro se guardaba **sin unidad**: el formulario compartido mandaba `unidadId: undefined`
  y, al ir después en el objeto, pisaba la unidad de la sesión. Un `undefined` explícito no es
  lo mismo que una clave ausente.
- **Un residente temporal desaparecía al autorizarlo.** El selector daba por vigente todo
  vínculo «sin fecha de fin», que alcanzaba solo porque ninguno la tenía; los temporales sí la
  tienen. Ahora `residenciaVigente()` es la única definición.
- **Los títulos de sección salían blancos sobre blanco dentro de las hojas.** La app los pinta
  en blanco porque van sobre el degradado, y un modal es hijo de la misma app. Pasó dos veces
  hoy —el perfil y el registro— antes de arreglarlo donde se arregla una vez.

**Verificado de punta a punta con Playwright**, en los tres perfiles que Mary pidió ver:
propietaria (tres categorías) → adjuntar con dos fotos reales → autorizar viendo los soportes →
la persona aparece en «Viven aquí»; arrendataria (solo visitantes, y la pantalla le dice por
qué); administradora (registra propietarios, escoge unidad, ve la tabla con **quién registró a
quién**). Sin errores de consola.

**Lo que falta:** avisarle a la persona cuando la autorizan; el código viaja por pantalla y no
por mensaje (como el de ingreso, ADR-0004); y la consola del operador de Idiky.

---

### 2026-09-07 · Mary + IA (Claude) · El tamaño de la letra, en la puerta

Mary retomó el tema de las fuentes y pidió **un botón de accesibilidad en la pantalla inicial
con tres tamaños**. Al ver la primera propuesta la corrigió: *«implementa los tres niveles más
usados»* — **100 %, 125 % y 150 %**, los del zoom del navegador y la escala de pantalla del
sistema. Es mejor que lo que yo había puesto (1 / 1.2 / 1.4): quien alguna vez agrandó la letra
de su computador reconoce esos números, así que ahora el porcentaje se muestra en el botón en
vez de esconderse detrás de «Grande».

**Por qué va en la puerta y no en el perfil.** Quien no alcanza a leer la pantalla de ingreso
no puede entrar a buscar el ajuste adentro. Un control de accesibilidad detrás del acceso le
sirve a todo el mundo menos a quien lo necesita.

**Cómo está hecho, en una línea:** un multiplicador `--escala-texto` sobre los tokens
`--texto-*` (`estilos/tokens.css`), escrito como `data-texto` en el `<html>`. **Ninguna
pantalla tuvo que enterarse**: crecen la app del residente, las dos consolas y la
previsualización del paz y salvo. La preferencia es del aparato, no de la copropiedad, así que
vive en `estado/preferencias.ts` y **no pasa por el repositorio** — misma razón que
`estado/acceso.ts`.

Se agranda **la letra, no el espacio**. Si crecieran también `--e1..--e7`, la pantalla se
estiraría entera y en el tamaño mayor cabría menos que antes: letras grandes y el doble de
desplazamiento para leer lo mismo.

**Dos cosas que solo aparecieron al probarlo al 150 % en el navegador**, y que valen como nota
de diseño:

- La **barra inferior** quedó como el único texto con tope (crece hasta el 125 %). Son cinco
  celdas fijas que no pueden reflujar, y al 150 % «Solicitudes» y «Asambleas» quedaban pegadas.
  Se lo puede permitir porque ninguna etiqueta va sola: cada una tiene su icono encima.
- Los **cuatro accesos del inicio** pasan a dos filas de dos en el tamaño mayor. La alternativa
  era encoger la letra, que es justo lo que Mary pidió que no pasara.

También se arregló el marcador de posición del campo de documento: con la letra al 150 % «Sin
puntos ni espacios» se cortaba a la mitad. Ahora la pista va en tamaño normal y sin el
espaciado de los dígitos; lo que se teclea sigue grande.

**Verificado en el navegador** (Playwright, iPhone 390×844 y escritorio 1280): los tres niveles
aplican, la preferencia sobrevive a recargar, no hay desbordamiento horizontal en el inicio ni
en la consola del administrador, y no hay errores de consola.

**Y dónde va el control, que Mary precisó enseguida:** *«está bien solo en la puerta cuando
estás creando tu usuario, después debe cambiarlo en la configuración»*, con la observación que
lo explica — *«la mayoría de las personas seleccionan el tamaño de letra apenas ingresan porque
es un tema de dificultad al leer»*. O sea: **se escoge una vez, al principio**, y lo de adentro
es para corregir, no para descubrir. Quedó en tres sitios: ingresar, **activar la cuenta** —que
es literalmente donde se crea el usuario, y donde faltaba— y **Tu perfil**, junto a la huella,
porque las dos son preferencias de este teléfono y no de la copropiedad.

En el perfil las tres opciones salen **desplegadas**: la hoja de ajustes ya está abierta y
esconderlas detrás de otro toque no ahorra nada. En la puerta van plegadas, donde no se puede
gastar media pantalla en algo que la mayoría toca una sola vez.

**Un error que valió la pena:** el título de la sección salió blanco sobre blanco. Dentro de la
app `.titulo-seccion` se pinta en blanco para el fondo degradado, y la hoja de perfil es
blanca. Una clase que depende del fondo donde suele vivir se rompe la primera vez que se la
saca de ahí.

**Lo que falta:** las consolas de administrador y portería no tienen dónde cambiarlo — heredan
lo que se escogió en la puerta, que es de donde vienen sus usuarios.

---

### 2026-08-28 · Mary + IA (Claude) · El puesto de portería

Mary pidió la propuesta, la aprobó y pidió construirla. Quedó en tres pantallas y con su
perfil en el demo: **Jairo Alberto Pineda · Portería · turno de la mañana**.

**La tesis que ordena el diseño:** la portería no es una app más pequeña, es **un puesto de
trabajo**. Alguien de pie, con un paquete en una mano, al que interrumpen cada tres minutos y
que entrega el turno a las seis. De ahí salen cuatro decisiones, y dos contradicen a propósito
lo que acabábamos de construir para el propietario:

1. **La sesión es del turno, no de la persona.** Nada de «recordar este dispositivo» ni huella:
   eso es correcto en el teléfono de un propietario y un agujero en un equipo donde se turnan
   tres personas. El botón de salir dice «Cerrar turno».
2. **Dos acciones, no un menú.** Validar visitante y registrar paquete son el 90 % del día, en
   botones de 76 px: la otra mano sostiene el paquete.
3. **Lo pendiente primero.** Los paquetes sin entregar y los visitantes de hoy son lo que un
   turno hereda del anterior; si hay que buscarlos, se pierden.
4. **No ve cartera ni PQRS** (RN-52). Ahora la lista de permisos vive en `reglas.ts` y el menú
   se arma con `puede()`: un permiso que solo existe como pestaña escondida no es un permiso.

**Lo que esto destapó y ya está cerrado:** hasta hoy **nadie podía validar el código de un
visitante**. El residente lo generaba (CU-R-10, que figuraba como ✅) y en la entrada no había a
quién presentárselo. Un caso de uso puede estar terminado en una app y tener la otra mitad en el
aire; esta es la clase de hueco que solo aparece cuando se dibuja el rol que falta.

La pantalla de validación distingue **las tres formas de no servir** —todavía no, ya venció,
revocado—, porque cada una se resuelve distinto: la primera llamando al residente, la segunda
pidiendo un código nuevo. «Código inválido» para las tres deja al portero sin saber qué sigue.

**Lo que falta, dicho en la pantalla:** la **minuta** —registrar el ingreso, no solo validarlo—
espera las respuestas de T-08. Y la pregunta que puede cambiar el diseño: **¿la cuenta es de la
persona o del puesto?** Si es del puesto, «quién recibió el paquete» deja de ser confiable, que
era la razón de crear el rol.

---

### 2026-08-28 · Mary + IA (Claude) · Huella, clave de 4 números y una puerta que te reconoce

Tres pedidos de Mary sobre el acceso, y el tercero es el que ordena a los otros dos.

1. **Ingreso con huella.**
2. **«Después de creado el usuario solamente debe solicitarle la contraseña.»**
3. **«La contraseña debe ser algo muy sencillo porque tenemos adultos mayores»**, y —lo que lo
   deja claro— *«entiendo los temas de seguridad que se deben implementar pero también debemos
   tener en cuenta todos nuestros usuarios»*.

**La clave pasa a ser 4 números** (RN-55). Una contraseña con mayúsculas y símbolos, tecleada en
un teléfono por alguien de 70 años, es la barrera que hace que la persona deje de entrar y
vuelva a llamar a la administración: es decir, la que hace que la app no sirva. Y la seguridad
no baja, **cambia de sitio** — que es la respuesta honesta a su tensión:

- la clave **solo sirve en un dispositivo ya probado** con un código de un solo uso (RN-54);
- **los intentos se acaban**: cinco fallos y hay que volver a pedir el código;
- quien quiera **entra con huella** y no teclea nada.

Es el razonamiento de la clave del cajero: cuatro dígitos bastan cuando hacen falta la tarjeta y
un número limitado de intentos. Sin el límite de intentos, cuatro dígitos se prueban enteros en
un rato — por eso el límite no es un adorno, es lo que sostiene la decisión.

**La puerta tiene dos caras.** Si alguien ya entró en ese teléfono, muestra su nombre y pide
solo la clave; si no, pide documento y clave. «No soy yo» vuelve al camino largo.

**La huella (RN-56) es real, y eso importa decirlo bien.** Se usa WebAuthn, el estándar del
navegador: el lector es de verdad y el dedo también. Lo que no existe todavía es el servidor que
comprobaría la credencial, así que el demo se queda con que el dispositivo confirmó la identidad
de su dueño. **Donde no hay lector, la opción no se ofrece**: no se simula una huella, porque
fingir que se leyó un dedo es la clase de mentira que después nadie descubre.

Con esto nace `servicios/plataforma.ts`, que **ADR-0002 había dejado escrito antes de que
hiciera falta**: las capacidades del dispositivo entran por una interfaz propia con dos
implementaciones. El ingreso con huella es la primera que la necesitaba.

**Detalle de accesibilidad que vale por sí solo:** los campos de números —cédula, código y
clave— van grandes, centrados y espaciados. No es decoración: es lo que decide si la persona
entra o llama a la administración.

---

### 2026-08-28 · Mary + IA (Claude) · El paz y salvo se imprime, y un modelo real corrigió el modelo de datos

Dos correcciones de Mary sobre el ADR que acababa de escribir, y las dos mejoraron el producto.

**1. «No es necesario estar conectado con nadie».** Yo había razonado sobre un instrumento que
un tercero verifica en línea; lo que la copropiedad emite es **un soporte que el propietario
adjunta a un trámite**. Con esa premisa, exigir servidor y conexión para producir una hoja que
hoy firma el administrador es desproporcionado.

Así que los documentos que el residente se lleva —paz y salvo, estado de cuenta, comprobante—
**se imprimen desde el teléfono**: un bloque `.hoja-documento` y una hoja `@media print` que
oculta el resto de la app. El sistema operativo ofrece «Guardar como PDF». Sin servidor, sin
conexión y **sin agregar una sola dependencia**. El acta y la convocatoria siguen esperando el
backend, porque son instrumentos de la copropiedad y algún día pueden exigir firma.

**CU-R-12 queda terminado.** Era el más viejo de los pendientes de fase 1.

**Y una vista previa dentro de la app** (Mary: «es necesario verlo en la app, por si hay
errores ajustarlos»). El botón «Ver cómo queda» muestra el documento en pantalla, tal como
saldrá impreso. El aspecto del certificado quedó definido **una sola vez** y lo usan las dos
caras —la previa y el papel—: tenerlo dentro de `@media print` obligaba a repetirlo, y dos
copias del mismo documento se separan en cuanto alguien toca una. De paso resuelve que el marco
del demo publicado bloquee el diálogo de impresión: la previa se ve igual.

**Un perfil nuevo en la semilla: un propietario que no debe nada** (Mary). Sin él nadie podía
emitir un paz y salvo sin pagar primero, porque el saldo incluye lo ya facturado (RN-26) y a
todo el mundo se le factura el mes siguiente por anticipado. Jorge Enrique Valencia, Torre 1
apto 202, pagó por adelantado — un caso normal, y el que hay que poder mostrar. De paso, el
botón de la tarjeta con saldo pendiente ahora lleva a **pagar**, no a mirar el estado de
cuenta: quien entró ahí quería su certificado.

**2. El modelo real.** Mary aportó un paz y salvo de verdad —el del Edificio Cocora— y leerlo
corrigió dos supuestos míos que ya estaban en el código:

- **El documento no dice «vale 30 días»; dice hasta qué día la unidad está al día.** No es la
  caducidad del papel, es el alcance de lo que certifica. El campo pasó de `vigenteHasta` a
  **`cubiertoHasta`**, y con él se fue el chip de «Vencido» del historial: un certificado no
  caduca solo, y decir que sí era decir algo falso.
- **Nombra el parqueadero** y admite **varios propietarios**. Las dos cosas estaban en el
  modelo de datos sin usarse; ahora salen impresas.

De paso responde **quién firma** —el administrador, con cédula, cargo y contacto—, que era una
de las preguntas abiertas de §3 ter.

La lección para lo que viene: **pedir el documento real antes de diseñar la pantalla**. Media
hora de leer un paz y salvo de verdad corrigió lo que dos días de suponer habían dejado torcido.

---

### 2026-08-28 · Mary + IA (Claude) · ADR-0006, los documentos formales

Escrito y aceptado. Era el que bloqueaba más trabajo: cinco casos de uso esperaban un PDF
—paz y salvo, estado de cuenta, comprobante, convocatoria y acta—.

El criterio que ordenó toda la decisión: **un documento formal no es un dibujo bonito de unos
datos; es una afirmación que un tercero va a usar para tomar una decisión, y tiene que poder
comprobarse sin la app.** Quien recibe el paz y salvo —una notaría, un banco, quien va a
comprar el apartamento— no tiene Idiky instalado.

De ahí salen cinco decisiones:

1. **Se generan en el servidor, nunca en el cliente.** La razón no es el rendimiento: la app
   corre en el teléfono de quien tiene interés en el resultado, y un cliente modificado puede
   pintar «está a paz y salvo» sobre una unidad en mora. Además, el día que lleven firma
   electrónica, la llave privada no puede vivir en miles de teléfonos.
2. **Se dibujan con HTML y CSS**, no con un lenguaje de coordenadas: la identidad ya está
   escrita en `tokens.css`, y volver a escribirla en otro idioma la desincroniza. Un paz y
   salvo con un azul distinto al de la app parece falso.
3. **El archivo se guarda, no se regenera.** Un paz y salvo dice que la unidad no debía nada
   *el 15 de marzo*; regenerarlo en junio produciría otro documento con el mismo número.
4. **Se verifica desde fuera**: número consecutivo más un código aleatorio, y una página
   pública que responde solo tipo, unidad, fecha y si está vigente o anulado. Nada de nombres,
   cédulas ni montos: quien verifica necesita saber que el papel es auténtico, no la vida
   financiera del propietario.
5. **Un documento no se borra, se anula**, y la verificación lo dice — que es justo lo que hay
   que saber si presentan una copia vieja.

**La consecuencia incómoda, dicha de frente:** los PDF no existen hasta que exista el backend.
Los cinco casos de uso quedan bloqueados por ADR-0008, no por esta decisión. Lo que sí se puede
hacer antes es lo que ya hace el paz y salvo: emitir y registrar el documento.

En el demo entró la parte que sí se puede: el certificado ya trae su **código de verificación**
—sin las letras que se confunden al dictarlo, la I con el 1 y la O con el 0— y la pantalla
explica para qué sirve. `codigoVerificacion` deja de ser una pregunta abierta en el modelo.

**Lo que el ADR no responde, a propósito**, porque es de producto y sigue en §3 ter: quién
firma el paz y salvo, cuánto vale (los 30 días de hoy son un supuesto), si el comprobante tiene
requisitos fiscales, y si el paz y salvo necesita autorización previa del administrador.

---

### 2026-08-28 · Mary + IA (Claude) · La puerta de la app

Mary señaló el hueco de fondo: **«lo que hemos trabajado son las pantallas adentro de la app»**.
Cierto —cartera, asambleas, solicitudes— y la puerta no existía: en su lugar había una lista de
perfiles, que es un atajo de demostración y no una pantalla de producto.

Tres decisiones suyas la definieron:

1. **Se identifica con el documento.** Es lo que la administración ya tiene de cada propietario
   y no cambia cuando cambia el correo o el celular.
2. **Contraseña y, en un teléfono nuevo, además un código de un solo uso** (RN-54). Desde la
   app se paga plata; el segundo factor solo en dispositivo nuevo evita que el trámite estorbe
   todos los días.
3. **La cuenta nace vinculada** (RN-53): la administración registra la unidad y sus residentes
   (CU-A-02), y la persona **activa** su cuenta —no la crea—. Nadie entra a una copropiedad
   sin que la administración lo haya puesto ahí.

De ahí salieron tres pantallas: ingreso, activación en tres pasos (documento → código →
contraseña) y recuperación, que es el mismo trámite con otro texto. Todas con el degradado de
la marca: es la primera pantalla que ve alguien, y la única donde la marca se ve antes de que
empiece a leer datos.

**Lo que el demo no hace, y lo dice.** No guarda ninguna contraseña —ni cifrada ni en claro—,
acepta cualquiera con la longitud mínima, y el código se muestra en pantalla. Guardar
credenciales de mentira enseñaría la forma equivocada, y un código que nunca llega haría el
demo inmostrable. Cada pantalla lo advierte. ADR-0004 quedó actualizado con esa tabla.

El atajo de perfiles sigue, plegado debajo: hace falta para mostrar la consola del
administrador sin teclear cédulas. Ya no es la puerta.

**Y las torres del fondo también** (Mary): la puerta y el interior son el mismo edificio. Al
llevarlas allá se sacaron a `componentes/SiluetaTorres.tsx`: estaban dibujadas a mano dentro
del cascarón del residente, y un dibujo repetido en dos sitios se desincroniza el día que
alguien cambia uno.

Un efecto secundario que vale la pena: como el acceso arma la sesión desde la persona y su
residencia, **los doce residentes de la semilla pueden entrar con su documento**, no solo los
tres perfiles. El demo se siente menos maqueta.

---

### 2026-08-28 · Mary + IA (Claude) · El rol de portería, y Bre-B como medio de pago

**Se crea el rol de portería** (Mary). Salió de una pregunta suya: ¿quién debería registrar los
paquetes que llegan? El administrador no: el domiciliario llega a las siete de la noche o un
sábado, y un registro hecho al día siguiente pierde la hora real. Además **registrar es asumir
la custodia**, y el portero suele ser empleado de una empresa de vigilancia externa — con la
cuenta del administrador vería la cartera de todos.

De ahí salen tres cosas, y el orden importa porque **la app del propietario va primero** (Mary):

1. **El rol existe en el modelo:** `RolUsuario` ya admite `porteria`, y RN-52 dice qué puede
   hacer —correspondencia y validar visitantes— y qué no: cartera y PQRS, no.
2. **El hueco que la pregunta destapó, tapado:** `Correspondencia.registradoPor`. La entidad
   guardaba quién *retira* el paquete pero no quién lo *recibió* del mensajero. Si se pierde, el
   registro no decía quién lo tenía.
3. **La consola de la portería queda documentada, no construida** (CU-P-01, CU-P-02, ámbito
   nuevo `CU-P`). Se alcanzó a escribir y se dejó fuera al confirmar Mary el orden. Ahí queda
   dicho lo que falta decidir: la minuta, los turnos, si se registra el ingreso además de
   validarlo.

Vale anotar lo que CU-P-02 deja a la vista: **hoy nadie puede validar el código de un
visitante**. El residente lo genera (CU-R-10) y en la entrada no hay a quién presentárselo. Es
la mitad que le falta a un caso de uso que figura como ✅.

**Bre-B entra como medio de pago** (Mary). El sistema de pagos inmediatos del Banco de la
República: se paga con una llave desde el banco propio y llega al instante. Está en la pantalla
de pago del residente y en el registro manual del administrador. La opción lleva una línea que
explica qué es: es nuevo y un medio de pago que hay que adivinar no se usa. **Integrarlo de
verdad es decisión de fase 2**, como PSE: el demo lo simula.

**Cerrar sesión toma color** (Mary eligió entre dos propuestas): relleno azul suave de marca,
el mismo del avatar que está arriba en esa hoja, para que el bloque se lea como parte del
perfil. Ni violeta —el color de la acción principal, y salir no lo es— ni rojo, reservado para
la plata.

**Y tres defectos del revisor de ortografía.** Descartaba las líneas que contuvieran `id: '`, y
`{ id: 'pse', texto: 'PSE / debito a cuenta' }` lleva las dos cosas: el descarte se llevaba por
delante el texto visible. Así llevaban semanas «debito» y «credito» en la pantalla de pago.
Tampoco seguía los comentarios `/* … */` que no empiezan con `{`, ni descartaba las líneas de
una unión de tipos (`| 'mas'`). Corregidos los tres, y de paso entró `mas` → `más` al
diccionario: la forma sin tilde existe, pero equivale a «pero» y no aparece en una interfaz.
Salieron «la deuda mas antigua», «Que vas a pagar» y «Cuanto pesa tu voto».

---

### 2026-08-27 · Mary + IA (Claude) · Un destino, una identidad

Mary vio dos caminos al mismo sitio: el acceso directo del inicio y la pestaña de la barra.
Mi primera lectura fue quitar el acceso directo, y me corrigió: **no se elimina del inicio**.
Tenía razón, y la corrección afina la regla.

El problema no era que el destino apareciera dos veces —el acceso del inicio y la pestaña son
dos alcances distintos, la mano a lo de hoy y la navegación permanente—. El problema era que se
**veía** como dos destinos: el acceso llevaba el ícono de PQRS y caía en el segmento de PQRS,
mientras la pestaña llevaba la bandeja y caía en la vista. Dos dibujos y dos aterrizajes para
el mismo sitio.

**Ahora se repite entero:** mismo ícono, mismo nombre y mismo aterrizaje (`/app/solicitudes`).
Y el contador aparece **una sola vez**, en el acceso del inicio, junto a los de Visitantes y
Paquetes, que es donde se compara con ellos. Quedó escrito en las convenciones como «un
destino, una identidad».

De paso quedó nombrada una regla que no existía: `solicitudesEsperandoRespuesta()` en
`reglas.ts` suma la PQRS sin cerrar y la reserva sin aprobar, porque la persona las vive igual
—«pedí algo y no me han contestado»— aunque en el modelo sean dos entidades. El acceso directo
antes contaba solo las PQRS. El paz y salvo no cuenta: se emite solo, no lo aprueba nadie.

---

### 2026-08-27 · Mary + IA (Claude) · Asambleas en el menú y Solicitudes unificado

Tres pedidos de Mary sobre la barra inferior del residente, en orden:

1. **Asambleas entra al menú.** Es donde el copropietario decide, y no tenía pestaña.
2. **Reservas y PQRS se unifican en Solicitudes.** Son la misma acción vistas desde quien la
   hace: pedirle algo a la administración.
3. **Solicitudes son tres, no dos:** reservar zona común, radicar una PQRS y **generar el paz
   y salvo**.
4. **En asambleas se vota**, y vale para la ordinaria y para la extraordinaria.

La barra queda en cinco: Inicio · Cuenta · Solicitudes · Asambleas · Cartelera. Las rutas
viejas (`/app/reservas`, `/app/pqrs`) redirigen, por si alguien las dejó guardadas en la
pantalla de inicio del teléfono.

**Lo que se construyó de asambleas, y lo que no.** Entraron `Asamblea`, `PuntoOrdenDelDia`,
`Votacion` y `Voto`; el residente ve la citación y el orden del día (CU-R-20), vota los puntos
(CU-R-13) y ve el conteo por coeficiente. Quedaron fuera **a propósito** `Asistencia`, `Poder`
y el quórum: dependen de RN-28 y RN-30, que el equipo no ha confirmado (T-10, T-11).

De ahí la línea que se respetó en la pantalla: **la app cuenta los votos, pero no dice si el
punto se aprobó.** Contar por coeficiente es aritmética y ya está resuelto (RN-27); declarar
aprobado exige la mayoría exigida y el quórum de instalación, que es derecho y no se escribe de
memoria. La pantalla lo dice en voz alta en vez de inventarlo.

**Regla nueva: vota el propietario (RN-51).** Sale de la palabra que usó Mary. El arrendatario
usa la copropiedad pero no decide sobre ella: el voto va con la propiedad, igual que la cuota.
Falta definir el rol `autorizado` y el apoderado (CU-R-23). La comprobación quedó en el
repositorio y no solo en la pantalla, que es lo que pedía T-16: esconder un botón no es una
regla.

**Paz y salvo (CU-R-12), a medias y con la mitad que faltaba dicha.** Se implementó lo decidido
—RN-26 (saldo cero) y RN-36 (consecutivo)—: el certificado se emite, queda registrado y se ve
en pantalla. **Falta el PDF**, que es ADR-0006.

Y una pregunta que apareció construyéndolo, ya respondida: ¿«saldo cero» incluye la cuota del
periodo que aún no vence? **Sí, incluye lo ya facturado** (Mary, 2026-08-27). Estar sin mora no
basta: el certificado afirma que la unidad no debe nada, y lo facturado se debe. Como el caso
desconcierta —no estoy atrasado y aun así no puedo emitir—, la pantalla lo explica cuando el
saldo existe pero no hay nada vencido.

**De paso, la ortografía.** El revisor solo miraba las pantallas, no los datos de ejemplo —que
es justo lo que se lee en una demostración—. Se extendió a `semilla.ts` y aparecieron 78
palabras sin tilde («salon social», «orden del dia», «informe de gestion»). Se corrigieron
todas. Se le agregó además una comprobación nueva: **la pregunta se abre y se cierra**; cuatro
frases nuevas se habían escrito «Aprueba el presupuesto?». Lo que la herramienta no puede
decidir —`esta`/`está`, `cual`/`cuál`— se corrigió a mano, y queda dicho en las convenciones
que ahí no hay diccionario que valga.

---

### 2026-08-27 · Mary + IA (Claude) · Parametrizar la cartera, no cobrar caso por caso

Mary precisó la palabra: el administrador de la copropiedad es quien tiene el rol para
**parametrizar** las cuotas, las multas y los intereses. Vale la pena tomarla al pie de la
letra, porque separa dos actos que hasta ahora iban juntos en RN-49:

- **Parametrizar** es definir qué existe y cuánto vale —el valor de la ordinaria, el catálogo
  de multas, la tasa y si se cobra, los conceptos adicionales—. Es facultad exclusiva del
  administrador de esa copropiedad (RN-49).
- **Que el cobro caiga en una unidad** se sigue de esa parametrización y de su regla, no de una
  decisión caso por caso (RN-50, nueva). El interés lo liquida el sistema sobre lo vencido; la
  multa se escoge del catálogo y solo genera cuota cuando queda firme; la extraordinaria se
  traslada del acta.

El administrador **configura la regla; no toca el caso**. Eso es lo mismo que protege al
administrador cuando el copropietario reclama: el cobro no es una decisión suya sobre esa
unidad, es la regla vigente aplicada a todas.

**Y deja una frontera con nombre:** ¿puede ajustar el valor de una multa al imponerla? Si puede,
sí está decidiendo sobre el caso. Estaba marcado con **(?)** en el modelo; ahora se sabe por qué
importa. Sigue en §3 quater del levantamiento.

---

### 2026-08-27 · Mary + IA (Claude) · Cobrar es una facultad del administrador

Mary cerró quién origina un cobro: **solo el administrador, desde su perfil** (RN-49). Aplica a
todo lo que entra en la cartera —ordinaria, extraordinaria, multa, cobro adicional, interés—.
En la app del residente no hay ninguna acción que cree un cobro, y esa asimetría es
deliberada: quien debe el dinero no puede tocar lo que debe.

Con una precisión que ya había aparecido con la tasa de interés: es **el administrador de esa
copropiedad**, no cualquiera con perfil de administrador (RN-01).

**Y esto destapó una deuda concreta.** Hoy la regla vive solo en la interfaz: `App.tsx` protege
`/admin`, pero `generarCuotas()` en el repositorio **no recibe quién la llama ni lo comprueba**.
En el demo da igual —cada quien corre su copia—, pero es justo la clase de comprobación que no
puede quedarse en el cliente: con backend, el servidor tiene que verificar rol y copropiedad sin
confiar en que la petición venga de la consola. Anotado en T-16, que ya recogía «validar las
reglas en el repositorio y no solo en la UI»; ahora tiene un primer caso con nombre.

---

### 2026-08-27 · Mary + IA (Claude) · El respaldo se justifica, y la extraordinaria tiene destino

Cuatro precisiones de Mary que endurecieron el principio del respaldo, en orden:

**1. La extraordinaria siempre se aprueba en asamblea.** No admite la opción «reglamento» que
sí tienen las multas y la tasa: su respaldo es siempre un acta (RN-46).

**2. El respaldo se justifica por escrito.** Primero se planteó exigir el acta **adjunta**, y
Mary lo corrigió: en su lugar va una **casilla de justificación que alude al acta y a su
fecha** (RN-47). Sin ella el cobro no se crea, y el copropietario la lee desde su estado de
cuenta.

Vale dejar dicho el costo, porque la razón para adjuntar era buena: un acta citada a mano es
más débil que el documento —la fecha puede estar mal, o el acta puede no decir eso— y el
copropietario no puede verificarla solo. Se acepta a cambio de no meter en la fase 1 una
capacidad que la app no tiene: **almacenar archivos que suben los usuarios**. Cuando exista
(fase 2, ADR-0006), el adjunto **se suma** a la justificación; no la reemplaza, porque el texto
es lo que se lee de un vistazo.

**3. La extraordinaria tiene destinación específica.** La asamblea no aprueba «una
extraordinaria», aprueba una extraordinaria **para algo** (RN-48). Escribir otra cosa es cobrar
por algo que nadie votó.

**4. Y el concepto sí es texto libre.** Segunda corrección de Mary, sobre la conclusión que yo
había sacado del punto 3: el «para qué» puede ser un proyecto de mejora de zonas comunes,
reparar un daño del edificio, automatizar la entrada —no hay lista que las cubra—. El campo es
abierto; lo que no es discrecional es **el hecho** que describe. La distinción que importa: no
se restringe el formato del dato, se exige que corresponda a lo aprobado, y eso lo sostiene la
justificación del punto 2, no un menú desplegable.

**Dos consecuencias que exceden la cartera**

- **Recibir archivos sigue pendiente, ahora sin bloquear la fase 1.** No hay nada en el demo ni
  en el modelo que guarde un PDF subido por alguien: dónde viven, qué tamaño se admite, quién
  puede verlos. Queda anotado en ADR-0006, que hasta ahora solo trataba **generar** documentos.
  Generar un PDF y recibir uno son problemas distintos.
- **La destinación específica es dato contable.** Lo recaudado por una extraordinaria tiene que
  poder cruzarse con lo gastado en esa destinación, y eso vive en la aplicación contable de
  Jeimy. Es el primer caso concreto de lo que las dos apps tienen que intercambiar (T-17).

**El demo hoy incumple RN-46.** `CarteraPage` genera extraordinarias sin pedir acta, así que
CU-A-05 pasó de ✅ a 🟡.

---

### 2026-08-27 · Mary + IA (Claude) · El principio del respaldo

Mary precisó que **las multas solo se dan si están en el reglamento de copropiedad o fueron
aprobadas en asamblea**. Es la tercera vez que aparece la misma forma —ya había pasado con la
tasa de interés, y aplica igual a las cuotas extraordinarias—, así que se nombró como regla
transversal (RN-45) en vez de repetirla caso por caso:

> **Ningún cobro que no sea la cuota ordinaria puede existir sin apuntar a qué lo autoriza: el
> reglamento de la copropiedad o un acta de asamblea.**

En el modelo son siempre los mismos tres campos: `origen`, `actaId` y `referencia`. Los llevan
`TasaInteres` y `ConceptoSancion`.

**Y eso destapó un hueco que nadie había señalado:** `Cuota` **no los tiene**, así que una
cuota extraordinaria hoy se puede generar sin acta que la respalde. Una extraordinaria sin
respaldo es tan impugnable como una multa inventada. Queda en RN-45, pendiente.

La consecuencia práctica del principio: cuando un copropietario pregunte «¿por qué me cobran
esto?», el sistema siempre puede responder con un acta o un artículo, y no con un número
suelto.

---

### 2026-08-27 · Mary + IA (Claude) · Multas y cobros adicionales entran al alcance

Mary pidió que el administrador pueda cobrar **cuotas adicionales** y **multas**, y que dentro
de multas exista un subnivel para definir cuáles existen. Salió de una pregunta suya: dónde se
elige el concepto de un pago.

**Lo que la pregunta destapó.** El residente no elige concepto a propósito —RN-06 imputa a la
deuda más antigua—, pero al revisarlo apareció que `TipoCuota` ya contemplaba `interes` y
`sancion` y **nada en la app los generaba**. Eran valores muertos en el modelo.

**Lo documentado** — CU-A-22 (catálogo de multas), CU-A-23 (imponer una multa), CU-A-24 (cuota
adicional), más las entidades `ConceptoSancion` y `Sancion` y las reglas RN-38 a RN-41.
`TipoCuota` gana `'adicional'`.

Una decisión de modelado que evita trabajo: **una multa y un cobro adicional no son entidades
nuevas en la cartera, son `Cuota` con su tipo**. Así entran solos en el saldo, en la imputación
por antigüedad y en el estado de cuenta, sin tocar nada de eso.

**⚠️ CU-A-23 queda bloqueado, y no por falta de tiempo.** La Ley 675 de 2001 exige **debido
proceso** antes de sancionar: hay que oír al copropietario. Una app que imponga una multa de un
toque y la mande directo a la cartera puede producir **multas nulas** y demandas contra la
administración. Por eso `Sancion` se modeló con estados —propuesta, notificada, en descargos,
firme— y la cuota nace **solo cuando queda firme** (RN-39).

Cuántos estados hacen falta, quién impone, quién resuelve los descargos y con qué plazo **sale
del reglamento de la copropiedad**, no de un supuesto nuestro. Las preguntas quedaron en
[`12-levantamiento-pendiente.md`](./12-levantamiento-pendiente.md) §3 quater.

**Qué sí se puede construir ya:** el catálogo (CU-A-22) y la cuota adicional (CU-A-24). Ninguno
tiene consecuencias jurídicas.

**El interés de mora, configurable por copropiedad**

Mary añadió: se calcula según la normativa vigente en Colombia, pero **cada copropiedad decide
si lo cobra**, porque no todas lo hacen. Eso cerró en parte una pregunta que estaba abierta
desde el arranque. Quedó como CU-A-25 y RN-42.

La parte técnica que obliga a decidir: **«normativa vigente» significa una tasa que cambia y
que fija una autoridad externa**, con un tope legal por encima del cual el cobro es usura. Un
número escrito en el código quedaría desactualizado y expondría a la copropiedad. Por eso la
tasa se modeló como `TasaInteres`, un dato **con vigencia y fuente** (RN-43), y no como una
constante.

**La ley pone el techo, la asamblea pone la tasa.** Mary precisó que, aunque hay una norma que
regula el interés de mora, **cada copropiedad tiene su propio reglamento y sus aprobaciones de
asamblea**. Eso cambió el modelo para mejor: `TasaInteres` no guarda solo un número, guarda
**qué lo autoriza** — el artículo del reglamento o el acta de la asamblea que lo aprobó. Y esa
referencia al acta **enlaza el módulo de cartera con el de asambleas** (CU-A-20).

Sin eso, un copropietario que pregunte «¿por qué me cobran este interés?» no tiene respuesta.
Con eso, la respuesta es un acta o un artículo.

**Quién mantiene la tasa: el administrador de cada copropiedad** (Mary, 2026-08-27). Eso tiene
una consecuencia de diseño: si la teclea una persona, se puede equivocar o dejarla vieja, y
cobrar por encima del tope es usura. Así que el sistema **rechaza una tasa sobre el tope legal
y avisa cuando la vigente está vencida** (RN-43). No evita el error, pero lo hace visible.

Lo que **no se escribió y no se debe escribir de memoria**: cuál es la tasa aplicable y su
tope. Eso hay que verificarlo en la ley, igual que el tope de poderes de asamblea — y ahora es
más urgente, porque el freno del sistema depende de conocer ese tope.

Con el interruptor y sin las respuestas se puede construir CU-A-25, pero no el cálculo.

---

### 2026-08-27 · Mary + IA (Claude) · Las tildes, y una herramienta para no perderlas

Mary: «cuidado con el tema de la ortografía, dice mucho de la calidad de una aplicación».
Tenía razón y el alcance era mayor de lo que parecía: **toda la interfaz estaba escrita sin
tildes**, no solo la palabra que señaló.

**Por qué no bastaba arreglarlo a mano.** La primera pasada dejó fuera frases que estaban
solas en su línea, sin etiquetas alrededor —«Generar codigo de acceso» entre ellas—. Por eso
se hizo `herramientas/revisar-ortografia.py`, que recorre el texto visible y falla si encuentra
algo. Entra en la definición de "terminado".

**Lo difícil no era encontrar, era no dañar.** El detector marcaba de entrada
`sesion!.personaId`, `telefono: ''` y `descripcion?: string`, que son código. Y marcaba
`autor: 'administracion'`, que es el **valor del dominio** que distingue quién escribió un
mensaje: con tilde se rompería la comparación. La regla que los separa quedó escrita en las
convenciones y dentro de la herramienta:

> Una etiqueta visible nunca es una sola palabra en minúscula.

Con eso, `texto: 'Peticion'` se corrige y `id: 'peticion'` se respeta.

---

### 2026-08-27 · Mary + IA (Claude) · El botón de confirmar quedaba bajo la barra

**El síntoma.** Al abrir el modal para radicar una PQRS o autorizar un visitante, el botón de
confirmar aparecía **partido por la barra inferior**. Y no era solo visual:
`document.elementFromPoint` en el centro del botón devolvía la barra, así que **el botón no
recibía el toque**.

**La causa fue un efecto colateral del degradado.** Para poner el contenido sobre la zona de
marca se le había dado `z-index: 1` a `.contenido-movil`. Eso **crea un contexto de
apilamiento**, y los modales de las pantallas viven dentro de ese contenedor: su `z-index: 60`
dejó de competir con la barra inferior (30) y pasó a competir solo dentro de la caja. La barra
ganaba.

Se quitó el `z-index`. `position: relative` sin `z-index` basta para quedar sobre la zona de
marca, porque entre elementos posicionados sin `z-index` decide el orden del DOM — y no crea
contexto de apilamiento.

De paso, el fondo del modal descuenta `env(safe-area-inset-bottom)`: sin eso, en un teléfono
con muesca el botón queda pegado al borde y encima del indicador del sistema.

**La lección, que vale para lo que viene:** `z-index` no es un número global. Cada
`position` + `z-index` encierra a sus hijos. Antes de poner uno, hay que preguntarse qué queda
atrapado dentro — aquí quedaron atrapados todos los modales de las pantallas.

---

### 2026-08-27 · Mary + IA (Claude) · Dos ajustes de texto

**Un solo nombre para el mismo número.** El inicio decía «Valor adeudado» y el estado de
cuenta «Saldo total», del mismo dato y para la misma persona. Ahora los dos dicen **«Valor
adeudado»**. «Saldo» se queda en la consola del administrador, donde quien lee es contable, y
en el código (`calcularSaldo`, RN-03): el nombre del dominio no cambia, cambia lo que lee la
persona.

**Fuera el título repetido.** En Zonas comunes la barra superior decía «Zonas comunes» y justo
debajo el título de sección lo repetía. Se eliminó el segundo.

---

### 2026-08-27 · Mary + IA (Claude) · Decisión final: degradado completo y acción en violeta

Mary eligió, viendo las versiones renderizadas: **el degradado cubre el fondo de toda la app
del residente**, fijo a la pantalla, y **el color de acción es un violeta tomado del propio
degradado** (`#812485`, al 60 % del recorrido).

Se había propuesto lo contrario —volver a una banda— con el argumento de que el degradado a
pantalla completa no dejaba trabajar a los demás colores. El argumento era correcto en los
hechos y equivocado en la conclusión: **los cinco problemas ya estaban resueltos** uno por uno,
así que el costo estaba pagado. La decisión era de producto, no técnica. La banda se revirtió.

**Dos cosas que el violeta obligó a resolver**

1. **El chip del filtro puede disolverse en el fondo.** El violeta sale del degradado, así que
   en algún punto del scroll coincide con él. El filtro elegido lleva ahora un **filo claro**
   que lo despega siempre. Regla general: todo control apoyado directamente sobre el
   degradado, sin tarjeta debajo, necesita ese filo.
2. **La puerta del logotipo perdió su brillo.** Usaba `--color-acento`, así que se volvió
   violeta y se apagó contra el azul. Pasa a `--color-marca-claro` —el fucsia del extremo del
   degradado—: **el logotipo no es un control** y no debe cambiar si mañana cambia el color de
   los botones.

---

### 2026-08-27 · Mary + IA (Claude) · El inicio deja de ser cajas blancas

**El diagnóstico**

Mary: «el inicio está muy básico, queremos una app que tenga también una marca». Lo que lo
hacía verse básico no era la falta de color: era que **todo pesaba igual**. Barra, saldo,
accesos y secciones eran bloques del mismo tamaño apilados, y las cuatro tarjetas eran
rectángulos blancos idénticos que se leían como una sola mancha.

**Zona de marca**

El encabezado y el saldo dejan de ser dos bloques y pasan a ser uno: el degradado ocupa el
tercio superior, con borde inferior curvo para que lea como un techo sobre el contenido. El
monto va directo sobre el degradado y los accesos flotan montados sobre el borde. Detrás, una
**silueta de torres** al 9 % de opacidad, con el mismo trazo del logotipo: es la copropiedad,
no una textura cualquiera.

En el inicio la barra pierde su fondo y **deja de ser pegajosa a propósito**: transparente y
pegajosa dejaría pasar el contenido por debajo.

El chip rojo de mora no se lee sobre el fucsia, así que en la zona de marca la alarma la da el
contraste —blanco translúcido— y no el tono.

**Cada sección con su carácter**

| Sección | Tratamiento | Por qué |
|---|---|---|
| Comunicado | Borde azul a la izquierda | Es texto editorial; un icono competiría con el chip de categoría |
| Tu unidad | Distintivo en azul suave | |
| Próxima reserva | **Bloque de calendario** (2 · SEP) | Una reserva es una fecha, y así se reconoce sin leer |
| Portería | **Superficie fucsia** | El fucsia significa acción en toda la app: algo te espera y no lo has resuelto |

Y los encabezados dejaron de ser todos la misma etiqueta gris en mayúsculas: ahora el título
tiene peso y, donde hay más que ver, la acción vive en el encabezado («Ver cartelera»).

**El degradado pasa a cubrir toda la vista, fijo a la pantalla**

Mary quiso probar el degradado en toda la pantalla y no solo en el tercio superior. Se probó
la versión directa —el degradado estirado con el alto del contenido— y **se descartó**: el
color de cada punto acababa dependiendo de cuántos datos tuviera la persona. Con tres
comunicados y dos reservas, la misma zona de la pantalla sería de otro color, y la marca
dejaría de ser una constante.

La versión que quedó fija el degradado **a la pantalla, no al contenido** (`position: fixed`
limitado al ancho de la columna móvil), y el contenido pasa por encima al desplazarse.

Cubrir todo el fondo cuesta dos señales, y las dos se recuperaron en otro soporte:

| Señal perdida | Cómo se recuperó |
|---|---|
| «Ver cartelera» era azul y por eso se leía como tocable; en blanco plano se confundía con el título | Pasa a una pastilla translúcida |
| La portería avisaba con superficie fucsia, que sobre fondo fucsia desaparece | Avisa con un filo fucsia a la izquierda, igual que el comunicado con el suyo |

El texto blanco se midió en todo el recorrido del degradado: 12,2:1 en el extremo azul, 9,2:1
a la mitad y 5,4:1 en el fucsia. Pasa AA en los tres puntos.

**El degradado pasa a todas las vistas del residente**

Ya no es solo el inicio: el degradado fijo es el fondo de toda la app del residente. Eso obligó
a dos correcciones:

- Los textos que van **sueltos, sin tarjeta** —títulos de sección en mayúsculas, párrafos de
  ayuda— estaban en gris oscuro y quedaban ilegibles sobre el color. Pasan a blanco.
- **La alerta de mora parecía un enlace.** Era una pastilla translúcida, idéntica a las de
  «Ver cartelera» y «Ver reservas», que son navegación. El dato más alarmante de la app
  —«$ 4.119.500 vencido · 78 días de mora»— estaba vestido de control. Ahora es una pastilla
  **blanca sólida con el rojo dentro**: el blanco le devuelve al rojo un fondo donde se lee, y
  la solidez la distingue de los controles translúcidos.

Esto último es la misma lección de ayer con el botón de cerrar sesión, al revés: allá se usó
el rojo donde no correspondía, aquí se le quitó el soporte donde sí hacía falta.

**El botón primario pasa al color de acción**

El azul marino de los botones se enturbiaba sobre el degradado. Pero el problema de fondo era
otro: **la regla decía una cosa y el código hacía la contraria.** El fucsia estaba definido
como «lo que puedes hacer» y todas las acciones de la app —pagar, reservar, radicar,
autorizar— usaban el azul, que es el color de «dónde estás».

La prueba estaba en el CSS: **`.boton--acento` existía con el estilo fucsia y no lo usaba
ninguna pantalla.** El color de acción estaba definido y muerto.

Ahora `.boton--primario` es fucsia y `.boton--acento` se eliminó, porque pasaron a ser lo
mismo. Texto blanco sobre el botón: 5,37:1, y 7,20:1 presionado.

El **filtro elegido** siguió el mismo camino, por la misma razón. Eso dejó dibujada la línea
entre los dos colores, que quedó escrita en las convenciones: **lo que se navega es azul
—la pestaña activa, la barra, el lateral— y lo que se acciona es fucsia.** Un filtro no es un
sitio donde estás, es un control que tocaste.

**La parte blanca**

Las tarjetas tenían filete de 1 px más una sombra apenas visible, y esa combinación es la que
las hacía ver de maqueta. Perdieron el filete, se apoyan solo en la sombra y el fondo se
profundizó de `#f5f5fb` a `#eceef7` para que se despeguen.

> ⚠️ **Al oscurecer el fondo, `--color-texto-tenue` se cayó del contraste AA** (bajó a
> 4,41:1). Hubo que oscurecerlo con él, a 4,62:1. **Los grises van amarrados al fondo:** si se
> vuelve a tocar `--color-fondo`, hay que volver a medirlos.

**Tres defectos encontrados al verificar**

1. **Texto centrado en las tarjetas.** `.fila` reparte con `space-between`, así que separaba
   el distintivo del contenido. Se creó `.tarjeta__cuerpo`. Regla: **`.fila` es para repartir,
   no para agrupar.**
2. **El hueco inferior no descontaba la safe-area**, que la barra inferior sí suma a su alto.
3. Un tercer «defecto» resultó no serlo: en capturas con `fullPage` la barra inferior aparece
   cortando el contenido, porque es `position: fixed`. En la app no ocurre.

---

### 2026-08-27 · Mary + IA (Claude) · El círculo «MR» dejó de cerrar la sesión

**El hallazgo**

Mary, recorriendo el demo, preguntó qué era el círculo «MR» de la barra: **creyó que era el
botón de volver**. En realidad son sus iniciales y **cerraba la sesión de un toque, sin
preguntar**. Si la persona que construye el producto lo leyó mal, cualquier residente lo hará.

Tres defectos en un solo control:

| | |
|---|---|
| Parecía identidad, hacía una acción | Un avatar invita a «ver quién soy», no a salir |
| Sin etiqueta visible | Solo tenía `title`, que en un teléfono no se muestra nunca |
| Destructivo e inmediato | Un toque accidental terminaba la sesión, sin confirmar |

Y medía 38 px, cuando el mínimo recomendado para el dedo son 44.

**Qué se hizo**

Se evaluaron tres salidas —abrir el perfil, un botón «Salir» explícito, o mover el perfil a
los accesos del inicio— y Mary eligió la primera: **el círculo abre una hoja de perfil** con
el nombre completo, el rol, la unidad y el correo, y dentro está «Cerrar sesión».

Arregla los tres defectos de una vez: el círculo significa lo que la gente espera, la app gana
el único sitio donde el residente ve quién es para el sistema, y la salida queda detrás de un
paso deliberado, que es lo que corresponde a algo irreversible.

**El botón de la hoja salió del rojo**

La primera versión pintaba «Cerrar sesión» con el rojo de error, y Mary notó que los colores
de la hoja no eran los de la app. Tenía razón, y el fallo era contra **nuestra propia regla**:
el rojo está reservado para la plata —mora, cuota vencida, cartera vencida—
([`08-convenciones.md`](./08-convenciones.md)). Cerrar sesión no es un error ni pierde nada, y
pintarlo de rojo le quitaba fuerza a la señal que sí tiene que alarmar. Ahora es un botón
neutro.

Vale como recordatorio: la regla estaba escrita y aun así se rompió al primer intento. Si
aparece un color fuera de los tokens de la superficie donde está, es un error, no una
variación.

**La barra, alineada**

La unidad y el avatar estaban centrados contra las dos líneas de la izquierda, así que
flotaban entre el logotipo y el título sin pertenecer a ninguno. Ahora la fila se alinea
abajo: quedan a la altura del título de la pantalla, que es la línea que la persona lee.

**Pendiente de decidir por el equipo**

La hoja muestra el rol tal como está en el modelo: «Propietario». Es el término legal, pero se
muestra igual para todas las personas. Si el equipo quiere una forma neutra, hay que cambiar
el vocabulario del dominio, no solo esta pantalla.

---

### 2026-08-27 · Mary + IA (Claude) · La marca en las vistas interiores y el botón de volver

**Qué se hizo**

*La marca en la barra.* El logotipo solo aparecía en el inicio. Se evaluaron dos ubicaciones
para llevarlo al resto de la app del residente y **Mary eligió la segunda**:

| Opción | Dónde va | Veredicto |
|---|---|---|
| 1 | Arriba a la derecha, sobre «Torre 1 · 402» | Descartada: el logotipo cambiaba de lado según la pantalla —izquierda en el inicio, derecha en las demás— y una marca que se mueve no se memoriza. Además la esquina derecha es la zona de controles (unidad y avatar), y una marca no es un control |
| **2 — aplicada** | Arriba a la izquierda, encabezando la barra, con el contexto debajo | La marca queda **en el mismo sitio en todas las pantallas**, inicio incluido. El saludo no se perdió: en el inicio pasa a la línea de abajo |

Cayeron dos reglas de CSS que quedaron sin uso: `.barra-superior__saludo` y
`.barra-superior__marca-unidad`.

*El botón de volver.* Tenía `padding: 0` y medía **unos 21 px de alto**, cuando el mínimo
recomendado para tocar con el dedo son **44 px**. Ahora es un botón de verdad, con borde,
fondo y foco visible, en `componentes/BotonVolver.tsx`.

Y estrenó tres pantallas que no tenían ninguna: **mi unidad, visitantes y correspondencia**
se abren desde los accesos directos del inicio y **no tienen pestaña en la barra inferior**,
así que la única salida era acertarle a la pestaña de inicio. El botón nombra su destino
(«Inicio», «Mi cuenta») en vez de decir solo «Volver», que obliga a recordar de dónde vienes.

---

### 2026-08-27 · Mary + IA (Claude) · Logotipo y tipografía — T-09 cerrada

**Qué se hizo**

Se cerró la identidad visual con el encuadre que dio Mary: **el público va de los 18 a los 60
años**. Eso convirtió la tipografía en un problema de legibilidad medible y no de gusto.

**Logotipo.** La casa de la marca seguida del nombre, en un componente
(`componentes/Logotipo.tsx`) que ahora usan las tres pantallas donde aparecía la palabra
escrita a mano: acceso, pantalla de carga y lateral de la consola. Va limpio sobre la
superficie, sin bloque de color detrás.

Se probaron y descartaron dos alternativas, las dos con la prueba delante:

| Descartada | Por qué |
|---|---|
| La casa dentro de una de las íes (`id⌂ky`) | Al tamaño de la barra lateral la casita se vuelve una mancha, y obliga a descifrar qué letra es. Caro para un nombre que hay que leer y decir en voz alta |
| La i en fucsia | **Desaparece** contra el extremo fucsia del degradado de marca |

**Tipografía.** Se mantiene la fuente del sistema, como decisión y no por omisión: es la que
cada persona ya lee en su teléfono, y respeta el tamaño de letra que tenga configurado en
Ajustes — que para alguien de 60 no es un detalle. Una tipografía propia exige ADR (peso,
funcionamiento sin conexión, ADR-0002).

Lo que sí cambió son dos cosas medibles:

| | Antes | Ahora |
|---|---|---|
| Tamaño base | 15 px | **16 px** |
| Texto más pequeño | 11,5 px | **12,8 px** |
| `--color-texto-tenue` sobre el fondo | **2,92:1 — no cumplía AA** | **4,70:1** |
| `--color-texto-suave` | 5,68:1 | 7,00:1 |

El gris tenue era el problema serio: se usa en las fechas de la cartelera y en las notas al
pie, o sea justo en texto chico, y no alcanzaba el mínimo de contraste.

**Una trampa de CSS que apareció al hacerlo**

`.lateral__marca span` estilaba cualquier `span` dentro de la marca de la consola. Al meter el
componente —que renderiza spans por dentro— el nombre del logotipo heredaba el estilo del
subtítulo. Se cambió por la clase `.lateral__marca-sub`. Vale la regla general: **no estilar
por etiqueta dentro de un contenedor que va a recibir componentes.**

**El logotipo entra a la app del residente**

Al revisar el resultado apareció un hueco: el logotipo solo se veía en el acceso, en el
destello de carga y en la lateral de la consola. **Dentro de la app del residente no había
marca en ninguna pantalla** — justo la cara que más se usa.

Se resolvió en la barra superior del inicio: donde decía «Inicio» ahora va el logotipo. Decir
«Inicio» cuando ya estás en el inicio no informa nada, así que el sitio estaba libre. En las
demás pantallas el título se queda, porque ahí sí dice dónde estás.

**Qué sigue**

T-09 queda cerrada. Subir la base de 15 a 16 px movió todas las pantallas; se revisaron
acceso, inicio del residente, estado de cuenta y consola sin desbordes, pero conviene que el
equipo recorra el resto del demo.

---

### 2026-08-27 · Sesión de IA (Claude), a pedido de Jeimy · Pagos a proveedores

**Qué se hizo**

Jeimy señaló que el módulo llamado "Pagos" no estaba diseñado para pagos: era una copia del
de recibos de caja. Tenía razón, y el problema era de raíz — **ese módulo es la plata que
ENTRA**, y no existía el de la plata que SALE.

- **"Pagos" pasó a llamarse "Recaudos"** y nació **Pagos a proveedores**, con su documento
  propio: el comprobante de egreso.
- **Directorio de proveedores**, con NIT, razón social, tipo de persona, dirección, cuenta
  del PUC contra la que se causa lo que factura, y sus tarifas de retención.
- **Un egreso retiene.** Baja la cuenta por pagar por el valor bruto y lo reparte entre lo
  retenido —que queda como pasivo, porque es plata de la DIAN— y lo que sale de caja (RN-91).
- **Causar un gasto dejó de ser pagarlo.** Se le quitó la casilla "ya está pagado": un gasto
  nace por pagar, y se paga emitiendo el egreso. Eran dos hechos económicos distintos
  metidos en un solo formulario.

**Sobre consultar la DIAN**

Jeimy pidió buscar el proveedor en la base de la DIAN. Se le explicó que **no existe una API
pública y gratuita** para eso —el RUT se consulta con autenticación y automatizarlo es un
servicio de terceros de pago— y que además la aplicación abre desde un archivo local, sin
servidor (ADR-0010). Ella respondió que por ahora bastaba con poder crear al proveedor, y así
quedó.

Lo que sí es real: **el dígito de verificación se calcula con el algoritmo de la DIAN**,
verificado contra cuatro NITs de dominio público (RN-90). De paso apareció que el NIT del
demo tenía mal el DV: `901.234.567-8` cuando le corresponde `-7`.

La consulta quedó aislada en una sola función, `Idiky.proveedores.consultarNit`: el día que
haya backend, conectar un servicio real es cambiar solo su cuerpo.

**Verificación** — siete suites en Chromium, todas pasan. La nueva comprueba el DV contra
NITs conocidos, el rechazo de un DV equivocado y de un NIT repetido, que Recaudos y Pagos
sean módulos distintos, que las retenciones se liquiden bien (2 % sobre 38.000.000 = 760.000,
ICA 0,966 por mil = 36.708), que lo retenido quede como **pasivo y no como menor pago**, que
anular el egreso devuelva el gasto a por pagar, y que no se pueda pagar dos veces el mismo
gasto. El balance sigue cuadrando en todos los casos.

**Qué sigue**

1. Falta declarar y pagar las retenciones a la DIAN: hoy se acumulan en `2365` y `2368` y
   nada las descarga (T-31).
2. Los gastos de un mismo proveedor se pagan juntos, pero no se puede hacer un abono parcial
   a un gasto: o se paga completo o no se paga.
3. Sigue pendiente que el contador valide los códigos del PUC (T-27).

---

### 2026-08-27 · Sesión de IA (Claude), a pedido de Jeimy · Tipos de comprobante

**Qué se hizo**

El administrador dejó de tener que saber contabilidad para registrar un ajuste.

Cada **tipo de comprobante** trae ahora su asiento definido, y son datos configurables, no
código. Para registrar un ajuste se elige el tipo, la fecha y el valor —y el propietario si
el tipo lo pide—; el sistema arma el asiento y se lo muestra antes de guardar. Antes había
que elegir cuenta por cuenta y cuadrar el débito contra el crédito a mano.

- **Nueve tipos sembrados.** Cinco que registra el administrador (intereses de mora, sanción,
  provisión de cartera, traslado al fondo de imprevistos, comisión bancaria) y cuatro que
  genera el sistema (causación de cuotas, recibo de caja, causación de gasto, comprobante de
  egreso). Los del sistema no se registran a mano, pero **se muestran con sus cuentas**:
  saber contra qué mueve un recibo de caja es lo que hace auditable el módulo.
- **Consecutivo propio por tipo** (RN-88): `NI-00001` los intereses, `NP-00001` las
  provisiones. Como en cualquier libro contable.
- **Gastos ya no pide la cuenta:** la categoría la decide, y la pantalla la informa.
- **El comprobante libre queda como salida de emergencia**, con una nota que dice lo obvio:
  si el ajuste se repite, hay que hacerle su tipo.

**Dos bugs que aparecieron al probar**

1. Los comprobantes sembrados gastaban `NI-00001` y `NP-00001`, pero los tipos arrancaban su
   consecutivo en 1: el primer comprobante del usuario habría **repetido el número**. Ahora
   el consecutivo se deriva de lo sembrado, así que sigue siendo correcto si mañana se agrega
   otro comprobante a la semilla.
2. El contador de comprobantes libres arrancaba en 3, herencia de cuando todos compartían
   consecutivo.

**Verificación** — seis suites en Chromium, todas pasan. La nueva comprueba lo esencial: que
en el formulario de ajustes **no quede ni una sola opción de cuenta** que el administrador
tenga que elegir, y lo mismo en el de gastos; que el asiento se muestre armado; que cada tipo
use su consecutivo; que se exija el propietario cuando corresponde; y que no se pueda
registrar a mano un tipo del sistema.

**Qué sigue**

1. Los tipos se ven y se usan, pero todavía no se crean ni se editan desde la pantalla: hay
   que agregar ese formulario para que el equipo defina los suyos sin tocar código (T-29).
2. Sigue pendiente que el contador valide los códigos (T-27).
3. Sigue pendiente el intercambio de información con la PWA (T-22).

---

### 2026-08-27 · Sesión de IA (Claude), a pedido de Jeimy · Los cinco niveles del PUC

**Qué se hizo**

El plan de cuentas pasa a tener la jerarquía completa del PUC, explícita:
**Clase · Grupo · Cuenta · Subcuenta · Auxiliar**.

- **Faltaba un nivel.** El auxiliar de ocho dígitos no existía, y el de seis estaba mal
  llamado "auxiliar" cuando en el PUC es **subcuenta** (el auxiliar es de siete u ocho).
  Corregido en el modelo y en toda la interfaz.
- **El código ya no se escribe entero: se arma por niveles.** Se elige la clase, de ahí el
  grupo, de ahí la cuenta, y solo se escriben los dos dígitos que el nivel nuevo agrega. El
  prefijo del padre se muestra fijo. Así es imposible teclear un código huérfano, que antes
  el sistema tenía que rechazar después.
- **La tabla muestra el nivel de cada cuenta** y se puede filtrar por nivel.
- **Regla nueva (RN-87):** abrirle una subcuenta a una cuenta transaccional la convierte en
  título, porque el movimiento baja al nivel nuevo. Si un parámetro estaba usando esa cuenta,
  la operación se bloquea con el motivo: si no, los documentos nuevos irían a un título.

**Verificación** — cinco suites en Chromium, todas pasan. La nueva cubre la cascada: que solo
el primer selector arranque habilitado, que elegir un padre habilite el siguiente, que avise
mientras el código está incompleto y si ya existe, que abrir un auxiliar convierta a la
subcuenta en título, y que el bloqueo por parámetro en uso funcione. Los estados y el balance
de prueba siguen cuadrando.

**Qué sigue**

1. Sigue pendiente que el contador valide los códigos (T-27).
2. Falta exportar el balance de prueba y el libro auxiliar a CSV.
3. Sigue pendiente el intercambio de información con la PWA (T-22).

---

### 2026-08-27 · Sesión de IA (Claude), a pedido de Jeimy · PUC editable

**Qué se hizo**

El plan de cuentas dejó de ser una constante del código: ahora es un **PUC colombiano
editable** que vive en los datos, con 86 cuentas a la medida de una copropiedad. Se agregan,
se renombran y se desactivan desde la nueva pantalla **Plan de cuentas**, que además trae el
**balance de prueba**.

- **Códigos de cuatro dígitos según el PUC** (Decreto 2650). Los de seis son auxiliares
  propios de la copropiedad, nivel que el PUC deja a criterio de cada entidad. Como una
  copropiedad es una ESAL, el grupo 41 se adaptó a sus conceptos (cuotas de administración,
  extraordinarias, intereses) en vez de los del PUC de comerciantes, que van por sector.
- **Parámetros:** qué cuenta usa cada documento, editable en la misma pantalla.
- **Cada documento guarda su cuenta** (RN-85). Es la decisión de fondo: cambiar un parámetro
  afecta a los documentos futuros, no a los pasados, así que reconfigurar el plan **no mueve
  la contabilidad de un mes cerrado**.
- Los estados pasaron a presentarse en **dos niveles**: la cuenta con su total y los
  auxiliares debajo. Volver a "Servicios" como una sola línea habría escondido vigilancia,
  aseo y servicios públicos, que es justo lo que mira la asamblea.

**Verificación** — cuatro suites en Chromium, todas pasan. La nueva cubre lo que importa: que
se rechace una cuenta huérfana y un código de largo inválido, que no se pueda desactivar una
cuenta que un parámetro está usando, que los documentos guarden sus cuentas, y —lo más
importante— que **cambiar un parámetro no reescriba los documentos viejos** mientras los
nuevos sí usan la cuenta nueva. Las cifras de los estados no cambiaron con la migración.

**⚠️ Lo que hay que hacer antes de usar esto en contabilidad real**

Los códigos son la adaptación convencional del PUC para propiedad horizontal, no una verdad
revelada. **El contador de la copropiedad tiene que revisarlos.** Se dejó todo editable y con
la advertencia en la propia pantalla.

**Qué sigue**

1. Que el contador valide el plan y ajuste lo que haga falta.
2. Falta exportar el balance de prueba y el libro auxiliar a CSV; el motor ya los calcula.
3. Sigue pendiente el intercambio de información con la PWA (T-22).

---

### 2026-08-27 · Sesión de IA (Claude), a pedido de Jeimy · Ajustes y partida doble

**Qué se hizo**

Módulo de **Ajustes**: comprobantes contables que mueven cuentas sin que entre ni salga
plata. Causar intereses de mora, provisionar cartera, cargar una sanción, trasladar
excedentes al fondo de imprevistos. Con plantillas para los casos que más se repiten, y con
la opción de armar el asiento desde cero.

**El cambio de fondo está debajo.** Hasta ahora el motor trabajaba con cuentas implícitas:
sabía sumar caja, cartera, anticipos y cuentas por pagar, pero esas cuentas no existían en
ninguna parte. Para poder decir "debito esta cuenta y credito esta otra" hubo que escribirlas:
ahora hay un **plan de cuentas** (`js/plan-de-cuentas.js`) y el motor lleva **partida doble**.
Todo lo que pasa —cuotas, pagos, gastos, ajustes— se convierte en asientos, y los estados se
arman sumando saldos de cuentas.

Eso no cambió ninguna cifra de lo que ya existía; sí cambió de dónde salen.

**Verificación** — las tres suites pasan. La nueva prueba de ajustes verifica lo que importa:
que un comprobante descuadrado **se rechace** (con el motivo en pantalla), que uno cuadrado
entre, que un ajuste a cartera llegue al saldo del cliente y a su extracto marcado como
ajuste, y que al anularlo el efecto se deshaga y el balance siga cuadrando.

**Dónde va cada cosa** — si entró o salió plata, es Pagos o Gastos. Si solo hay que mover
cuentas, es Ajustes. Quedó escrito en la pantalla del módulo, porque es la confusión natural.

**Qué sigue**

1. El plan de cuentas es corto y está fijo en el código. Si el equipo necesita el PUC real o
   cuentas propias, hay que hacerlo editable (T-25).
2. Falta el libro auxiliar por cuenta en pantalla: el motor ya lo calcula
   (`auxiliarDeCuenta`), pero no hay reporte que lo muestre.
3. Sigue pendiente el intercambio de información con la PWA (T-22).

---

### 2026-08-27 · Sesión de IA (Claude), a pedido de Jeimy · Reportes y estados financieros

**Qué se hizo**

`apps/contable/` gana dos módulos: **Gastos** y **Reportes**.

- **Reportes** (3): movimientos por cliente y fechas —el extracto donde cartera y pagos se
  juntan en una sola línea de tiempo, con saldo corrido—, **estado de resultados** y
  **estado de situación financiera**. Se imprimen o se guardan como PDF, y se bajan en CSV.
- **Gastos.** No estaba en lo pedido, pero un estado de resultados sin egresos no es un
  estado de resultados: solo tendría la mitad de arriba. Se agregó lo mínimo — causar un
  gasto, marcarlo pagado, anularlo con motivo — para que los dos estados sean reales.
- **Motor contable** (`js/contabilidad.js`): por causación, no por caja (RN-80 a RN-82).
  Todo hecho económico mueve cuatro cuentas, y de ahí el balance **cuadra por construcción**.

**Verificación** — el estado de situación financiera cuadra, y **sigue cuadrando** después
de conciliar un abono, registrar un gasto por pagar y anular un recibo; cada operación se
probó midiendo el descuadre, que se mantuvo en cero. Nueve pasos en Chromium abriendo el
archivo desde el disco, sin errores de consola. La impresión se verificó aparte: oculta la
barra lateral y los controles, y deja el documento solo.

**Dos cosas que hay que saber al leer los reportes**

1. **Hay dos cifras de cartera y las dos son correctas.** El módulo de Cartera muestra todo
   lo que deben, incluidas las cuotas ya facturadas del mes siguiente; el balance muestra
   solo lo causado a la fecha de corte. La pantalla lo explica al pie.
2. **"Caja y bancos" no es un saldo bancario conciliado**, es lo recaudado menos lo pagado.
   Para que lo fuera haría falta registrar saldos de apertura y una conciliación bancaria.

**Qué sigue**

1. Falta el resto de la contabilidad: proveedores como entidad, presupuesto anual contra
   ejecución, y saldos de apertura para que caja sea un saldo real (T-23).
2. Sigue pendiente definir el intercambio de información con la PWA (T-22).
3. RN-80 a RN-82 son **solo de la contable**: la PWA no tiene gastos ni estados. No hay que
   duplicarlas allá.

---

### 2026-08-27 · Sesión de IA (Claude), a pedido de Jeimy · Aplicación contable

**Qué se hizo**

Nace el segundo producto del repositorio: [`apps/contable/`](../apps/contable/README.md),
la aplicación de cartera, pagos y recibos de caja del administrador.

- **Sin compilación, a propósito** ([ADR-0010](./adr/0010-stack-aplicacion-contable.md)).
  HTML, CSS y JavaScript planos: se abre con doble clic en `index.html`. No es una
  preferencia técnica — quien la desarrolla no puede instalar nada en su computador, y un
  stack que el equipo no puede ejecutar no es un stack.
- **Tres módulos:** Cartera (quién debe y estado de cuenta por unidad), Pagos (bandeja de
  abonos informados por conciliar, y registro de lo que llega por fuera) y Recibos de caja
  (el libro, con los anulados).
- **Las mismas reglas que la PWA**, traducidas a JavaScript con los mismos números `RN-xx`.

**Restricciones medidas, no supuestas.** Al abrir un archivo desde el disco, Chromium
bloquea los módulos ES (`import`/`export`) y el `fetch` de archivos locales. Por eso el
código usa `<script src>` clásicos y los datos viven dentro de un `.js`. Está en el ADR.

**Verificación** — recorrido completo en Chromium abriendo `index.html` desde el disco:
nueve pasos de punta a punta sin errores de consola, y la anulación revisada aparte —
devuelve al saldo exactamente el valor del recibo, lo deja en el libro marcado como anulado,
y el consecutivo no se reutiliza (RC-00051 anulado, el siguiente es RC-00052).

**Corrección de rumbo.** La sesión anterior construyó cartera y pagos dentro de la PWA
creyendo que era el entregable de Jeimy. No lo era: **Jeimy trabaja en la contable, Mary en
la PWA.** Lo de la PWA se queda —la consola de Mary necesitaba cartera igual— pero el
entregable de Jeimy es este.

**Qué sigue**

1. **Definir qué información intercambian las dos aplicaciones y en qué dirección** (T-22).
   Hoy los abonos informados vienen sembrados en `apps/contable/js/datos.js`; ese es el
   punto exacto por donde se van a conectar.
2. **Decidir el alcance del resto de la contable** (T-23): egresos y gastos, proveedores,
   plan de cuentas, balances. Lo entregado es cuentas por cobrar; el otro lado no existe.
3. Ojo con las reglas duplicadas: una `RN-xx` que cambie hay que cambiarla en los dos
   productos el mismo día (§2.1 de `10-equipo-y-orquestacion.md`).

---

### 2026-08-26 · Mary + IA (Claude) · Identidad visual: azul y fucsia

**Qué se hizo**

Mary pidió una paleta con fucsia y azul, **combinados**, no uno subordinado al otro. Se
propusieron dos direcciones (azul de marca con fucsia de acento, y la inversa) y se eligió
combinarlas repartiendo el trabajo entre las dos:

- **Azul tinta `#1d2e7a` = estructura.** Dónde estás: barra superior, lateral del admin,
  botón primario, pestaña activa, foco, enlaces.
- **Fucsia `#c41e8c` = acción y atención.** Qué puedes hacer: contadores, botón de acento.
- **Las dos juntas** en una sola superficie por pantalla: la tarjeta de saldo del residente y
  la barra lateral de la consola, con un degradado de azul a fucsia. Es la firma de la marca.

Los neutros dejaron de ser grises verdosos y ahora tiran a azul (`#f5f5fb`, texto `#171935`):
un gris neutro al lado de un color saturado se ve sin decidir.

**Una decisión que conviene no deshacer sin pensarlo**

En este producto **el rojo significa plata** — mora, cuota vencida, cartera vencida. En la
primera propuesta con fucsia dominante ese rojo perdía fuerza, porque el fucsia le quedaba
cerca en tono y competía justo con la señal que más tiene que alarmar. Por eso el fucsia
quedó como acento y no como color de marca, y el rojo mandó solo. Está anotado en el
encabezado de `tokens.css` y en [`08-convenciones.md`](./08-convenciones.md).

**Sobre el degradado**

Se probó una versión con más peso del azul (el azul puro pasada la mitad del recorrido) y se
descartó: Mary prefirió el reparto original, donde la tarjeta de saldo recorre el degradado
completo de azul a fucsia. La lateral de la consola sí mantiene el azul más tiempo, porque es
una barra alta que el administrador tiene delante todo el día.

De ese intento sí quedó algo: los dos degradados salieron del CSS de los componentes y pasaron
a `tokens.css` como `--degradado-marca` y `--degradado-marca-vertical`. Estaban repartidos
entre `base.css` y `layout.css`, así que reequilibrar la marca obligaba a editar dos archivos
y acordarse de los dos. Ahora es cambiar unos números en el archivo donde vive la identidad,
que es lo que dicen las convenciones.

**Qué se tocó**

`tokens.css` (paleta, reparto y degradados), `base.css` y `layout.css` (pasan a consumir el
token), los dos SVG del logo, los PNG del manifest, el `theme-color` y el `background_color`. El empaquetador
del demo ahora **lee `--color-marca` de los tokens**, para que el `theme-color` no se
desactualice en el próximo cambio de identidad.

Verificado en Chromium a 390×844 y 1280×800, sin errores de consola.

**Qué sigue**

T-09 sigue en curso: faltan el **logotipo definitivo** y la **tipografía** (hoy usa la fuente
del sistema). Los colores ya están.

---

### 2026-08-26 · Mary + IA (Claude) · Revisión del repositorio y alcance declarado

**Qué se hizo**

*Revisión del código existente.* Se verificó que el demo compila (`npm run build` pasa) y
que las reglas del [`CLAUDE.md`](../CLAUDE.md) se están cumpliendo: ninguna pantalla importa
`semilla.ts` ni `almacen.ts`, y las 16 pantallas declaran su caso de uso. Se encontraron
**cuatro bugs y tres deudas de arquitectura** (T-15 del tablero):

| Hallazgo | Dónde | Estado |
|---|---|---|
| **Fechas y horas en UTC**: `formatearFechaHora()` cortaba la cadena sin convertir. Un pago a las 8:30 p.m. del 26 se mostraba como «27 ago, 01:30» | `utilidades/formato.ts` | ✅ Corregido |
| **La PWA no tenía íconos instalables**: `index.html` apuntaba a un PNG inexistente y el manifest solo declaraba SVG | `public/`, `manifest.webmanifest` | ✅ Corregido |
| **Visitante autorizado a futuro aparecía activo hoy**: no se validaba `vigenciaDesde` | `dominio/reglas.ts` | ✅ Corregido (nuevo estado `programado`) |
| **Doble toque perdía escrituras**: `ejecutar()` clonaba la `bd` del closure | `estado/DatosContext.tsx` | ✅ Corregido (referencia + candado) |
| *Deuda:* las reglas se validan **solo en la UI** — `crearReserva()` no llama a `validarReserva()`. Al pasar a backend, la validación queda del lado equivocado | `datos/repositorio.ts:205` | ⬜ Abierta |
| *Deuda:* `imputarPago()` (RN-06) es código muerto; `PagoPage` reimplementa la imputación | `dominio/reglas.ts:113` | ⬜ Abierta |
| *Deuda:* RN-22 no filtra por copropiedad, viola RN-01 | `datos/repositorio.ts:175` | ⬜ Abierta |

No hay pruebas, ni linter, ni CI.

*Alcance declarado.* Mary describió el producto que se quiere construir: cuota del mes,
informe de estado de cuenta, paz y salvo descargable, comprobante de pago, solicitudes al
administrador, zonas comunes, citaciones de asamblea, transmisión en vivo, votaciones,
poderes entre copropietarios, acta y coeficientes.

**Decisiones que esto obligó**

1. **La asamblea pasa a ser el núcleo del producto.** Seis de los doce puntos pedidos son
   asamblea. Estaba en la fase 4 del roadmap; **se movió a la fase 2**.
2. **Se agregaron 12 casos de uso** al catálogo (CU-R-18…24, CU-A-17…21) y 3 de sistema
   (CU-S-07…09). El catálogo pasó de 33 a 45 casos de uso.
3. **Se agregaron 12 reglas de negocio** (RN-26 a RN-37) para poderes, quórum, votación,
   acta y documentos. Todas marcadas *pendiente*: ninguna está implementada.
4. **Se modeló el módulo de asambleas y documentos** en `05-modelo-de-datos.md`: Asamblea,
   PuntoOrdenDelDia, Asistencia, Poder, Votacion, Voto, ResultadoVotacion, Acta y Documento.
5. **Dos ADR quedan bloqueando trabajo**: ADR-0006 (generación de PDF) y ADR-0007
   (transmisión en vivo). Sin ellos no se puede empezar ni el paz y salvo ni la asamblea
   transmitida.

**Lo que se construyó**

- **CU-R-24 — Consultar mi coeficiente** (`MiUnidadPage.tsx`, ruta `/app/unidad`, con acceso
  desde el inicio). Muestra el coeficiente y, sobre todo, **qué determina**: la cuota del mes
  y el peso del voto en asamblea. El peso del voto sale de `pesoDelVoto()`, que es la única
  definición de RN-27 — cuando se construya la votación debe llamar ahí, no volver a leer
  `unidad.coeficiente`.
- **Los cuatro bugs corregidos** (tabla de arriba). Los íconos PNG de la PWA se generan con
  `apps/pwa/herramientas/generar-iconos.py`, un rasterizador de librería estándar: no había
  ImageMagick en el entorno y agregar una dependencia de imagen rompía la regla del
  `CLAUDE.md`. Si cambia el logo, hay que volver a correrlo.

Verificado en Chromium a 390×844 con zona horaria de Bogotá: el comprobante de un pago hecho
a las 18:35 ahora dice «26 ago, 18:35» y no la hora UTC. Sin errores de consola.

**Cómo mostrar el demo**

Se agregó `apps/pwa/herramientas/empaquetar-demo.py`, que empaqueta `dist/` en **un solo HTML
autocontenido**. Sirve para mostrarle el demo a alguien que no tiene el repositorio ni Node:
se abre con doble clic o se sube a cualquier hosting estático.

```bash
cd apps/pwa && npm run build && python3 herramientas/empaquetar-demo.py
```

Funciona porque el demo no tiene backend. **Cada persona que lo abra tiene su propia copia de
los datos en su navegador**: nadie ve lo que hace el otro. Para una demostración es una
ventaja; para trabajar sobre los mismos datos no sirve, y eso es justamente lo que resuelve
la fase 2a.

**Lo que quedó marcado como supuesto, no como decisión**

El quórum en coeficientes y el tope de poderes se escribieron como supuestos con **(?)**, no
como reglas cerradas. (El **voto ponderado por coeficiente** sí quedó confirmado por Mary ese
mismo día: RN-27 pasó de supuesto a regla implementada.) En particular, **el tope
legal de poderes de la Ley 675 de 2001 no se escribió con una cifra concreta porque no se
verificó el artículo** — implementar RN-30 con un número inventado sería un error con
consecuencias jurídicas. Es la tarea T-11.

**Qué sigue**

1. Responder §3 bis (asambleas) y §3 ter (documentos) del levantamiento — **bloquean el
   diseño del núcleo**.
2. Decidir si visitantes, correspondencia y cartelera siguen en el producto: están
   implementados pero nadie los mencionó (T-12).
3. Escribir ADR-0006 y ADR-0007 (T-13, T-14).
4. Confirmar la asignación de zonas: Mary indicó que trabajará en la app móvil, hoy
   asignada a Jeimy en `10-equipo-y-orquestacion.md` (T-03).

---

### 2026-08-26 · Sesión de IA (Claude), a pedido de Jeimy · Cartera y pagos

**Qué se hizo**

Módulo de cartera y módulo de pagos, separados a propósito: cartera responde *quién debe y
por qué*, pagos maneja *la plata que entra*.

- **Abonos parciales.** El modelo era todo-o-nada: una cuota se pagaba completa o no se
  pagaba. Ahora `Cuota` tiene `saldo` además de `valor`, y `Pago` tiene `imputaciones[]`
  con cuánto se aplicó a cada cuota (RN-75, RN-76).
- **Recibo de caja.** El antiguo `comprobante` era un número suelto; ahora el pago **es**
  el recibo: consecutivo `RC-<NNNNN>` que se asigna al aplicarlo, y que se anula con motivo
  en vez de borrarse (RN-77, RN-78).
- **El propietario informa a qué corresponde su abono** (CU-R-30). Consigna por fuera,
  reporta desde su app con el concepto escrito por él, y el pago queda `reportado` sin
  tocar la cartera hasta que la administración lo concilia (RN-79).
- **Conciliación** (CU-A-27): el administrador ve lo que el propietario escribió, con el
  reparto por antigüedad ya sugerido, y lo ajusta antes de aplicar.
- De paso: `imputarPago` (RN-06) estaba definida y sin usar, y las pantallas reimplementaban
  el orden por su cuenta. Ahora la regla se usa de verdad. También se corrigió RN-22, que
  buscaba cuotas duplicadas sin filtrar por copropiedad.

**Verificación** — `npm run build` pasa. Recorrido completo en navegador (Chromium): los dos
flujos de punta a punta y la anulación, que devuelve al saldo exactamente el valor del
recibo y deja el registro marcado, no borrado.

**Supuestos que hay que confirmar con el equipo**

Se construyó sin haber cerrado tres decisiones. Si alguna cambia, cambia el módulo:

1. **El propietario informa antes, no después.** Se asumió el flujo de dos caras
   (reportar → conciliar). La alternativa era un simple campo de texto que digita el
   administrador: mucho menos trabajo, y menos útil.
2. **La deuda es de la unidad, no de la persona.** Es como funciona en propiedad
   horizontal, pero si se quiere un estado de cuenta consolidado por propietario con
   varios inmuebles, hay que agregarlo.
3. **No hay intereses de mora ni saldo a favor aplicable.** El excedente de un pago se
   guarda como `saldoAFavor` pero todavía no se puede usar contra una cuota futura.

**Nota de zonas (docs/10):** este trabajo tocó `dominio/`, `datos/`, `features/admin/` y
`features/residente/` — o sea las zonas de los tres. Vale la pena revisarlo juntos antes de
seguir repartiendo tareas por zona.

> **Corrección posterior, misma fecha.** Este módulo se construyó a pedido de Jeimy, pero
> quedó dentro de la PWA, que es el producto de **Mary**. Jeimy trabaja en la **aplicación
> contable de escritorio**, que es un programa aparte y todavía no tiene stack ni ubicación
> definidos (ver [`10-equipo-y-orquestacion.md`](./10-equipo-y-orquestacion.md) §1.1).
> Lo construido **sirve igual**: la consola necesitaba cartera y pagos. Pero no es el
> entregable de Jeimy, y las reglas RN-75 a RN-79 son justamente la parte que las dos
> aplicaciones van a compartir.

**Qué sigue**

1. Confirmar o corregir los tres supuestos de arriba.
2. Decidir si el saldo a favor se aplica automáticamente al generar la cuota siguiente.
3. Sigue pendiente cerrar [`12-levantamiento-pendiente.md`](./12-levantamiento-pendiente.md).

---

### 2026-08-26 · Sesión de IA (Claude) · Arranque del repositorio

**Qué se hizo**

- Estructura del repositorio: `docs/` (documentación) y `apps/pwa/` (demo).
- Documentación base: visión y alcance, glosario del dominio de propiedad horizontal,
  actores y matriz de permisos, catálogo de 33 casos de uso con su detalle, modelo de datos
  con 25 reglas de negocio numeradas, arquitectura, convenciones, roadmap de 5 fases.
- Cinco ADR: stack, estrategia multiplataforma, capa de datos con adaptadores,
  autenticación simulada, código visual de visitantes.
- Demo PWA funcional (React + TypeScript + Vite) con 20 casos de uso implementados,
  datos simulados persistentes e instalable como PWA.
- Documentación de trabajo en equipo para Jeimy, Mary y Daniel: zonas de propiedad de
  código, protocolo para archivos compartidos, flujo de git y tablero de tareas.
- Documento de levantamiento pendiente con las preguntas abiertas del producto.

**Decisiones tomadas** — ADR-0001 a ADR-0005 (ver [`adr/`](./adr/)).

**Qué sigue**

1. El equipo responde [`12-levantamiento-pendiente.md`](./12-levantamiento-pendiente.md).
2. Recorrer el demo y anotar observaciones aquí mismo.
3. Ajustar el catálogo de casos de uso al alcance real antes de construir más.

**Advertencia para quien retome:** no des el alcance del demo por definitivo. Léelo como
"esto es lo que se puede hacer con esta arquitectura", no como "esto es lo que el producto
va a ser".
