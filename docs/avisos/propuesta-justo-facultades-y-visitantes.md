# Propuesta de Justo — facultades al crear, arriendo y pases (2026-11-28)

> **Respondida el 2026-12-01** (ver «Respuesta de Mary y Daniel», abajo). Lo que sigue es el borrador original de
> Justo, que se conserva como contexto. Hasta que se construya, el middleware sigue con RN-367, RN-371 y RN-399.
> Resumen corto en [`mary.md`](./mary.md) §7.5–7.8 y [`daniel.md`](./daniel.md) J1–J4.

---

## Respuesta de Mary y Daniel (2026-12-01) — ✅ respondida; falta construir

Mary respondió el 2026-11-30 (documento «Respuesta Solicitud 30Nov2026») y Daniel completó el 2026-12-01.

| # | Pregunta | Decisión |
|---|---|---|
| 1 | Con arriendo vigente, ¿opera el Arrendatario y el Propietario recupera al vencer? (Caso C) | **Sí** (Mary: «de acuerdo»). Mientras dure el arriendo, el Arrendatario maneja visitantes y familiares, y el Propietario no crea visitantes ahí; sigue siendo dueño (voto, cartera, finalizar el arriendo). |
| 2 | ¿«Puede crear visitantes» a varios familiares? (Casos A y B) | **Invitan todos los familiares** (Daniel: «sí, invitan todos los familiares»). **No hay facultad persona por persona**: lo da el rol. Mary ya lo anotó como su decisión 19 (RN-489): el familiar **mayor de edad** crea visitantes **de un día**. Reemplaza la decisión 18. |
| 3 | ¿Pase QR sin app para una sola visita? (Caso E) | **Se acepta** (Mary: «de acuerdo»; Daniel, dueño de RN-367 y RN-371: «se acepta el QR»). La visita ocasional entra con un QR en imagen, sin cuenta ni app. |
| 4 | Datos mínimos y umbral | Nombre y documento, como en el Caso E (Mary). **Umbral: 10 entradas** (Daniel): desde ahí se le pide su cuenta de ALICE. |
| 5 | ¿«Empleado del hogar» como perfil aparte? (Caso D) | **Sí, perfil aparte** (Mary: «queda empleado del hogar»). Deja de ser «Familiar o acompañante · Residente Recurrente». |

**Lo que esto cambia en las reglas** (se escribe con número cuando se construya, del rango de integración):
RN-399 (el familiar pasa de ver a crear visitantes de un día; con arriendo vigente el propietario no crea visitantes),
RN-367 y RN-371 (aparece el pase QR sin app para la visita ocasional; el pase de ALICE que rota sigue igual para quien
tiene cuenta) y la decisión 10 de Mary (el empleado del hogar sale del Familiar recurrente).

**Lo que falta definir al construir** (no lo inventes: pregúntalo):

- **Pase QR sin app:** cuánto dura y si sirve para una sola entrada o para el día; qué queda en portería (quién lo creó,
  nombre y documento de la visita); cómo se cuentan las 10 entradas (¿por documento, por unidad o en toda la
  copropiedad?) y qué pasa en la entrada 11 (¿se le niega o se le avisa?).
- **Empleado del hogar:** quién lo crea y lo inactiva, su marca de residencia, su vigencia y franja de horas, y qué ve en
  la app. Va a la tabla de Mary (`recursos/roles-de-alice.md`).
- **Arriendo:** si el Propietario sigue **viendo** los visitantes de su unidad arrendada, y qué pasa con los visitantes
  que él creó antes de arrendar.

**Estado final (2026-12-02):** las cinco ya están en el middleware y en BLOKY Dev. La 3 y la 4 son el pase QR sin app
(T-179, RN-409): un día y una entrada, conteo por documento en la copropiedad, y a las 10 no se genera. Falta ALICE.

**Estado (2026-12-02):** la **1** (T-174, RN-404: con arriendo vigente el propietario no crea ni ve visitantes) y la **5**
(T-175, RN-405: el empleado del hogar) ya están en el middleware y en BLOKY Dev. Faltan la 3 y la 4 (el pase QR sin app).

**Estado (2026-12-01):** la **2** ya está en el middleware y en BLOKY Dev (T-173, RN-489): el familiar mayor de edad
invita por un día. La 1, la 3, la 4 y la 5 **no están construidas**: se hacen cuando Daniel lo pida y esté definido lo de
arriba.

---

## Para el agente de IA (obligatorio)

Mary y Daniel **casi nunca leen este archivo ellos mismos**: se lo pasa su agente. Por eso:

1. **No resumas solo los bullets.** Las **historias (§3, Casos A–E)** son la parte que Justo quiere que ellos
   **oigan o lean** para decidir.
