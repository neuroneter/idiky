# 12 — Levantamiento pendiente (preguntas abiertas)

El demo v0.1 se construyó sobre **supuestos de un conjunto residencial típico**, no sobre el
alcance definitivo del producto. Este documento existe para capturar lo que todavía no se ha
definido.

> **Cómo usarlo:** respondan directamente debajo de cada pregunta, en este archivo, y súbanlo.
> Cada respuesta se convierte después en un caso de uso, una regla de negocio o un ADR.
> Lo que quede sin responder sigue siendo un supuesto, y los supuestos se marcan como tales.

---

## 0. Alcance declarado por el equipo — 2026-08-26

Mary describió el producto que se quiere construir. **Esta es la primera definición de
alcance que viene del equipo y no de un supuesto**, así que manda sobre el demo v0.1.

> «Una aplicación fácil de acceder para propietarios de una propiedad horizontal donde
> puedan consultar la cuota de pago del mes, un informe del estado de cuenta, descargar
> certificados de paz y salvo, tener su comprobante de pago, crear solicitudes hacia el
> administrador, la gestión de zonas comunes, citaciones de asambleas, transmisión en vivo
> de asambleas, habilitación de votaciones, la posibilidad de recibir poder de otro
> copropietario para las votaciones, generar el acta, tener los coeficientes.»

### Qué significa esto frente a lo que ya existe

| # | Lo pedido | Estado en el demo v0.1 | Caso de uso |
|---|---|---|---|
| 1 | Consultar la cuota del mes | ✅ Ya existe | CU-R-03 |
| 2 | Informe del estado de cuenta | 🟡 Se ve en pantalla, **no se descarga** | CU-R-18 *(nuevo)* |
| 3 | Descargar certificado de paz y salvo | ⬜ No existe | CU-R-12 · CU-A-13 |
| 4 | Comprobante de pago | 🟡 Se ve al pagar, **no se descarga ni se consulta después** | CU-R-19 *(nuevo)* |
| 5 | Crear solicitudes hacia el administrador | ✅ Ya existe (PQRS) | CU-R-07 · CU-R-08 |
| 6 | Gestión de zonas comunes | ✅ Ya existe | CU-R-05 · CU-R-06 · CU-A-06 |
| 7 | Citaciones de asamblea | ⬜ No existe | CU-R-20 *(nuevo)* · CU-A-12 |
| 8 | Transmisión en vivo de la asamblea | ⬜ No existe | CU-R-21 · CU-A-17 *(nuevos)* |
| 9 | Habilitación de votaciones | ⬜ No existe | CU-R-13 · CU-A-18 *(nuevo)* |
| 10 | Recibir poder de otro copropietario | ⬜ No existe | CU-R-22 · CU-R-23 · CU-A-19 *(nuevos)* |
| 11 | Generar el acta | ⬜ No existe | CU-A-20 *(nuevo)* |
| 12 | Tener los coeficientes | 🟡 El dato existe, **el copropietario no lo ve** | CU-R-24 · CU-A-21 *(nuevos)* |

### Las tres conclusiones que cambian el plan

1. **La asamblea es el núcleo del producto, no un módulo de fase 4.** Seis de los doce
   puntos (7 a 12) son asamblea. El roadmap la tenía en la penúltima fase; se movió.
   Ver [`07-roadmap.md`](./07-roadmap.md).

2. **Hay que generar documentos descargables (PDF) y el demo no genera ninguno.** Paz y
   salvo, informe de estado de cuenta, comprobante de pago y acta son cuatro documentos
   formales. Es una capacidad transversal nueva que **exige un ADR** (hoy no hay ninguna
   dependencia que lo haga). → ADR-0006, pendiente.

3. ~~**La transmisión en vivo no se construye, se integra.**~~ → ✅ **Resuelto el 2026-09-10
   con [ADR-0007](./adr/0007-transmision-en-vivo.md).** La pregunta estaba mal puesta: no era
   qué proveedor, sino que **el video no es de Idiky en ninguna modalidad**. Mary: *«las
   asambleas se pueden hacer por Zoom o por Meet»* y *«una asamblea puede ser virtual o
   presencial; debemos partir de ahí»*. Idiky enlaza la reunión que la copropiedad ya hace y
   se queda con lo insustituible —asistencia ponderada, votación, acta—. **Sin dependencias
   nuevas y sin costo por minuto.**

### Lo que quedó sin mencionar — pendiente de confirmar

El demo tiene tres módulos funcionando que **no aparecen en la descripción del alcance**:
**visitantes con código**, **correspondencia** y **cartelera de comunicados**. No se
borraron, pero tampoco se pueden dar por vigentes.

> ❓ **Pregunta abierta:** ¿esos tres módulos entran en la primera versión, quedan para
> después, o salen del producto? Mientras no se responda, se mantienen como están y no se
> invierte más trabajo en ellos.

---

## 1. Producto y negocio

