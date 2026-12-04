# Casos de uso — Administrador (consola web)

> Índice maestro: [`../04-casos-de-uso.md`](../04-casos-de-uso.md)
> Reglas de negocio: [`../05-modelo-de-datos.md`](../05-modelo-de-datos.md#reglas-de-negocio)

---

### CU-A-01
## CU-A-01 — Ver tablero de indicadores

- **Actor principal:** Administrador
- **Precondiciones:** Tiene una copropiedad activa.
- **Resultado esperado:** En 10 segundos sabe cómo está la copropiedad hoy.

**Flujo principal**
1. El sistema calcula y muestra:
   - Recaudo del mes y porcentaje sobre lo facturado.
   - Cartera total en mora y número de unidades morosas.
   - PQRS abiertas y cuántas están fuera de SLA.
   - Reservas pendientes de aprobación.
   - Correspondencia sin entregar.
2. Cada indicador enlaza a su módulo.

**Reglas de negocio**
- RN-18: el porcentaje de recaudo se calcula sobre las cuotas del periodo actual.

**Estado en el demo:** ✅ — `src/features/admin/TableroPage.tsx`.

---

### CU-A-02
## CU-A-02 — Administrar unidades y residentes

- **Actor principal:** Administrador
- **Resultado esperado:** El censo de la copropiedad está correcto y actualizado.

**Flujo principal**
1. El sistema lista las unidades con torre, número, coeficiente, residentes y saldo.
2. El administrador puede buscar por torre, número o nombre de residente.
3. Al abrir una unidad ve su ficha: datos, ocupantes, cartera y actividad reciente.
4. **Aquí no se crea a nadie** (2026-10-02). Si la unidad no tiene propietario, el botón
   **Registrar propietario** lleva a Registros (CU-A-26) con la unidad escogida: el trámite con
   soportes es el único camino (RN-63). Antes había un «Vincular» que creaba a cualquiera,
   incluso arrendatarios, sin fotos ni autorización de datos; se quitó.

**Flujos alternativos**
- A1. **Inhabilitar** a un residente, con motivo (RN-61, RN-65). Queda en el histórico.
- A1b. **Cambio de propietario** (se vendió la unidad): al inhabilitar a un propietario se escoge
  ese motivo y, si la unidad queda sin dueño, el sistema lleva a registrar al nuevo. **Los
  arrendatarios siguen**: los hereda el nuevo propietario. Lo que el anterior dejó en curso se
  anula con ese motivo. Si queda otro propietario, se avisa que también hay que inhabilitarlo
  si vendió. Mientras se registra al nuevo, la unidad está sin propietario: es la única excepción
  a RN-20, y dura lo que dura el trámite.
- A2. Crear una unidad nueva → *fase 2* (normalmente se cargan al constituir la copropiedad).

**Reglas de negocio**
- RN-19: la suma de los coeficientes de una copropiedad debe ser 100 %.
- RN-20: una unidad debe tener siempre al menos un propietario.

**Estado en el demo:** ✅ — `src/features/admin/UnidadesPage.tsx` (listar, buscar, ver ficha
e inhabilitar con motivo).

---

### CU-A-03
## CU-A-03 — Consultar cartera y morosidad

- **Actor principal:** Administrador
- **Resultado esperado:** Sabe quién debe, cuánto y desde cuándo, para gestionar la cobranza.

**Flujo principal**
1. El sistema lista las unidades con saldo, cuotas vencidas y días de mora.
2. El administrador filtra por estado (todas / al día / en mora) y ordena por saldo.
3. Al abrir una unidad ve el detalle de sus cuotas.

**Reglas de negocio**
- RN-21: los días de mora se cuentan desde la cuota vencida más antigua.

**Estado en el demo:** ✅ — `src/features/admin/CarteraPage.tsx`.

---

### CU-A-04
## CU-A-04 — Registrar un pago manual

- **Actor principal:** Administrador
- **Precondiciones:** La unidad tiene cuotas pendientes.
- **Disparador:** Un residente pagó por consignación o en efectivo.
- **Resultado esperado:** La cuota queda `pagada` con el medio y la referencia del pago.

**Flujo principal**
1. El administrador busca la unidad y selecciona la(s) cuota(s).
2. Indica medio (`transferencia` | `efectivo` | `pse` | `otro`), fecha y referencia.
3. Confirma; el sistema registra el `Pago` y actualiza la cartera.

**Reglas de negocio**
- RN-06 (imputación a la deuda más antigua), RN-77 (recibo de caja con consecutivo único; antes RN-07).

**Estado en el demo:** ✅ — `src/features/admin/CarteraPage.tsx` (acción "Registrar pago").

---

### CU-A-05
## CU-A-05 — Generar cuotas del periodo

- **Actor principal:** Administrador — **es el único que puede crear cuotas**, y solo las de
  su copropiedad (RN-49).
- **Precondiciones:** La sesión es de un administrador de esa copropiedad. No existen ya cuotas
  ordinarias del periodo.
- **Disparador:** Inicio de mes.
- **Resultado esperado:** Todas las unidades quedan con su cuota del periodo.

**Flujo principal**
1. El administrador elige periodo (`AAAA-MM`) y tipo (`ordinaria` | `extraordinaria`).
2. **Si es extraordinaria**, escribe la **justificación**: para qué se aprobó el cobro y en qué
   acta de asamblea, **citando su fecha**. Sin ella el sistema no deja continuar (RN-46, RN-47).
3. Indica el valor base o el valor total a prorratear.
4. El sistema calcula el valor por unidad y muestra una **previsualización**.
5. El administrador confirma; el sistema crea las cuotas en estado `pendiente`, y las
   extraordinarias quedan con su acta guardada.

**Cuota ordinaria automática (CU-S-01, RN-225; Mary, 2026-11-10).** En Cartera, la tarjeta
**«Cuota mensual automática»** se configura una vez: concepto, valor por punto de coeficiente y
día del mes (1 a 28). Desde ese día, si el mes todavía no tiene su ordinaria, Idiky la genera
sola para todas las unidades, con el mismo cálculo y vencimiento que la generación manual, y
**nunca dos veces el mismo mes** (RN-22). Se apaga cuando se quiera, y lo generado queda en su
historial. Las **extraordinarias siguen siendo a mano**: cada una necesita su acta. En el demo
el proceso corre al abrir la app y al guardar la configuración; en la fase 2 lo corre el
servidor. Como toca la cartera, se acuerda con la contable de Jeimy; en BLOKY: T-49.

> **Una cuota extraordinaria siempre se aprueba en asamblea** (decisión del equipo,
> 2026-08-27), y el soporte es **el acta**. A diferencia de las multas o de la tasa de interés,
> aquí **no existe la opción «reglamento»**.
>
> Y hay algo más: la asamblea no aprueba «una extraordinaria», aprueba una extraordinaria
> **para algo** —mejorar las zonas comunes, reparar un daño del edificio, automatizar la
> entrada—. Tiene **destinación específica**. El concepto es **texto libre**, porque el «para
> qué» no cabe en una lista, pero lo que se escribe es la destinación que aprobó el acta
> (RN-48): poner otra cosa es cobrar por algo que nadie votó.
>
> Ver [`../05-modelo-de-datos.md`](../05-modelo-de-datos.md) §3 bis.

**Flujos alternativos**
- A1. El periodo ya fue generado → el sistema lo impide (RN-22).
- A2. El módulo de asambleas todavía no existe (CU-A-20) → el acta se cita en la justificación,
  con su fecha. Cuando exista el módulo, esa referencia se enlaza con el acta de verdad.
  **Lo que no se admite nunca es una extraordinaria sin justificación.**
- A3. El residente abre su estado de cuenta y toca la cuota extraordinaria → **lee la
  justificación**: para qué se aprobó y en qué asamblea. Ese es el punto de pedirla.

**Reglas de negocio**
- RN-22: no se puede generar dos veces la cuota ordinaria del mismo periodo.
- RN-05: las extraordinarias se prorratean por coeficiente.
- RN-23: la fecha de vencimiento por defecto es el día 10 del periodo.
- RN-46: una cuota extraordinaria exige el acta de asamblea que la aprobó.
- RN-47: el cobro exige una justificación escrita que cite el acta y su fecha.
- RN-48: el concepto es texto libre, pero describe la destinación que aprobó el acta.
- RN-49: solo el administrador de esa copropiedad crea cuotas.

**Estado en el demo:** ✅ — `/admin/cartera`, botón «Generar cuotas». La extraordinaria no se
puede generar sin el acta y sin el «para qué»: el botón queda deshabilitado **diciendo qué
falta**, y `generarCuotas()` lo vuelve a comprobar. Y el copropietario lo lee desde su estado de
cuenta, plegado bajo «¿Por qué se cobra?».

---

### CU-A-06
## CU-A-06 — Aprobar o rechazar reservas

- **Actor principal:** Administrador
- **Precondiciones:** Existen reservas en estado `solicitada`.
- **Resultado esperado:** La reserva queda `confirmada` o `rechazada` y el residente se entera.

**Flujo principal**
1. El sistema lista las reservas pendientes, las más próximas primero. El tablero avisa las que
   vencen en menos de 48 horas (RN-122).
2. El administrador aprueba o rechaza; al rechazar indica el motivo.
3. El sistema actualiza el estado, libera la franja si fue rechazada y le deja un mensaje al
   residente, con el motivo si es un rechazo (RN-123).
4. Si nadie contesta y llega la hora del turno, la solicitud vence sola (RN-122, CU-S-03).

La tabla muestra también si el residente aceptó las condiciones (RN-124) y cuántos invitados
tiene en lista (RN-126).

**Flujo alternativo — cancelar una reserva confirmada (RN-115)**
- A1. En una reserva confirmada **cuyo turno no ha empezado** (RN-128), «Cancelar» pide el motivo, que es
  obligatorio, y muestra el mensaje que le llegará a quien reservó.
- A2. Confirma: la reserva queda cancelada, con el motivo, y el mensaje queda escrito.

**Flujo alternativo — la plata de la reserva (RN-118 a RN-121)**
- A3. Si la reserva pide depósito, «Recibí el depósito» deja constancia de que se recibió.
- A4. Después del turno, **si mueve plata** (cobro, depósito o multa), la reserva aparece en
  «Por cerrar»; las demás se cierran solas como usadas al terminar el turno (RN-129). «Cerrar»
  pregunta qué pasó:
  - **Se usó:** cómo quedó la zona (bien, o con daños o faltantes descritos) y una foto
    opcional. Si hubo novedades y se recibió el depósito, cuánto se retiene y por qué.
  - **No se presentó:** el depósito se devuelve completo. Si la zona tiene multa, la
    administración puede marcar «Abrir el proceso por la multa».
- A5. Antes de confirmar, la consola muestra lo que se mueve: el cobro por uso al estado de
  cuenta y el depósito que se devuelve o se retiene. Al cerrar, se genera la cuota `uso_zona` y
  queda el registro.
- A6. En una reserva cancelada fuera de plazo, «Abrir proceso» abre el proceso por la multa del
  catálogo, con los hechos ya redactados. Hay un solo proceso por reserva.

La tabla muestra cuántas personas van (RN-113), el depósito y el cierre de cada reserva, y
marca las que el residente canceló fuera de plazo (RN-112).

**Reglas de negocio**
- RN-09 (una sola reserva confirmada por franja en la zona exclusiva; en la compartida, hasta
  el aforo, RN-111), RN-08 (mora bloquea), RN-112, RN-113, RN-115, RN-118 a RN-124, RN-126.

**Estado en el demo:** ✅ — `src/features/admin/ReservasAdminPage.tsx`.

---

### CU-A-07
## CU-A-07 — Atender la bandeja de PQRS

- **Actor principal:** Administrador
- **Resultado esperado:** Ninguna PQRS queda sin respuesta dentro del SLA.

**Flujo principal**
1. El sistema lista las PQRS con radicado, unidad, tipo, estado, fecha límite y semáforo de SLA.
2. El administrador abre una, responde y cambia su estado.
3. La respuesta queda visible para el residente (CU-R-08).

**Flujos alternativos**
- A1. Filtrar por estado o por vencidas.
- A2. Reasignar a un responsable → *fase 2*.

**Reglas de negocio**
- RN-13 (SLA 15 días), RN-24: al responder por primera vez la PQRS pasa a `en_gestion`.

**Estado en el demo:** ✅ — `src/features/admin/PqrsAdminPage.tsx`.

---

### CU-A-08
## CU-A-08 — Publicar un comunicado

- **Actor principal:** Administrador
- **Resultado esperado:** Todos los residentes ven el comunicado en su cartelera.

**Flujo principal**
1. El administrador escribe título, cuerpo y elige categoría.
2. Opcionalmente lo marca como **fijado** y define fecha de vigencia.
3. Publica; el comunicado aparece de inmediato en la app de los residentes.

**Flujos alternativos**
- A1. Guardar como borrador → *fase 2*.
- A2. Enviar como notificación push → *fase 3*.

**Reglas de negocio**
- RN-15: los `urgente` se destacan en el inicio del residente.

**Estado en el demo:** ✅ — `src/features/admin/ComunicadosAdminPage.tsx`.

---

### CU-A-09

> **Ampliación 2026-11-27 (RN-481):** la minuta del edificio también recibe las **novedades del personal** (Aseo, Mantenimiento, Piscina): dónde, qué pasó y una foto, desde la consola o el celular. Mantenimiento puede unirla a una PQRS de daño. Pantalla: `features/admin/NovedadDelPersonal.tsx`; prueba: `novedades-personal.spec.ts`.
## CU-A-09 — Registrar correspondencia recibida

- **Actor principal:** **Portería** (CU-P-01). El administrador la gestiona de respaldo, y es
  quien lo hace hoy porque la consola de portería todavía no existe (T-08).
- **Resultado esperado:** El residente sabe que tiene un paquete y queda constancia de la entrega.

**Flujo principal**
1. Se registra unidad destino, tipo (`paquete` | `carta` | `domicilio`), remitente y
   observaciones. El sistema guarda **quién lo recibió del mensajero** (`registradoPor`,
   RN-52): es el comienzo de la cadena de custodia.
2. El sistema crea el registro en estado `en_porteria` y notifica al residente.
3. Al entregarlo, se registra quién lo recibió y la fecha → estado `entregada`.

**Reglas de negocio**
- RN-25: la correspondencia entregada no se puede editar, solo consultar.
- RN-52: la portería registra y entrega; queda constancia de quién recibió.

**Estado en el demo:** ✅ — `src/features/admin/CorrespondenciaAdminPage.tsx`.

---

> **A partir de aquí: casos de uso del alcance declarado el 2026-08-26**
> ([`../12-levantamiento-pendiente.md` §0](../12-levantamiento-pendiente.md)).
> Ninguno está implementado. Los supuestos marcados **(?)** están pendientes de confirmar.

---

### CU-A-12
## CU-A-12 — Convocar la asamblea y emitir las citaciones

- **Actor principal:** Administrador
- **Precondiciones:** Existe la copropiedad con sus unidades y coeficientes al día (CU-A-21).
- **Disparador:** Llega la fecha de la asamblea ordinaria, o el consejo pide una extraordinaria.
- **Resultado esperado:** Todos los copropietarios reciben la citación formal (CU-R-20) y la
  asamblea queda creada con su orden del día.

**Flujo principal**
1. El administrador crea la asamblea. **Lo primero es la modalidad** (ADR-0007), porque decide
   qué más hay que pedir y qué va a ver el copropietario:

   | Modalidad | Se exige | El copropietario ve |
   |---|---|---|
   | Presencial | **Lugar** | Dónde es y a qué hora |
   | Virtual | **Enlace** de Zoom, Meet, Teams o Vimeo | El botón para entrar a la reunión, o ver la transmisión |
   | Mixta | **Lugar y enlace** | Los dos, y escoge cómo asiste |

   Después: tipo (ordinaria | extraordinaria), fecha, hora y qué la convoca.
2. Redacta el orden del día como una lista de puntos; marca cuáles se someten a votación y, en
   cada uno, **qué mayoría exige**: simple (art. 45), calificada del 70 % (art. 46) o
   **unanimidad** si el reglamento la pide (RN-224); y si es **decisión económica** (se cuenta por
   coeficiente) o **no económica** (según el edificio), o lo deja para cuando abra la votación (RN-211).
   Un punto puede ser una **elección** (consejo, comité de convivencia o revisor fiscal, RN-472):
   antes de preparar la votación se reciben las postulaciones —la administración registra al
   revisor fiscal y a quien se postule en la sala— y la votación trae a los candidatos y el voto
   en blanco. Con la asamblea convocada, la administración publica los **documentos para la
   asamblea** y responde las **preguntas** de los propietarios (RN-473). Arriba de Asambleas, el
   **calendario legal de la ordinaria** dice las fechas de la ley y en qué va cada una (RN-475).
   Los **recordatorios** a los propietarios salen solos según la parametrización del edificio
   (por defecto 8 días antes, el día anterior y el mismo día); en cada asamblea convocada se ve lo
   que salió y el próximo, y se puede mandar uno a mano (RN-476). También fija el **plazo de los
   poderes** (RN-309): hasta verificar el quórum, hasta el día anterior o unos días antes.
3. El sistema valida la antelación (RN-33; Ley 675, art. 39): la **ordinaria** se cita con al
   menos **15 días calendario** y, si no, no deja convocar; la **extraordinaria** solo avisa,
   porque su plazo lo fija el reglamento. La segunda convocatoria no se mide (art. 41).
4. El sistema genera la **citación** (RN-219): documento con número `CIT-AAAA-NNNN` y código de
   verificación, con fecha, hora, modalidad, lugar o enlace, qué la convoca, el orden del día,
   el aviso de la segunda convocatoria si no hay quórum (art. 41) y la nota de poderes. Va a
   **cada propietario** —no al arrendatario—: en la app siempre, al correo si lo tiene y, si no
   tiene correo, **impresa**, que la administración entrega y marca «Entregada». Se publica
   fijada en la cartelera. Queda la **constancia**: a quién, cuándo y por dónde (Mary,
   2026-10-12). El envío es simulado: el demo no manda correos.
5. La asamblea queda en estado `convocada`.

**Flujos alternativos**
- A1. No se alcanza el quórum el día de la asamblea → segunda convocatoria (CU-A-17 A2, RN-216),
  con su propia citación.
- A4. La asamblea ya estaba convocada sin citación (las del demo) → «Emitir la citación».
- A2. **El orden del día no se cambia después de convocar** (Mary, 2026-10-13). La citación ya se
  envió con él, y en la extraordinaria no se decide nada que no esté en ella (Ley 675, art. 39). Si
  el administrador se equivocó, **cancela** la asamblea (A3, con motivo) y **convoca de nuevo**, con
  su propia citación y su antelación (RN-33). Reordenar los puntos lo hace la propia asamblea al
  aprobar el orden del día.
- A3. Se cancela la asamblea → estado `cancelada`, con motivo. No se borra (trazabilidad).

**Vimeo, y la salvedad** (RN-98, Mary 2026-09-28). Idiky reconoce la herramienta por el enlace
y, si es una **transmisión de una sola vía** (Vimeo, YouTube) en una asamblea virtual o mixta,
muestra la salvedad al convocar: los conectados ven y oyen, intervienen por el chat de la
transmisión y votan en Idiky; si eso basta para deliberar (Ley 675, art. 42) lo responde el
abogado. Se dice, no se impide. Ya instalada la asamblea, el administrador puede **enlazar la
grabación** y el acta la cita como soporte (RN-99).

**Reglas de negocio**
- RN-33: antelación de la convocatoria. RN-219: a quién va la citación, por dónde, y su constancia.

**Estado en el demo:** ✅ — `/admin/asambleas`, botón «Convocar». Se convoca con su orden del
día y **la modalidad manda**; la antelación se ve al escoger la fecha. En el detalle de la
asamblea, la tarjeta **Citación** (`features/admin/CitacionAsamblea.tsx`) muestra el número, la
constancia de envío, las impresas por entregar y la hoja para imprimir
(`componentes/HojaCitacion.tsx`). El PDF de servidor espera a ADR-0006.

**El correo cuenta como dirección** para la citación (Mary, 2026-10-13: *«sí, el correo cuenta
como dirección para la citación»*). A quien no tiene correo, la citación le va impresa.

---

### CU-A-13
## CU-A-13 — Emitir el paz y salvo

- **Actor principal:** Administrador
- **Precondiciones:** La unidad solicitó el certificado o el administrador lo emite de oficio.
- **Resultado esperado:** Se expide el certificado, queda en el historial de la unidad y el
  copropietario lo descarga (CU-R-12).

**Flujo principal**
1. El administrador ve las solicitudes pendientes o busca la unidad.
2. El sistema verifica el saldo cero (RN-26) y lo muestra antes de emitir.
3. El administrador confirma; el sistema genera el certificado con consecutivo (RN-36),
   fecha de expedición y vigencia.
4. El certificado queda disponible para el copropietario.

**Flujos alternativos**
- A1. La unidad tiene saldo → no se puede emitir; el sistema muestra la deuda.
- A2. Anular un certificado emitido → se marca `anulado` con motivo; **no se borra** (O3).

**Cómo quedó (2026-10-01).** En la consola, **Cartera** tiene dos pestañas: «Cartera» y
**«Paz y salvo»**. Se emite donde se ve si la unidad debe, sin agregar una entrada al menú.
- El administrador busca por unidad o por propietario y filtra por al día o con saldo.
- Cada unidad muestra su saldo («Al día» o lo que debe) y su último paz y salvo.
- **Con saldo cero:** «Emitir paz y salvo» lo emite con número `PS-AAAA-NNNN` y código, a nombre
  de la administración, y muestra la hoja para «Imprimir o guardar en PDF».
- **Con saldo:** no se ofrece emitir; se ofrece «Ver la deuda» (A1).
- **La lista de emitidos** incluye también los que el propietario sacó desde su app. Cada uno se
  ve, se imprime o se anula: «Anular» pide un motivo de al menos 10 caracteres, el certificado
  queda `anulado` con fecha, quién y por qué, y **el propietario lo ve así en su lista** (A2).
- Lo que emite la administración lo ve también el propietario en su app (CU-R-12).

La pregunta que sigue abierta en ADR-0006 —si el paz y salvo lo saca el propietario solo o
necesita autorización previa— no cambia: hoy pueden emitirlo los dos.

**Reglas de negocio**
- RN-26, RN-36; ADR-0006 §5 (se anula, no se borra).

**Estado en el demo:** ✅ — `src/features/admin/PazYSalvoAdminPage.tsx`, ruta
`/admin/cartera/paz-y-salvo`.

---

### CU-A-17
## CU-A-17 — Instalar la asamblea y llevar la asistencia

> **Ampliación 2026-11-23 (RN-474):** en la presencial o mixta, la llegada se registra **leyendo el QR** que el propietario o su apoderado trae en la app (o escribiendo el código). Solo cuenta si es propietario de la unidad o tiene poder vigente. Pantalla: `componentes/EntradaConQr.tsx` (`RegistrarLlegadaQr`); prueba: `entrada-qr.spec.ts`.

- **Actor principal:** Administrador
- **Precondiciones:** La asamblea está convocada y llegó su fecha.
- **Resultado esperado:** La sala queda abierta: los copropietarios pueden marcar asistencia
  (CU-R-21) y el administrador ve el coeficiente que se va reuniendo.

> 🔄 **Este caso de uso cambió de nombre el 2026-09-10.** Se llamaba «Transmitir la asamblea en
> vivo» y suponía que Idiky ponía el video. **No lo pone** ([ADR-0007](../adr/0007-transmision-en-vivo.md)):
> la copropiedad ya hace la reunión por Zoom o Meet, e Idiky la enlaza. Lo que sí es de Idiky
> —y es lo que Zoom no puede dar— es **la asistencia ponderada por coeficiente**.

**Flujo principal** *(revisado el 2026-10-11, RN-215: «la asistencia es el quórum y se verifica
al inicio de la asamblea»)*
1. **El día de la asamblea**, antes de instalarla, se registra la asistencia. No antes: marcarse
   presente dos semanas antes no es asistir.
2. Los copropietarios marcan asistencia desde su app, diciendo **cómo**: en el salón o
   conectados. **Las dos formas pesan igual** (RN-92): suman al mismo coeficiente. El reparto
   presencial/virtual se lleva aparte porque **el acta lo exige** (art. 47), no porque una
   cuente menos.
3. El administrador ve en vivo cuántas unidades hay y **cuánto coeficiente** reunido, repartido
   entre presenciales y conectadas.
4. **Con quórum, el administrador instala la asamblea.** Sin quórum el botón no deja y dice
   qué falta. **El quórum con que se instaló queda guardado**: lo que pase después —alguien que
   llega tarde, alguien que se va— no lo deshace. Quien llega tarde todavía se registra.
5. Al terminar, cierra la asamblea, **siempre que no tenga votaciones abiertas** (RN-214).
   **La asistencia y los votos quedan**: de ahí sale el acta (RN-61).

**Flujos alternativos**
- A2. **No se reúne el quórum** (RN-216, Mary 2026-10-11: *«en el caso que no se cumpla se debe citar
  una nueva asamblea»*; Ley 675 de 2001, art. 41): el día de la asamblea, sin quórum, la consola
  ofrece **Citar segunda convocatoria**, con la fecha y la hora de la ley ya puestas —**el tercer día
  hábil siguiente a las 8:00 p. m.**— que se cambian solo si el reglamento dice otra cosa. La primera
  queda «Sin quórum» (no se cancela: sí se reunió gente), la segunda nace con el mismo orden del día,
  **sesiona con cualquier número plural de propietarios** y se publica fijada en la cartelera. **Los
  poderes no pasan de la primera a la segunda**: cada asamblea tiene los suyos (RN-31, Mary 2026-10-11).
- A1. Se cae la reunión de Zoom → **la asamblea no se cae**: la asistencia y las votaciones
  están en Idiky. Se cae el canal, no el registro.
- A2. Alguien se pasa del salón a la reunión, o al revés → vuelve a marcar y **se corrige la
  forma, no se duplica la unidad**. En una mixta es normal.
- A3. Se graba la sesión como soporte del acta **(?)** — la grabación queda en Zoom o Meet,
  fuera de Idiky. Sigue sin definir dónde vive y cuánto se conserva.

**Reglas de negocio**
- RN-27: asiste la unidad, no la persona; el peso es su coeficiente.
- RN-37: el coeficiente se copia al marcar.
- RN-51: hace quórum el propietario. El arrendatario puede entrar a oír, y la pantalla se lo
  dice en vez de esconderle el botón.
- RN-28: el quórum se afirma **citando el artículo** (Ley 675, arts. 41 y 45). Un «hay
  quórum» sin decir con qué regla es un número que nadie puede comprobar.
- RN-92: la asistencia virtual pesa igual que la presencial (Ley 675 art. 42, Decreto 398 de
  2020), y la pantalla se lo dice a quien está conectado.
- RN-94: y aun así, **hay puntos que esta sesión no puede decidir**. Si un punto exige mayoría
  calificada y la asamblea no es presencial, el orden del día lo advierte desde que se abre
  (art. 46, parágrafo) — que es cuando todavía se puede llevar a una sesión presencial.

**Estado en el demo:** ✅ — `/admin/asambleas`. Se instala, se ve quién va llegando con su
coeficiente y se cierra.

---

### CU-A-18

> **2026-12-01 (Mary, RN-486):** la asamblea se **proyecta en el salón**. «Proyectar en el salón» abre en otra
> ventana el quórum en vivo, la votación de lo último que pasó (cuántos han votado o el resultado al cerrar) y el
> orden del día. Mientras se vota no se ve cómo va cada opción. Se actualiza sola.

> **Ampliación 2026-11-27 (RN-479):** con la votación abierta, «**Votos en la sala**» dice cuántas unidades presentes faltan por votar y deja registrar el voto de quien no tiene celular (unidad y opción). Solo cuentan las unidades que quedaron en la asistencia. Pantalla: `features/admin/VotoEnSala.tsx`; prueba: `voto-en-sala.spec.ts`.

> **Ampliación 2026-11-26 (RN-477):** al cerrar la votación de una elección quedan los **más votados** en los puestos que se fijaron al citar (empate en el último puesto: se define por el reglamento). La administración ve quiénes quedaron y registra si aceptó quien es de afuera o lo dijo en la sala; arriba de Asambleas, **quién está hoy en cada cargo**. Pantalla: `componentes/CargosDelEdificio.tsx`; prueba: `elegidos.spec.ts`.
## CU-A-18 — Habilitar, abrir y cerrar una votación

- **Actor principal:** Administrador
- **Precondiciones:** La asamblea está instalada, y por eso tuvo quórum al instalarse (RN-215).
- **Disparador:** Se llega a un punto del orden del día que se somete a votación.
- **Resultado esperado:** La votación queda cerrada con un resultado consolidado e inmutable.

**Flujo principal**
1. El administrador redacta la pregunta y sus opciones, e indica la mayoría exigida
   (simple | calificada | unanimidad **(?)**) y **si la decisión es de contenido económico**:
   **lo escoge siempre**, no viene marcado (Mary, 2026-10-02). Eso decide cómo se cuenta
   (RN-211): las económicas, por coeficiente; las demás, en un conjunto de vivienda, un voto
   por unidad (Corte Constitucional, C-522 de 2002).
2. El sistema deja abrirla solo con la asamblea **instalada** (RN-212). El quórum no se vuelve
   a medir: se verificó al instalar (RN-215).
3. El administrador **abre** la votación: los asistentes la ven aparecer (CU-R-13).
4. Durante la votación el administrador ve cuánto coeficiente ha votado, **sin ver el
   detalle de quién votó qué** mientras siga abierta.
5. El administrador **cierra** la votación; el sistema consolida por coeficiente o por unidad
   según RN-211 (CU-S-08),
   determina si se aprobó según la mayoría exigida, y publica el resultado.

**Flujos alternativos**
- A1. ~~Se pierde el quórum durante la votación~~ → **resuelto** (Mary, 2026-10-11): el quórum
  se verifica al inicio de la asamblea; si alguien se va después, las votaciones siguen siendo
  válidas (RN-215).
- A2. Empate → la opción **no alcanza la mayoría** y no se aprueba: la simple exige superar la
  mitad (RN-74; Ley 675, art. 45). Se decide **como lo determina la ley** y no hay opción de
  configurarlo por edificio (Mary, 2026-10-13: *«empate como lo determina la ley»*).
- A3. Anular una votación por vicio de procedimiento → se marca `anulada` con motivo y se
  repite como una votación nueva. La anulada no se borra (RN-34).

**Reglas de negocio**
- RN-27, RN-28, RN-29, RN-34, RN-74, RN-94, RN-211, **RN-212** (cuándo se abre), **RN-213**
  (qué necesita para prepararse), **RN-214** (no se cierra la asamblea con votaciones abiertas),
  **RN-215** (el quórum se verifica al instalar).

**Estado en el demo:** ✅ — `src/features/admin/VotacionPunto.tsx`, dentro del orden del día de
la asamblea (`AsambleasAdminPage.tsx`). Preparar, abrir, ver cuánto se ha votado sin quién votó qué,
cerrar con el resultado y la base, y anular con motivo; el acta deja constancia de lo anulado
(2026-10-11).

---

### CU-A-19
## CU-A-19 — Registrar un poder y dar de alta a quien lo ejerce

- **Actor principal:** Administrador
- **Precondiciones:** La asamblea está convocada o instalada.
- **Disparador:** Alguien llega con un poder firmado para representar a una unidad.
- **Resultado esperado:** La unidad queda con un representante, y ese representante existe en
  el sistema aunque no tenga nada que ver con la copropiedad.

> **La asamblea es de propietarios** (Mary, 2026-09-10), y el poder es lo que deja entrar a
> quien no lo es: *«puede entrar un externo si tiene poder»*. Un hijo, un abogado, alguien sin
> ninguna relación con el conjunto.

**Flujo principal**
1. El administrador registra el poder que **llegó en papel**. Lo primero es la foto o el
   escaneo del documento firmado. Es lo que hace válido el poder; pedirlo al final invita a registrar de
   memoria «lo que trajo don Jorge» y buscar el papel después.
2. Escoge **qué unidad** representa —el coeficiente es de ella, no del apoderado— y escribe los
   datos del apoderado.
3. El sistema busca a esa persona **por documento**. Si existe, la reutiliza (RN-61); si no,
   le crea un **usuario temporal de asamblea**.
4. Queda registrado y vigente. **Registrarlo es validarlo**: quien adjunta el papel es quien lo
   tuvo en la mano, y no hay nadie más en el flujo.

**Flujos alternativos**
- A1. Esa unidad ya tiene poder vigente → se rechaza. **Una unidad, un representante**
  (RN-28, RN-29). Hay que revocar el anterior.
- A2. El apoderado es el propietario mismo → se rechaza: no hace falta un poder para votar por
  la propia unidad.
- A3. Revocar → el poder **no se borra**, queda con su fecha de revocación (RN-61). Si votó
  antes de revocarse, hay que poder explicarlo.
- A4. La asamblea ya cerró → no admite poderes nuevos.
- A5. **Llegó en foto desde la app del propietario** (CU-R-31) → aparece **«Por validar»** en la
  lista, con aviso y número arriba. Se abre, se lee la hoja y se mira la foto, y se **valida** o
  se **rechaza con motivo** (RN-96). Hasta validarlo, la unidad la vota su propietario. Si
  entre el envío y la validación llegó otro poder por la puerta de papel, se rechaza validar
  este: una unidad, un representante.

**Lo que el sistema NO comprueba, y lo dice en pantalla**
- **El tope** de unidades y coeficientes que un apoderado puede acumular (RN-30). La cifra la
  fija la Ley 675 y no la tenemos (§3 bis). En vez de inventarla, la pantalla **muestra el
  acumulado por apoderado** —cuántas unidades y cuánto coeficiente— para que quien registra lo
  juzgue con el reglamento en la mano, y avisa que no está rechazando a nadie.
- **Las inhabilidades**: si el administrador, los empleados o el consejo pueden ser apoderados.
  También abierto.

**Reglas de negocio**
- RN-30 (el apoderado no tiene que ser copropietario), RN-51 (quien otorga es el propietario;
  no se pregunta, se deriva de la unidad), RN-61 (no se borra, se revoca), RN-28 y RN-29 (una
  unidad, un representante).

> **Hay una segunda puerta, y es del propietario:** puede otorgarlo **desde su app** sin papel
> (CU-R-23). Lo que cambia es qué lo respalda —su autenticación en vez de una firma— y quién lo
> da de alta. **Y una tercera** (Mary, 2026-09-17): el propietario **envía la foto del papel
> firmado** desde su app (CU-R-31), y ahí sí hace falta que la administración lo valide, porque
> el papel lo vio él y no ella (RN-96). El administrador ve los tres en la misma lista, marcados
> por origen y estado.

**Estado en el demo:** ✅ — `/admin/asambleas`, dentro de cada asamblea, sección **Poderes**.
Cada uno se **abre y se lee**: la misma hoja que ve el propietario, y debajo **la foto del papel**
cuando llegó firmado. Registrar un poder que después nadie puede leer no sirve el día que
alguien lo impugne.

> **Pendiente que no es del flujo sino del dato:** el poder lleva nombre, documento y firma de
> alguien **que no es residente**, y hoy no se le pide autorización de tratamiento de datos —
> lo trae el administrador, no él (RN-66). Anotado en §3 sexies.

---

### CU-A-20

> **Ampliación 2026-11-26 (RN-477):** en una elección, el acta dice **quién quedó elegido** en cada cargo, con sus votos y si aceptó, en vez de «se aprueba» (`componentes/HojaActa.tsx`).
## CU-A-20 — Levantar el acta de la asamblea

- **Actor principal:** Administrador
- **Precondiciones:** La asamblea está **cerrada** (CU-A-17). Antes no hay de qué dar fe.
- **Resultado esperado:** Un acta que refleja lo que pasó, **construida desde lo registrado** y
  no escrita a mano, a disposición de los copropietarios.

> ✅ **Construida el 2026-09-10**, tras verificar el **artículo 47 de la Ley 675**. La norma
> resultó ser casi un inventario de lo que Idiky ya tenía:
>
> | El art. 47 exige | De dónde sale |
> |---|---|
> | Si fue ordinaria o extraordinaria | `Asamblea.tipo` |
> | La forma de la convocatoria | `Asamblea.citacion` |
> | El orden del día | `Asamblea.ordenDelDia` |
> | Nombre y **calidad** de los asistentes, su unidad y su **coeficiente** | `Asistencia` — con el coeficiente copiado al marcar |
> | Los **votos emitidos en cada caso** | `Voto`, con su coeficiente copiado |
>
> Lo único que faltaba: **presidente y secretario, que la firman**.

**Flujo principal**
1. El administrador **levanta el acta**. El sistema la arma con todo lo anterior; no se
   transcribe nada.
2. Elige **quién presidió y quién fue secretario** — solo entre quienes asistieron: la firman
   quienes estuvieron.
3. Escribe **lo que el sistema no puede saber**: intervenciones, proposiciones, compromisos.
4. La aprueba. El sistema la **numera** (RN-36), la **congela** (RN-35) y queda **a disposición
   del copropietario en su app** — que es lo que el art. 47 le exige al administrador dentro de
   los 20 días hábiles.

**Flujos alternativos**
- A1. Falta algo → el botón de aprobar queda deshabilitado **diciendo qué falta**, no mudo.
- A2. Corregir un acta aprobada → **acta aclaratoria** que la referencia. La original no se
  toca: corregir el pasado y corregirlo *a la vista* no son lo mismo.
- A3. **No hubo quórum** → el acta lo dice y **ningún punto sale aprobado**: sin quórum no hubo
  decisiones válidas, y un acta que reporta aprobaciones tras constatar que faltó quórum se
  contradice a sí misma.

**Decisiones de interfaz**
- **La hoja se ve mientras se edita**, no un formulario a un lado. Un acta es un documento que
  alguien va a leer entero; escribirla a ciegas en campos sueltos es cómo salen las actas que no
  cuadran con lo que pasó.
- **Solo asistentes pueden firmar.** Ofrecer toda la copropiedad dejaría firmar como presidente
  a alguien que no fue.

**Reglas de negocio**
- RN-35 (se construye de los datos; aprobada no se edita), RN-36 (consecutivo y código),
  RN-37 (los coeficientes copiados son los que hacen que el acta valga), RN-28 y RN-74 (quórum
  y mayorías, que el acta cita por artículo), RN-93 y RN-95 (la comisión, opcional y con plazo).

**La comisión verificadora es opcional** (RN-93, Mary 2026-09-10: *«a veces hay revisión»*). El
administrador marca, entre quienes asistieron, a quién designó la asamblea para revisar el acta;
si no designó a nadie, no marca a nadie y el acta se aprueba directo. Con comisión, el acta **no
se aprueba** hasta que todos revisen, cada revisión queda con su fecha y su observación en la
hoja, y **editar el acta después deja las revisiones sin efecto** — se revisó otro texto.

**Y la comisión tiene un plazo máximo, que fija el administrador** (RN-95, Mary 2026-09-17:
*«para la revisión del acta debe existir un plazo máximo que lo define el administrador»*). Al
marcar a alguien aparece el campo **«Plazo máximo para revisar»**; sin él no se aprueba, y no
puede pasar del término del art. 47 para poner el acta a disposición —el campo lo sugiere y el
repositorio lo exige—. Mientras corre, el acta espera a todos. Vencido, **se puede aprobar sin
las revisiones que falten** y ya no se registran revisiones tardías: la hoja dice quién no
revisó dentro del plazo y hasta cuándo lo tuvo.

**Pendiente:** que el miembro de la comisión **revise desde su propia app** —en vez de que el
administrador registre su revisión— es la extensión natural, la misma forma de dos puertas que
tiene el poder (CU-A-19 / CU-R-23). Y el **PDF** espera al backend (ADR-0006): el acta se lee en
pantalla y sale al imprimir, sin fingir descarga.

**Estado en el demo:** ✅ — `/admin/asambleas`, dentro de una asamblea cerrada.

---

### CU-A-21
## CU-A-21 — Corregir los coeficientes mal cargados

- **Actor principal:** Administrador
- **Precondiciones:** Existen las unidades de la copropiedad.
- **Disparador:** Se carga la copropiedad por primera vez, o una reforma al reglamento
  cambia los coeficientes.
- **Resultado esperado:** Los coeficientes quedan cargados y suman exactamente 100 %.

**Los coeficientes no se cambian**: los fija el reglamento. Lo que sí se puede es **corregir un
error** de quien los cargó (RN-222; Mary, 2026-10-13: *«los coeficientes no se pueden cambiar, no
obstante puede ser un error del administrador, en ese caso los puede modificar desde su
perfil»*).

**Flujo principal**
1. En la consola, **Unidades** muestra cada unidad con su coeficiente y la suma total.
2. **Corregir coeficientes** abre la tabla editable; la suma y lo que sobra o falta se ven
   mientras se escribe.
3. El sistema **no deja guardar** si la suma no da 100 % (RN-19) o si falta el motivo (qué error
   se corrige).
4. Cada unidad corregida guarda **de cuánto a cuánto, por qué, quién y cuándo**; se ve en su
   detalle. Lo ya votado no cambia: la asistencia y el voto guardan el coeficiente del momento
   (RN-37).

**Flujos alternativos**
- A1. La suma no da 100 % → se muestra la diferencia y qué unidades la producen.
- A2. Cambiar un coeficiente con una asamblea en curso → **no se permite**: alteraría el
  quórum y el peso de los votos de una asamblea viva.

**Reglas de negocio**
- RN-19: la suma es 100 %.
- RN-37: el coeficiente es histórico; cambiarlo no altera votaciones ya cerradas.

**Estado en el demo:** ✅ — `features/admin/UnidadesPage.tsx` → «Corregir coeficientes»
(`features/admin/CorregirCoeficientes.tsx`). En el demo hay una asamblea instalada, así que la
corrección muestra por qué no se puede hasta cerrarla (A2).

---

### CU-A-22
## CU-A-22 — Administrar el catálogo de multas

> **2026-12-04 (RN-496):** cada multa dice qué pasa **la primera vez**: multa, o solo llamado de atención y la multa si se repite.

- **Actor principal:** Administrador
- **Precondiciones:** Las conductas sancionables ya están definidas — en el **reglamento de
  propiedad horizontal**, en el **manual de convivencia**, en un **acta de asamblea** o en
  **otro documento** que haya que nombrar.
- **Disparador:** Se configura la copropiedad, cambia el manual de convivencia, o la asamblea
  aprueba sanciones nuevas.
- **Resultado esperado:** Queda definido **qué multas existen** y por cuánto. Sin catálogo no
  se puede imponer ninguna (RN-38).

**Flujo principal**
1. El administrador ve los conceptos de multa de su copropiedad, activos e inactivos.
2. Crea uno: nombre, descripción de la conducta, valor y **qué lo autoriza**, escogiendo entre
   cuatro orígenes:

   | Origen | Qué se escribe |
   |---|---|
   | Reglamento de propiedad horizontal | El artículo |
   | Manual de convivencia | El artículo |
   | Acta de asamblea | La fecha del acta |
   | **Otro documento** | **Cuál es el documento**, y dónde dice lo que dice |
3. Si el documento dice que la multa **sube cuando la conducta se repite**, se parametriza
   también, **con su propia cita** — puede ser otro documento: es normal que el reglamento
   fije la multa y una asamblea posterior agrave la repetición (RN-72). Si no lo dice, se deja
   apagado: sin respaldo la multa no sube.
4. El sistema lo guarda como activo y queda disponible para CU-A-23.

> **El administrador no define las multas: las parametriza** (Mary, 2026-09-08). *«Las define
> la asamblea normalmente, o ya están establecidas en el reglamento de propiedad horizontal o
> el manual de convivencia.»* Esta pantalla **traslada al sistema** lo que esos documentos ya
> dicen; no es donde se inventa una sanción.
>
> Por eso el respaldo **no es opcional**: sin él, el concepto no se crea. Es el mismo principio
> que rige la tasa de interés y las cuotas extraordinarias — ver
> [`../05-modelo-de-datos.md`](../05-modelo-de-datos.md) §3 bis, «El principio del respaldo».
>
> **El manual de convivencia cuenta aparte del reglamento**, y no es un detalle: el reglamento
> de PH es el constitutivo —escritura pública, registrado—, mientras que el manual lo adopta la
> asamblea para el día a día, y **en la práctica el catálogo de sanciones suele vivir ahí**.
> Obligar a citar «reglamento» donde la conducta está en el manual haría que la referencia no
> se pudiera comprobar.
>
> **Y existe «otro documento»** (Mary, 2026-09-08), porque una lista cerrada obligaría a forzar
> el caso raro dentro de una opción que no le corresponde. **Pero exige nombrar cuál**: sin ese
> campo, «otro» sería la puerta por donde se escapa el respaldo entero —bastaría marcarlo para
> no justificar nada—. Nombrándolo sigue siendo comprobable.

**Flujos alternativos**
- A1. Corregir un concepto → **se inhabilita y se crea de nuevo**. No se edita en sitio: el
  valor y el respaldo son lo que la multa copia al imponerse (RN-37), y editarlos dejaría multas
  apuntando a un texto que ya no dice lo mismo.
- A2. **Inhabilitar** un concepto → se marca inactivo y **sigue a la vista**, en su propia
  sección. No se borra, porque las multas impuestas lo referencian (RN-40). Se puede
  **habilitar** de nuevo: a veces la reforma que lo dejó sin sustento se revierte. Es el mismo
  verbo que con las personas (RN-61), porque es lo mismo que pasa (Mary, 2026-09-09).
- A6. Nombre repetido entre los activos → el sistema no lo crea. Dos conceptos con el mismo
  nombre hacen que quien impone la multa no sepa cuál escoger.
- A3. La asamblea aprueba multas nuevas → se crean los conceptos citando esa acta, y quedan
  disponibles desde entonces.
- A4. **Se reforma el manual de convivencia** → los conceptos afectados se inhabilitan y se
  crean de nuevo citando el artículo nuevo. No se editan en sitio: una multa impuesta bajo el
  manual anterior tiene que seguir apuntando al texto que la respaldaba (RN-37).
- A5. Se escoge **otro documento** y no se escribe cuál → el sistema no crea el concepto. No es
  un campo opcional: es lo único que hace comprobable ese origen.

**Reglas de negocio**
- RN-38: solo entra al catálogo lo que el reglamento, el manual de convivencia o la asamblea
  contemplan.
- RN-49: el administrador **parametriza**, no decide.
- RN-40, RN-45.

**Estado en el demo:** ✅ — `src/features/admin/CatalogoMultasPage.tsx`, con la semilla
cargada desde el manual de convivencia, que es donde vive en la práctica.

Dos decisiones de la pantalla, por si alguien las quiere cambiar:

- **El respaldo se pregunta primero**, antes que la conducta y el valor. Es lo que decide si el
  concepto puede existir; un formulario que lo pregunta de último invita a escribir la multa
  primero y buscarle sustento después.
- **Cada origen pide lo suyo**: el reglamento y el manual piden artículo, el acta pide fecha, y
  «otro» pide además el nombre del documento. Pedir «referencia» a secas deja que cada quien
  escriba una cosa distinta.

**Pendiente:** **no se editan**. Para corregir un concepto se da de baja y se crea de nuevo, que
es lo que ya exigía A4 cuando cambia el documento. Editar en sitio sería cómodo para arreglar
una palabra, y peligroso para todo lo demás: el valor y el respaldo son lo que la multa copia
al imponerse (RN-37).

---

### CU-A-23
## CU-A-23 — Imponer una multa y llevar el proceso

- **Actor principal:** Administrador, que abre el proceso, notifica y **registra** la decisión.
  > **Cambió el 2026-12-04 (Mary, RN-495):** la decisión de sancionar o archivar **la toma el
  > consejo** (lo normal, si el reglamento o la asamblea le dieron la facultad) **o la asamblea**
  > (Ley 675, art. 60), y queda con su acta. La primera vez puede ser solo **llamado de atención**,
  > sin multa, si así lo dice el reglamento (RN-496). Antes decía: «Él impone y él
  resuelve los descargos (Mary, 2026-09-09).» No está decidiendo sobre la norma: la aprobó la
  asamblea o ya está en el reglamento o el manual (RN-38); lo que él resuelve es si los hechos
  ocurrieron.
- **Precondiciones:** El catálogo tiene al menos una multa habilitada (CU-A-22), y la
  copropiedad tiene parametrizados sus plazos (`diasDescargos`, `diasImpugnacion`) y el
  término de reincidencia (`mesesReincidencia`).
- **Disparador:** Ocurre una conducta sancionable.
- **Resultado esperado:** Queda abierto un expediente con sus hechos y su línea de tiempo, y
  **solo si queda en firme** se convierte en una cuota en la cartera de la unidad.

> ✅ **Desbloqueado el 2026-09-09.** Mary: *«el debido proceso ya está reglamentado»*. La app
> no inventa los pasos ni los plazos: los toma del reglamento de cada copropiedad (RN-69).

**Flujo principal**
1. El administrador abre el proceso: elige la unidad, una multa del catálogo y describe **los
   hechos** —qué pasó, cuándo y dónde—. El valor y el respaldo **no se escriben ni se
   ajustan**: salen del catálogo, que es lo que los hace comprobables (RN-38, RN-49).
   Si la unidad ya tiene sanciones **en firme y dentro del término de reincidencia** —un año en
   esta copropiedad— por esa misma conducta, la pantalla lo dice
   antes de abrir el proceso, y dice también qué valor va a aplicar: el agravado si el
   catálogo lo tiene parametrizado, **y el mismo de siempre si no** (RN-72). Que la unidad
   reincida no sube la multa por sí solo.
2. El sistema copia el concepto, el valor, **la norma que lo respalda** y el plazo de
   descargos, asigna radicado
   `SAN-<año>-<consecutivo>` y deja el expediente `notificada`. **Todavía no se cobra nada.**
3. El copropietario presenta descargos dentro del plazo (CU-R-29) → `en_estudio`.
4. La administración decide, **con motivación escrita**: sancionar → `resuelta`, y arranca el
   plazo de impugnación; archivar → `archivada`, y ahí termina.
5. Si el copropietario impugna (CU-R-29) → `impugnada`, y vuelve a ser turno de la
   administración.
6. La sanción queda **en firme** por dos caminos: se venció el plazo de impugnación sin que
   impugnara, o se resolvió la impugnación. **Ahí, y solo ahí, nace la cuota** de tipo
   `sancion` (RN-39). Desde ese momento se comporta como cualquier otra: suma al saldo, entra
   en la imputación por antigüedad y aparece en el estado de cuenta.

**Flujos alternativos**
- A1. El copropietario deja vencer el plazo sin decir nada → la administración puede resolver
  igual. La pantalla lo permite antes de que venza, **pero lo advierte**: decidir sin haberlo
  oído es lo que hace que una sanción se caiga.
- A2. Se le da la razón → `archivada`, con motivo. **No se borra** (RN-61): el expediente
  queda, porque un proceso archivado sin rastro es un proceso que después nadie puede revisar.
- A3. La multa que respaldaba el proceso se inhabilita después → el expediente sigue vivo con
  el concepto, el valor y **la norma** que copió (RN-37). Lo que ya no se puede es abrir
  procesos nuevos con ella.
- A4. **Anular una sanción ya en firme → no existe.** *«Una multa no se anula porque para eso
  existe el debido proceso»* (Mary, 2026-09-09). El momento de deshacerla es archivarla
  durante el proceso; después no hay salida de `firme` (RN-70).

**Decisiones de interfaz**
- **Lo primero es de quién es el turno.** Arriba, «Te toca resolver»; abajo, «Esperando al
  copropietario»; al final, cerrados. Un proceso en el que los dos creen que espera al otro es
  un proceso que se vence solo, y un plazo vencido es una multa que se cae.
- **Los plazos se dicen en días, no en fechas.** «Hasta el 19 de septiembre» obliga a hacer la
  cuenta; «quedan 7 días» no. Y cuando ya venció, se dice que venció.
- **El catálogo y los procesos son dos entradas distintas** en el menú: parametrizar no es
  sancionar (RN-49).
- **La norma se ve dos veces**: al elegir la conducta —para que el administrador sepa qué está
  aplicando antes de abrir el proceso— y en la cabecera del expediente, en las dos caras. Una
  multa se comprueba por sus dos mitades: qué norma y qué hechos.

**Reglas de negocio**
- RN-36 (radicado), RN-37 (valor y norma copiados), RN-38 (solo del catálogo, y el
  administrador aplica lo que otros decidieron), RN-39 (la cuota nace al quedar firme), RN-61
  (no se borra), RN-69 (el debido proceso, sus plazos y quién lo lleva), RN-70 (en firme no se
  anula), RN-71 (la multa cuenta como mora igual que cualquier cuota), RN-72 (la reincidencia
  agrava solo si un documento lo dice).

> ✅ **Todo lo que bloqueaba las multas quedó respondido el 2026-09-09.** La última: *«el
> administrador no puede ajustar el valor»*. Es el límite entre parametrizar e imponer (RN-49), y queda del
> lado correcto — si el valor se moviera caso por caso, el administrador volvería a estar
> decidiendo la sanción en vez de aplicarla. En el código no es una restricción de pantalla:
> `imponerSancion` **no recibe un valor**. Ver
> [`../12-levantamiento-pendiente.md`](../12-levantamiento-pendiente.md) §3 quater.

**Estado en el demo:** ✅ — `/admin/sanciones`.

---

### CU-A-24
## CU-A-24 — ~~Cobrar una cuota adicional a una unidad~~ · **Retirado**

> ⛔ **Retirado el 2026-09-09.** Mary: *«me retracto, las cuotas adicionales son lo mismo que
> cuotas extraordinarias»*. No hay dos figuras: hay una, la **cuota extraordinaria**, y ya
> tiene su caso de uso en la generación de cuotas (CU-A-05) y sus reglas (RN-05, RN-46, RN-48).
>
> **Se deja el registro en vez de borrar la sección**, por lo mismo que no se borra nada en
> esta app: quien lea el histórico va a encontrar RN-41 y varias menciones a un tipo de cuota
> `adicional` que nunca existió, y tiene que poder saber por qué desaparecieron.

**Qué decía, y por qué era un error.** El caso de uso suponía un cobro por unidad —parqueadero
adicional, mascota, uso de una zona con costo, reposición de un daño— con concepto y valor
escritos a mano por el administrador, sin prorrateo por coeficiente. Dos cosas estaban mal:

1. **La figura no existe.** Lo que la copropiedad cobra fuera de la cuota ordinaria es la
   extraordinaria, y esa **la aprueba la asamblea y se prorratea por coeficiente** (RN-05,
   RN-46). Un cobro por unidad con valor libre habría sido exactamente lo que RN-49 prohíbe:
   el administrador decidiendo sobre el caso concreto.
2. **Multiplicaba el modelo sin necesidad.** `TipoCuota` iba a ganar un valor `'adicional'`
   que se comportaba casi como `'extraordinaria'`; dos nombres para una idea obligan a quien
   los lee a preguntarse en qué se diferencian.

**Lo que queda vivo de aquí:** que la extraordinaria **exija el acta que la aprobó** (RN-46).
Hoy `generarCuotas()` la crea sin pedirla — es lo que tiene a CU-A-05 en 🟡, y es el trabajo
real que este caso de uso estaba tapando.

**Reglas retiradas con él:** RN-41.

---

### CU-A-25
## CU-A-25 — Registrar la tasa de interés de mora de la copropiedad

- **Actor principal:** Administrador
- **Precondiciones:** Existe la copropiedad.
- **Disparador:** Se configura la copropiedad, o la asamblea aprueba una tasa distinta.
- **Resultado esperado:** Queda registrada la tasa con la que se liquida la mora y **qué la
  autoriza**: la ley o un acta de asamblea.

> **Corregido el 2026-10-13 (Mary), contra la Ley 675 de 2001, art. 30.** Antes este caso de uso
> decía que cada copropiedad decide **si** cobra interés de mora («no todas lo hacen»). La ley
> dice otra cosa: *«El retardo en el cumplimiento del pago de expensas **causará** intereses de
> mora, equivalentes a una y media veces el interés bancario corriente, certificado por la
> Superintendencia Financiera, sin perjuicio de que la asamblea general, con quórum que señale
> el reglamento de propiedad horizontal, establezca un **interés inferior**»*. El interés **lo
> causa la ley**; lo que decide la copropiedad es **bajar la tasa**, por asamblea.

**Flujo principal**
1. El administrador ve la configuración de cartera de su copropiedad y escoge **si el edificio
   cobra interés de mora: Sí o No** (Mary, 2026-11-10: *«los intereses de mora están
   parametrizados por ley, no obstante hay edificios en que se cobra o no»*). La tasa la fija la
   ley; si se cobra o no, lo decide el edificio.
2. **Por defecto rige la tasa de la ley**: 1,5 veces el interés bancario corriente certificado
   por la Superintendencia Financiera para el periodo. Ese es también el **tope** (RN-43). **La
   registra el administrador en la parametrización del edificio** (Mary, 2026-11-10: *«el
   interés de mora lo debe registrar el administrador en la parametrización»*; reemplaza lo
   decidido el 2026-10-15, que la cargaba IDIKY desde BOB).
3. Si la asamblea aprobó una **tasa inferior**, el administrador la registra con su valor, desde
   cuándo rige y **el acta que la aprobó** (CU-A-20). Sin acta no se registra.
4. El sistema registra **quién lo cambió y cuándo**: una tasa que afecta a todos los
   copropietarios no puede cambiarse de forma anónima.
5. El proceso automático (CU-S-02) liquida los intereses con la tasa vigente y genera cuotas de
   tipo `interes` (RN-44).

**Flujos alternativos**
- A1. El edificio **no cobra** interés de mora → el administrador marca «No» y no se genera
  ningún interés. Se registra quién lo marcó y cuándo, y se puede adjuntar el acta que lo
  decidió. Queda para el abogado si eso necesita aprobación de asamblea, porque la ley dice que
  el retardo «causará» intereses.
- A2. Se baja la tasa → **los intereses ya generados no cambian**: son cuotas, y se anulan una
  por una si así se decide (O3).
- A3. Se intenta registrar una tasa **por encima de la de la ley** → se rechaza (RN-43): pasaría
  el tope.
- A4. La tasa del mes no está registrada en la parametrización → el sistema **avisa** al
  administrador y no liquida con una tasa vieja.

**Reglas de negocio**
- RN-42: el interés de mora **se causa por ley** (art. 30); la copropiedad no lo apaga, solo
  puede aprobar en asamblea una tasa inferior.
- RN-43: la tasa no se escribe en el código; se registra con vigencia y fuente (la ley o un
  acta), y no puede superar 1,5 veces el interés bancario corriente.
- RN-44: el interés genera una cuota de tipo `interes`, que entra en la cartera como cualquier
  otra y por tanto suma al saldo (RN-03) y se imputa por antigüedad (RN-06).

> **Cartera compartida con la contable.** El interés de mora también lo lleva la aplicación
> contable de Jeimy (`apps/contable/`). Las reglas RN-42 a RN-44 tienen que quedar **iguales en
> las dos** el mismo día: antes de construir el cálculo, se acuerda con Jeimy y con Daniel.

**Estado en el demo:** 🟡 — la opción **Sí / No** está en la consola, en Cartera (`features/admin/CarteraPage.tsx`, `InteresMora`), con quién la cambió y cuándo. Falta registrar una tasa inferior aprobada por la asamblea y **calcular** el interés en la cartera, que se acuerda con la contable. En BLOKY: T-48.

---

## CU-A-26 — Registrar propietarios y ver los registros de la copropiedad

- **Actor principal:** Administrador.
- **Precondiciones:** Sesión iniciada en la consola.
- **Disparador:** Se vende una unidad, o hay que dar de alta al primer propietario.
- **Resultado esperado:** El propietario queda registrado, con sus soportes, y desde ahí él
  registra a los demás de su unidad.

**El segundo eslabón de RN-63.** El operador de Idiky crea al administrador; el administrador
crea **al primer propietario** de cada unidad —«si hay más de un propietario los crea el usuario
creado por el administrador» (Mary, 2026-10-02)—; el propietario crea a los demás de su unidad. Por eso aquí **la única
categoría es residente**, en la práctica propietario: que el administrador pudiera crear
arrendatarios directamente parece un atajo cómodo y es lo que rompe la trazabilidad — el
propietario dejaría de saber quién vive en su unidad.

**Flujo principal**
1. El administrador abre **Registros**.
2. Ve la tabla de toda la copropiedad, con **quién registró a quién**: es la cadena de RN-63
   hecha visible.
3. Toca **Registrar propietario**, escoge la unidad, **cómo se queda** (residente, no residente
   o residente temporal; RN-68, 2026-10-02) y llena los datos. **Solo aparecen las unidades sin
   propietario**, y quién es no se escoge: es propietario. Si todas tienen dueño,
   el botón se apaga y la pantalla explica qué hacer cuando se vende una.
4. El resto es igual que CU-R-27: la persona adjunta, el administrador autoriza.
5. **Si la persona no quiere adjuntar** la foto ni el documento, el administrador marca el
   registro como **«No obligatorio»** (RN-97, equipo 2026-09-17) —en el formulario al crearlo, o
   después desde el detalle—. El registro pasa directo a autorizar, se autoriza sin fotos, y la
   persona **entra con el código que Idiky le asignó** al crearla. La marca vale también para
   los registros que crean los propietarios: el administrador la pone, el propietario autoriza.
   Queda escrito quién la puso y cuándo.

**Flujos alternativos**
- A1. Un registro de otra unidad → lo ve, pero **no lo autoriza**: eso es de su propietario
  (RN-59).

**Reglas de negocio**
- RN-57 a RN-63.

**Estado en el demo:** ✅ — `src/features/admin/RegistrosPage.tsx`, con el mismo trámite de la
app del residente (`src/componentes/Registro.tsx`).

**Pendiente:** el eslabón de arriba —**el operador de Idiky, que crea a los administradores**—
es un actor por encima de la copropiedad y no existe todavía en el demo. Está escrito en
`CADENA_DE_REGISTRO` para que el modelo no lo olvide.

---

### CU-A-27
## CU-A-27 — Conciliar abonos y administrar recibos de caja

- **Actor principal:** Administrador
- **Precondiciones:** Hay abonos informados por propietarios (CU-R-30) o pagos recibidos por fuera.
- **Disparador:** Entró plata a la copropiedad y hay que registrarla donde corresponde.
- **Resultado esperado:** El pago queda aplicado a las cuotas correctas y con su recibo de caja.

**Flujo principal**
1. En **Pagos**, la bandeja "Por conciliar" lista lo que los propietarios informaron, con el
   texto en que cada uno explica a qué corresponde su abono.
2. El administrador abre uno y ve el reparto sugerido por antigüedad (RN-06).
3. **Ajusta el reparto** si lo que informó el propietario dice otra cosa: puede abonar
   parcialmente a una cuota o repartir entre varias.
4. Aplica. El sistema baja los saldos, emite el recibo de caja `RC-<NNNNN>` y lo muestra.

**Flujos alternativos**
- A1. El pago llegó por fuera y nadie lo informó → "Registrar pago", eligiendo unidad y valor.
- A2. Lo repartido supera lo recibido → el sistema lo impide.
- A3. Sobra dinero después de cubrir todas las cuotas → queda como saldo a favor de la unidad (RN-76).
- A4. El pago fue un error o el banco lo devolvió → se anula con motivo; el saldo vuelve a las
  cuotas y el recibo **queda en el libro marcado como anulado** (RN-78).

**Reglas de negocio**
- RN-06 (imputación por antigüedad), RN-75 (abono parcial), RN-76 (reparto y saldo a favor),
  RN-77 (consecutivo del recibo), RN-78 (anulación con traza), RN-79 (lo reportado espera).

**Estado en el demo:** ✅ — `src/features/admin/PagosPage.tsx`.

---

### CU-A-28
## CU-A-28 — Registrar un proyecto y sus avances, y contárselos a los propietarios

- **Actor principal:** Administrador
- **Precondiciones:** Hay una obra o un trabajo de la copropiedad que los propietarios van a
  seguir. Normalmente, lo que paga una cuota extraordinaria.
- **Disparador:** Arranca la obra, o hay algo nuevo que contar de ella.
- **Resultado esperado:** El proyecto existe con su avance al día, cada avance quedó publicado
  en la cartelera y cada propietario recibió un mensaje.

> Mary, 2026-09-29: *«el administrador registra un proyecto y va registrando el avance del
> proyecto»*. Registrar un avance **es** publicarlo: no hay un paso aparte de «avisar», porque un
> avance que la administración conoce y el propietario no es exactamente lo que este módulo
> existe para evitar (RN-101).

**Flujo principal**
1. En **Proyectos**, «Nuevo proyecto»: nombre, qué se va a hacer (en palabras de propietario),
   quién lo ejecuta, fechas, presupuesto y **con qué se paga** (cuota extraordinaria, fondo de
   imprevistos, presupuesto del año u otra, con una aclaración opcional). Solo el nombre y la
   descripción son obligatorios.
   Nace **planeado**, sin avances.
2. En el tablero del proyecto, «Registrar un avance»: el **porcentaje de toda la obra**, qué se
   hizo, un detalle, una foto si la hay y, si lo sabe, **lo pagado hasta hoy** de toda la obra
   (acumulado, RN-238). El formulario dice en qué va hoy y por qué no se puede
   registrar, si no se puede (RN-100).
3. «Registrar y avisar» hace tres cosas de una vez: el avance queda en la historia, se publica un
   **comunicado** de categoría *Proyecto* con enlace al tablero, y sale un **mensaje** al celular
   de cada propietario vigente. La pantalla dice a cuántos les llegó y cuántos no tienen celular.
4. Al 100 % el proyecto queda **terminado** y no admite más avances: si hay algo más que hacer,
   es otro proyecto.
5. **Preguntas de los propietarios** (RN-239): la lista marca «N preguntas» y el tablero del
   proyecto las muestra con el nombre y la unidad de quien preguntó. «Responder» publica la
   respuesta para todos los propietarios, **sin ese nombre**, y le manda un mensaje a quien
   preguntó. La respuesta no se edita: lo que falte se cuenta en el siguiente avance.

**Flujos alternativos**
- A1. El porcentaje **baja** respecto al anterior → se admite, pero el detalle es obligatorio.
  Un tablero que baja del 60 al 40 sin decir por qué es peor que uno que no se actualiza.
- A2. Se registró mal un avance → **no se edita ni se borra**: se registra otro que lo corrija
  (RN-61). La historia completa es lo que permite reconstruir la obra el día que alguien la
  discuta.
- A3. Un propietario tiene varias unidades → recibe **un solo** mensaje: se avisa a personas, no
  a unidades.
- A4. **Pasan dos semanas sin avance** → el tablero de la copropiedad (`/admin`) muestra la
  alerta «proyectos sin avance reportado» con los días de cada uno y el botón «Reportar
  avance»; la lista y el detalle del proyecto lo marcan también (RN-102). Se resuelve registrando
  un avance, aunque sea «sigue igual».

**Decisiones de interfaz**
- **El estado se deriva de los avances** (planeado, en marcha, terminado) y no se guarda: un
  estado guardado que depende de otros campos tarde o temprano los contradice.
- **La foto va en el avance, no en el proyecto**: es la prueba de ese momento de la obra.
- **El presupuesto es un dato, no una cuenta.** Lo pagado lo escribe hoy el administrador en
  cada avance (RN-238); con backend saldrá de los comprobantes de egreso de la contable de Jeimy
  (T-50). Si un avance no trae lo pagado, sigue valiendo lo último que se dijo.

**Reglas de negocio**
- RN-100, RN-101, RN-64 (los mensajes quedan guardados con su texto exacto), RN-61, RN-238,
  RN-239.

**Estado en el demo:** ✅ — `/admin/proyectos`. La semilla trae la impermeabilización de
cubiertas al 40 %, la misma obra de la cuota extraordinaria y de la asamblea en curso, y la
pintura de fachadas con tres semanas sin avance, para que la alerta de RN-102 se vea al entrar.

---

### CU-A-10
## CU-A-10 — Configurar zonas comunes y sus reglas

- **Actor principal:** Administrador
- **Precondiciones:** Sesión de administrador en la consola.
- **Disparador:** Entra a `Reservas → Zonas comunes`.
- **Resultado esperado:** Las zonas existen con sus reglas, fotos y especificaciones; el
  administrador las cierra o las desactiva cuando hace falta, y quien tenía reserva se entera
  del porqué.

Todo lo de una zona vive dentro de Reservas, en su propia pestaña (Mary, 2026-10-01: *«lo de
reservas va dentro de reservas»*), para que el administrador lo gestione de forma fácil y
rápida.

**Flujo principal — crear o editar**
1. El administrador toca «Nueva zona» (o «Editar reglas» en una existente).
2. Escribe nombre y descripción corta, y **hasta cuántas horas antes del turno se puede
   cancelar** (RN-128; en 0, hasta que empiece). Escoge los **días y el horario**: todos los días igual,
   o día por día con sus horas (RN-114). Luego la duración del turno, el aforo, las horas de
   anticipación, las reservas al mes por unidad, si el turno es **exclusivo o compartido**
   (RN-111) y si la administración aprueba cada reserva.
3. El sistema le muestra los turnos como los verá el residente.
4. Guarda. El sistema valida (RN-105). Una zona nueva nace activa; en una editada, los
   cambios valen para las reservas nuevas y las ya hechas se respetan (RN-106).
5. Marca si **se cobra por usarla** y si **pide depósito de garantía** —cada copropiedad decide—;
   marcada, escribe el valor, con el
   documento que los autoriza (RN-109). Si hay **multa por no cancelar**, la escoge del
   catálogo de multas y fija el plazo en horas para cancelar sin multa (RN-110).
6. En la misma tarjeta agrega fotos y escribe las especificaciones (RN-104). La tarjeta muestra
   los costos y la multa tal como los lee el residente.

**Flujo alternativo — cerrar por mantenimiento (RN-108)**
- A1. Toca «Cerrar por mantenimiento», escoge desde y hasta cuándo y escribe el motivo.
- A2. El sistema le muestra las reservas que caen en esas fechas y el mensaje exacto que le
  llegará a cada persona.
- A3. «Avisar a toda la copropiedad» viene marcada: publica un comunicado en la cartelera y
  deja un mensaje a cada residente, de una vez; la consola muestra a cuántas personas y el
  texto (RN-117). Se puede desmarcar.
- A3 bis. Confirma: se cancelan esas reservas con aviso y la zona queda cerrada en esas fechas.
  Al terminar vuelve sola; «Levantar» la abre antes.

**Flujo alternativo — desactivar (RN-107)**
- A4. Toca «Desactivar» y escribe el motivo, que es obligatorio. El sistema le muestra las
  reservas de hoy en adelante que se cancelarán y el mensaje.
- A5. Confirma: se cancelan con aviso, la zona deja de aparecer para el residente y queda en
  la consola como «Desactivada», con su motivo. «Reactivar» la devuelve, sin revivir las
  reservas canceladas.

**Reglas de negocio**
- RN-104 (fotos y especificaciones), RN-105 (una zona válida), RN-106 (cambiar las reglas
  no toca lo ya reservado), RN-107 (desactivar cancela con mensaje), RN-108 (cierre por
  mantenimiento), RN-109 (cobro por uso y depósito, con respaldo), RN-110 (multa por no
  cancelar, del catálogo), RN-111 (uso exclusivo o compartido), RN-114 (días y horario de cada
  día), RN-117 (aviso masivo del cierre).

**La plata se mueve desde CU-A-06** (2026-10-01): el cobro por uso al cerrar la reserva, el
depósito recibido y devuelto o retenido, y el proceso por la multa (RN-118 a RN-121). El
calendario de ocupación es CU-A-29.

**Estado en el demo:** ✅ — `src/features/admin/ZonasAdminPage.tsx` (pestaña «Zonas
comunes» de `ReservasAdminPage.tsx`, ruta `/admin/reservas/zonas`).

---

### CU-A-29
## CU-A-29 — Ver la ocupación de las zonas comunes en un calendario

- **Actor principal:** Administrador
- **Precondiciones:** Hay al menos una zona activa.
- **Disparador:** Entra a `Reservas → Calendario`.
- **Resultado esperado:** Ve la semana de una zona de un vistazo: qué turnos están libres,
  cuáles reservados y por quién, cuánto lleva el turno compartido, qué días no abre y cuáles
  están cerrados por mantenimiento.

Mary, 2026-10-01, al pedir el punto 7 de la revisión de zonas comunes: *«con el 7»*. Sirve para
ver cuándo se llena el salón, qué días nadie usa la cancha y dónde cabe un mantenimiento sin
cancelarle la reserva a nadie.

**Flujo principal**
1. El administrador escoge la zona. El sistema muestra la semana en curso, de lunes a domingo:
   los días en columnas, los turnos en filas y el día de hoy marcado.
2. Cada casilla dice en palabras, además del color, qué hay:
   - «Libre».
   - En la zona exclusiva, la unidad y las personas, por ejemplo «T1 · 402 · 20 p.», con «por
     aprobar» si todavía no se ha aprobado.
   - En la compartida, «5 de 8».
   - «Mantenimiento».
   - «—» si ese día no abre a esa hora.
3. Arriba, una línea resume la semana: cuántos turnos tienen reserva y, en la compartida,
   cuántos cupos se usaron del total.
4. Al tocar una casilla reservada ve quién la tiene: unidad, persona, cuántas personas van y el
   estado de la reserva.
5. «Anterior», «Esta semana» y «Siguiente» cambian de semana. Los días pasados se ven más
   tenues.

**Reglas de negocio:** ninguna nueva; la vista junta RN-09, RN-108, RN-111, RN-113 y RN-114.

**Estado en el demo:** ✅ — `src/features/admin/CalendarioZonasPage.tsx`, ruta
`/admin/reservas/calendario`.

---

### CU-A-30
## CU-A-30 — Ver y descargar el informe de uso de las zonas comunes

- **Actor principal:** Administrador
- **Disparador:** Entra a `Reservas → Informe`.
- **Resultado esperado:** Sabe cuánto se usa cada zona en un periodo, quién no llegó, cuánto se
  cobró y cuánto se recaudó, y lo descarga para llevarlo al consejo o a la asamblea.

Mary, 2026-10-01: *«me gusta la idea del informe del uso de las zonas comunes»*.

**Flujo principal**
1. Escoge el periodo: este mes (completo, incluidas las reservas ya tomadas para los próximos
   días), el mes anterior u otras fechas.
2. Arriba ve cuatro cifras: reservas tomadas y personas; ocupación, es decir, turnos con
   reserva sobre turnos abiertos; cobrado por uso y lo recaudado de eso; y cuántos no se
   presentaron, con el depósito retenido.
3. Debajo, una fila por zona: tomadas, usadas, no se presentó, canceladas (con cuántas fuera de
   plazo), rechazadas y vencidas, personas, ocupación, cobrado y recaudado. Una zona
   desactivada solo aparece si tuvo movimiento en el periodo.
4. Al final, las cinco unidades que más turnos tomaron, con cuántas veces no se presentaron.
5. «Descargar para Excel» baja un CSV con todo lo anterior y el desglose completo de
   cancelaciones, depósitos y procesos. Usa punto y coma y la marca BOM, que es lo que Excel en
   español necesita para abrirlo con columnas y tildes. En el demo publicado en claude.ai el
   archivo lo entrega el visor, que primero pide confirmación (capacidad `downloads`).

**Cómo se cuenta.** No hay regla nueva: el informe suma lo que ya está registrado con las
reglas que existen (`informeDeUsoDeZonas` en `dominio/reglas.ts`).
- Tomadas: las confirmadas.
- Usadas y «no se presentó»: salen del cierre (RN-119).
- Canceladas: se separan por quién y cuándo (RN-107, RN-108, RN-112, RN-115).
- Ocupación: con los días y los cierres de cada zona (RN-108, RN-114).
- Cobrado y recaudado: de las cuotas de uso (RN-75, RN-119).

**Dónde se usa (Mary, 2026-10-01):** el informe es para **descargar en la versión web**, desde la
consola del administrador; la app del residente no lo tiene. Se ve también en el celular, para
mirar una cifra o reenviar el archivo, pero su lugar es el escritorio. **En BLOKY** debe vivir en la
consola del administrador (T-45).

**Estado en el demo:** ✅ — `src/features/admin/InformeZonasPage.tsx`, ruta
`/admin/reservas/informe`; la descarga en `src/utilidades/descarga.ts`.

---

### CU-A-31
## CU-A-31 — Configurar el descuento por pronto pago

- **Actor principal:** Administrador. **Precondición:** lo aprobó la asamblea.
- **Resultado esperado:** El edificio ofrece un descuento a quien paga la cuota ordinaria a tiempo.

> Mary, 2026-11-20: *«el que define el % de descuento es el administrador cuando crea el
> edificio»*. En BLOKY va en la parametrización del edificio, al crearlo («Arma tu copropiedad»,
> CU-B-03), y se puede cambiar después. El demo no tiene creación de edificio: ahí se ve y se
> cambia en Cartera.
>
> Mary, 2026-11-20: *«en la parametrización debe tener la opción»*. En la parametrización del
> edificio va la opción **«¿Aplica descuento por pronto pago? Sí / No»**, como la del interés de
> mora (T-48). Solo con **Sí** se piden el % y el día límite. Por defecto, **No**: es algo que
> aprueba cada asamblea. Queda guardado quién la cambió y cuándo.
> El descuento tiene un **tope de 30 %**, para evitar un error al escribirlo (Mary, 2026-11-20: *«sí, perfecto»*).

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Cartera**, tarjeta «Descuento por pronto pago»: porcentaje (0,1 % a 30 %) y hasta qué día del mes (1 a 28); «Activar», «Guardar cambios» o «Apagar». Muestra cuánto se ha concedido.

**Decisión:** el descuento **no es ingreso**: el recibo lo muestra aparte y la contable debe registrarlo como descuento (T-51).

**Reglas:** RN-450. **Estado:** ✅ — `/admin/cartera`.

---

### CU-A-32
## CU-A-32 — Publicar las cuentas claras del mes

- **Actor principal:** Administrador.
- **Resultado esperado:** Los propietarios ven cuánto entró, en qué se gastó y el fondo; sale un comunicado.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Edificio → Cuentas claras**: mes, lo que entró, los gastos por rubro, el saldo del fondo y una nota; «Publicar las cuentas». Sale un comunicado «Cuentas claras de …».

**Flujos alternativos:** ya había cuentas de ese mes → las nuevas las **reemplazan** y las anteriores quedan guardadas; el comunicado dice «(corregidas)».

**Reglas:** RN-452. **Estado:** ✅ — `/admin/edificio`. Con backend, desde la contable (T-52).

> **Revisión entre perfiles (Mary, 2026-11-20).** El **tablero** de la administración (`/admin`)
> abre con **«Te esperan»**: pedidos de ayuda sin atender, acuerdos de pago, trasteos y obras por
> aprobar, preguntas sobre las obras sin responder, objetos perdidos reclamados y depósitos por
> devolver, cada uno con su botón. En **Cartera → Certificados de pago** la administración genera
> el certificado del año por el propietario que lo pide en persona (CU-R-46), y en **Cartera** ve
> los **pagos programados** (CU-R-36) con lo que se espera recibir al mes.

---

### CU-A-33
## CU-A-33 — Publicar los documentos del edificio

- **Actor principal:** Administrador.
- **Resultado esperado:** El reglamento, el manual, las actas, las pólizas y el presupuesto quedan a la mano de los propietarios.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Edificio → Documentos**: título, tipo, fecha, descripción y archivo (PDF, imagen o texto; en el demo hasta 400 KB, ADR-0009). «Retirar» pide el motivo; el documento queda guardado.

**Reglas:** RN-453. **Estado:** ✅ — `/admin/edificio`.

---

### CU-A-34
## CU-A-34 — Crear encuestas rápidas

- **Actor principal:** Administrador.
- **Resultado esperado:** Conoce la opinión de los propietarios sin convocar una asamblea.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Edificio → Encuestas**: pregunta, para qué es, de 2 a 6 opciones (sin repetir) y fecha de cierre. Ve los resultados en vivo y puede «Cerrar ahora».

**Reglas:** RN-454. **Estado:** ✅ — `/admin/edificio`.

---

### CU-A-35
## CU-A-35 — Programar el calendario del edificio

- **Actor principal:** Administrador.
- **Resultado esperado:** Los propietarios saben con tiempo de mantenimientos, cortes, fumigaciones y reuniones.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Edificio → Calendario**: qué va a pasar, tipo, fecha (hoy o después), horas opcionales y qué debe saber el propietario. «Cancelar» pide el motivo; se sigue viendo tachado.

**Reglas:** RN-456. **Estado:** ✅ — `/admin/edificio`.

---

### CU-A-36
## CU-A-36 — Cuidar los clasificados

- **Actor principal:** Administrador.
- **Resultado esperado:** Los clasificados se mantienen dentro del manual de convivencia sin que la administración apruebe cada aviso.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Edificio → Clasificados** ve los avisos vigentes con quién los publicó; «Retirar» exige un motivo respetuoso (mínimo 10 caracteres). Nada se borra.

**Reglas:** RN-457. **Estado:** ✅ — `/admin/edificio`.

---

### CU-A-37
## CU-A-37 — Aprobar los trasteos y las obras en los apartamentos

- **Actor principal:** Administrador.
- **Resultado esperado:** Cada trasteo y cada obra pedidos desde la app quedan aprobados o no, con
  el motivo, y quien los pidió se entera.

> Mary, 2026-11-20: *«1, 2 y 3 por favor»* (trasteos, obras en el apartamento y QR para visitantes), sobre lo que más puede requerir el propietario en la app.

**Flujo principal:** en **Edificio → Trasteos y obras** (con el número de los que esperan) ve los
trasteos próximos —unidad, llega o se va, fecha, horario, empresa y placa— y las obras —qué, fechas
y trabajadores—. «Aprobar» o «No aprobar»; para no aprobar escribe por qué (mínimo 10 caracteres),
con amabilidad, para que lo puedan pedir de nuevo. A quien lo pidió le llega un mensaje.

**Parametrización de trasteos** (Mary, 2026-11-20: *«los horarios de trasteos y los ascensores
habilitados para los trasteos los parametriza el administrador»*; *«también los días de
anticipación»*). En la misma sección: horario (desde y hasta), días de anticipación (0 a 15), si se
trastea los sábados, el depósito (opcional) y los **ascensores para trasteos**, cada uno con su
nombre y si está habilitado. Un ascensor se deshabilita, no se borra. Cada ascensor tiene su propia
agenda. Lo ya aprobado no cambia. En BLOKY va en la parametrización del edificio (T-54).

**Edificio sin ascensores** (Mary, 2026-11-20: *«si la propiedad por ejemplo no tiene ascensores no
se debe habilitar esa pregunta para el administrador»*). Si el edificio tiene ascensores se define
**al crearlo** (BLOKY, «Arma tu copropiedad»). Si no tiene, la parametrización de trasteos no
pregunta por ascensores, el residente no elige ascensor y los trasteos van uno a la vez.

**Depósito del trasteo** (Mary, 2026-11-20: *«el depósito también lo parametriza el
administrador»* y *«sí, agrégalo»*). Si el edificio lo pide, cada trasteo lleva su depósito:
1. «Depósito recibido»: lo marca la administración o portería cuando el residente lo entrega.
2. Después de que el trasteo se hizo, «Devolver el depósito» (administración o portería) o
   «Retener por daños» (**solo la administración**, con el valor —hasta el depósito completo— y
   qué daño cubre).
3. Al residente le llega un mensaje: devuelto con las gracias, o lo retenido, el motivo y lo que
   se le devuelve.

Los trasteos pasados con el depósito abierto siguen en la lista hasta cerrarlo. Es plata del
residente que el edificio guarda: la contable debe llevarla aparte (T-56).

**Reglas:** RN-459, RN-460, RN-462. **Estado:** ✅ — `/admin/edificio`.

---

### CU-A-38
## CU-A-38 — Ver cómo califican la atención

- **Actor principal:** Administrador.
- **Resultado esperado:** Sabe cómo se sienten atendidos los propietarios y se lo puede mostrar al
  consejo.

> Mary, 2026-11-20: *«de acuerdo contigo, sigamos con el punto 5, certificado de pagos, y luego con el 7, calificar la atención»*.

**Flujo principal:** en la **bandeja de PQRS**, arriba: la calificación promedio (de 1 a 5), qué
parte quedó satisfecha (4 o 5 estrellas) y cuántas se calificaron y cuántas faltan. Al abrir una
PQRS calificada ve las estrellas y el comentario.

**Reglas:** RN-464. **Estado:** ✅ — `/admin/pqrs`.

---

### CU-A-39
## CU-A-39 — Acuerdos de pago

- **Actor principal:** Administrador. **Secundario:** el propietario o el arrendatario que propone.
- **Precondiciones:** En la parametrización, el edificio **permite acuerdos de pago**.
- **Resultado esperado:** Quien está atrasado se pone al día en cuotas pactadas, sin sentirse
  juzgado, y la administración sabe si el acuerdo se cumple.

> Mary, 2026-11-20: *«sigamos con el acuerdo de pago, pero hay que crear en la parametrización si
> en el edificio es viable que el administrador haga acuerdos de pago»*.

**Parametrización:** en **Cartera**, tarjeta «Acuerdos de pago»: **¿se permiten? Sí / No** (por
defecto No) y hasta cuántas cuotas mensuales (de 2 a 24). Con No, el propietario no ve la opción.

**Flujo principal**
1. El propietario con cuotas vencidas ve en **Cuenta**: «¿Te queda difícil pagar todo de una vez?
   Propón un acuerdo». Elige cuántas cuotas (hasta el máximo del edificio) y la fecha de la primera
   (dentro de los próximos 30 días); ve el calendario antes de enviarlo y puede dejar una nota.
2. La administración lo ve en Cartera y lo **aprueba** o **no lo aprueba** explicando por qué con
   amabilidad (mínimo 10 caracteres). Al propietario le llega un mensaje.
3. Aprobado, el propietario ve «Vas al día» o «Te falta ponerte al día con $X», lo que lleva pagado
   y la próxima cuota; la administración ve lo mismo (al día, atrasado o cumplido).

**Flujos alternativos**
- A1. Sin cuotas vencidas, o ya hay un acuerdo en curso → no se propone otro.
- A2. Quien lo propuso puede **retirar la propuesta** mientras no se haya aprobado. Uno aprobado
  solo lo cancela la administración. Nada se borra.

**Decisiones**
- **La deuda no cambia ni se borran cuotas**: el acuerdo es un calendario. Los pagos entran a la
  cartera como siempre (RN-06) y se miden contra ese calendario desde que se aprobó.
- Mientras dure, el propietario sigue pagando la cuota de cada mes; se le dice al proponerlo.
- Si se suspenden o no los intereses de mora durante el acuerdo es decisión del edificio y de la
  contable (T-57; pregunta también para el abogado).

**Reglas:** RN-468. **Estado:** ✅ — `/admin/cartera` y `/app/cuenta`.

