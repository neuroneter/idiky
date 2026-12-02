# Casos de uso — Residente (app móvil)

> Índice maestro: [`../04-casos-de-uso.md`](../04-casos-de-uso.md)
> Reglas de negocio referenciadas: [`../05-modelo-de-datos.md`](../05-modelo-de-datos.md#reglas-de-negocio)

---

### CU-R-01
## CU-R-01 — Ingresar a la app

- **Actor principal:** Residente
- **Precondiciones:** Alguien lo registró en una unidad (la administración, CU-A-26, o el
  propietario, CU-R-27) y el registro quedó autorizado. Tiene celular o correo registrados.
- **Disparador:** Abre la aplicación.
- **Resultado esperado:** Queda dentro con una **unidad activa**; todo lo que vea a partir de
  ese momento pertenece a esa unidad.

**Cómo se entra** (Mary, 2026-10-01: *«necesitamos que el ingreso sea con su correo
autenticado o con SMS, como funciona ahora la mayoría de ingresos»*)

| | |
|---|---|
| **Se identifica con** | Su **documento, su celular o su correo**, en un solo campo: no tiene por qué saber con cuál de los tres lo registraron |
| **Se confirma con** | Un **código de un solo uso** de 6 números, enviado por **SMS** al celular registrado o por **correo** al correo registrado (RN-54). Vale 10 minutos y admite 5 intentos |
| **O con huella** | Donde el teléfono tenga lector, la huella reemplaza pedir el código (RN-56) |
| **La cuenta nace** | Cuando alguien lo registra. **No se activa aparte**: la primera vez que entra con el código, ya está (RN-53) |
| **Sin clave** | No hay contraseña ni clave de números: no hay nada que recordar ni que recuperar |

**Flujo principal**
1. El sistema muestra la pantalla de acceso. Si **alguien ya entró en este teléfono**, muestra
   su nombre y ofrece **Entrar con huella**, si la registró, o **Enviarme un código**. Si no,
   pide el documento, celular o correo.
2. El residente se identifica. El sistema le dice «Hola, Nombre» y le ofrece **por dónde
   recibir el código**: solo los canales que tiene registrados, enmascarados (celular ···2233,
   correo m···a@gmail.com).
3. Elige el canal. El sistema envía el código y lo pide.
4. Escribe el código. Si el teléfono tiene lector, puede dejar marcada la huella para la
   próxima vez.
5. El sistema resuelve sus residencias; con una sola unidad la selecciona, con varias le pide
   elegir, y abre el inicio (CU-R-02).

**Flujos alternativos**
- A1. El dato no está en la copropiedad → el sistema **no dice «dato incorrecto»**: dice que
  la administración o el propietario de su unidad son quienes lo registran (RN-53).
- A2. Está registrado pero **sin celular ni correo** → no hay a dónde enviarle el código: se le
  dice que pida a quien lo registró que los agregue.
- A3. Sin unidades vinculadas → «tu administrador aún no ha vinculado tu unidad».
- A4. El código no coincide → cuenta los intentos; al quinto, o si pasaron los 10 minutos, lo
  devuelve a elegir canal y pedir otro.
- A5. **No es él** quien el teléfono recuerda → toca «No soy yo» y vuelve al campo.
- A6. Cambia de unidad activa desde el selector del encabezado.
  **Todas mis propiedades** (Mary, 2026-11-20: *«sigamos con el 8»*, RN-467): quien tiene varias
  unidades ve en el inicio «Tus N propiedades» con el valor adeudado en todas, y en
  **Mis propiedades** (`/app/propiedades`, también desde el selector) cada una con su edificio, su
  rol, lo que debe, desde cuándo hay algo pendiente, el próximo vencimiento y las solicitudes en
  curso; «Pagar esta» o «Entrar a esta unidad». La plata solo la ven el propietario y el
  arrendatario; el familiar y el autorizado ven la unidad sin la cuenta. En el demo, Gustavo
  (propietario no residente) tiene la 301 y, con Beatriz, la 502. Se amplió este caso de uso en vez
  de abrir uno nuevo porque el rango CU-R de Mary se agotó (T-55). Unidades de **otros edificios**
  llegan cuando el middleware sepa dónde vive cada cliente (ADR-0025).

**Decisiones de interfaz**
- **Un campo, no tres.** La persona escribe lo que se acuerde; el sistema reconoce si es correo
  (tiene arroba) o números (documento o celular).
- **Los canales se muestran enmascarados.** Confirman a la persona que es su dato sin
  exponerlo a quien mire la pantalla.
- **La huella se ofrece ya adentro**, con la identidad recién confirmada por el código, y como
  atajo: si el aparato no la registra, se entra igual.

**Reglas de negocio**
- RN-01 (contexto de copropiedad), RN-02 (rol efectivo por unidad).
- RN-53: la cuenta existe porque alguien registró a la persona; no se activa aparte.
- RN-54: código de un solo uso por SMS o correo, sin clave.
- RN-56: la huella reemplaza pedir el código en el dispositivo donde se registró.

> **Lo que el demo no hace** (ADR-0004): enviar el código de verdad. Se muestra en pantalla. En
> la versión real lo envía el servidor por el proveedor que se decida en T-18, y Google y
> Microsoft con el correo llegan con el backend (ADR-0008), como ya los tiene BLOKY (CU-B-01).

**Estado en el demo:** 🟡 — `src/features/auth/AccesoPage.tsx`. El flujo completo, sin
autenticar.
**no autentica**: no se guarda ninguna clave, cualquiera de 4 números sirve, y el código se
muestra en pantalla (ver [ADR-0004](../adr/0004-autenticacion-demo.md)). **La huella sí es
real** —la lee el aparato con WebAuthn—; lo que falta es el servidor que la comprobaría. El
atajo de perfiles sigue disponible, plegado debajo.

---

### CU-R-25
## CU-R-25 — ~~Activar mi cuenta o recuperar mi contraseña~~ (retirado)

> ⛔ **Retirado el 2026-10-01.** Desde que se entra con un código por SMS o correo (CU-R-01,
> RN-54) no hay clave que crear ni que recuperar: la primera vez que la persona entra con el
> código, la cuenta queda activa. Las rutas `/acceso/activar` y `/acceso/recuperar` redirigen
> al ingreso. Lo que este caso hacía de verdad —vincular la huella— quedó dentro de CU-R-01.

---

### CU-R-02
## CU-R-02 — Ver resumen de mi copropiedad (inicio)

- **Actor principal:** Residente
- **Precondiciones:** CU-R-01 completado.
- **Disparador:** Entra a la app o toca "Inicio".
- **Resultado esperado:** Ve en una sola pantalla lo que necesita saber hoy.

**Flujo principal**
1. El sistema muestra: saldo pendiente de la unidad, próxima fecha de vencimiento,
   comunicado más reciente, próxima reserva, correspondencia sin recoger y PQRS abiertas.
2. Cada bloque es un acceso directo al caso de uso correspondiente.

**Flujos alternativos**
- A1. Unidad al día → el bloque de cartera muestra "Estás al día" en lugar del saldo.

**Reglas de negocio**
- RN-03: el saldo mostrado incluye cuotas pendientes y vencidas, no las pagadas.

**Estado en el demo:** ✅ — `src/features/residente/InicioPage.tsx`.

---

### CU-R-03
## CU-R-03 — Consultar estado de cuenta

- **Actor principal:** Residente
- **Precondiciones:** Unidad activa seleccionada.
- **Disparador:** Toca "Cuenta".
- **Resultado esperado:** Entiende cuánto debe, por qué y desde cuándo.

**Flujo principal**
1. El sistema lista los cargos de la unidad ordenados del más reciente al más antiguo.
2. Cada cargo muestra: concepto, periodo, valor, fecha de vencimiento y estado
   (`pendiente` | `pagada` | `vencida`).
3. El sistema muestra el total adeudado y el desglose entre cuotas al día y en mora.

**Flujos alternativos**
- A1. Filtrar por estado (todas / pendientes / pagadas).
- A2. Sin cargos → estado vacío explicativo.

**Reglas de negocio**
- RN-04: una cuota pasa a `vencida` cuando la fecha de vencimiento es anterior a hoy y no
  está pagada.
- RN-05: el coeficiente de la unidad determina el valor de las cuotas extraordinarias.

**Estado en el demo:** ✅ — `src/features/residente/CuentaPage.tsx`.

---

### CU-R-04
## CU-R-04 — Pagar una cuota

- **Actor principal:** Residente
- **Precondiciones:** Existe al menos una cuota `pendiente` o `vencida`.
- **Disparador:** Toca "Pagar" sobre una cuota o "Pagar todo".
- **Resultado esperado:** La(s) cuota(s) quedan `pagada(s)` y se genera un comprobante.

**Flujo principal**
1. El residente elige qué pagar (una cuota o el total).
2. El sistema muestra el resumen: concepto(s), valor y medio de pago.
3. El residente confirma.
4. El sistema procesa el pago y registra un `Pago` asociado a las cuotas.
5. El sistema muestra el comprobante y actualiza el saldo.

**Flujos alternativos**
- A1. Pago rechazado → la cuota permanece pendiente y se informa el motivo.
- A2. Pago parcial (abono) → *fase 2*.

**Reglas de negocio**
- RN-06: un pago siempre se imputa primero a la deuda más antigua.
- RN-77: todo pago aplicado genera un recibo de caja con consecutivo único (antes RN-07, retirada por repetida).

**Estado en el demo:** ✅ **simulado** — no hay pasarela real. `src/features/residente/PagoPage.tsx`.
La integración con pasarela está en el roadmap (fase 4).

---

### CU-R-05
## CU-R-05 — Reservar una zona común

- **Actor principal:** Residente
- **Precondiciones:** Unidad activa; la copropiedad tiene zonas comunes reservables.
- **Disparador:** Toca "Reservar" en una zona común.
- **Resultado esperado:** Queda una reserva en estado `solicitada` (o `confirmada` si la
  zona no requiere aprobación).

**Flujo principal**
1. El sistema lista las zonas comunes con su horario, aforo, si requieren aprobación y **su
   primera foto** (RN-104, Mary 2026-10-01).
2. El residente elige la zona. Antes de la fecha ve **las fotos de la zona**, ampliables al
   tocarlas, y **qué incluye y cómo se usa** (las especificaciones que escribió la
   administración): se reserva viendo cómo es y sabiendo qué hay. Luego elige fecha y franja
   horaria.
3. El sistema valida disponibilidad y las reglas de la zona: primero la pantalla, para avisar
   a tiempo, y otra vez el repositorio al guardar, con la misma función (`validarReserva`).
4. El residente confirma; el sistema crea la reserva y notifica a la administración.

**Flujos alternativos**
- A1. Franja ocupada → el sistema la muestra deshabilitada y sugiere otras.
- A2. Unidad en mora → el sistema **bloquea** la reserva y explica el motivo (RN-08).
- A3. Excede el cupo mensual de la unidad → se rechaza con mensaje.
- A4. La zona está cerrada por mantenimiento → la lista lo avisa con las fechas, y en esas
  fechas las franjas no se pueden escoger (RN-108). Una zona desactivada no aparece (RN-107).
- A5. La administración canceló su reserva al cerrar o desactivar la zona → le llega un
  mensaje con el motivo y en «Mis reservas» la ve cancelada, con ese motivo (RN-107, RN-108).
- A6. La zona tiene costo, depósito o multa por no cancelar → la lista lo resume y, antes de
  escoger la fecha, ve el detalle con el documento que lo autoriza y el plazo para cancelar
  sin multa (RN-109, RN-110).
- A7. Dice cuántas personas van, contándose (RN-113). En una zona **compartida** cada franja
  muestra «quedan N» y se tacha la que no alcanza para tantas personas; en una **exclusiva** no
  pasa del aforo (RN-111).
- A8. La zona no abre ese día → «no abre los domingos», sin franjas (RN-114).
- A9. Al cancelar dentro del plazo con multa, la app lo advierte antes, con el valor y el
  respaldo: conserva la reserva o cancela de todos modos, y queda marcada fuera de plazo
  (RN-112).
- A10. En «Mis reservas» ve si debe entregar el depósito o si la administración ya lo recibió
  y, después del turno, cómo se cerró la reserva: el cobro por uso que se cargó a su estado de
  cuenta, el depósito que le devuelven o lo que se retuvo con su motivo, y el proceso por la
  multa si se abrió, para presentar descargos (RN-118 a RN-121).
- A11. Si la zona cobra, pide depósito o tiene multa, antes de confirmar marca que acepta las
  condiciones; queda la constancia con el texto y la hora (RN-124).
- A12. Si van más personas, escribe los nombres de sus invitados para portería, y puede
  cambiarlos hasta que empiece el turno (RN-126).
- A13. Le llegan mensajes: la respuesta a su solicitud (RN-123), el vencimiento si nadie la
  contestó (RN-122) y el recordatorio el día antes (RN-125).

**Reglas de negocio**
- RN-08: una unidad en mora no puede reservar zonas comunes.
- RN-09: no puede haber dos reservas confirmadas de la misma zona en la misma franja.
- RN-10: la reserva debe hacerse con la anticipación mínima definida por la zona.

**Estado en el demo:** ✅ — `src/features/residente/ReservasPage.tsx`. RN-08, RN-09 y RN-10
están implementadas.

---

### CU-R-06
## CU-R-06 — Cancelar una reserva

- **Actor principal:** Residente
- **Precondiciones:** Existe una reserva propia en estado `solicitada` o `confirmada`, sin
  cerrar, y **no ha pasado su límite para cancelar** (RN-128).
- **Disparador:** Toca "Cancelar" sobre la reserva.
- **Resultado esperado:** La reserva pasa a `cancelada` y la franja se libera.

**Hasta cuándo (RN-128, Mary 2026-10-02).** Cada zona dice hasta cuántas horas antes del turno
se puede cancelar; lo define el administrador y en 0 vale hasta que empiece el turno. El
residente lo ve en la información de la zona al reservar y, en cada reserva suya, con la fecha y
la hora exactas: «Puedes cancelar hasta el 5 de octubre de 2026 a las 05:00». El límite se copia
a la reserva al crearla, así que si la zona cambia después, la reserva conserva el suyo.

**Flujos alternativos**
- A1. Pasó el límite, o el turno ya empezó → no se ofrece cancelar y la reserva dice «Ya no se
  puede cancelar», con el límite que tenía. Si no va, la administración la cierra como «no se
  presentó» (RN-121).
- A2. La reserva ya está cerrada, rechazada, vencida o cancelada → no se cancela. El repositorio
  lo revisa también, no solo el botón.
- A3. Cancela dentro del plazo con multa → primero se le advierte (RN-112).

**Reglas de negocio**
- RN-128 (hasta cuándo se cancela), RN-112 y RN-110 (la multa por cancelar tarde, que es otro
  plazo).
- ~~RN-11: cancelar con menos de 24 h de anticipación puede acarrear sanción (fase 2)~~ → lo
  resolvieron RN-110, RN-112 y RN-128: el plazo y la multa los parametriza cada zona.

**Estado en el demo:** ✅ — misma pantalla que CU-R-05.

---

### CU-R-07
## CU-R-07 — Radicar una PQRS

- **Actor principal:** Residente
- **Precondiciones:** Unidad activa.
- **Disparador:** Toca "Nueva solicitud".
- **Resultado esperado:** Se crea una PQRS con **radicado único** en estado `abierta`.

**Flujo principal**
1. El residente elige el tipo (`peticion` | `queja` | `reclamo` | `sugerencia`) y la categoría
   (convivencia, mantenimiento, seguridad, administración, otro).
2. Escribe asunto y descripción.
3. Confirma; el sistema asigna radicado, fecha de radicación y fecha límite de respuesta (SLA).

**Flujos alternativos**
- A1. Adjuntar fotos → *fase 2*.

**Reglas de negocio**
- RN-12: el radicado tiene el formato `PQRS-<AAAA>-<NNNN>` y es consecutivo por copropiedad.
- RN-13: el SLA por defecto es de 15 días calendario desde la radicación.

**Estado en el demo:** ✅ — `src/features/residente/PqrsPage.tsx`.

---

### CU-R-08
## CU-R-08 — Seguir una PQRS radicada

- **Actor principal:** Residente
- **Resultado esperado:** Ve el estado (`abierta` | `en_gestion` | `resuelta` | `cerrada`), las
  respuestas de la administración y la fecha límite.

**Flujo principal**
1. El sistema lista las PQRS de la unidad con su estado y radicado.
2. Al abrir una, muestra la conversación en orden cronológico.
3. El residente puede agregar un comentario mientras no esté `cerrada`.

**Reglas de negocio**
- RN-14: una PQRS `resuelta` se cierra automáticamente a los 5 días si el residente no
  responde *(fase 2)*.

**Estado en el demo:** ✅ — misma pantalla que CU-R-07 (detalle desplegable).

---

### CU-R-09
## CU-R-09 — Leer comunicados de la cartelera

- **Actor principal:** Residente
- **Resultado esperado:** Está al día con la información oficial de la copropiedad.

**Flujo principal**
1. El sistema lista los comunicados vigentes, los fijados primero y luego por fecha.
2. Cada comunicado muestra categoría (`general` | `urgente` | `mantenimiento` | `asamblea`),
   título, fecha y cuerpo.
3. Al abrirlo, se marca como leído para ese residente.

**Reglas de negocio**
- RN-15: los comunicados `urgente` se destacan y no se pueden ocultar del inicio.

**Estado en el demo:** ✅ — `src/features/residente/ComunicadosPage.tsx`.

---

### CU-R-10
## CU-R-10 — Autorizar un visitante y generar su código

- **Actor principal:** Residente
- **Resultado esperado:** Portería puede validar el ingreso del visitante sin llamar al residente.

> **2026-12-02 (Mary, RN-491):** la **visita ocasional** que no tiene cuenta de ALICE entra con un **QR que le
> comparte quien la invita** («Compartir el pase»), sin bajar la app; desde su entrada 10 se le pide la app.
> Con arriendo vigente, los visitantes son del arrendatario (RN-490).

> **2026-11-27 (Mary, alineado con BLOKY, RN-482):** el visitante **entra con su ALICE** (RN-367): le llega
> la invitación al celular y en portería muestra su **pase, un QR que cambia cada dos minutos** (RN-371).
> El residente ya no comparte un código. Se autoriza **por días y, si se quiere, por una franja de
> horas**, sin días de la semana (RN-392). El celular es obligatorio. Los pasos 3 y 4 de abajo quedan así.

**Flujo principal**
1. El residente registra nombre, documento y vigencia (fecha única o rango).
2. Indica si el visitante ingresa con vehículo (placa) — opcional.
3. El sistema genera un **código de acceso** y su representación visual (QR).
4. El residente comparte el código con el visitante.

**Flujos alternativos**
- A1. Revocar la autorización antes de su vencimiento.
- A2. Visitante frecuente (recurrente semanal) → *fase 2*.

**Reglas de negocio**
- RN-16: el código solo vale dentro de su vigencia — antes de `vigenciaDesde` aparece
  como `programado`, después de `vigenciaHasta` como `vencido` (CU-S-04).
- RN-17: el código es de un solo uso salvo que se marque como recurrente.

- **RN-461 (2026-11-20):** el código se muestra como **QR real y escaneable** (ISO/IEC 18004,
  nivel M), generado sin librerías; lleva el mismo código alfanumérico. «Compartir el código»
  manda la imagen del QR con un texto amable (hoja de compartir del teléfono) o, si el aparato
  no comparte imágenes, el texto por WhatsApp. Portería lo escanea con la cámara (CU-P-02) o lo
  escribe.

**Estado en el demo:** ✅ — `src/features/residente/VisitantesPage.tsx`. El QR se genera
localmente sin librerías externas (`src/utilidades/qr.ts`; ver [ADR-0005](../adr/0005-codigo-qr-sin-dependencias.md), actualizado el 2026-11-20).
Desde el 2026-08-28 el código **ya se puede validar** en la entrada (CU-P-02): hasta ese día
este caso de uso figuraba terminado con la mitad en el aire.

---

### CU-R-11
## CU-R-11 — Ver correspondencia pendiente y confirmar que la recibí

- **Actor principal:** Residente (propietario o arrendatario)
- **Resultado esperado:** Sabe qué paquetes o cartas tiene en portería, y deja constancia de
  que recibió los que ya tiene.

**Flujo principal**
1. El sistema lista la correspondencia de la unidad con tipo, remitente, fecha de recepción
   y estado (`en_porteria` | `entregada`).
2. Al entregarse, portería registra quién recibió y cuándo (CU-P-01). En la app aparece
   «Entregado a X, según portería».
3. El residente toca **Recibido** (Mary, 2026-10-01). Queda «Confirmaste que lo recibiste el…»
   y portería ve «Confirmado por el residente» (RN-103).

**Flujos alternativos**
- A1. Portería no lo marcó entregado pero el residente ya lo tiene → toca **Recibido** igual: la
  confirmación vale como entrega, con su nombre.
- A2. Ya confirmó → el botón desaparece; se confirma una sola vez.
- A3. Quien confirma es otro residente de la misma unidad → puede: el paquete es de la unidad.

**Reglas de negocio**
- RN-103 (la entrega la cierra quien recibe), RN-52 (cadena de custodia), RN-25 (la
  correspondencia entregada no se edita: esto no la edita, la cierra).

**Estado en el demo:** ✅ — `src/features/residente/CorrespondenciaPage.tsx`.

---

> **A partir de aquí: casos de uso del alcance declarado el 2026-08-26**
> ([`../12-levantamiento-pendiente.md` §0](../12-levantamiento-pendiente.md)).
> Ninguno está implementado todavía. Los supuestos marcados **(?)** están pendientes de
> confirmar con el reglamento de la copropiedad — ver §3 bis y §3 ter de ese documento.

---

### CU-R-12
## CU-R-12 — Descargar el paz y salvo

- **Actor principal:** Copropietario (solo propietario, no arrendatario **(?)**)
- **Precondiciones:** La unidad no tiene saldo pendiente.
- **Disparador:** Necesita el certificado para un trámite (venta, arriendo, notaría).
- **Resultado esperado:** Obtiene un PDF descargable que certifica que su unidad está al día.

**Flujo principal**
1. El copropietario entra a su estado de cuenta y toca "Descargar paz y salvo".
2. El sistema verifica que el saldo de la unidad sea cero (RN-26).
3. El sistema genera el certificado con consecutivo único (RN-36), fecha de expedición,
   vigencia y los datos de la unidad y su propietario.
4. El copropietario descarga o comparte el PDF.

**Flujos alternativos**
- A1. La unidad tiene saldo → el sistema explica cuánto debe y ofrece ir a pagar (CU-R-04),
  sin generar el documento.
- A2. El certificado requiere autorización previa del administrador **(?)** → queda en
  estado `solicitado` y el administrador lo emite (CU-A-13).
- A3. El copropietario consulta un paz y salvo emitido antes → lo descarga de su historial.

**Reglas de negocio**
- RN-26: solo se emite con saldo cero.
- RN-36: consecutivo único y verificable.

> **Respondido (Mary, 2026-08-27):** «saldo cero» **incluye la cuota ya facturada** del periodo,
> aunque falten días para su vencimiento. Estar sin mora no basta: el certificado dice que la
> unidad no debe nada, y lo facturado se debe. Quien tenga la cuota del mes pendiente la paga
> primero (CU-R-04) y luego emite.

**Estado en el demo:** ✅ — `src/features/residente/PazYSalvoPage.tsx` y
`componentes/HojaPazYSalvo.tsx`. Verifica RN-26, emite el certificado con su consecutivo y su
código de verificación (RN-36), lo muestra en pantalla y **lo imprime**: el sistema operativo
ofrece «Guardar como PDF». Sin servidor y sin conexión
([ADR-0006](../adr/0006-documentos-formales.md), revisión del 2026-08-28).

El texto sigue el modelo real que aportó Mary: certifica **hasta qué día** la unidad está al
día —no una vigencia—, nombra el parqueadero, admite varios propietarios y lo firma el
administrador con su cédula y sus datos de contacto.

---

### CU-R-13
## CU-R-13 — Votar en una asamblea

- **Actor principal:** Copropietario (por sí mismo o como apoderado, CU-R-23)
- **Precondiciones:** Hay una asamblea instalada y una votación abierta por el
  administrador (CU-A-18).
- **Disparador:** El administrador abre la votación durante la asamblea.
- **Resultado esperado:** Su voto queda registrado con el peso de su coeficiente y ya no
  puede cambiarlo.

**Flujo principal**
1. El sistema notifica que hay una votación abierta y muestra la pregunta y sus opciones.
2. El sistema muestra con cuánto peso vota: su coeficiente, más el de las unidades que
   representa por poder (CU-R-23). **Si la decisión no es económica y el conjunto es de
   vivienda, cada unidad vale un voto** (RN-211, C-522 de 2002), y la pantalla lo dice antes
   de votar.
3. El copropietario elige una opción y confirma.
4. El sistema registra un voto por cada unidad que le corresponde (RN-29) y confirma.
5. Al cerrarse la votación (CU-A-18), el copropietario ve el resultado consolidado.

**Flujos alternativos**
- A1. La votación se cierra mientras estaba decidiendo → el voto no se acepta y se le avisa.
- A2. Ya votó → ve su elección, sin opción de cambiarla (RN-34).
- A3. Otorgó poder a otra persona → no puede votar esa unidad (RN-32).
- A4. La unidad está en mora → **vota**, que es la regla general (Ley 675, art. 37). Solo si el
  edificio configuró que su reglamento lo prohíbe (RN-221; T-633 de 2003), los botones quedan
  deshabilitados con el motivo; asiste y opina igual (Mary, 2026-10-13).
- A5. El punto exige **mayoría calificada** y la asamblea no es presencial → **no se vota**.
  Los botones quedan deshabilitados —no escondidos— con el motivo a la vista: el parágrafo del
  art. 46 prohíbe tomar esas decisiones en reunión no presencial, y lo que se decidiera sería
  absolutamente nulo (RN-94). El punto tiene que llevarse a una sesión presencial.

**Reglas de negocio**
- RN-27: el voto se pondera por coeficiente (confirmada por el equipo el 2026-08-26).
- RN-29: un voto por unidad y por pregunta.
- RN-32: quien otorgó poder no vota esa unidad directamente.
- RN-34: una votación cerrada no se reabre.
- RN-74: la mayoría que exige el punto, y sobre qué base se mide (arts. 45 y 46).
- RN-94: qué decisiones **no puede tomar esta sesión**, sea cual sea el resultado.

**Estado en el demo:** ✅ — `src/features/residente/AsambleaDetallePage.tsx`. Se vota en las
asambleas ordinarias y extraordinarias, un voto por unidad (RN-29), solo el propietario o su
apoderado (RN-51, RN-30), con el coeficiente copiado al votar (RN-37). **Dice qué mayoría exige
el punto antes de votar y si quedó aprobado**, citando el artículo (RN-74), y el quórum se
verifica contra la Ley 675 (RN-28). Los poderes entraron con CU-R-23. La **mora** (A4) se
configura por edificio (RN-221).

---

### CU-R-18
## CU-R-18 — Descargar el informe de estado de cuenta

- **Actor principal:** Copropietario
- **Precondiciones:** CU-R-01 completado.
- **Disparador:** Quiere un soporte de su cartera para un trámite o para su contabilidad.
- **Resultado esperado:** Obtiene un PDF con el detalle del periodo que elija.

**Flujo principal**
1. Desde el estado de cuenta (CU-R-03) elige "Descargar informe".
2. Elige el rango de periodos (por defecto, el año en curso).
3. El sistema genera el PDF: cuotas facturadas, pagos aplicados, saldo por periodo y saldo
   final, con el consecutivo del documento (RN-36).

**Flujos alternativos**
- A1. Sin movimientos en el rango elegido → se avisa antes de generar el documento.

**Reglas de negocio**
- RN-03 (composición del saldo), RN-06 (orden de imputación), RN-36 (consecutivo).

**Cómo quedó (2026-10-01).** Desde «Estado de cuenta», el botón **«Descargar estado de cuenta»**
lleva a la pantalla nueva:
1. Escoge desde qué mes y hasta qué mes. Por defecto, el año en curso hasta el último mes
   facturado, para que diga lo mismo que el «valor adeudado».
2. Antes de emitir ve el resumen: saldo anterior, cobros, pagos aplicados y saldo final.
3. «Emitir estado de cuenta» lo registra con su número (`EC-AAAA-NNNN`) y su código de
   verificación, y muestra la hoja.
4. «Imprimir o guardar en PDF» abre la impresión, donde el teléfono ofrece guardarlo como PDF.

Los emitidos antes se pueden volver a ver e imprimir, y dicen lo que dijeron (RN-127). Sin
cobros, pagos ni saldo en el rango, no deja emitir y lo dice (A1). Como pide ADR-0006 en su
revisión, se imprime desde la app, sin servidor ni librerías.

**Reglas:** RN-03, RN-36, RN-76, RN-78, RN-79, RN-127.

**Estado en el demo:** ✅ — `src/features/residente/EstadoCuentaPage.tsx` y
`src/componentes/HojaEstadoCuenta.tsx`.

---

### CU-R-19
## CU-R-19 — Consultar y descargar mis comprobantes de pago

- **Actor principal:** Copropietario
- **Precondiciones:** La unidad tiene al menos un pago registrado.
- **Disparador:** Necesita el soporte de un pago hecho antes.
- **Resultado esperado:** Encuentra cualquier pago histórico de su unidad y descarga su
  comprobante.

**Flujo principal**
1. En **Mi cuenta → Mis comprobantes de pago**, el sistema lista los pagos de la unidad, del más
   reciente al más antiguo: fecha, valor, medio, cuotas cubiertas y número de recibo de caja.
2. El copropietario abre uno: ve la hoja del **recibo de caja** —la misma que ve la
   administración— y la **descarga en PDF** (Mary, 2026-11-10: *«el tema de impresión ya es
   obsoleto»*).
3. Al terminar de pagar en la app, «Descargar el comprobante» lo lleva directo a su recibo.

**Flujos alternativos**
- A1. El pago lo registró la administración manualmente (CU-A-04) → aparece igual, marcado
  con quién lo registró.
- A2. El recibo se anuló (RN-78) → se sigue viendo, marcado **ANULADO** con su motivo: no se
  borra, y quien lo presente tiene que ver que ya no vale.
- A3. Un abono informado que la administración todavía no aplica (CU-R-30) no tiene recibo:
  se ve en Mi cuenta, en «Abonos que informaste».

**Reglas de negocio**
- RN-77: todo pago aplicado tiene recibo de caja con consecutivo único (antes RN-07, retirada por repetida).

**Estado en el demo:** ✅ — `features/residente/ComprobantesPage.tsx` (ruta `/app/cuenta/pagos`)
con la hoja `componentes/HojaReciboCaja.tsx`, que también se descarga desde la consola
(Pagos, CU-A-27). El PDF sale con el «Guardar como PDF» del teléfono; el PDF de servidor
espera a ADR-0006.

---

### CU-R-20
## CU-R-20 — Recibir la citación a asamblea

> **Ampliación 2026-11-23 (RN-473):** en la asamblea convocada, el propietario **lee los documentos** que la administración publicó para ella y **pregunta antes**, en general o sobre un punto; ve las respuestas de todos, sin nombres. Pantalla: `componentes/AntesDeLaAsamblea.tsx`; prueba: `antes-asamblea.spec.ts`.

- **Actor principal:** Copropietario
- **Precondiciones:** El administrador convocó la asamblea (CU-A-12).
- **Disparador:** Se emite la convocatoria.
- **Resultado esperado:** Conoce fecha, hora, modalidad y orden del día.

**Flujo principal**
1. El sistema le entrega la citación con: tipo de asamblea (ordinaria o extraordinaria),
   fecha y hora, modalidad (presencial, virtual o mixta **(?)**), orden del día y el
   documento formal de convocatoria en PDF.
2. **No se le pide confirmar asistencia** (Mary, 2026-10-12: *«no se requiere o exige
   confirmación de asistencia»*). El quórum se verifica al inicio de la reunión con la
   asistencia real (RN-215; Mary, 2026-10-11: *«el quórum no se calcula antes de la reunión»*).
3. Si no puede ir, puede dar poder desde la misma asamblea (CU-R-23).
4. El sistema le recuerda la asamblea antes de que empiece.

**Flujos alternativos**
- A1. Segunda convocatoria por falta de quórum → se emite una citación nueva y se publica en la
  cartelera (RN-216). Los poderes de la primera no pasan (RN-31).
- A2. El orden del día no se cambia después de convocar: si hubo un error, la administración
  cancela y convoca de nuevo, y llega una citación nueva (CU-A-12 A2).

**Si la asamblea va por Vimeo** (RN-98): el botón dice «Ver la transmisión en Vimeo» en vez de
«Entrar a la reunión», y la nota explica que se interviene por el chat de la transmisión y que
las votaciones siguen siendo aquí.

**Reglas de negocio**
- RN-33: la citación debe emitirse con la antelación mínima que exija el reglamento **(?)**.

**Estado en el demo:** 🟡 — `src/features/residente/AsambleasPage.tsx` muestra la citación, la
modalidad, el lugar y el orden del día de cada asamblea, ordinaria o extraordinaria. **No
entrega** la convocatoria en PDF (ADR-0006).

---

### CU-R-21

> **2026-12-01 (Mary):** en el celular, el punto que se está votando va en **«Ahora se vota»**, justo después
> de registrar la llegada. Cada punto dice en una línea con qué se aprueba; la explicación legal está en «¿Por qué?».

> **Ampliación 2026-11-27 (RN-479):** el propietario vota desde su celular **cuando su llegada quedó registrada** (con su código en la entrada, o al entrar a la reunión virtual); si no, la app le dice que primero registre su llegada.

> **Ampliación 2026-11-26 (RN-477):** si la asamblea lo eligió, le aparece en el inicio para **aceptar o no el cargo**; en *Tu edificio* ve **quién está en el consejo, el comité y la revisoría fiscal** (`componentes/CargosDelEdificio.tsx`).
## CU-R-21 — Entrar a la asamblea y marcar mi asistencia

> **Ampliación 2026-11-23:** en la presencial o mixta, el propietario —y el apoderado, por cada unidad que representa— ve **su código QR para entrar** (RN-474, `componentes/EntradaConQr.tsx`). Si un punto es una **elección**, ve a los candidatos con su presentación y, si el cargo se lo permite, **se postula** (RN-472, `componentes/Postulaciones.tsx`). Pruebas: `entrada-qr.spec.ts`, `elecciones.spec.ts`.

- **Actor principal:** Copropietario
- **Precondiciones:** La asamblea está instalada (CU-A-17).
- **Disparador:** Entra a la asamblea desde la app a la hora convocada.
- **Resultado esperado:** Sabe cómo asistir según la modalidad, **su asistencia queda
  registrada con el peso de su unidad**, y desde la misma pantalla vota cuando se habilite.

> 🔄 **Cambió de nombre el 2026-09-10.** Se llamaba «Ver la transmisión en vivo» y suponía un
> reproductor dentro de la app. **No lo hay**
> ([ADR-0007](../adr/0007-transmision-en-vivo.md)): la reunión es de Zoom o Meet e Idiky la
> enlaza. Lo que la app aporta es lo otro — quién asiste y cuánto pesa.

**Flujo principal**
1. La sala muestra **lo que corresponde a la modalidad**: dónde es si hay lugar, un botón para
   entrar a la reunión si hay enlace, o las dos cosas en una mixta.
2. Marca su asistencia diciendo **cómo**: «Estoy en el salón» o «Estoy conectado». En una mixta
   puede cambiar de una a otra si se pasa.
3. Ve el orden del día y, cuando el administrador abre una votación, vota desde ahí (CU-R-13).

**Flujos alternativos**
- A1. **La votación nunca depende del video.** Si la reunión de Zoom se cae, o si el
  copropietario nunca entra a ella, puede votar igual: el voto vive en Idiky.
- A2. Es arrendatario → puede entrar a la reunión, pero **su asistencia no cuenta para el
  quórum** (RN-51), y la pantalla se lo explica en vez de esconderle el botón.
- A3. La asamblea todavía no se instala → no hay sala; solo la citación y el orden del día.

**Decisiones de interfaz**
- **Se dice dónde se vota.** Al abrir Zoom en el celular, Idiky se va al fondo; la sala avisa
  *«las votaciones se hacen aquí, no en la reunión»* para que la persona sepa cuándo volver.
  Es el costo real de que el video sea de un tercero, y se nombra en vez de taparlo.
- **Se suma, pero no se declara quórum.** Se muestran las unidades presentes y el coeficiente
  reunido; el umbral está sin decidir (RN-28) y afirmarlo con un número inventado sería peor
  que no decir nada.

**Reglas de negocio**
- RN-27 (asiste la unidad, con su coeficiente), RN-37 (se copia al marcar), RN-51 (hace quórum
  el propietario), RN-28 (**el quórum sigue sin decidirse**).

**Estado en el demo:** ✅ — `/app/asambleas/:id`. En el demo, la asamblea extraordinaria en
curso es **mixta**, así que se ven las dos formas de asistir.

---

### CU-R-22
## CU-R-22 — ~~Otorgar poder a otro copropietario~~ (retirado)

> ⛔ **Retirado el 2026-10-02** al poner al día el catálogo. Era el diseño original del poder
> desde la app y quedó cubierto por **CU-R-23** (dar poder desde la app, construido), **CU-R-31**
> (enviar el papel en foto) y **CU-A-19** (registrarlo en papel). Lo que este texto dejaba con
> **(?)** —el tope de poderes y si hace falta firma— sigue abierto como pregunta jurídica en
> `docs/12-levantamiento-pendiente.md` §3 bis. Se conserva abajo como estaba, por trazabilidad.

- **Actor principal:** Copropietario que no podrá asistir
- **Precondiciones:** Hay una asamblea convocada y todavía no instalada.
- **Disparador:** No puede asistir y quiere que su unidad sea representada.
- **Resultado esperado:** Queda un poder registrado a favor de otra persona, para esa
  asamblea.

**Flujo principal**
1. El copropietario elige la asamblea y a quién le otorga el poder.
2. El sistema valida que el destinatario pueda recibirlo: que no tenga inhabilidad **(?)**
   y que no supere su tope de representación (RN-30).
3. El copropietario confirma y firma el poder **(?)** — pendiente de definir si basta la
   confirmación en la app o se exige firma electrónica.
4. El sistema genera el documento del poder y notifica al apoderado (CU-R-23).
5. El poder queda pendiente de validación por la administración (CU-A-19).

**Flujos alternativos**
- A1. Revocar el poder antes de que la asamblea se instale → el apoderado pierde ese peso.
- A2. El apoderado ya llegó a su tope → el sistema lo rechaza y explica por qué (RN-30).
- A3. La asamblea ya se instaló → no se aceptan poderes nuevos.

**Reglas de negocio**
- RN-30: el apoderado puede ser externo. **La Ley 675 no fija tope** de poderes por persona (revisado el 2026-09-10); lo puede fijar el reglamento.
- RN-31: el poder vale para una asamblea y vence al cerrarse (CU-S-09).
- RN-32: quien otorga poder no vota esa unidad directamente.

**Estado en el demo:** ⬜ — no existe.

---

### CU-R-23

> **Ampliación 2026-11-27 (RN-309):** el poder se da y se revoca **dentro del plazo que fija el edificio** (por defecto, hasta que se verifica el quórum); la app lo dice junto al botón y, fuera de plazo, no ofrece darlo ni revocarlo: el poder queda para esa reunión.
>
> **Ampliación 2026-11-27 (RN-480):** en el **inicio** sale «¿No puedes ir a la asamblea?» con un toque para darle el poder a quien se lo dio la vez pasada o a quien vive con él, o «A otra persona» (abre el formulario). Pantalla: `componentes/PoderEnUnToque.tsx`; prueba: `poder-en-un-toque.spec.ts`.
## ~~CU-R-23 — Recibir y ejercer poderes de otros copropietarios~~ (versión anterior)

> 🔄 **Esta es la primera versión de CU-R-23, reemplazada.** El número quedó para **«Dar poder
> para que otro vote por mi unidad»** (más abajo en este documento), que es lo que se construyó.
> De esta versión, el apoderado **sí** vota por cada unidad que representa (`emitirVoto`, RN-29) y
> se le muestra el acumulado (CU-A-19). Lo que **no** existe es el paso de **aceptar o rechazar**
> el poder recibido: el diseño construido no lo pide.
>
> **Decisión de Mary (2026-10-02), por construir (T-46):** *«si es usuario de Idiky lo debería
> aprobar y la administración debe darlo como recibido»*. El poder dado desde la app valdrá cuando:
> (1) si el apoderado **usa Idiky**, **lo apruebe** en su app; y (2) **la administración lo dé por
> recibido**. Si el apoderado **no usa Idiky**, no tiene cómo aprobarlo antes: le llega el aviso a
> su celular y basta con que la administración lo reciba. A los dos les llega un aviso. Mientras
> falte un paso, la unidad no está representada y vota su propietario, como el poder en foto
> (RN-96).
> Se conserva abajo como estaba, por trazabilidad.

- **Actor principal:** Copropietario apoderado
- **Precondiciones:** Otro copropietario le otorgó poder (CU-R-22) y la administración lo
  validó (CU-A-19).
- **Disparador:** Recibe la notificación del poder.
- **Resultado esperado:** Sabe a cuántas unidades representa y con qué peso total vota.

**Flujo principal**
1. El sistema le notifica el poder recibido y le pide aceptarlo o rechazarlo.
2. Al aceptar, el sistema suma el coeficiente de esa unidad a su peso de voto.
3. Antes de cada votación ve el desglose: su unidad, más cada unidad representada.
4. Al votar (CU-R-13), el sistema registra un voto por cada unidad representada.

**Flujos alternativos**
- A1. Rechaza el poder → se le avisa a quien lo otorgó, que puede dárselo a otra persona.
- A2. El poder fue revocado → desaparece de su lista y su peso baja.
- A3. Aceptar el poder lo pondría sobre el tope → no puede aceptarlo (RN-30).

**Reglas de negocio**
- RN-27, RN-29, RN-30, RN-31.

**Estado en el demo:** ⬜ — no existe.

---

### CU-R-24
## CU-R-24 — Consultar mi coeficiente de copropiedad

- **Actor principal:** Copropietario
- **Precondiciones:** CU-R-01 completado.
- **Disparador:** Quiere saber cuánto pesa su unidad, o entender por qué su cuota es la que es.
- **Resultado esperado:** Ve su coeficiente y qué determina.

**Flujo principal**
1. El sistema muestra el coeficiente de la unidad activa y su área privada.
2. Explica en lenguaje simple qué determina el coeficiente: el valor de la cuota ordinaria
   (RN-05) y el peso de su voto en la asamblea (RN-27).
3. Muestra la suma de coeficientes de la copropiedad (100 %, RN-19) como referencia.

**Flujos alternativos**
- A1. El coeficiente cambió por una reforma al reglamento → se muestra desde cuándo aplica,
  sin borrar el histórico (RN-37).

**Reglas de negocio**
- RN-05, RN-19, RN-27, RN-37.

**Estado en el demo:** ✅ — `src/features/residente/MiUnidadPage.tsx`, con acceso desde el
inicio. Muestra el coeficiente, lo que determina (cuota del mes y peso del voto) y la suma
de la copropiedad. El peso del voto sale de `pesoDelVoto()` en `dominio/reglas.ts`: es la
única definición de RN-27, para que el módulo de asambleas la reutilice y no vuelva a leer
`unidad.coeficiente` por su cuenta.

---

## CU-R-26 — Ajustar el tamaño de la letra

- **Actor principal:** Cualquiera que use la app (residente, administrador, portería).
- **Precondiciones:** Ninguna. **Se llega antes de entrar**, y esa es la clave del caso.
- **Disparador:** No alcanza a leer la pantalla.
- **Resultado esperado:** Toda la app —las tres caras— se ve con la letra que escogió, en este
  aparato, hoy y las próximas veces.

**Dónde está, y por qué en esos dos sitios** (Mary, 2026-09-07)

| | |
|---|---|
| **En la puerta** — ingresar y activar la cuenta | Quien no alcanza a leer la pantalla de ingreso **no puede entrar a buscar el ajuste adentro**. Y porque *«la mayoría de las personas seleccionan el tamaño de letra apenas ingresan, porque es un tema de dificultad al leer»*: se escoge una vez, al principio, no se va a buscar después |
| **En la configuración del perfil** | Para corregirlo sin cerrar sesión. Va junto a la huella: las dos son preferencias **de este teléfono**, no de la copropiedad |

Es el mismo razonamiento de la clave de 4 números (RN-55): la app la usan adultos mayores, y
las barreras que ponemos en la puerta son las que hacen que la persona deje de entrar y vuelva
a llamar a la administración.

**Los tres niveles** (Mary, 2026-09-07)

| | | |
|---|---|---|
| **Normal** | 100 % | Como viene |
| **Grande** | 125 % | |
| **Más grande** | 150 % | |

Son los del zoom del navegador y la escala de pantalla del sistema: quien alguna vez agrandó
la letra de su computador reconoce estos números, y por eso el porcentaje se muestra en el
botón. El tope de 150 % está dentro de lo que la WCAG (1.4.4) exige que una interfaz aguante
—hasta el 200 % sin perder contenido—, no en el límite.

**Flujo principal**
1. En la pantalla de ingreso —o en la de activar la cuenta—, arriba a la derecha, la persona
   toca **Tamaño de la letra**.
2. El sistema despliega tres opciones, cada una con una muestra en su tamaño real.
3. La persona escoge una y **la pantalla cambia debajo del dedo**: es la única forma de saber
   si escogió bien.
4. El sistema guarda la preferencia en el aparato y la aplica a toda la app.
5. Más adelante puede cambiarla desde **Tu perfil**, sin cerrar sesión: ahí las tres opciones
   salen desplegadas, porque la hoja de ajustes ya está abierta y esconderlas detrás de otro
   toque no ahorra nada.

**Flujos alternativos**
- A1. El navegador tiene el almacenamiento bloqueado → el tamaño vale para esta sesión y no se
  recuerda. No se muestra ningún error: no hay nada que la persona pueda hacer al respecto.
- A2. La persona ya agrandó la letra en los Ajustes de su teléfono → los dos se **suman**. El
  ajuste de la app multiplica el del sistema, no lo reemplaza.

**Reglas de negocio**
- Ninguna. Es una preferencia del aparato, no un dato de la copropiedad: por eso vive en
  `estado/preferencias.ts` y no pasa por el repositorio.

**Estado en el demo:** ✅ — `src/componentes/ControlTamanoTexto.tsx`, montado en
`AccesoPage.tsx`, `ActivarPage.tsx` y en la hoja de perfil de `LayoutResidente.tsx`. El
componente exporta dos cosas: `ControlTamanoTexto` (el botón que despliega, para la puerta) y
`OpcionesTamanoTexto` (las tres opciones sueltas, para una hoja de ajustes ya abierta). La
escala se aplica en `estilos/tokens.css` sobre los tokens `--texto-*`, así que **ninguna
pantalla tuvo que enterarse**: crecen la app del residente, las dos consolas y la
previsualización del paz y salvo.

Dos ajustes que salieron de probarlo al 150 %, y que valen como nota de diseño:

- **La barra inferior es el único texto con tope** (crece hasta el 125 %). Son cinco celdas
  fijas que no pueden reflujar, y al 150 % «Solicitudes» y «Asambleas» quedaban pegadas. Se
  lo puede permitir porque ninguna etiqueta va sola: cada una tiene su icono encima.
- **Los cuatro accesos del inicio pasan a dos filas de dos** en el tamaño mayor. La
  alternativa era encoger la letra, que es justo lo que la persona pidió que no pasara.

**Pendiente:** las consolas de administrador y portería no tienen dónde cambiarlo: heredan lo
que se escogió en la puerta, que es de donde vienen sus usuarios. Cuando esas consolas tengan
su propia hoja de perfil, ahí va.

---

## CU-R-27 — Registrar y dar de baja a las personas de mi unidad

- **Actor principal:** Propietario (residentes, arrendatarios, temporales y visitantes) ·
  Arrendatario (solo visitantes).
- **Precondiciones:** CU-R-01 completado y una unidad activa.
- **Disparador:** Se muda alguien, entra un arrendatario, llega una visita.
- **Resultado esperado:** La persona queda registrada en la unidad, **con sus soportes**, o el
  registro queda cerrado con motivo.

**Los tres actos — solo para quien se queda a dormir** (RN-57 a RN-59)

| | Quién | Qué |
|---|---|---|
| 1. Registrar | Quien responde por la unidad | Dice a quién quiere meter y con qué categoría |
| 2. Adjuntar | **La propia persona registrada** | Sube foto de su documento y foto suya, desde su teléfono (CU-R-28) |
| 3. Autorizar | Quien registró | Mira los soportes y responde. Recién ahí la persona existe |

El rodeo tiene una razón: **una foto de cédula que sube un tercero no prueba nada sobre quién
la subió**. Que la traiga la propia persona es lo que convierte el trámite en un soporte.

**El visitante no pasa por esto** (Mary, 2026-09-07: *«el trámite del documento de identidad y
la foto son para los usuarios con marca de residente y residente temporal»*, *«el visitante no
requiere de fotos»*). Se registra con nombre, documento y el día en que viene, y **sale con su código en
un solo paso**.

No es una concesión a la comodidad, es la decisión más segura de las dos: **pedirle cédula
fotografiada a quien viene a almorzar es el requisito que hace que la gente deje de registrar
visitas y las meta sin avisar**. Un trámite que se evade protege menos que uno liviano que se
cumple. El caso que sí justifica el trámite completo —el huésped de Airbnb— tiene su propia
categoría, y ahí sí duerme, usa las zonas comunes y la portería lo ve a diario.

**El visitante sigue dejando registro.** Aunque su trámite sea de un toque, queda escrito quién
lo dejó entrar y cuándo: aliviar el requisito no es renunciar al rastro.

**Quién es y cómo se queda** (RN-62, RN-68 — revisión 2026-10-02)

Mary: *«cuando se crea a un propietario, arrendatario y/o visitante se debe seleccionar si es
residente, no residente o residente temporal»*, y *«con este cambio el usuario denominado
residente temporal ya no va»*. Son dos preguntas: **quién es** y **cómo se queda**.

| | Residente | No residente | Residente temporal |
|---|---|---|---|
| **Propietario** | Vive en su apartamento · fotos · sin fecha de fin | Lo tiene arrendado o vacío · fotos · no aparece en portería | **No aplica** (*«no existe un propietario temporal»*) |
| **Arrendatario** | Vive en el apartamento · fotos · sin fecha de fin | **No aplica** (*«el arrendatario no puede tener la categoría de no residente»*) | Arriendo corto · fotos · fecha de salida |
| **Visitante** | **No aplica**: quien vive ahí no es visita | **De un día** · fotos **opcionales** · sale con su código | Huésped de Airbnb, un familiar · fotos · fecha de salida · queda como `autorizado` |
| **Familiar o acompañante** *(2026-10-02)* | Pareja, hijos, padres · fotos · sin fecha de fin | **No aplica** | Vive ahí un tiempo · fotos · fecha de salida |

**Aprobación del propietario, según el edificio** (RN-210, 2026-10-02): la administración escoge en **Registros** si el propietario aprueba las estadías de más de 7 días que el arrendatario registra o alarga (familiar o visitante **temporal**). Viene activada.

**Visitante frecuente** *(2026-10-02)*: la empleada del servicio, la niñera, el conductor. **Lo registra quien vive en la unidad** (el propietario residente o el arrendatario), sin aprobación del propietario. Se
escogen **los días de la semana** en que viene y una fecha de fin; sube sus fotos y, autorizado,
entra con su código **solo esos días** (en `Visitante` usa la marca `recurrente`, que existía sin
usarse, y `dias`). No lleva la marca de residente: no vive ahí.

**El familiar o acompañante** lo registran el propietario o el arrendatario; no vota (rol
`familiar`). **Si es mayor de edad, registra visitas de un día, y nada más** (Mary, 2026-10-02);
el menor no registra a nadie. **Sale con quien lo registró**: si se va el arrendatario, o si el
propietario vende (cambio de propietario), su familia sale con él y se revocan las visitas que
ella había registrado. El arrendatario del dueño anterior, en cambio, sigue.

**Menores de edad** *(2026-10-02)*: el familiar o el visitante puede marcarse como menor. Entonces
no se le exige celular ni correo, y su documento puede ser **tarjeta de identidad** o **registro
civil** (que solo se aceptan para menores). El propietario y el arrendatario son mayores de edad.

**Fotos en la misma cadena** (RN-67): los soportes de lo que registró un arrendatario los ven él,
el propietario y la administración.

**Aviso de fin de estadía**: dos días antes de que termine una estadía temporal le llega un aviso a
quien registró a la persona, para alargarla con «Cambiar» si hace falta. En la lista aparece
«Termina pronto».

**Quién registra a quién** (RN-60, RN-63): la administración, al primer propietario; el
propietario, a los demás propietarios, arrendatarios y visitantes; el arrendatario, a visitantes
de un día o temporales. **Si el visitante temporal del arrendatario se queda más de 7 días, lo
aprueba el propietario** (*«si es más de una semana debe ser aprobado por el propietario»*): le
llega un aviso, lo aprueba o no desde **Personas de la unidad**, y solo entonces el arrendatario
autoriza. En el demo, las unidades 301 y 502 tienen dueño no residente para probarlo.

**Celular o correo obligatorio** para propietario y arrendatario: es a donde le llega el código
para entrar a la app (2026-10-02). Al visitante no se le exige.

**Las fotos de la visita de un día son opcionales** (*«para el visitante también debe existir la
opción de las fotos»*): quien la registra marca «Pedirle las fotos» y la visita sigue el trámite
completo; sin la marca, sale con su código de una vez, como antes.

<details><summary>Versión anterior (hasta 2026-10-01): tres categorías</summary>

| Categoría | Quién es, en concreto | ¿Fotos? | ¿Marca de residente? | Vigencia | Qué se crea al autorizar |
|---|---|---|---|---|---|
| Residente | El dueño, quien le arrienda, su familia | **Sí** | Al **propietario se le pregunta** (puede tenerla arrendada); el arrendatario la trae | Sin fecha de fin | Una residencia como propietario o arrendatario |
| Residente temporal | Un huésped de Airbnb, un familiar unos meses | **Sí** | Por defecto **sí** | **Exige** fecha de fin | Una residencia como `autorizado`, con fecha de salida |
| Visitante | Quien viene una tarde | **No** | **No** | **Un solo día** | Un visitante con su código, de una vez |

</details>

**El visitante es de un solo día** (Mary, 2026-09-07). No se registra un rango: se escoge el día
en que viene, y ese día entra y sale. **Ese día puede ser futuro** —una visita del sábado se
autoriza el martes—; lo que no se admite es un rango ni un día ya pasado. Queda dicho porque
«fechas del mismo día» se puede leer como «solo hoy», y no es eso. Es lo que mantiene separadas las dos categorías de
estadía — una autorización de visitante «del 5 al 20» sería un residente temporal sin sus
soportes, y por ahí se colaría justo lo que RN-57 le exige a quien se queda a dormir. Y es lo
que hace barato no pedirle fotos: **una autorización que caduca esta misma noche no es una
llave.**

Los ejemplos son de Mary (2026-09-07) y no son adorno: **son lo que separa las dos categorías
de estadía**. El huésped de Airbnb duerme ahí, usa las zonas comunes y la portería lo va a ver
a diario — por eso el trámite completo le corresponde. La visita de una tarde es otra cosa.
Antes la ayuda decía «se queda un tiempo definido», que obliga a la persona a traducir su caso;
ahora lo reconoce de una.

**Flujo principal**
1. El residente abre **Mi unidad → Personas de la unidad**.
2. Toca **Registrar**, escoge **quién es** (propietario, arrendatario o visitante) y **cómo se
   queda** (residente, no residente o residente temporal; solo se ofrecen las que le aplican).
   Lo que se pregunta después depende de eso: la fecha de salida, solo al temporal y a la visita
   de un día; la casilla de fotos, solo a la visita de un día (2026-10-02).
3. El sistema crea el registro en `esperando_soportes` y muestra **el código**.
4. El residente le pasa el código a la persona (en el producto real se lo manda un mensaje).
5. La persona adjunta (CU-R-28) y el registro pasa a `esperando_autorizacion`.
6. El residente ve las dos fotos y **autoriza**. El sistema crea la residencia o el visitante.
7. El sistema **le avisa a la persona por mensaje de texto** (RN-64), con lo que tiene que hacer
   después: su código de portería si es visitante, o que ya puede activar su cuenta si es
   residente. Quien autorizó ve el texto exacto que salió.

**Flujos alternativos**
- A1. Las fotos no se leen → **Rechazar** con motivo. Sin motivo el rechazo no le dice nada a
  nadie, y la persona vuelve a intentar a ciegas.
- A2. Se registró por error, antes de que la persona adjunte → **Retirar** el registro.
- A3. Ya hay un registro en curso para ese documento en esta unidad → el sistema lo impide: dos
  registros en curso son la forma de que después nadie sepa cuál se autorizó.
- A4. Un arrendatario abre la pantalla → solo puede registrar visitantes, **y la pantalla se lo
  dice** en vez de esconderle el botón sin explicación (RN-60).
- A5. La persona se va → **Inhabilitar**. Cierra el vínculo con fecha; no borra nada (RN-61).
- A5b. La persona **vuelve** → se la registra de nuevo. Rehabilitar no es deshacer: si sus
  fotos ya se eliminaron por plazo, el trámite se las pide otra vez (Mary, 2026-09-07). La
  persona sí se reconoce por su documento, así que no nace de cero.
  **Y no borra a la persona**: *«el residente puede pasarse a vivir a otro edificio que opere
  Idiky, por eso lo de inhabilitar nada más»* (Mary, 2026-09-07). Al registrarlo allá se le
  reconoce por su documento y llega con su historia, en vez de nacer de cero.
- A6. Nadie se inhabilita a sí mismo: quedaría una unidad sin quien responda por ella.
- A6b. **Quién inhabilita** (RN-65, Mary 2026-10-02): *«el que lo creó o por orden ascendente el
  propietario o administrador según sea el caso»*. El visitante —de un día o temporal— que
  registró un arrendatario lo pueden sacar él, el propietario o la administración.
- A6c. **Sale el arrendatario → salen sus visitantes**: los temporales que registró y las visitas
  de un día que aún no pasan. Sus registros en curso se anulan.
- A7. **Cambiar** (2026-10-02): sin repetir el trámite, se cambia la condición (p. ej. el
  propietario que se muda pasa a no residente) o la **fecha de salida** de un temporal. Lo
  cambian quien registró a la persona, el propietario sobre sí mismo o la administración. **Si el
  arrendatario alarga a su visitante a más de 7 días, el cambio espera al propietario**, que lo
  aprueba o no desde Personas de la unidad; al arrendatario le llega la respuesta. Cada cambio
  queda anotado en el vínculo, con quién lo hizo y quién lo aprobó.

**Reglas de negocio**
- RN-57 (dos soportes), RN-58 (los adjunta la persona), RN-59 (autoriza quien registró),
  RN-60 (quién registra a quién), RN-61 (nada se borra), RN-62 (la categoría decide la
  vigencia), RN-63 (la cadena de registro).

**Cómo se llegó a que el visitante no lleve fotos** (2026-09-07)

Vale dejar el camino, porque la conclusión no fue la primera respuesta. Se planteó que exigirle
dos fotos y una autorización a una visita de una tarde es más pesado que el toque único de
antes; la respuesta inicial fue dejarlo igual para todos. Al revisarlo apareció que **el caso
pesado que se tenía en mente —el apartamento en Airbnb— no es un visitante, es un residente
temporal**, y esa categoría ya existía. De ahí salió el criterio, en las palabras de Mary:
**«el trámite le corresponde a quien se queda a dormir»**.

Queda escrito porque es la clase de decisión que alguien va a querer «optimizar» más adelante
sin saber que se tomó a conciencia: **tener dos formas de meter gente a la unidad es tener una
con soportes y otra sin ellos**, y la que no los pide se vuelve la que todo el mundo usa. Si
algún día se hace más liviano, que sea porque el equipo decidió bajar el requisito —no porque
alguien encontró el camino corto.

> **La marca «No obligatorio»** (RN-97, equipo 2026-09-17): si la persona no quiere adjuntar la
> foto ni el documento, **el administrador** —no el propietario— marca el registro y este pasa
> directo a «falta autorizar». El propietario lo ve marcado, con quién lo eximió, y autoriza sin
> fotos. La persona entra con el código que Idiky le asignó.

**Estado en el demo:** ✅ — `src/features/residente/PersonasPage.tsx`, con el trámite en
`src/componentes/Registro.tsx` (compartido con la consola del administrador: dos formularios
distintos para lo mismo acaban pidiendo cosas distintas).

**Pendiente:** en el producto real el código viaja por mensaje; aquí se muestra en pantalla
(misma honestidad que ADR-0004). El aviso al autorizar ya existe (RN-64).

**Revisión 2026-10-02:** el residente temporal ya puede entrar a la app hasta su fecha de salida
(antes la puerta solo dejaba entrar a quien no tenía fecha de fin); quien se inhabilita deja de
estar ese mismo día; nadie queda vinculado dos veces a la unidad; y tras un cambio de
propietario, el nuevo dueño hereda a los arrendatarios que siguen (RN-65).

---

## CU-R-28 — Adjuntar mis documentos a un registro

- **Actor principal:** La persona que están registrando —propietario, arrendatario, visitante
  temporal, o visita de un día a la que se le pidieron las fotos—.
  **Todavía no tiene cuenta.** Un visitante no llega aquí: no lleva fotos (RN-57).
- **Precondiciones:** Alguien la registró y le pasó el código.
- **Disparador:** Le llega el código.
- **Resultado esperado:** Sus dos fotos quedan adjuntas y el registro pasa a esperar
  autorización.

**Por qué está fuera de la sesión.** Quien tiene que adjuntar no es nadie todavía para la
copropiedad. Pedirle que active una cuenta para poder subir los soportes que hacen falta para
autorizarle la cuenta es un círculo, y es donde el trámite se muere. Se identifica con lo que
sí tiene: **su documento y el código** — la misma pareja con la que se verifica un paz y salvo,
un dato que la persona sabe y un código que solo pudo darle quien hizo el trámite.

**Flujo principal**
1. En la pantalla de ingreso toca **Adjuntar mis documentos**.
2. Escribe su documento y el código.
3. El sistema le muestra su nombre —para que sepa que es su registro—, **la política de
   tratamiento de datos y la casilla para autorizarla** (RN-66), y le pide dos fotos. La
   autorización va **antes** de las cámaras: quien ya tomó las dos fotos no vuelve a leer nada,
   y una casilla al final de un formulario largo se marca sin mirar.
4. Toma la foto del documento y la suya. **Ve cada una antes de enviarla**: si salió ilegible,
   el rechazo llegaría dos días después.
5. Envía. El registro queda esperando autorización.

**Flujos alternativos**
- A1. Documento o código que no coinciden → «revísalo con quien te registró», no «datos
  incorrectos».
- A2. Ya adjuntó → se le dice que falta la autorización, no que el código está mal.
- A3. El registro ya se cerró → que hable con quien lo registró.
- A4. La imagen no se puede leer → lo dice y no guarda nada. Guardar el original de 4 MB «por
  si acaso» es lo que rompe el almacenamiento del demo (ADR-0009).

**Reglas de negocio**
- RN-57, RN-58, RN-66 (sin autorización no se guarda la foto).

**Estado en el demo:** ✅ — `src/features/auth/AdjuntarPage.tsx` y
`src/componentes/CapturaFoto.tsx`. Las fotos se reducen a 720 px y se guardan en el navegador;
**no salen a ningún servidor**, y la pantalla lo dice.

**Pendiente:** lo serio de esto no es la foto, es el dato. Cuánto se conserva una cédula, quién
la ve y qué pasa al inhabilitar a la persona está sin decidir — ver
[ADR-0009](../adr/0009-soportes-fotograficos.md).

---

### CU-R-29
## CU-R-29 — Ver un proceso sancionatorio y defenderme

- **Actor principal:** Copropietario o arrendatario de la unidad
- **Precondiciones:** Hay un proceso abierto contra su unidad (CU-A-23).
- **Disparador:** La administración abrió el proceso, o decidió sancionar.
- **Resultado esperado:** La persona lee de qué se le acusa, cuánto tiempo tiene y responde;
  lo que escribe entra al expediente con su nombre y la fecha.

**Flujo principal**
1. En el inicio aparece «Te toca responder» cuando hay un plazo corriendo. Va **antes** que la
   correspondencia: el paquete espera, el plazo no.
2. Abre el expediente y ve **exactamente lo mismo que ve la administración**: la conducta,
   **la norma que la sanciona**, el valor, los hechos, y la línea de tiempo completa. La norma
   está ahí porque una multa se controvierte por sus dos mitades: sin la cita, «te multaron
   por ruido» es la palabra del administrador contra la suya (RN-38). Si la multa se impuso
   **agravada por reincidencia**, el expediente lo dice y cita la norma que lo permite —quien
   recibe una multa más cara tiene derecho a saber por qué lo es, y eso también lo puede
   controvertir (RN-72).
3. Escribe sus **descargos** dentro del plazo → el proceso pasa a `en_estudio` y el turno
   vuelve a la administración.
4. Si la administración decide sancionar, la persona ve la motivación en la línea de tiempo y
   puede **impugnar** dentro de su plazo → `impugnada`.
5. Si la sanción queda en firme, el valor aparece en su estado de cuenta con el radicado, y
   desde ahí **cuenta como cualquier otra cuota**: vencida, es mora, y bloquea reservas
   (RN-08) y pesa en el paz y salvo (RN-26) igual que la del mes (RN-71).

**Flujos alternativos**
- A1. El plazo se venció → la pantalla lo dice («el plazo para presentar descargos venció el
  16 de septiembre»), no muestra una fecha pasada que haya que interpretar. El expediente
  sigue siendo legible; lo que ya no hay es formulario.
- A2. El proceso se archivó → «no hay sanción y no se cobró nada». Es el único momento en que
  la multa se deshace: **en firme ya no se anula** (RN-70), y por eso el plazo para hablar es
  el que hay que usar.
- A3. No hay ningún proceso → se explica qué vería si lo hubiera, en vez de una pantalla vacía.

**Decisiones de interfaz**
- **Los dos lados leen el mismo expediente**, en el mismo orden y con las mismas actuaciones
  (`componentes/Expediente.tsx`). Si cada uno viera su propia versión, el día que discutan no
  habría un documento común sobre el cual discutir. Lo que cambia es **qué se puede hacer**.
- **La línea de tiempo va de lo más viejo a lo más nuevo**, al revés que casi todo lo demás en
  la app: aquí no se viene a ver la novedad, se viene a seguir un proceso.
- **Se dice en voz alta que todavía no hay nada que pagar.** Mientras el proceso vive, la multa
  no es una deuda (RN-39). Confundir las dos cosas es lo que hace que la gente pague por miedo
  en vez de defenderse. Por eso el enlace también está en el estado de cuenta, que es donde
  viene a mirar qué debe.

**Reglas de negocio**
- RN-38 (la norma que respalda la multa), RN-39 (la cuota nace solo al quedar firme), RN-69
  (las etapas, los turnos y los plazos), RN-70 (en firme no se anula), RN-71 (cuenta como mora
  igual que cualquier cuota), RN-72 (la reincidencia agrava solo si un documento lo dice).

**Estado en el demo:** ✅ — `src/features/residente/ProcesosPage.tsx`, ruta `/app/procesos`.
En el demo, el perfil **Andrés Felipe Gómez** (Torre 2 · 901) tiene un proceso esperando sus
descargos, y **María Camila Restrepo** (Torre 1 · 402) uno que ya está en manos de la
administración.


---

### CU-R-23
## CU-R-23 — Dar poder para que otro vote por mi unidad

- **Actor principal:** Propietario
- **Precondiciones:** Hay una asamblea convocada o instalada, y su unidad no tiene ya un poder
  vigente.
- **Disparador:** No puede asistir.
- **Resultado esperado:** Otra persona vota por su unidad, con el coeficiente de ella.

**Flujo principal**
1. En la asamblea aparece **«¿No puedes asistir?»**. Escribe el nombre y el documento de quien
   lo va a representar. **No tiene que vivir ahí ni ser copropietario** (RN-30).
2. Si esa persona no está en Idiky, se le crea un **usuario temporal de asamblea**: su única
   vinculación con la copropiedad es este poder, y muere con la asamblea.
3. Idiky **emite el documento** con su número y su código de verificación (RN-36).
4. **El poder queda en trámite** (T-46, RN-217 y RN-218): si el apoderado **tiene la app** —es
   usuario en alguna copropiedad—, primero **lo acepta en su app** (le aparece en el inicio,
   «Te dieron un poder»); si no la tiene, no hay dónde aceptar y se salta ese paso. En los dos
   casos **la administración lo da por recibido** en la consola. **Mientras falte un paso, vota
   el propietario.** Mary, 2026-10-11: *«solo aplica si al que le dan el poder hace parte de la
   copropiedad o tiene la APP por ser usuario en alguna copropiedad, pero si no tiene la app no
   puede aceptar»*.
5. Completo el trámite, **las opciones de votar quedan deshabilitadas** —a la vista, pero sin
   poder pulsarse (Mary, 2026-09-10)— y la pantalla dice por qué: ese punto lo vota su
   apoderado. Se ven porque **qué se está decidiendo en su unidad es información suya aunque no
   sea su voto**; esconderlas la dejaría a ciegas.
6. Puede **abrir el poder** y leerlo: la hoja dice a quién representa, con qué coeficiente y
   cómo se otorgó. Es **la misma hoja** que ve la administración.

**Flujos alternativos**
- A1. Cambia de opinión → **revoca el poder** y vuelve a votar él. El documento queda anulado.
- A2. Su unidad ya tiene poder → no se ofrece dar otro. **Una unidad, un representante**
  (RN-28, RN-29).
- A3. Es arrendatario → no puede dar poder: no puede ceder un voto que no tiene (RN-51).
- A4. El poder llegó en papel → lo registra el administrador (CU-A-19), no esta pantalla.
- A6. **Apoderado permanente** (RN-227; Mary, 2026-11-10: *«si hay un propietario el cual tiene
  apoderado, debe quedar parametrizado en su perfil para evitar cada asamblea solicitar el poder»*).
  En **Mi unidad → Apoderado permanente**, el propietario lo deja una vez. Lo acepta el apoderado
  si tiene la app y lo recibe la administración, **una vez**. Desde ahí, cada asamblea convocada o
  instalada le crea **su poder sola**, así que cada asamblea sigue teniendo el suyo (RN-31). En una
  asamblea puntual, **«Esta vez voy yo»** lo quita solo para esa; «Retirar» lo quita del todo.
  Respeta el tope del edificio (RN-220). **Para el abogado:** si un poder que sirve para varias
  asambleas es válido.
- A5. **El apoderado no lo acepta** (RN-217) → puede decir por qué; el documento se anula, el
  propietario ve «no aceptó» con el motivo y **puede darle poder a otra persona**. No se borra
  (RN-61).

**Decisiones de interfaz**
- **No pide una foto de nada**, y esa es la diferencia con el camino del papel: aquí lo que
  respalda el poder es que quien lo otorga **está autenticado**.
- **No se finge la descarga.** El documento se emite, **se puede abrir y leer en pantalla** y
  sale al imprimir; el PDF lo genera el servidor y el servidor no existe todavía (ADR-0006).
- **La hoja es la misma en las dos caras.** El apoderado llega mostrando algo y la
  administración tiene que estar leyendo eso mismo: si cada uno viera su versión, el día que
  discutan no habría un documento común sobre el cual discutir.
- **El texto no supone el género de nadie.** La fórmula notarial de siempre —«identificado con
  documento»— se equivoca la mitad de las veces; «con documento» dice lo mismo y no falla.
- **El bloque va antes del orden del día**: dar poder es una decisión sobre *si vas o no vas*, y
  se toma antes de leer los puntos.

**Reglas de negocio**
- RN-30 (el apoderado puede ser externo), RN-51 (solo el propietario otorga), RN-29 (una unidad,
  un voto: mientras esté representada, no vota el propietario), RN-36 (consecutivo y código),
  RN-61 (no se borra, se revoca).

> **Lo que sigue abierto es jurídico:** si la ley exige documento escrito y firmado, esta puerta
> no basta por sí sola (§3 bis). Por eso la de papel no se quita.

**Estado en el demo:** ✅ — `/app/asambleas/:id`, en la asamblea en curso.

---

### CU-R-30
## CU-R-30 — Informar un abono ya consignado

- **Actor principal:** Propietario o residente
- **Precondiciones:** Ya pagó por fuera de la app (banco, efectivo en portería).
- **Disparador:** Quiere que la administración sepa que ese dinero es suyo **y a qué lo quiere aplicar**.
- **Resultado esperado:** El abono queda informado y a la espera de conciliación; el propietario ve su estado.

**Flujo principal**
1. Desde su estado de cuenta elige "Ya pagué por fuera: informar abono".
2. Indica cuánto abonó, cómo pagó y el número de consignación.
3. **Escribe a qué corresponde el abono** y, si quiere, señala cuotas concretas.
4. Envía. El pago queda `reportado` y aparece en su cuenta como *Por conciliar*.
5. La administración lo concilia (CU-A-27) y emite el recibo de caja.

**Flujos alternativos**
- A1. La unidad no tiene cuotas pendientes → el abono quedará como saldo a favor.
- A2. La administración determina que el pago no corresponde → lo descarta con motivo (RN-78).

**Reglas de negocio**
- RN-79: lo informado **no baja el saldo** hasta que la administración lo aplica. El propietario
  informa, no decide: es la administración la que verifica que el dinero entró.
- RN-75, RN-76: el abono puede ser parcial y repartirse entre varias cuotas.

**Estado en el demo:** ✅ — `src/features/residente/InformarAbonoPage.tsx`.
### CU-R-31
## CU-R-31 — Enviar el poder firmado en foto

- **Actor principal:** Propietario
- **Precondiciones:** Hay una asamblea convocada o instalada, su unidad no tiene poder en curso
  y ya firmó el poder en papel.
- **Disparador:** No puede asistir y no quiere —o no puede— llevar el papel a la administración.
- **Resultado esperado:** La administración recibe la foto del poder firmado, lo valida y, desde
  ese momento, el apoderado vota por su unidad.

> **La tercera puerta** (Mary, 2026-09-17: que el propietario lo envíe *«adjuntando una foto
> del documento»*). **Con foto y no con PDF, a propósito**: es lo que el teléfono ya sabe hacer,
> no exige nada nuevo (ADR-0009) y no deja bloqueantes. Un PDF adjunto espera al backend, como
> todo lo que se recibe como archivo.

**Flujo principal**
1. En la asamblea, junto a «Dar poder», toca **«Enviar el poder firmado»**.
2. **Lo primero es la foto** del documento completo, legible y con la firma — como en la puerta
   del administrador (CU-A-19): es lo que hace válido el poder.
3. Escribe el nombre y el documento de quien lo va a representar; si no está en Idiky se le crea
   el usuario temporal de asamblea (RN-30, RN-61).
4. Queda **enviado, por validar**. La pantalla lo dice y dice lo que vale hoy: **nada aún**.
   Mientras la administración no lo valide, **vota el propietario** (RN-96). La hoja y la foto se
   pueden abrir para ver exactamente lo que se envió.
5. La administración lo valida (CU-A-19) → la unidad queda representada, igual que con cualquier
   poder en papel.

**Flujos alternativos**
- A1. La administración lo **rechaza** → el propietario ve el **motivo** en la misma tarjeta y
  puede corregir y enviar otro. El rechazado no se borra (RN-61).
- A2. Cambia de opinión antes de la validación → **retira** el poder. Queda como retirado.
- A3. Su unidad ya tiene un poder en curso —vigente o por validar— → no se ofrece enviar otro.
  **Una unidad, un representante** (RN-28, RN-29), y eso incluye al que espera.
- A4. Es arrendatario → no puede: no cede un voto que no tiene (RN-51).

**Decisiones de interfaz**
- **Un solo formulario para las dos puertas del propietario.** Los datos del apoderado son los
  mismos; lo que cambia es qué se le pide (la foto) y qué se le dice (que no vale hasta que lo
  validen).
- **«Por validar» no es «con poder».** La tarjeta usa otro color y otro texto, y los botones de
  votar **siguen habilitados**: hasta que la administración lo vea, es como si el poder no
  existiera, y decir lo contrario dejaría a la persona sin votar por un papel que nadie ha mirado.
- **El motivo del rechazo se muestra tal cual lo escribió la administración.** Es lo que hay que
  corregir; parafrasearlo lo estropea.

**Reglas de negocio**
- RN-96 (no vale hasta que la administración lo valide; el rechazo lleva motivo), RN-30, RN-51,
  RN-28 y RN-29 (una unidad, un representante, contando el que espera), RN-61 (retirado o
  rechazado, no se borra).

**Estado en el demo:** ✅ — `/app/asambleas/:id`, en la asamblea en curso, botón «Enviar el
poder firmado». La validación vive en `/admin/asambleas`, sección **Poderes** (CU-A-19).

---

### CU-R-32
## CU-R-32 — Seguir el avance de los proyectos de la copropiedad

- **Actor principal:** Propietario (y cualquier residente de la unidad)
- **Precondiciones:** La administración registró al menos un proyecto (CU-A-28).
- **Disparador:** Le llegó el mensaje de un avance, o quiere saber en qué va una obra.
- **Resultado esperado:** Ve cada obra, en qué porcentaje va, qué pasó último y la historia
  completa con fechas y fotos.

> Mary, 2026-09-29: *«a los propietarios les llega un mensaje con los avances y pueden entrar a
> ver un tablero con el avance»*. Una obra —la cubierta, el ascensor— es lo que más plata mueve
> en una copropiedad y lo que menos se ve desde un apartamento. El tablero existe para que quien
> pagó la extraordinaria sepa en qué va sin tener que preguntar.

**Flujo principal**
1. Le llega un **mensaje** al celular con el nombre del proyecto, el porcentaje y qué se hizo
   (RN-101). En el demo el texto se guarda y se ve en la consola; no hay quién lo envíe todavía.
2. En **Inicio** aparece «Obras en marcha» con la obra y su barra de avance; toca «Ver el
   tablero».
3. El **tablero** lista los proyectos, en marcha primero: nombre, estado, barra con el
   porcentaje del último avance (RN-100) y qué se hizo último.
4. «Ver la historia de la obra» despliega la descripción, quién la ejecuta, fechas y
   presupuesto, y la historia: cada avance con su fecha, su detalle y su foto si la hubo, del
   más nuevo al más viejo.
5. En la **cartelera**, cada avance es además un comunicado de categoría *Proyecto*, con un
   enlace al tablero.
6. En la ficha de la obra ve **con qué se paga** (cuota extraordinaria, fondo de imprevistos,
   presupuesto del año u otra, con una aclaración) y **lo pagado hasta hoy frente al
   presupuesto** —«$18.000.000 de $40.000.000, 45 % del presupuesto; la obra va en 40 %»—, con su
   barra (RN-238). Mary, 2026-11-20.
7. **Preguntas sobre la obra:** «Hacer una pregunta» deja la duda a la administración. Mientras
   espera, solo la ve quien preguntó («La administración te responde pronto»); respondida, la
   ven **todos los propietarios sin el nombre de quien preguntó**, y a quien preguntó le llega
   un mensaje (RN-239).

**Flujos alternativos**
- A1. El avance **bajó** respecto al anterior → el porcentaje se ve en amarillo y el detalle dice
  por qué: la administración no puede registrar un retroceso sin explicarlo (RN-100).
- A2. No hay proyectos → el tablero lo dice y el inicio no muestra la sección.
- A3. Lo pagado **pasa el presupuesto** → se dice sin alarma («va un X % por encima; la
  administración lo explica en los avances»). Si no hay dato de lo pagado, no se muestra.
- A4. La pregunta es muy corta (menos de 10 caracteres) o muy larga (más de 500) → no se envía,
  y se pide con amabilidad que la complete (RN-239).

**Decisiones de interfaz**
- **Es el mismo tablero que ve la administración** (`componentes/TableroProyecto.tsx`). Si cada
  cara tuviera su versión, el día que discutan «en qué va la cubierta» no habría un tablero
  común sobre el cual discutir.
- **El porcentaje es el de toda la obra**, no el de una etapa, y es el del último avance: si la
  obra retrocedió, el tablero lo dice en vez de esconderlo detrás del máximo alcanzado.
- **La foto vale más que el porcentaje.** Cuando la hay, se muestra grande: el propietario ve la
  cubierta sin subir a mirarla.

**Reglas de negocio**
- RN-100 (el avance es el último registrado, no se edita ni se borra, retroceder exige
  explicación), RN-101 (cada avance se cuenta: comunicado y mensaje), RN-64 (el mensaje queda
  guardado con su texto), RN-61 (nada se borra), **RN-238** (lo pagado de la obra),
  **RN-239** (preguntas sobre la obra).

**Estado en el demo:** ✅ — `/app/proyectos`, la sección «Obras en marcha» de `/app` y el
enlace desde `/app/comunicados`.

---

### CU-R-33
## CU-R-33 — Mi apartamento lo maneja una inmobiliaria

- **Actor principal:** Propietario.
- **Precondiciones:** Es propietario vigente de la unidad.
- **Disparador:** El propietario se va del país, tiene muchas propiedades o arrienda por medio de
  una inmobiliaria (Mary, 2026-11-10: *«hay propietarios que se van del país o tienen muchas
  propiedades y dejan a un apoderado para que les administre»*).
- **Resultado esperado:** Queda registrada la inmobiliaria y **qué hace ella**: si asiste a las
  asambleas y si paga la administración (Mary, 2026-11-10: *«en las opciones para el propietario,
  crear la opción para elegir si tiene el apartamento por inmobiliaria y si esta es la que asiste a
  asambleas y paga la administración»*).

**Cómo trabaja una inmobiliaria** (para entender el caso): el propietario le firma un contrato de
administración o mandato; ella arrienda, cobra el canon, le gira al dueño su parte, paga o
supervisa la cuota de administración según lo pactado, atiende las reparaciones y habla con la
administración. **El dueño sigue siendo el propietario**, y para votar en la asamblea la
inmobiliaria necesita su poder.

**Flujo principal**
1. En **Mi unidad → Inmobiliaria**, el propietario toca «Mi apartamento lo maneja una
   inmobiliaria» y escribe su nombre, NIT, celular y correo.
2. Marca **si la inmobiliaria asiste a las asambleas por él** y **si paga la administración**.
3. Adjunta la **foto del soporte**: el contrato con la inmobiliaria o el poder. **Sin soporte no se
   puede registrar** (Mary: *«debe existir algún soporte, porque cómo lo creas»*).
4. En la consola, **Unidades → Inmobiliarias**, la administración mira el soporte y la
   **recibe**, o la rechaza con motivo.
5. Recibida:
   - **si asiste a las asambleas**, cada asamblea le crea su poder sola, como un apoderado
     permanente (RN-227), y también le llega la citación;
   - **si paga la administración**, a ella le llegan los recordatorios de pago y las gracias
     (RN-226), en vez de al propietario.

**Flujos alternativos**
- A1. **Un propietario con varias unidades** deja la misma inmobiliaria en todas → para el tope de
  poderes (RN-220), **sus unidades cuentan como un solo poder** (RN-229).
- A2. **Una inmobiliaria representa a muchos propietarios** del edificio → **cada propietario
  cuenta** para el tope: es lo que el reglamento busca limitar.
- A3. La administración no la recibe → el propietario ve el motivo y la puede registrar de nuevo.
- A4. En una asamblea puntual el propietario prefiere ir él → «Esta vez voy yo» (RN-227).
- A5. Ya no la maneja la inmobiliaria → «Ya no la maneja una inmobiliaria»: se revocan sus poderes
  de las asambleas abiertas; los de las cerradas quedan (RN-61).
- A6. Si la inmobiliaria asiste a las asambleas, no se deja además un apoderado permanente: hay un
  solo representante.

**Reglas de negocio**
- RN-228: la inmobiliaria de la unidad, con soporte revisado; asiste a las asambleas y/o paga la
  administración.
- RN-229: para el tope (RN-220), las unidades de un mismo propietario cuentan como un solo poder.
- RN-51 sigue: el voto es del propietario, y la inmobiliaria lo ejerce por poder.

**Para el abogado:** qué soporte vale —poder general de notaría, poder simple o el contrato con la
inmobiliaria— y si el reglamento puede limitar los poderes de una inmobiliaria.

**Estado en el demo:** ✅ — `features/residente/InmobiliariaUnidad.tsx` (Mi unidad) y
`features/admin/InmobiliariasPorRevisar.tsx` (Unidades de la consola). En el demo la inmobiliaria
no entra a la app: sus avisos se guardan como mensajes a su celular.

---

### CU-R-15
## CU-R-15 — Registrar mis vehículos y mascotas

- **Actor principal:** Propietario o arrendatario de la unidad.
- **Precondiciones:** Tiene una residencia vigente en la unidad.
- **Disparador:** Llega un carro, una moto, una bicicleta o una mascota nueva a la unidad.
- **Resultado esperado:** La administración (y la portería) saben qué vehículos y qué mascotas
  son de cada unidad (Mary, 2026-11-10: *«vamos con vehículos y mascotas»*).

**Flujo principal**
1. En **Mi unidad → Vehículos y mascotas** ve los de su unidad.
2. **Registrar un vehículo:** tipo (carro, moto o bicicleta), placa —obligatoria en carro y moto—,
   marca y color opcionales, y uno de los parqueaderos de la unidad.
3. **Registrar una mascota:** nombre, especie (perro, gato u otra), raza y foto opcionales. La
   mascota tiene **perfil y no usuario**: no entra a la app (como en BLOKY, RN-321).
4. La administración los ve en el detalle de cada unidad (Unidades de la consola).

**Flujos alternativos**
- A1. La placa no tiene el formato colombiano → se dice cuál es (ABC123 en carro, ABC12D en moto).
- A2. La placa ya está registrada en otra unidad del edificio → se dice en cuál; primero se da de
  baja allá (RN-230).
- A3. El vehículo se vendió o la mascota ya no está → **Dar de baja**: no se borra (RN-61), y la
  placa queda libre.

**Reglas de negocio**
- RN-230: placa obligatoria en carro y moto, en mayúsculas y sin espacios, única en la copropiedad
  mientras esté vigente; el parqueadero tiene que ser de la unidad.
- RN-231: la mascota es un perfil sin usuario; la registran el propietario o el arrendatario.
- RN-61: se da de baja, no se borra.

**Estado en el demo:** ✅ — `features/residente/VehiculosMascotasPage.tsx` (ruta
`/app/unidad/vehiculos-mascotas`) y el detalle de la unidad en `features/admin/UnidadesPage.tsx`.
La portería (de Jeimy) puede usar las placas para reconocer vehículos.

---

### CU-R-17
## CU-R-17 — Directorio de contactos útiles y emergencias

- **Actor principal:** Propietario o residente; la administración lo arma.
- **Precondiciones:** La administración cargó los contactos.
- **Disparador:** Necesita llamar a alguien: una emergencia, la portería, un daño del servicio.
- **Resultado esperado:** Encuentra el teléfono y llama con un toque.

**Flujo principal**
1. En el inicio, **«Teléfonos útiles y emergencias»** abre el directorio.
2. Los contactos van por grupos: **Emergencias** (primero y resaltadas, con el 123), **El
   edificio** (administración, portería), **Servicios públicos** (energía, gas, acueducto).
3. Cada uno tiene **«Llamar»**, que abre el marcador del celular.

**En la consola** (Directorio): la administración agrega, cambia y **desactiva** contactos (no se
borran, RN-61), y marca quiénes son del **consejo de administración**.

**Flujos alternativos**
- A1. **Proveedores** (ascensores, plomero, planta eléctrica) → solo los ven **la administración y
  el consejo** (Mary, 2026-11-12: *«los proveedores solo los viera el administrador y consejo»*,
  RN-233).

**Reglas de negocio**
- RN-232: el directorio por grupos, las emergencias primero; se desactiva, no se borra.
- RN-233: a los proveedores solo los ven la administración y el consejo.

**Estado en el demo:** ✅ — `features/residente/DirectorioPage.tsx` (`/app/directorio`),
`features/admin/DirectorioAdminPage.tsx` (`/admin/directorio`) y la lista común
`componentes/ListaDirectorio.tsx`. En el demo, Andrés es del consejo.

---

### CU-R-35
## CU-R-35 — Pagar con descuento por pronto pago

- **Actor principal:** Propietario o arrendatario.
- **Precondiciones:** La administración activó el descuento (CU-A-31).
- **Resultado esperado:** Paga la cuota de administración del mes con el descuento, y el recibo lo dice.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal**
1. En **Cuenta** y en **Pagar** ve en verde: «Si pagas la cuota de noviembre hasta el 5 de noviembre, pagas $X y te ahorras $Y». Si ninguna cuota lo gana hoy, se recuerda en positivo que el edificio lo ofrece.
2. Al pagar, la cuota que lo gana se cobra con el descuento; el total dice cuánto se ahorra.
3. El recibo de caja muestra lo pagado y, aparte, el descuento (no es plata recibida). El mensaje de gracias dice cuánto se ahorró.

**Flujos alternativos**
- A1. La cuota ya tenía un abono, no es la ordinaria o pasó el día límite → se paga completa, sin descuento.
- A2. Se anula el recibo → la cuota vuelve a su saldo completo (descuento incluido).
- A3. Abono informado y conciliado después (CU-A-27) → cuenta la fecha en que el propietario pagó.

**Reglas:** RN-450. **Estado en el demo:** ✅ — `/app/cuenta`, `/app/cuenta/pagar`. La semilla trae 5 % hasta el día 5.

---

### CU-R-36
## CU-R-36 — Programar el pago de mi cuota

- **Actor principal:** Propietario o arrendatario.
- **Resultado esperado:** La cuota de administración de cada mes se paga sola el día elegido.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal**
1. En **Cuenta**, «Programar el pago»: día del mes (1 a 28) y medio (débito PSE o tarjeta). Si el día gana el pronto pago, se le dice.
2. Ese día, el sistema paga la ordinaria del mes —con el pronto pago si aplica—, emite el recibo y le manda un mensaje: «¡Listo! Pagamos la cuota de noviembre… Tu recibo está en la app».
3. Puede cambiarlo o desactivarlo cuando quiera (se apaga, no se borra).

**Flujos alternativos**
- A1. El día de este mes ya pasó (o es hoy) → empieza el mes siguiente: nadie quiere un cobro sorpresa.
- A2. Solo paga la ordinaria del mes; extraordinarias y sanciones las decide el propietario. Una vez por mes.

**Reglas:** RN-451. **Estado:** ✅ simulado (sin pasarela, fase 4; T-53).

---

### CU-R-37
## CU-R-37 — Ver las cuentas claras del edificio

- **Actor principal:** Propietario o residente.
- **Resultado esperado:** Sabe cuánto entró en el mes, en qué se gastó y cuánto hay en el fondo de imprevistos.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Tu edificio → Cuentas claras**, el mes más reciente: entró, se gastó, cada rubro con su barra, el fondo de imprevistos y la nota de la administración. Puede ver los meses anteriores.

**Reglas:** RN-452. **Estado:** ✅ — `/app/edificio/cuentas`. Hoy las escribe la administración (CU-A-32); con backend, de la contable (T-52).

---

### CU-R-38
## CU-R-38 — Consultar los documentos del edificio

- **Actor principal:** Propietario o residente.
- **Resultado esperado:** Encuentra y descarga el reglamento, el manual de convivencia, las actas, las pólizas y el presupuesto.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Tu edificio → Documentos**, agrupados por tipo, con su fecha; «Descargar». Los retirados no se ven (siguen guardados). Justo después del manual de convivencia, **«Multas del edificio»**: qué conducta se multa, cuánto vale, cuánto si se repite y de dónde sale (Mary, 2026-12-02; RN-494). Las multas impuestas a la unidad las ve solo el propietario.

**Reglas:** RN-453, RN-494. **Estado:** ✅ — `/app/edificio/documentos`.

---

### CU-R-39
## CU-R-39 — Responder las encuestas del edificio

- **Actor principal:** Propietario o arrendatario.
- **Resultado esperado:** Opina sobre algo que se decide en el edificio, sin asamblea.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal**
1. El inicio avisa «1 encuesta» en **Tu edificio**. En **Encuestas** elige una opción y «Enviar mi respuesta».
2. Ve los resultados por opción, en % y número, sin nombres.

**Flujos alternativos:** la unidad ya respondió o la encuesta cerró → solo ve los resultados.

**Decisión:** **no es una votación de asamblea** y no obliga; por eso no pesa por coeficiente: una respuesta por unidad.

**Reglas:** RN-454. **Estado:** ✅ — `/app/edificio/encuestas`.

---

### CU-R-40
## CU-R-40 — Reportar un daño con foto

- **Actor principal:** Propietario o residente.
- **Resultado esperado:** El daño llega a la administración con foto y ubicación, y se sigue como una PQRS.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Solicitudes → Peticiones y quejas**, «Reportar un daño con foto»: foto, dónde está y qué pasa. Entra como **petición de mantenimiento** con radicado y plazo (RN-12, RN-13). La foto y el lugar se ven en la PQRS, para el propietario y la administración.

**Reglas:** RN-455 (la foto y la ubicación quedan en la PQRS y no se cambian), RN-12, RN-13. **Estado:** ✅ — `/app/solicitudes/pqrs`.

---

### CU-R-41
## CU-R-41 — Ver el calendario del edificio

- **Actor principal:** Propietario o residente.
- **Resultado esperado:** Ve en un solo lugar lo que viene: mantenimientos, cortes, fumigaciones, asambleas, el vencimiento de su cuota y sus reservas confirmadas.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal:** en **Tu edificio → Calendario**, desde hoy y en orden. Lo cancelado se ve tachado con su motivo. Las asambleas, la cuota y la reserva llevan a su pantalla.

**Reglas:** RN-456. **Estado:** ✅ — `/app/edificio/calendario`.

---

### CU-R-42
## CU-R-42 — Clasificados entre vecinos

- **Actor principal:** Quien vive o es dueño en el edificio.
- **Resultado esperado:** Publica o encuentra «vendo, regalo, busco, servicio» entre vecinos.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal**
1. En **Tu edificio → Clasificados**, filtra por tipo y ve los avisos vigentes: título, foto, precio, nombre y unidad de quien publica.
2. «Escribirle por WhatsApp» si quien publicó dejó ver su celular; si no, «pregunta en portería».
3. «Publicar un aviso»: tipo, título, descripción, precio (no en un regalo), foto y si muestra su celular. Dura **30 días**.
4. Quien lo publicó lo cierra: «Ya lo resolví» o «Retirarlo».

**Flujos alternativos:** la administración retira un aviso que no cumple el manual, con motivo (CU-A-36). Nada se borra.

**Reglas:** RN-457. **Estado:** ✅ — `/app/edificio/clasificados`.

---

### CU-R-43
## CU-R-43 — Pedir ayuda a portería desde la app

- **Actor principal:** Quien vive o es dueño de la unidad. **Secundario:** portería.
- **Resultado esperado:** Portería ve el pedido de inmediato y el residente sabe que alguien va en camino.

> Mary, 2026-11-20: *«la idea es salir siendo competitivos»*; *«por favor implementar los puntos propuestos del 1 al 9»*. Lo que traen las apps de propiedad horizontal del mercado, con el trato de IDIKY (docs/08 §6 bis).

**Flujo principal**
1. En el **inicio**, «Pedir ayuda a portería»: una emergencia de salud, un problema de seguridad u otra cosa urgente, y un detalle opcional. Siempre se recuerda el **123**.
2. Portería lo ve **arriba de su pantalla** con la unidad, el nombre y el celular: «Voy en camino» (el residente ve «Portería ya vio tu pedido y va en camino») y «Atendida», con una nota de qué se hizo.
3. La administración los ve en **Edificio → Pedidos de ayuda**.

**Flujos alternativos:** ya hay un pedido abierto de la unidad → no se duplica; se le dice que portería ya lo tiene.

**Reglas:** RN-458. **Estado:** ✅ — inicio de `/app` y `/porteria`.

---

### CU-R-44
## CU-R-44 — Pedir permiso para un trasteo

- **Actor principal:** Quien vive o es dueño de la unidad. **Secundarios:** administración, portería.
- **Resultado esperado:** El trasteo queda aprobado, con su horario, y portería lo ve el día que toca.

> Mary, 2026-11-20: *«1, 2 y 3 por favor»* (trasteos, obras en el apartamento y QR para visitantes), sobre lo que más puede requerir el propietario en la app.

**Flujo principal**
1. En **Mi unidad → Trasteos y obras**, «Pedir permiso de trasteo»: llego o me voy, fecha, desde y
   hasta, **por cuál ascensor** (entre los habilitados), empresa y placa del camión (opcionales). Se le dice el horario del edificio, la
   anticipación y, si lo pide, el depósito.
2. Queda **por aprobar**. La administración lo aprueba (CU-A-37) y le llega un mensaje.
3. El día del trasteo, portería lo ve en **Hoy en el edificio** y marca «Se hizo».

**Flujos alternativos**
- A1. Sin la anticipación, en domingo o festivo, en sábado si el edificio no lo permite, fuera del
  horario o cruzado con otro trasteo de ese día **por el mismo ascensor** → no se puede pedir, y se
  dice por qué. Por ascensores distintos sí puede haber dos a la misma hora.
- A2. No se aprueba → la administración dice por qué, con amabilidad, y se puede pedir de nuevo.
- A3. Quien lo pidió lo cancela; queda guardado.
- A4. **El edificio pide depósito** → el trasteo lo trae fijo desde que se pide, y el residente ve
  en qué va: *por entregar*, *recibido*, *devuelto* o *retenido* (con lo retenido y el motivo).
  Cuando se cierra le llega un mensaje (RN-462).

**Reglas:** RN-459, RN-462. **Estado:** ✅ — `/app/unidad/permisos`. El horario, los días de anticipación,
los sábados, el depósito y los ascensores los **parametriza el administrador** (CU-A-37). En el
demo: 8:00 a 17:00, 2 días, sábados sí y los ascensores de servicio de las dos torres.

---

### CU-R-45
## CU-R-45 — Pedir permiso para una obra en el apartamento

- **Actor principal:** Propietario o arrendatario. **Secundarios:** administración, portería.
- **Resultado esperado:** La obra queda aprobada y portería sabe qué trabajadores pueden entrar y cuándo.

> Mary, 2026-11-20: *«1, 2 y 3 por favor»* (trasteos, obras en el apartamento y QR para visitantes), sobre lo que más puede requerir el propietario en la app.

**Flujo principal**
1. En **Mi unidad → Trasteos y obras**, «Pedir permiso de obra»: qué se va a hacer, desde y hasta,
   contratista y los **trabajadores con su documento**. Se le recuerda el horario de obras.
2. Queda **por aprobar**; la administración lo aprueba (CU-A-37) y le llega un mensaje.
3. Cada día hábil de la obra, portería ve en **Hoy en el edificio** la obra y quiénes pueden entrar.

**Flujos alternativos**
- A1. Empieza hoy o antes, dura más de 90 días, no tiene trabajadores o un documento se repite →
  no se puede pedir, y se dice por qué. Si la obra sigue, se pide otro permiso.
- A2. Domingos y festivos no se trabaja: portería no la ve esos días.

**Reglas:** RN-460. **Estado:** ✅ — `/app/unidad/permisos`.

---

### CU-R-46
## CU-R-46 — Descargar el certificado de pagos del año

- **Actor principal:** Propietario o arrendatario (también la administración).
- **Resultado esperado:** Tiene un certificado numerado y verificable de lo que pagó en el año,
  recibo por recibo, para la declaración de renta o para quien se lo pida.

> Mary, 2026-11-20: *«de acuerdo contigo, sigamos con el punto 5, certificado de pagos, y luego con el 7, calificar la atención»*.

**Flujo principal**
1. En **Cuenta → Mis comprobantes de pago**, tarjeta «Certificado de pagos del año»: elige el año
   (los que tienen pagos) y «Generar el certificado».
2. Se emite el documento **CP-AAAA-NNNN** con su código de verificación: la unidad, los
   propietarios, cada pago (fecha, recibo, concepto, medio y valor) y el total. Si hubo descuentos
   por pronto pago, se dicen aparte (no suman al total pagado).
3. «Descargar PDF». Los certificados emitidos quedan en la lista.

**Flujos alternativos**
- A1. Un año futuro o sin pagos aplicados → no se emite, y se dice por qué.
- A2. Después se anula un recibo → el certificado ya emitido **no cambia** (lo que certifica se
  congela al emitirlo); se puede emitir uno nuevo.

**Reglas:** RN-463, RN-36 (consecutivo y código), RN-77, RN-78. **Estado:** ✅ — `/app/cuenta/pagos`.

---

### CU-R-47
## CU-R-47 — Calificar la atención de una PQRS

- **Actor principal:** Quien radicó la PQRS (o quien maneja la unidad).
- **Resultado esperado:** La administración sabe cómo se sintió atendido.

> Mary, 2026-11-20: *«de acuerdo contigo, sigamos con el punto 5, certificado de pagos, y luego con el 7, calificar la atención»*.

**Flujo principal**
1. Cuando la administración deja la PQRS **resuelta** o **cerrada**, al abrirla aparece «¿Cómo te
   atendimos?» con 5 estrellas (Muy mala, Mala, Regular, Buena, Excelente) y un comentario opcional.
2. «Enviar mi calificación» → «¡Gracias! Tu opinión nos ayuda a atenderte mejor». Después ve su
   calificación.

**Flujos alternativos:** abierta o en gestión → todavía no se califica. Ya calificada → no se
cambia.

**Reglas:** RN-464. **Estado:** ✅ — `/app/solicitudes/pqrs`.

---

### CU-R-48
## CU-R-48 — Elegir por dónde y de qué me avisan

- **Actor principal:** Cualquier persona con cuenta (propietario, arrendatario, residente).
- **Resultado esperado:** Los avisos le llegan por donde quiere, y solo los temas que quiere.

> Mary, 2026-11-20: *«con el 6 por favor»* (elegir por dónde me avisan).

**Flujo principal**
1. En el **perfil** (el círculo con sus iniciales), «Mis avisos».
2. **¿Por dónde te avisamos?** WhatsApp, mensaje de texto (SMS), correo o solo en la app; cada
   opción muestra a qué número o correo. Sin el dato, la opción no se puede elegir.
3. **¿De qué te avisamos?** Pagos (recordatorio y gracias), obras del edificio (avances) y zonas
   comunes (recordatorio de la reserva y cierres). Se pueden apagar.
4. «Guardar». Abajo ve **lo último que le enviamos**, con el canal y la fecha.

**Flujos alternativos**
- A1. Sin elegir nada → por WhatsApp y de todo.
- A2. Falta el dato del canal elegido (por ejemplo, el correo) → sale por el otro que sí tenga;
  sin ninguno, no hay a dónde mandarlo (como antes).

**Decisión:** **no se pueden apagar** los avisos que responden a algo que la persona pidió
(registros, reservas, permisos de trasteo u obra, sus preguntas) ni los pagos que se hagan a su
nombre (pago programado): son respuesta, no publicidad. En la app ve todo, elija lo que elija.

**Reglas:** RN-465, RN-64. **Estado:** ✅ — `/app/avisos`. Con backend, el envío real por
WhatsApp, SMS o correo (T-18).

---

### CU-R-49
## CU-R-49 — Objetos perdidos

- **Actor principal:** Quien vive o es dueño en el edificio. **Secundarios:** portería y la
  administración.
- **Resultado esperado:** Lo que se encuentra en el edificio vuelve a su dueño, y lo que nadie
  reclama se da de baja con constancia.

> Mary, 2026-11-20: *«sigamos con la 9»* (objetos perdidos).

**Flujo principal**
1. Portería (en **Objetos perdidos** de su consola) o la administración (en **Edificio → Objetos
   perdidos**) registra lo encontrado: qué es, dónde se encontró y una foto si quiere.
2. Los residentes lo ven en **Tu edificio → Objetos perdidos**, con la foto, el lugar y la fecha.
3. «Es mío» pide **una seña** («tiene tres llaves y una es de candado») y queda: «Pasa por portería
   con tu documento».
4. Portería ve quién lo reclamó, de qué unidad y con qué señas, comprueba y toca **«Entregar»**.

**Flujos alternativos**
- A1. Pasan **60 días** sin que nadie lo reclame → portería o la administración lo **da de baja**
  diciendo qué se hizo (donado, desechado). Antes del plazo o con reclamos pendientes, no se puede.
- A2. Varias personas dicen que es suyo → portería ve las señas de cada una y lo entrega a quien
  corresponde.
- A3. Nada se borra: lo entregado y lo dado de baja quedan en «Cerrados».

**Reglas:** RN-466. **Estado:** ✅ — `/app/edificio/objetos`, `/porteria/objetos` y `/admin/edificio`.

---

### CU-R-34
## CU-R-34 — Personalizar mi avatar en ALICE

> Justo, 2026-11-16: *todos los usuarios —colaboradores, residentes, trabajadores— van a usar la
> aplicación desde sus teléfonos*; si no tienen avatar lo crean, y si el sistema les armó uno por
> defecto lo pueden editar. Reutiliza el personaje de BLOKY (RN-261, RN-297); no se inventa otro.

- **Actor principal:** Cualquier persona que entra a ALICE (propietario, residente, invitado vigente,
  colaborador, Administrador o Delegado — RN-327).
- **Precondiciones:** Tiene sesión en ALICE (CU-R-01 / docs/20).
- **Disparador:** Toca su avatar en la barra superior (o «Mi avatar» en su perfil).
- **Resultado esperado:** Su personaje queda guardado en el directorio (`persona.apariencia`) y se
  ve igual en ALICE y en BLOKY, en todas las copropiedades a las que entra.

**Flujo principal**
1. Entra a ALICE. Si todavía **no tiene** apariencia guardada, la app (o el middleware) le arma un
   personaje por defecto a partir de su nombre (como ya hace BLOKY con «Tú») y lo muestra en la
   barra; **no** obliga a personalizarlo para entrar.
2. Toca el avatar → abre el **editor** (las mismas partes que BLOKY: cuerpo, piel, pelo, ojos, boca,
   barba, gafas, cabeza, ropa, color, lo que lleva en la mano, insignia — RN-261).
3. Cambia lo que quiera (galerías por parte, vista previa del personaje, opción «al azar»).
4. Guarda. El middleware valida (RN-261) y deja la apariencia en `directorio.persona`.
5. Vuelve a la app: la barra y el perfil muestran el personaje nuevo. Si después entra a BLOKY, ve
   el mismo.

**Flujos alternativos**
- A1. **Ya tenía apariencia** (la armó en BLOKY o en un ingreso anterior) → el editor abre con esa;
  puede cambiarla y volver a guardar.
- A2. **Solo mira** y cancela → no se guarda nada; sigue el personaje que tenía (o el por defecto
  local si aún no había guardado).
- A3. La apariencia llega mal formada → el middleware responde error; la app no guarda y avisa.
- A4. Sin red al guardar → avisa; no inventa un guardado local que contradiga el directorio.

**Decisiones de interfaz**
- **Mismas partes que BLOKY**, no un set distinto: un solo lenguaje visual (RN-261).
- **No bloquea el ingreso:** crear billeteras sí puede ser del primer login (T-129); el avatar no.
- **Entrada clara:** el círculo de iniciales de hoy pasa a mostrar el personaje (o iniciales mientras
  carga); un toque abre el editor.
- **Colaborador:** su cargo en el equipo (RN-261) puede sugerir ropa al armar el por defecto; al
  editar «su» personaje en ALICE guarda en la persona, no un disfraz distinto por copropiedad
  (RN-297).

**Reglas de negocio:** RN-261 (partes), RN-297 (de la persona), RN-191 (ALICE crea, muestra y edita).

**Contrato:** [`docs/20`](../20-alta-e-ingreso-desde-alice.md) §3 (rutas `…/yo/apariencia`).

**Estado:** 🟡 Código en `develop` (2026-11-16) — middleware Dev + app; falta probar en teléfono. Demo PWA: solo iniciales. BLOKY: editor en Equipo (`EditorAvatar`).

### Plan de construcción — CU-R-34 (2026-11-16)

| Paso | Qué | Dónde | Notas |
|---|---|---|---|
| 1 | `GET` / `PUT /api/app/yo/apariencia` con Bearer de ALICE; si no hay guardada, `GET` puede devolver `null` o un por defecto calculado (sin persistir hasta el `PUT`) | `Bloky-Idiky` middleware | ✅ Hecho (2026-11-16): rutas en `alice/rutas.ts`; `GET` devuelve `null` hasta el `PUT` |
| 2 | Pintar el personaje en Flutter con las mismas partes (RN-261) | `App-Idiky` | ✅ `presentacion/compartido/avatar/personaje.dart` |
| 3 | Pantalla editor (galerías + vista previa + al azar + Guardar) | `App-Idiky` | ✅ `vistas/avatar/editor_avatar_page.dart` |
| 4 | Sustituir iniciales de la barra por el personaje; toque → editor | `App-Idiky` | ✅ `BarraSuperior` |
| 5 | Probar: persona sin apariencia → default → guardar; editar de nuevo; ver lo mismo en BLOKY | Dev | Una sola fila en `directorio.persona.apariencia` |

**Fuera de este CU:** decorar cuartos (RN-301), fotos de perfil reales, avatares 3D.