- ¿A quién le vendemos: **al administrador**, a la **copropiedad**, o a una **empresa
  administradora** con varios conjuntos? → ✅ **Mary, 2026-11-23**: *«el contrato se realiza con la copropiedad, no
  con los administradores; ellos son usuarios»* (coincide con ADR-0031).
- ¿Un administrador manejará **una** copropiedad o **varias** desde la misma cuenta?
  (Hoy está previsto como fase 3, CU-A-15.) → ✅ **Mary, 2026-11-23**: **sí, varias**, desde la misma cuenta.
  CU-A-15 sube a la primera versión.
- ¿El producto es para un solo país o desde el inicio debe soportar varios? Esto afecta
  moneda, formato de fechas, impuestos y normativa. → ✅ Daniel, 2026-11-21: **varios países**,
  Colombia por defecto ([ADR-0035](./adr/0035-paises-documentos-y-celulares.md), RN-358 a RN-363).
- ¿Hay un producto competidor de referencia con el que nos vamos a comparar? → *(respuesta)*

## 2. Alcance funcional

Para cada módulo: **¿entra en la primera versión real, en una posterior, o no va?**

Estados: `✅ v1` entra en la primera versión · `⬜ Después` · `❌ No va` · `❓ Sin confirmar`

Actualizada con el alcance de la §0. Lo marcado `❓` **no fue mencionado** por el equipo:
hay que responderlo explícitamente, no asumirlo.

| Módulo | ¿Entra? | Notas |
|---|---|---|
| Cartera y cuotas de administración | ✅ v1 | Consultar la cuota del mes es el punto de entrada |
| **Documentos descargables (PDF)** | ✅ v1 | Paz y salvo, estado de cuenta, comprobante, acta. **Nuevo — requiere ADR-0006** |
| **Asambleas: citación, transmisión, votación, poderes, acta** | ✅ v1 | **Es el núcleo del producto**, no un extra |
| **Coeficientes visibles al copropietario** | ✅ v1 | Además de dato interno, es el peso del voto |
| Paz y salvo | ✅ v1 | Debe poder **descargarse**, no solo consultarse |
| Reservas de zonas comunes | ✅ v1 | Ya funciona en el demo |
| PQRS | ✅ v1 | «Crear solicitudes hacia el administrador» |
| Pagos en línea (pasarela) | ⬜ Después (fase 4) | Mary, 2026-11-23: la primera versión sale con pagos **informados** y registrados por la administración (`docs/22` §5) |
| Comunicados / cartelera | ✅ v1 | Mary, 2026-11-23: en la maqueta |
| Correspondencia | ✅ v1 | Mary, 2026-11-23: en la maqueta |
| Visitantes con código | ✅ v1 | Mary, 2026-11-23: con QR real (RN-461) |
| Portería: minuta y validación de ingreso | ✅ v1 | Mary, 2026-11-23: turno, entradas y salidas, minuta completa |
| Presupuesto y contabilidad | ⬜ Con la contable | Mary, 2026-11-23: la contabilidad es de Jeimy; el presupuesto (CU-A-11) se define con ella |
| Proveedores y mantenimientos | 🟡 v1 parcial | Mary, 2026-11-23: proveedores en el directorio y mantenimientos en el calendario (CU-A-14) |
| Encuestas a residentes | ✅ v1 | Mary, 2026-11-23: no son votaciones de asamblea (RN-454) |
| ~~Chat entre residentes~~ | ⛔ | **Retirado por Mary el 2026-12-01** (*«no quiero el chat… son incontrolables»*). Lo había incluido en la v1 el 2026-11-23; no se construye |
| Reserva de parqueaderos de visitantes | ✅ v1 | **Mary, 2026-11-23**. Se construye como una zona común reservable más (CU-R-05), sin caso de uso nuevo |
| Control de mascotas | ✅ v1 | Mary, 2026-11-23: vehículos y mascotas de la unidad (CU-R-15) |
| **Multas y sanciones por convivencia** | ✅ v1 | Pedido el 2026-08-27. **CU-A-23 desbloqueado el 2026-09-09**: el debido proceso lo fija el reglamento y la app lo parametriza (§3 quater, RN-69) |
| ~~Cobros adicionales por unidad~~ | ⛔ | **Retirado el 2026-09-09**: son la cuota extraordinaria, no una figura aparte (RN-73). CU-A-24 retirado |
| Facturación electrónica | ✅ v1 | **Mary, 2026-11-23**. Con la contable (Jeimy) y un proveedor autorizado por la DIAN: T-58 |

## 3. Funcionamiento de la copropiedad real

> **Vencimiento de la cuota** — **Mary, 2026-11-23**: *«esto depende de las reglas de cada edificio: hay estándares
> que dicen el 10 y otros el día 15»*. Se **parametriza por edificio** (por defecto el 10); RN-23 se
> amplía en la maqueta y en la contable el mismo día (T-59).