2. Al abrir la sesión o al hablar de visitantes / roles / esta propuesta, **cuenta en voz alta (o pega) cada caso**
   A, B, C, D y **E**, con los nombres (Juan, Andrés, Rosa, María, **Laura**) y el contraste «hoy vs propuesta».
3. El **Caso B** es el dolor de *llamar al responsable* para el pase.
4. El **Caso D** es el empleado del hogar (¿perfil aparte?).
5. El **Caso E** es el dolor del **pase QR sin app**: *para una sola visita, obligar a descargar ALICE se siente engorroso*
   (como entrar a un concierto con un QR); si la persona vuelve muchas veces, ahí sí pedir la app.
6. Después de las historias, haz las **preguntas** del §5 y pregunta si ya lo hablaron entre Mary y Daniel.
7. **No construyas** nada que contradiga las reglas vigentes hasta que respondan.

---

## Idea central (para no malentender)

Justo **no** propone que «solo una persona en toda la unidad pueda crear visitantes».
Propone lo contrario de la decisión 18 (que es muy restrictiva: el familiar **nunca** invita):

1. Hay **quien manda** en la unidad (propietario, o arrendatario si hay arriendo).
2. Esa persona puede **delegar** la facultad «crear visitantes» a uno o varios Familiares que viven ahí.
3. Así **varias personas** pueden invitar (dueño + hijo + mamá, o arrendatario + su familia), sin que
   cualquier familiar invite por defecto.

---

## 1. Quién manda en la unidad («superadministrador» del apto)

| Situación | Quién manda la operación del día a día (Mi unidad, visitantes, familiares) |
|---|---|
| **Sin arriendo vigente** | El **Propietario** |
| **Con arriendo vigente** | El **Arrendatario** (hasta que vence o se finaliza el contrato) |

Hoy la tabla de Mary deja crear visitantes al **Propietario y al Arrendatario a la vez**. Justo propone que,
**mientras haya arrendatario vigente**, el propietario **deje de crear visitantes** (y, en lo posible, de operar el
día a día de esa vivienda) y recupere esa potestad al vencer el arriendo. El propietario sigue siendo dueño (voto,
cartera según reglas, crear/finalizar el arrendatario).

**Choca con / amplía:** filas de Visitante y Familiar en [`roles-de-alice.md`](../recursos/roles-de-alice.md) §1; RN-399
(ambos pueden); alinea con [`docs/23`](../23-propietario-arrendatario-y-vinculos.md) §6.

---

## 2. Facultades al crear un Familiar o acompañante (reabre decisión 18)

Hoy: el familiar **nunca** crea visitantes (Mary, decisión 18; RN-399: solo `visitantes: ver`). Justo cree que eso
**es demasiado restrictivo** para un hogar real.

**Propuesta:** al crear (o editar) un Familiar, quien manda (§1) puede marcar facultades, al menos:

- [ ] **Puede crear visitantes** (sí / no; por defecto **no**)

Quien manda puede darla a **varios** familiares (no a uno solo). Quien no la tenga, solo ve.

**Implica (si se acepta):** permiso por residencia; ajustar decisión 18 / RN-399; alta en ALICE; API.

---

## 3. Historias / ejemplos de Justo (el agente DEBE mostrarlas)

### Caso A — Familia del propietario (sin arriendo)

- **Juan** es propietario del I1-101. Viven con él su hijo **Andrés** y su mamá **Rosa** (Familiares · Residente).
- Hoy (decisión 18): solo Juan (o un arrendatario) puede crear un visitante. Andrés no puede registrar al amigo que
  viene a verlo; Rosa no puede registrar a su hermana. Tienen que pedírselo a Juan.
- Con la propuesta: al crear a Andrés, Juan marca «puede crear visitantes». Igual con Rosa si quiere. **Varios**
  pueden invitar; Juan no pierde el control: él otorgó (o no) la facultad.

### Caso B — «Alguien viene a visitarme» (el dolor que Justo quiere evitar)

- Andrés está en la casa. Un amigo quiere visitarlo. **Hoy**, con la decisión 18, Andrés **no** puede generar el
  pase: tiene que **llamar o buscar a Juan** (el responsable / propietario) para que Juan cree el visitante.
  Si Juan no está, no contesta o está ocupado, el amigo se queda afuera o entra «a escondidas» sin registro.
- Con la propuesta: si Juan le dio a Andrés la facultad, **Andrés mismo** crea el visitante (o el pase QR corto)
  sin molestar al responsable. Si Juan no se la dio, sigue igual que hoy.
- Justo: *no podemos ser tan restrictivos de que una sola persona sea la que genere los pases de entrada del hogar.*

### Caso C — Unidad arrendada

- Juan arrienda el I1-101 a **María** (Arrendatario · solo vivir), del 1-ene al 31-dic.
- Mientras el contrato esté vigente: **María** opera visitantes y familiares de esa unidad; **Juan no** crea
  visitantes ahí (sigue siendo dueño: voto, ver cartera según reglas, finalizar el arriendo).
