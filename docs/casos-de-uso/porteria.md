# Casos de uso — Portería

Ámbito `CU-P`. La portería es el **tercer rol** de la plataforma, decidido el 2026-08-28: quien
recibe los paquetes y valida a los visitantes está en la entrada a cualquier hora, y no es el
administrador.

> **Construido el 2026-08-28**, después de aprobar la propuesta: el puesto tiene tres
> pantallas —el turno, validar visitantes y correspondencia— y su propio perfil en el demo.
> Lo que sigue pendiente es la **minuta**: registrar el ingreso, no solo validarlo.
>
> **Desde el 2026-10-01 el turno muestra las reservas de hoy** (RN-116): zona, horario, unidad,
> quién reservó y cuántas personas van, para dejar entrar a los invitados sin llamar a nadie.
> Sin costos ni multas (RN-52). Si quien reservó escribió la lista de invitados, portería la
> ve con sus nombres (RN-126).

**Por qué tiene rol propio y no la cuenta del administrador**

1. **Está cuando llega el paquete.** El domiciliario llega a las siete de la noche o un sábado;
   el administrador tiene horario de oficina. Un registro hecho al día siguiente, de oídas,
   pierde lo único que lo hace útil: la hora real.
2. **Registrar es asumir la custodia.** Quien recibe el paquete responde por él hasta
   entregarlo. Si lo registra otro, la cadena se rompe justo donde importa.
3. **Suele ser personal externo.** El portero trabaja para la empresa de vigilancia, no para la
   copropiedad. Con la cuenta del administrador vería la cartera de todos, y quién debe cuánto
   no es asunto de la portería (RN-52).

---

## CU-P-01 — Registrar y entregar correspondencia

> **2026-12-01 (Mary):** el turno se ordena según lo que más hace el portero: arriba, «Llegó un visitante» y
> «Llegó un paquete» (con cuántos autorizados y cuántos sin entregar) y la placa; luego quién está adentro, lo
> de hoy y lo pendiente; la minuta y el cierre, al final. Al entregar un paquete se **escoge quién de la unidad
> se lo lleva**, u «Otra persona» con nombre y documento (RN-485). Los **trabajadores de una obra** se marcan al
> entrar y al salir (RN-484). En el celular, las tablas de la portería se vuelven tarjetas.

- **Actor principal:** Portería (el administrador, de respaldo — CU-A-09)
- **Precondiciones:** Sesión de portería.
- **Disparador:** Llega un paquete, una carta o un domicilio.
- **Resultado esperado:** El residente sabe que tiene algo esperando, y queda constancia de
  quién lo recibió y quién lo retiró.

**Flujo principal**
1. Registra unidad destino, tipo, remitente y observaciones. El sistema guarda **quién lo
   recibió** (`registradoPor`) y la hora.
2. El registro queda `en_porteria` y el residente lo ve en su app (CU-R-11).
3. Al entregarlo, se registra quién lo retiró y la fecha → `entregada` (RN-25). El residente
   confirma desde su app con **Recibido** (CU-R-11, RN-103), y la lista lo muestra como
   «Confirmado por el residente»: es la otra mitad de la cadena de custodia.

**Estado:** ✅ — `src/features/porteria/CorrespondenciaPage.tsx`. Registra, entrega y guarda
quién recibió del mensajero (RN-52). El administrador entra a la misma pantalla desde su
consola, de respaldo (CU-A-09). Lo recibido y lo entregado queda en **la minuta del turno**
(RN-236, ver abajo).

---

## CU-P-02 — Validar el código de un visitante

- **Actor principal:** Portería
- **Precondiciones:** El residente generó el código (CU-R-10).
- **Disparador:** El visitante llega a la entrada.

> **2026-12-02 (Mary, RN-491):** también lee el **pase sin app** de la visita ocasional; desde la entrada 10 le
> dice al portero que ya debe entrar con su app.

> **2026-11-27 (Mary, alineado con BLOKY, RN-482):** la portería lee el **pase** de la ALICE del visitante
> (vence a los dos minutos: si venció, le pide abrirlo de nuevo) o, de respaldo, **busca su documento**.
> Si llega fuera de su franja de horas, ve «Fuera de horario» y no registra la entrada.

> **2026-11-20 (revisión entre perfiles):** «Hoy en el edificio» muestra también lo que la
> administración programó para hoy (cortes, fumigaciones, mantenimientos), y la **minuta del turno**
> registra los pedidos de ayuda y cómo se atendieron, los trasteos hechos con su depósito, y los
> objetos recibidos, entregados o dados de baja.
>
> **2026-11-20 (RN-461):** «Escanear el QR» abre la cámara y lee el código del visitante (lector del propio navegador, en Chrome y Android). Donde no hay lector, se escribe como siempre. En la misma pantalla de turno, **Hoy en el edificio** muestra los trasteos aprobados de hoy (se marcan «Se hizo») y las obras que trabajan, con los trabajadores autorizados (RN-459, RN-460).
- **Resultado esperado:** La portería sabe si el código sirve **ahora**, y a qué unidad va.