- ¿Las cuotas se facturan **por anticipado o vencidas**? ¿Qué día vencen?
  *(Supuesto actual: vencen el día 10 del periodo — RN-23.)* → *(respuesta)*
- ~~¿Cómo se calcula el **interés de mora**?~~ → ✅ **Respondido en parte (Mary, 2026-08-27),
  corregido el 2026-10-13 contra la Ley 675, art. 30:** el interés **lo causa la ley** (1,5 veces
  el interés bancario corriente); la asamblea solo puede aprobar una tasa inferior (RN-42,
  RN-43, CU-A-25). Lo que falta está en §3 quinquies.
- ~~¿Qué pasa con una unidad en mora: pierde voto, pierde reservas, ambas?~~ → ✅ **Respondido
  (Mary, 2026-10-13):** **vota**, salvo que el reglamento diga otra cosa (RN-221), y cuenta para
  el quórum. Las reservas siguen con RN-08.
- ¿El valor de la cuota se define **por coeficiente**, por tipo de unidad, por área, o es
  fijo? *(Supuesto actual: por coeficiente — RN-05.)* → *(respuesta)*
- ¿Cuál es el **plazo real de respuesta** a una PQRS? *(Supuesto actual: 15 días — RN-13.)*
  → *(respuesta)*
- ~~¿Las reservas de zonas comunes tienen **depósito o cobro**? ¿Sanción por no cancelar?~~
  → ✅ **Respondido (Mary, 2026-10-01):** las tres cosas se parametrizan por zona —cobro por
  uso, depósito si aplica y multa por no cancelar— y se ven en la información de cada zona
  (RN-109, RN-110).

## 3 bis. Asambleas — preguntas que bloquean el diseño

Este módulo es el núcleo del producto (§0) y es el que tiene **consecuencias legales**.
Ninguna de estas preguntas se puede resolver con un supuesto razonable: hay que leer el
reglamento de la copropiedad y la Ley 675 de 2001.

- ~~**Peso del voto:** ¿cada unidad vale un voto, o el voto se pondera por coeficiente?~~
  → ✅ **Respondido (Mary, 2026-08-26):** el coeficiente es un dato de consulta para los
  usuarios **y es el que se usa para las votaciones en asamblea**. RN-27 queda confirmada e
  implementada en `pesoDelVoto()`.
  *Nota:* esto confirma el **peso del voto**, no cómo se mide el **quórum** — sigue abierto
  justo debajo.
- **Quórum:** ¿qué porcentaje de coeficientes se necesita para instalar la asamblea? ¿Hay
  segunda convocatoria con quórum menor? → ✅ **Respondido por la norma (verificada el
  2026-09-10).** Ley 675 **art. 45**: sesiona con **número plural de propietarios** que
  representen **más de la mitad** de los coeficientes. Y **art. 41**: si no hubo quórum, la
  segunda convocatoria sesiona con **cualquier número plural, sea cual sea el coeficiente**.
  El reglamento puede exigir **más**, nunca menos. Implementado (RN-28).
- **Mayorías:** → ✅ **Respondido por la norma (verificada el 2026-09-10).** **Art. 45**:
  simple = «la mitad más uno de los coeficientes **representados en la sesión**». **Art. 46**:
  calificada = **70 % de los coeficientes que integran el edificio** —otra base—, y ninguna
  decisión puede exigir más, salvo la extinción de la propiedad horizontal. El art. 46 lista
  qué exige calificada. Implementado (RN-74).
  → ✅ **Respondido (Mary, 2026-09-10):** *«considero que se utiliza mayoría simple, no es
  necesario mayoría calificada»*. Se toma como que **el reglamento de esta copropiedad no
  agrega puntos** a la lista del art. 46: en la práctica casi todo va por simple, que es
  también lo que hace la app por defecto. **La lista legal del art. 46 se queda**, porque no
  es disponible: el mismo artículo dice que lo adoptado en contravención suya es
  *absolutamente nulo*, y que las mayorías superiores que ponga un reglamento se tienen por
  no escritas. Una copropiedad no puede rebajar el umbral, solo encontrarse con que casi
  nunca le aplica.
  **Y al verificar el art. 46 apareció algo que no teníamos:** su parágrafo prohíbe tomar
  esas decisiones **en reuniones no presenciales**. Implementado (RN-94) — ver la pregunta
  nueva abajo.
- **Mayoría calificada en asamblea mixta *(pregunta nueva, 2026-09-10 — para el abogado)*:**
  el parágrafo del art. 46 dice «reuniones no presenciales» y en 2001 no existía la mixta.
  El Decreto 398 de 2020 art. 1 extiende a las mixtas «las reglas relativas a las reuniones
  no presenciales», de donde se deduce que tampoco caben ahí. **Idiky toma el camino
  conservador y las bloquea** (RN-94), pero es una deducción, no una cita.
  ¿Una asamblea mixta con quórum presencial suficiente **sí** puede adoptar una decisión de
  mayoría calificada? Si la respuesta es sí, se afloja en una línea. → *(respuesta)*