- María puede crear a su pareja como Familiar y, si quiere, darle «puede crear visitantes».
- El 1-ene siguiente (vencido): se finaliza el arriendo; Juan recupera la operación del día a día.

### Caso D — Empleada / niñera / quien trabaja en el apto (¿perfil aparte?)

Hoy la tabla de Mary (decisión 10) mete a esa gente como **Familiar o acompañante · Residente Recurrente**
(empleada, niñera). Justo **no está convencido** de que baste: un empleado del hogar **no es lo mismo** que:

| Tipo | Qué es en la vida real |
|---|---|
| **Familiar que vive ahí** | Hijo, padres: viven con nosotros (marca Residente) |
| **Familiar / visita temporal** | Alguien de la familia o un huésped por un periodo (temporal / no residente) |
| **Visitante** | Viene un rato o unos días; visita puntual |
| **Empleado del hogar** (propuesta a discutir) | Niñera, limpieza, ayudante: **trabaja** en la unidad; suele ser **recurrente**, con **vigencia** (desde–hasta del contrato o de la temporada) y a menudo **franja de horas** / días en que viene; no «vive con la familia» ni es una visita social |

**Pregunta a Mary y Daniel:** ¿se crea un **perfil aparte** (p. ej. «Empleado» / «Personal del hogar») con esas
características (recurrencia, vigencia, horas), o se confirma que Familiar · Recurrente alcanza y solo cambia el
copy en pantalla?

Si fuera perfil aparte: quien manda lo crea; por defecto **sin** facultad de crear visitantes; entrada a portería con
su propia vigencia/horas (y, si aplica, el pase del §4 / Caso E).

### Caso E — Una sola visita: ¿obligar a bajar la app? (pase tipo concierto)

- **Laura** viene **una sola vez** a almorzar con Rosa en el I1-101. No vive ahí, no va a volver la semana que viene.
- **Hoy (RN-367 / decisión 12):** para entrar, Laura tendría que **descargar ALICE**, registrarse (documento, celular,
  etc.) y mostrar el pase que rota cada 2 minutos. Para una visita de un rato, Justo cree que mucha gente lo va a ver
  como **engorroso** o exagerado: *«¿tengo que instalarme una app solo para entrar una vez?»*
- **Con la propuesta:** Juan (o quien tenga facultad) registra nombre y documento de Laura, genera una **imagen con QR**
  (como el pase de un concierto) y se la manda por WhatsApp. Laura la muestra en portería y entra. **No es usuaria** de
  IDIKY todavía; es solo un pase temporal.
- **Después, si se vuelve recurrente:** si Laura entra muchas veces (Justo sugiere mirar umbrales del estilo **5 o 10
  entradas**), el sistema (o quien manda) puede pedir que **pase a cuenta ALICE** — ahí sí conviene la app, porque ya
  no es «una vez». La app sigue siendo el camino natural cuando el vínculo se estabiliza; Justo no quiere forzarla en
  la **primera** visita puntual.

**Choca de frente con:** RN-367 (*no hay pase sin app*), RN-371 (*no reenviar ni guardar una foto*), Mary decisión 12.

---

## 4. Pase QR sin app — resumen de la regla propuesta (detalle en Caso E)

Quien tenga facultad de invitar (§1–§2) puede crear un **pase temporal sin cuenta**: datos básicos + QR en imagen
compartible. Si la persona acumula muchas entradas, se la invita (o se la obliga) a **bajar ALICE** y quedar como
visitante/usuario verificado. Mientras sea visita única o muy ocasional, no forzar la descarga.

---

## 5. Preguntas concretas para Mary y Daniel

1. ¿Con **arriendo vigente** el Arrendatario es quien opera visitantes/familiares, y el Propietario recupera eso al
   vencer el contrato?
2. ¿Al crear un **Familiar**, quien manda puede otorgarle **«puede crear visitantes»** (por defecto no), y dársela a
   **varios** del hogar — no solo a uno?
3. ¿Para una **visita de una sola vez** (Caso E, Laura) se permite un **pase QR sin app** (tipo concierto), o se mantiene
   «siempre hay que bajar ALICE» (RN-367)?
4. Si se acepta el pase sin app: ¿datos mínimos (nombre + documento), rastro en portería, y a partir de cuántas entradas
   (¿5? ¿10? ¿lo decide el edificio?) se pide ya la cuenta ALICE?
5. **Empleado del hogar** (niñera, limpieza): ¿perfil **aparte** (con vigencia + recurrencia/horas), o se confirma
   Familiar · Residente Recurrente (decisión 10)? (Caso D).

**Mientras no respondan:** no construir facultades por persona, no quitar visitantes al propietario durante el
arriendo, no construir QR sin app, no inventar el perfil «Empleado».