**Flujo principal**
1. La portería lee el QR o teclea el código.
2. El sistema responde con el veredicto y los datos: visitante, documento, placa, unidad y
   quién lo autorizó (RN-16, RN-17).
3. Si es válido y el turno está abierto, marca **«Entró»**: a pie o **en vehículo, con placa**
   (RN-235). Queda en la minuta con la hora.
4. Mientras el visitante está adentro, aparece en **«Adentro ahora»** del inicio; al irse, el
   portero marca **«Salió»**.

**Flujos alternativos**
- A1. Código vencido, aún no vigente o revocado → el sistema dice cuál de los tres es. No es lo
  mismo «todavía no» que «ya no».
- A2. El código no existe → se llama al residente. La app no conoce esa autorización.
- A3. El visitante ya está adentro → no se registra otra entrada hasta marcar la salida.
- A4. No hay turno abierto → no se registra la entrada: primero se abre el turno.

**Estado:** ✅ — `src/features/porteria/ValidarVisitantePage.tsx`. Da el veredicto y los datos
del visitante, distingue las tres formas de no servir (todavía no, ya venció, o revocado) y
**registra la entrada** (RN-235).

---

## El turno y la minuta (decidido con Mary, 2026-11-12)

Las cuatro preguntas que estaban abiertas, respondidas (Mary: *«sí, constrúyelo»*):

- **Los turnos (RN-234):** el portero **abre y cierra su turno** en el inicio del puesto. Hay un
  turno abierto a la vez; sin turno no se registran entradas ni novedades. Al cerrarlo deja
  escrito lo que el siguiente debe saber, y el siguiente lo ve antes de abrir el suyo («Lo que
  dejó el turno anterior»). «Salir» de la app no cierra el turno.
- **Registrar el ingreso (RN-235):** con el código válido, «Entró» (hora, forma y placa) y luego
  «Salió». «Adentro ahora» muestra a quién falta marcarle la salida.
- **Peatonal y vehicular:** el **mismo flujo**; en vehículo se pide la placa.
- **La minuta (RN-236):** es todo lo del turno, en orden de hora: entradas y salidas, paquetes
  recibidos y entregados, y las **novedades** que escribe el portero. **La lee la
  administración** en su consola (Portería → minuta de cada turno). No se borra (RN-61).
- **La placa (RN-237):** «¿De quién es esta placa?» dice si es de un residente (CU-R-15), de un
  visitante autorizado hoy, o desconocida («llama a la unidad antes de dejarla entrar»).

Archivos: `src/features/porteria/GestionTurno.tsx`, `src/componentes/MinutaTurno.tsx`,
`src/features/admin/MinutasPage.tsx`.

---

## CU-P-03 — Reconocer a quien vive aquí

> **2026-12-01 (Mary, RN-488):** cada tarjeta dice quién es la persona y su marca de residencia («Familiar o
> acompañante · Residente»), y los vehículos y las mascotas de su unidad; se busca también por placa.

- **Actor principal:** Portería.
- **Precondiciones:** Turno abierto.
- **Disparador:** Alguien llega a la entrada y dice que vive ahí.
- **Resultado esperado:** El portero sabe si esa cara corresponde a esa unidad.

*«La portería debe poder ver la foto porque, ¿cómo reconoce al que ingresa?»* (Mary,
2026-09-07). Es su trabajo: un portero que nunca vio la cara de quien vive ahí no puede
distinguirlo de un desconocido — y menos de noche, o en un turno nuevo.

**Ve el rostro, nunca el documento** (RN-67). Es la diferencia entre *reconocerte* y *tener tu
identidad*. Por eso la pantalla no tiene números de cédula, ni teléfonos, ni saldos: tiene
caras, nombres y unidades, que es lo que hace falta para abrir o no abrir la puerta.

**Flujo principal**
1. El portero abre **Residentes** y busca por nombre o por unidad.
2. Ve la cara, el nombre, la unidad y el título (propietario, arrendatario, temporal).

**Flujos alternativos**
- A1. La persona no tiene foto → se muestran sus iniciales, y la pantalla dice cuántos
  residentes tienen foto y por qué faltan las demás: aparece cuando la persona la adjunta al
  registrarse (CU-R-28), y quienes ya vivían ahí antes no la tienen.

**Reglas de negocio**
- RN-52 (la portería no ve cartera ni PQRS), RN-67 (rostro sí, documento no).

**Estado en el demo:** ✅ — `src/features/porteria/ResidentesPage.tsx`.

**Pendiente:** los visitantes **no tienen foto** desde que se les quitó el requisito de
soportes (RN-57), así que a ellos el portero los valida por código y documento, no por la cara.