- **Poderes — el tope:** → ✅ **Resuelto, y al revés de lo que suponíamos** (verificado el
  2026-09-10). **La Ley 675 no fija ningún tope.** Lo puede fijar el **reglamento** de cada
  copropiedad —la práctica común son tres o cuatro poderes por persona— y la jurisprudencia
  reconoce un límite implícito cuando un apoderado concentra tanto que distorsiona la voluntad
  colectiva. **No hay una cifra que averiguar: hay una decisión que tomar**, y es de la
  asamblea. Mientras el reglamento no la tome, Idiky muestra el acumulado y no rechaza a
  nadie (RN-30).
- **Poderes — la forma:** → 🟡 **Las dos puertas están construidas; falta que el derecho diga
  si la segunda basta.** Mary (2026-09-10) pidió primero el camino de papel —*«este usuario lo
  crea el administrador adjuntando el poder como soporte, porque este poder se da por fuera de
  la aplicación»*— y después el de la app —*«me gusta la opción de que el propietario lo haga
  en la APP»*—. **No compiten:** el de papel funciona con la ley como está hoy y tiene que
  existir siempre; el de la app existe porque no hay razón para obligar a imprimir algo cuando
  quien lo otorga ya está autenticado.
  **Lo que falta preguntarle al abogado:** si la ley exige documento escrito y firmado, la
  puerta `app` no basta por sí sola. Y su PDF espera al backend (ADR-0006).
- **Poderes — a quién:** → 🟡 **Respondido a medias (Mary, 2026-09-10):** *«la asamblea es
  para propietarios, puede entrar un externo si tiene poder»*. Es decir: **el apoderado no
  tiene que ser copropietario** — puede ser cualquiera, un hijo, un abogado, alguien sin
  ninguna relación con el conjunto. **Falta** la otra mitad: si hay **inhabilidades**
  (administrador, empleados, miembros del consejo), que es donde suele estar el abuso.
- ~~**Arrendatario y voto:**~~ → ✅ **Respondido (Mary, 2026-09-10):** *«la asamblea es para
  propietarios»*. Solo el propietario, o su apoderado. Ya está implementado: el arrendatario
  puede entrar a oír y la pantalla se lo dice, pero su asistencia no suma coeficiente
  (RN-51, CU-R-21).
- **Mora y voto:** ¿el copropietario en mora puede votar? ¿Puede recibir poderes?
  *(Hoy la mora solo bloquea reservas — RN-08.)* → *(respuesta)*
- ~~**Asistencia:**~~ → ✅ **Respondido (Mary, 2026-09-10):** *«la asistencia virtual pesa
  igual que la presencial»*. Las tres modalidades existen (ADR-0007) y en la mixta **el quórum
  suma las dos**: una sola cuenta. Verificado además contra la norma —Ley 675 art. 42 y
  Decreto 398 de 2020 art. 1— que dicen lo mismo. Implementado: RN-92, y la app se lo dice a
  quien está conectado.
- ~~**Transmisión:** ¿la transmisión debe quedar **grabada** como soporte del acta?~~ →
  ✅ **Resuelto (2026-09-28):** con Vimeo como opción (Mary), la grabación la guarda la
  herramienta; Idiky enlaza y el acta la cita como soporte (RN-99). Sin costo de almacenamiento.
- **Transmisión de una sola vía *(pregunta nueva, 2026-09-28 — para el abogado)*:** con Vimeo o
  YouTube los conectados ven y oyen pero no hablan; intervienen por el chat de la transmisión.
  El art. 42 de la Ley 675 exige que puedan **deliberar** por un medio de comunicación
  simultánea o sucesiva. **¿El chat de la transmisión basta como deliberación?** Hoy Idiky lo
  advierte al convocar y lo deja en el acta, sin impedirlo (RN-98). → *(respuesta)*
- ~~**Acta — comisión verificadora:**~~ → ✅ **Respondido (Mary, 2026-09-10):** *«la comisión
  verificadora o persona que revisa el acta déjala como una opción para que el administrador
  seleccione, **a veces hay revisión**»*. Implementado como opcional (RN-93). La firma quedó
  resuelta por la ley: presidente y secretario (art. 47).
  ~~**Queda una pregunta más chica:** si el reglamento le fija a la comisión un **término**
  propio para revisar.~~ → ✅ **Respondido (Mary, 2026-09-17):** *«para la revisión del acta
  debe existir un plazo máximo que lo define el administrador»*. No lo fija el reglamento: lo
  fija el administrador **por acta**, al designar la comisión, y nunca más allá del término del
  art. 47. Vencido, el acta se aprueba sin las revisiones que falten y lo deja escrito (RN-95).
- **Acta:** ¿debe seguir un formato o plantilla específica de la copropiedad?
  → *(respuesta)*

## 3 ter. Documentos descargables

- **Paz y salvo:** ¿qué condición exacta debe cumplir una unidad para obtenerlo — saldo en
  cero, o saldo en cero más ninguna sanción pendiente? → *(respuesta)*
- ~~¿El paz y salvo tiene **vigencia** y consecutivo? ¿Quién lo firma?~~ → ✅ **Respondido
  (Mary, 2026-08-28, con un modelo real):** el documento **no declara vigencia**; declara
  **hasta qué día** la unidad está al día. Lleva consecutivo, y **lo firma el administrador**
  con su nombre, cédula, cargo y contacto. Si además se le quiere dar un plazo de validez al
  papel, eso está sin decidir.
- ¿El copropietario lo descarga solo, o el administrador debe autorizarlo primero?
  *(Cambia si es CU-R-12 automático o CU-A-13 manual.)* → *(respuesta)*
- ¿Los documentos deben poder **verificarse** después (código QR, número de verificación)?
  → **Parcial (2026-08-28):** el documento ya sale con número y código de verificación, para
  confirmarlo llamando a la administración. Una **página pública** que lo confirme sin llamar
  queda diferida ([ADR-0006](./adr/0006-documentos-formales.md)); falta decidir si hace falta.
- ¿El comprobante de pago es un recibo de caja informal o debe ser un documento con
  requisitos fiscales? → *(respuesta)*

## 3 quater. Multas y cobros adicionales — el debido proceso

Mary pidió (2026-08-27) que el administrador pueda cobrar **cuotas adicionales** y **multas**,
y que dentro de multas exista un subnivel para definir cuáles existen. Quedó documentado en
CU-A-22, CU-A-23 y CU-A-24 — de los cuales **CU-A-24 se retiró el 2026-09-09**: las cuotas
adicionales resultaron ser las extraordinarias (RN-73).

**Antes de construirlo hay que responder esto**, porque una multa mal impuesta es nula:

- ~~**Debido proceso.**~~ → ✅ **Respondido (Mary, 2026-09-09):** *«el debido proceso ya está
  reglamentado»*. **No lo decide la app, lo dice el reglamento de cada copropiedad**, así que
  los plazos son **parámetros** (`Copropiedad.diasDescargos`, `diasImpugnacion`) y no
  constantes del código (RN-69). Los pasos implementados son: notificar → descargos →
  decisión motivada → impugnación → firmeza. **Falta** el número concreto de días de *esta*
  copropiedad; el demo usa 10 y 5 como ejemplo.
- ~~**Quién impone.**~~ → ✅ **Respondido (Mary, 2026-09-09):** *«la multa la impone el
  administrador de acuerdo con las multas aprobadas en asamblea, en el reglamento de propiedad
  horizontal, etc.»*. El administrador **aplica**, no decide: por eso el expediente **copia la
  norma** (`Sancion.respaldo`) y la muestra al lado de los hechos.
- ~~**Quién decide los descargos.**~~ → ✅ **Respondido (Mary, 2026-09-09):** *«quien hace el
  debido proceso es el administrador»* — el mismo, de principio a fin. No es un descuido que
  sea la misma persona: no está decidiendo sobre la norma sino sobre si los hechos ocurrieron.
  Lo que lo controla es que todo quede escrito y que el copropietario pueda impugnar (RN-69).
- ~~**El valor.**~~ → ✅ **Respondido (Mary, 2026-09-09):** *«el administrador no puede
  ajustar el valor»*. Es fijo por concepto: el que fija el documento, copiado al imponer
  (RN-37). Era **el límite entre parametrizar e imponer** (RN-49 / RN-50), y queda del lado
  correcto — el administrador configura la regla, no toca el caso. En el código no es una
  restricción de pantalla: `imponerSancion` **no recibe un valor**, así que no hay por dónde
  pasarlo.
- ~~**Sin artículo del reglamento.**~~ → ✅ **Respondido (Mary, 2026-08-27):** una multa solo
  se da si **está en el reglamento o fue aprobada en asamblea**. El respaldo es obligatorio:
  sin él, el concepto no se crea. Es el mismo principio que rige la tasa de interés (RN-45).
- ~~**Reincidencia.**~~ → ✅ **Respondido (Mary, 2026-09-09):** *«la multa por reincidencia
  debe estar avalada por la asamblea, reglamento de propiedad horizontal, etc.»*. Es RN-38
  aplicada al agravante: sube **solo si un documento lo dice**, y ese documento se cita aparte
  —puede no ser el mismo que fija la multa base— (RN-72). Sin parametrizarlo, la multa no sube.
  Y **caduca al año** (Mary, 2026-09-09): un antecedente deja de agravar pasada la ventana, que
  es un parámetro de la copropiedad (`mesesReincidencia`, doce aquí) por lo mismo que los
  plazos del debido proceso. Se cuenta **desde la imposición** del antecedente, no desde su
  firmeza: si contara desde la firmeza, un proceso largo alargaría la ventana y quien se
  defendió quedaría expuesto más tiempo que quien no dijo nada.
- ~~**Multa anulada después de pagada.**~~ → ✅ **Disuelta (Mary, 2026-09-09):** *«una multa no
  se anula porque para eso existe el debido proceso»*. El momento de deshacerla es **durante**
  el proceso, archivándola; después no hay marcha atrás, y por eso la pregunta no tiene objeto.
  Si la multa se pudiera anular al final, las cinco etapas serían decorativas (RN-70).
- ~~**Efecto de la multa en otros derechos.**~~ → ✅ **Respondido (Mary, 2026-09-09):** *«las
  multas como las cuotas ordinarias o extraordinarias cuentan como mora»*. **La mora no
  distingue el origen del cobro** (RN-71): una multa en firme y vencida bloquea reservas
  (RN-08) y pesa en el paz y salvo (RN-26) igual que la cuota del mes.
- ~~**Cuotas adicionales.**~~ → ⛔ **La pregunta se disolvió (Mary, 2026-09-09):** *«me
  retracto, las cuotas adicionales son lo mismo que cuotas extraordinarias»*. No había una vía
  aparte que documentar: lo que se cobra fuera de la ordinaria es la **extraordinaria**, que
  aprueba la asamblea (RN-46), lleva destinación específica (RN-48) y se prorratea por
  coeficiente (RN-05). **CU-A-24 se retiró y RN-41 con él** (RN-73).
  **Lo que quedó vivo de aquí** es el trabajo que la figura inventada estaba tapando: que la
  extraordinaria **exija el acta que la aprobó**. Hoy `generarCuotas()` la crea sin pedirla, y
  es lo que tiene a CU-A-05 en 🟡.

> ✅ **§3 quater quedó respondida el 2026-09-09**, la sección entera — la primera del
> levantamiento que se cierra. La última pregunta no se respondió: **se disolvió**, porque la
> figura por la que preguntaba no existe.
>
> ~~**Mientras no haya respuestas, no se implementa CU-A-23.**~~ → **Levantado el 2026-09-09.**
> CU-A-23 y CU-R-29 están construidos sobre la respuesta de Mary: la app **no fija** el debido
> proceso, lo parametriza. Las preguntas que siguen abiertas arriba no bloquean el flujo —lo
> afinan—, y ninguna de ellas puede llevar una multa a la cartera sin pasar por las cinco
> etapas: la cuota nace en un solo sitio del código (RN-39).

## 3 quinquies. Interés de mora — lo que falta de la respuesta

Corregido el 2026-10-13 contra la Ley 675, art. 30: el interés **lo causa la ley** y la
copropiedad solo puede aprobar, en asamblea, una tasa inferior. Falta lo que **no podemos
suponer sin equivocarnos**:

- ~~**El tope legal.**~~ → ✅ **Respondido por la norma (art. 30):** 1,5 veces el interés bancario
  corriente certificado por la Superintendencia Financiera. Es la tasa por defecto y el tope.
- **¿La asamblea puede bajarla a cero (no cobrar)?** La ley dice «un interés inferior». →
  **Para el abogado.**
- ~~**Quién carga cada periodo el interés bancario corriente**~~ → ✅ **Respondido (Mary,
  2026-10-15), cambiado el 2026-11-10:** **el administrador, en la parametrización del
  edificio** (CU-A-25). T-47 queda retirada.
- ~~**Quién mantiene la tasa actualizada.**~~ → ✅ **Respondido (Mary, 2026-08-27):** la
  registra **el administrador de cada copropiedad**.
  *Consecuencia:* la tasa la teclea una persona, así que la app tiene que protegerla de
  equivocarse — avisar cuando la tasa vigente está vieja y rechazar una que supere el tope
  legal. Eso hace **más urgente** confirmar cuál es ese tope (pregunta de arriba).
- ~~**Si la asamblea no ha aprobado ninguna tasa.**~~ → ✅ **Respondido por la norma (art. 30):**
  rige la de la ley, 1,5 veces el interés bancario corriente.
- **Una tasa aprobada por asamblea, ¿desde cuándo rige?** ¿Desde el acta, desde su aprobación,
  desde el periodo siguiente? → *(respuesta)*
- **Sobre qué se liquida.** ¿Sobre el saldo vencido total, o cuota por cuota desde su
  vencimiento? → *(respuesta)*
- **Cada cuánto se liquida.** ¿Diario, mensual al cerrar el periodo? → *(respuesta)*
- **El interés, ¿genera interés?** ¿Se capitaliza o no? *(Habitualmente no, pero hay que
  confirmarlo.)* → *(respuesta)*
- **Al ponerse al día.** Si alguien paga todo lo vencido, ¿se le cobra el interés corrido hasta
  ese día? ¿Se puede condonar, y quién lo autoriza? → *(respuesta)*
- **Interés impago.** ¿Cuenta como mora para bloquear reservas (RN-08) y para el paz y salvo
  (RN-26)? → *(respuesta)*

## 3 sexies. Los documentos con datos personales — lo que bloquea producción

Desde el 2026-09-07 registrar a alguien **que se queda a dormir** —residente o residente
temporal— exige **foto de su documento de identidad y foto de la persona** (RN-57). El
visitante no sube fotos, así que **el problema es más chico de lo que parecía**: no se acumulan
cédulas de gente que vino una tarde, solo de quien vive ahí.

El demo las guarda en el navegador de quien las sube y no las manda a ningún lado, así que ahí
no hay problema. **En producción sí lo hay**, y no es técnico: una foto de cédula es un dato
personal y en Colombia lo cubre la **Ley 1581 de 2012 (habeas data)**.

Lo que hay que decidir antes de que esto salga a un servidor:

| Pregunta | Por qué no se puede dejar para después | Respuesta |
|---|---|---|
| ¿Con qué **autorización** se recoge, y para qué? | El titular tiene que autorizar el tratamiento y saber el fin | **Respondida (2026-09-07)**: autorización informada, expresa y registrada con versión, antes de subir las fotos (RN-66). **Falta que la revise un abogado** — el texto es un borrador de trabajo |
| ¿**Cuánto se conserva**? | La cédula de un arrendatario que se fue hace tres años no puede seguir ahí. Y un residente temporal que estuvo dos meses, menos | *(pendiente — Mary lo reafirmó el 2026-10-02 como **pregunta jurídica**: es el punto 2 para el abogado, abajo. No se construye nada hasta tener el plazo)* |
| ¿**Quién la ve**? | Cada respuesta es un permiso distinto en el modelo | **Respondida (Mary, 2026-09-07)**: quien registró y la administración ven las dos, y **después de autorizar queda constancia de quién las abre**; la portería ve **solo el rostro**, porque necesita reconocer a quien entra pero no tener su identidad (RN-67) |
| Al **inhabilitar** a la persona, ¿la foto se borra? | RN-61 dice que nada se borra; un dato personal sí puede tener que borrarse | **Resuelto en principio (Mary, 2026-09-07)**: *«me refería a conservar el registro; la documentación se debe guardar el tiempo que la normatividad lo permita»*, y *«si el registro se habilita nuevamente y ya no tenemos los documentos se solicitan nuevamente»*. El registro queda, las fotos tienen plazo, y rehabilitar es volver a registrar. **Falta el plazo concreto que fija la norma y el proceso que borra las fotos al cumplirse** |
| ¿**Dónde** se almacena? | Un servidor con las cédulas de un conjunto entero es un objetivo, no un archivo | *(pendiente)* |
| **El poder de asamblea también es un documento personal** (2026-09-10) | Lleva nombre, documento de identidad y firma de alguien que **no es residente** y con quien la copropiedad no tiene ninguna otra relación. Las cuatro preguntas de arriba le aplican igual, y una más: **¿el apoderado autorizó el tratamiento de sus datos?** Hoy no se le pide nada — lo trae el administrador, no él (RN-66) | *(pendiente)* |
| **La marca «No obligatorio»** (2026-09-17) | El administrador puede eximir a una persona de adjuntar la foto y el documento (RN-97). ¿Eximir genera una obligación distinta —identificar de otra forma a quien entra— o no? | *(pendiente)* |

Detalle técnico y lo ya decidido: [ADR-0009](./adr/0009-soportes-fotograficos.md).

### Lo que debe revisar el abogado — consolidado (2026-09-17)

Marco: **Ley 1581 de 2012** (habeas data) y su decreto reglamentario. Siete puntos, en orden
de lo que más pesa. Los tres primeros **bloquean producción**; los demás se resuelven ajustando
texto o configuración.

1. **La foto del rostro como dato biométrico.** Si es dato sensible, el titular no está obligado
   a autorizarlo y hay que decírselo en la política. Hoy el texto no lo dice.
2. **El plazo de conservación de las fotos.** Mary decidió que las fotos tienen plazo y el
   registro no. Falta el plazo concreto por caso —arrendatario que se fue, residente temporal de
   dos meses— para construir el proceso que las borra al cumplirse.
3. **El apoderado del poder.** Nombre, documento y firma de alguien que no es residente. Hoy no se
   le pide autorización: el documento lo sube el administrador (CU-A-19) o el propietario
   (CU-R-31). ¿Hace falta su consentimiento y cómo se recoge cuando no usa la app?
4. **El texto de la autorización** (`apps/pwa/src/dominio/consentimiento.ts`, RN-66). Es un
   borrador nuestro: confirmar que cumple informada, expresa y registrada, y que el responsable
   del tratamiento es la copropiedad y no Idiky.
5. **Dónde se almacenan.** Qué exige la norma sobre ubicación, cifrado y transferencia a terceros,
   incluido un proveedor de nube fuera de Colombia.
6. **Quién las ve y la constancia** (RN-67). Administración y quien registró; portería solo el
   rostro; cada apertura deja rastro. Confirmar que basta.
7. **La marca «No obligatorio»** (RN-97). Si eximir de la foto obliga a identificar de otra forma a
   quien entra.

## 4. Usuarios y roles

- ¿Qué roles existen además de residente y administrador? (Portería, consejo, revisor fiscal,
  contador, personal de mantenimiento…) → *(respuesta)*
- ¿Quién crea las cuentas de los residentes: el administrador, o el residente se registra y el
  administrador aprueba? → **Respondido (Mary, 2026-09-07): nadie se registra solo.** Es una
  cadena — el operador de Idiky crea al administrador, el administrador crea a los
  propietarios, el propietario crea a los demás de su unidad, y el residente crea visitantes
  (RN-63). En una copropiedad el derecho a estar ahí se lo da a uno alguien que ya está.
- ~~¿Cómo se identifica un residente al registrarse: correo, celular, número de documento?~~
  → ✅ **Respondido (Mary, 2026-10-01):** con cualquiera de los tres, en un solo campo, y entra
  con un código por SMS o por correo, sin clave (CU-R-01, RN-54).
- ¿Un arrendatario ve la cartera de la unidad, o solo el propietario? → *(respuesta)*
- **¿Las estadías largas de la familia del arrendatario y de su visitante frecuente necesitan
  aprobación del propietario?** (abierta por Mary el 2026-10-02). Hoy RN-60 solo le pide
  aprobación al propietario cuando el **visitante temporal** que registra un arrendatario se
  queda más de 7 días. La familia del arrendatario y su visitante frecuente entran sin esa
  aprobación. Si la respuesta es sí, cambia RN-60 y `requiereAprobacionPropietario`. → *(Mary
  decide; no se construye nada todavía)*
- **¿Limpieza, niñera y quien trabaja en el apto son un usuario propio, o el Familiar recurrente
  basta?** (abierta por Justo el 2026-11-28; avisos [`mary.md`](./avisos/mary.md) §7.5 y
  [`daniel.md`](./avisos/daniel.md) J1). La tabla de Mary (decisión 10) ya dice que el visitante
  frecuente pasó a **Familiar o acompañante · Residente Recurrente** (empleada, niñera). Justo
  no lo ve contemplado como caso claro al construir Mi unidad (solo ve Propietario, Arrendatario,
  Familiar, Visitante, Inmobiliaria, Operador). → *(Mary confirma o redefine; mientras tanto no se
  inventa un rol «Trabajador» de unidad)*

## 5. Técnico

- ¿Hay alguna **restricción de tecnología** por parte de ustedes o de un cliente?
  → *(respuesta)*
- ¿Dónde se va a desplegar (nube propia, proveedor específico)? → *(respuesta)*
- ¿Se debe integrar con algún sistema existente: contable, de pagos, de control de acceso?
  → *(respuesta)*
- ¿Hay requisitos de **protección de datos personales** que debamos cumplir explícitamente?
  → *(respuesta)*
- ¿Las apps nativas son obligatorias, o una PWA instalable es suficiente para la primera
  versión? → *(respuesta)*

## 6. Diseño

- ¿Existe una **identidad visual** (logo, colores, tipografía) o la definimos nosotros?
  *(El demo usa una paleta provisional en `apps/pwa/src/estilos/tokens.css`.)* → *(respuesta)*
- ¿El nombre del producto es definitivo? → *(respuesta)*
- ¿Modo oscuro es requisito? *(Hoy la app solo tiene modo claro.)* → *(respuesta)*

## 7. Plazos

- ¿Hay una fecha objetivo para mostrar el demo a alguien? ¿A quién? → *(respuesta)*
- ¿Cuántas horas semanales le puede dedicar cada persona? → *(respuesta)*

---

## Supuestos vigentes mientras no haya respuesta

Todo lo construido hasta ahora asume lo siguiente. **Si algo aquí es falso, avísenlo: cambia
el modelo de datos y varios casos de uso.**

1. Una sola copropiedad por instalación (multi-copropiedad es fase 3).
2. Conjunto residencial de apartamentos; no hay locales comerciales ni oficinas.
3. Cuotas mensuales prorrateadas por coeficiente, vencimiento el día 10.
4. La mora bloquea reservas pero no se calculan intereses.
5. PQRS con plazo de 15 días calendario.
6. La app del residente y la consola del administrador comparten un solo código base.
7. El demo no tiene backend ni autenticación real.
8. El país es Colombia: moneda COP, PQRS, paz y salvo y Ley 675 de 2001 como marco legal.
   *(Se deduce del demo; nadie lo ha confirmado.)*
9. ~~El voto en asamblea se pondera por coeficiente~~ → **confirmado el 2026-08-26**, ya no
   es supuesto. Y el **quórum** en coeficientes tampoco: verificado contra la Ley 675 art. 45
   el 2026-09-10 (RN-28).
10. Los documentos formales (paz y salvo, acta, comprobante, estado de cuenta) se entregan
    en PDF descargable. **Supuesto — ver §3 ter y ADR-0006.**
