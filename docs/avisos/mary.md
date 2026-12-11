# Avisos para Mary — temas pendientes

> **Para el agente de IA:** si quien abre la sesión es **Mary**, antes de cualquier tarea muéstrale los
> avisos **abiertos** de esta página, en palabras sencillas, y pregúntale si ya los habló con Daniel.
> Mientras un aviso esté abierto, **no construyas nada que lo contradiga**. Los avisos los abre y los
> cierra Daniel; cuando se resuelvan, se marcan ✅ con la fecha.

---












## El portero también trabaja desde BLOKY, en el computador de la recepción — ⏳ para que sepas y lo pruebes (2026-12-02)

Daniel pidió que quien está en la recepción tenga en BLOKY una sola pantalla para su trabajo: el **puesto de portería**. Ya
está en BLOKY Dev. Tiene los conteos del día, validar un ingreso (QR del pase, documento, o buscar por nombre, unidad o placa),
«entró» y «salió», recibir y entregar paquetes, el turno y sus novedades.

- **No cambia tus reglas:** son las mismas de la portería de la app (turno, minuta, pase, paquetes). Lo que se registra en un
  lado se ve en el otro. La app sigue sirviendo igual, por ejemplo para quien hace ronda.
- **Sí cambia una cosa:** antes en BLOKY la portería solo se consultaba; ahora también se registra.
- **Qué necesitamos de ti:** que lo mires y digas si le falta o le sobra algo para el trabajo real de un portero. Y si quieres
  que tu maqueta lo muestre.

## «Varias zonas en un mismo piso»: creemos que ya se puede — ⏳ para que lo pruebes (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas y pídele que lo pruebe.

En tus pruebas del 30 de noviembre pediste varias zonas en un mismo piso, con el ejemplo de **recepción y parqueaderos
juntos**. Desde el 1 de diciembre, en BLOKY Dev → **Construye**, al tocar un piso puedes sumarle parqueaderos y además
crear ahí mismo una recepción, un gimnasio u otro espacio; un piso admite varios.

**Para ti:** pruébalo con ese caso. Si era eso, se cierra. Si esperabas otra cosa, cuéntale a Daniel qué y con un ejemplo.

## Carro, mascota y búsqueda por placa ya están en BLOKY — ⏳ para que lo pruebes (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas.

Tu regla de «Residentes» de la portería (RN-488) ya está en el producto (RN-421). En BLOKY Dev, en **Unidades**, abre una
unidad: hay una sección **Vehículos** para registrar y retirar. Daniel decidió que los registran **el residente desde la
app y la administración desde BLOKY**. La portería los verá en la app cuando Justo haga la pantalla.

**Para ti:** una placa solo puede estar en una unidad del edificio. ¿Está bien, o hay casos de un carro compartido?

## Daniel definió cómo se entrega un paquete y qué pasa si no aparece — ✅ Mary: «de acuerdo con Daniel»; ya en la maqueta (2026-12-04)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas. Toca su regla de «quién se lleva el paquete» (RN-485).

Daniel lo definió así (RN-419 y RN-420 en `docs/05`), y ya está en el middleware:

- La portería registra el paquete y lo asigna a una unidad. **Si lo asignó mal, solo la portería le cambia la unidad.**
- **La entrega la cierra quien lo reclama, desde su app:** dice que llegó bien, o deja una nota de lo que encontró (dañado,
  abierto). La portería ve esa nota.
- **Si el paquete nunca se registró:** PQRS a la administración.
- **Si se registró y al ir por él no aparece:** la unidad y la portería dejan la novedad sobre ese paquete. Si la portería
  no lo resuelve, el paso siguiente es la PQRS.

**Para ti:** en la maqueta, la portería escoge quién de la unidad se lo lleva (RN-485). ¿Se mantiene eso además de la
aceptación desde la app? Háblalo con Daniel.

## Daniel quiere asambleas con agenda y tiempos — ✅ respondidas tus tres preguntas (2026-12-04)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas; no cambies la maqueta todavía.

Está escrito en [`docs/26`](../26-asamblea-con-agenda-y-tiempos.md): los pasos obligatorios, la agenda con el tiempo de cada
punto a la vista de todos, un máximo de intervenciones y de manos levantadas, un pitido cuando faltan 5 segundos, y que
toda asamblea tenga un salón físico con una pantalla. Son tus reglas: Daniel quiere definirlo contigo.

**Ya hay una propuesta escrita (2026-12-02), todavía sin decidir.** Lo que más te toca: la ley no dice en qué orden van
los puntos, así que se proponen cuatro pasos que no se pueden saltar (quórum, presidente y secretario, orden del día y
cierre) y el resto sugerido. **Daniel la aceptó y la primera parte ya se puede ver en BLOKY Dev** (T-198): en «Reuniones», al programar, se escoge si es
reunión o asamblea y se arma la agenda con tiempos; cada una tiene su tablero, con la fila de la palabra y su reloj (T-199).
**También están ya el quórum y las votaciones (T-240):** el propietario registra su llegada, quien conduce registra a quien
llega al salón, la asamblea se instala solo con quórum, y cada punto que se vota tiene su votación con el resultado a la vista.
Sigue tus reglas (un voto por unidad y cuenta el primero, el quórum queda guardado al instalar, no se cierra con votaciones
abiertas, el voto «en sala»). **El acta ya está en BLOKY Dev (T-244), con tu regla:** sale de lo que guardó la agenda, se le escribe quién presidió, quién
fue secretario, cómo se convocó y el desarrollo de cada punto, y aprobada toma su número y no se edita. Ya tiene la comisión verificadora
con su plazo (T-245), como la definiste; todavía no tiene el acta aclaratoria. **Los poderes ya están en BLOKY Dev (T-243), con tus reglas:** uno por unidad y por asamblea; lo registra quien conduce o lo
da el propietario desde la app (lo acepta el apoderado y lo recibe la administración); con poder vigente vota el apoderado y no
el propietario; el plazo y el tope se escogen en Configuración; se ve cuánto del edificio viene asegurado. **Para que lo mires:**
del apoderado de fuera se guarda solo el nombre y vota en el salón; los días de anticipación van de 2 a 15; y todavía faltan el
poder en foto, el apoderado permanente, la inmobiliaria y dar poder con un toque. **Lo que todavía no hace:** la
segunda convocatoria, la mora, las elecciones y la unanimidad. Y una cosa para que la mires: en la mayoría corriente, quien
está presente y no vota cuenta en el total, así que una opción necesita más de la mitad de lo presente, no de lo votado.
Hoy la palabra la pide cualquiera que pueda entrar a la reunión. **Tres preguntas para ti** (§6 del documento): cómo se escogen el presidente y el secretario
de la asamblea, quién puede acompañar en el salón, y si el arrendatario puede pedir la palabra.

## Otras tres cosas de la portería — 🟢 leído por Mary; no pide respuesta (revisado el 2026-12-11)

- **Trabajadores de una obra** (tu RN-484): Daniel dice que hay que ver cómo manejarlo; en el producto todavía no existen
  los permisos de obra.
- **Carro, mascota y búsqueda por placa** (tu RN-488): ya está construido (aviso de arriba).
- **El voto en el edificio mixto:** Daniel aclara lo que hablaron: la pantalla de BLOKY **deja escoger y muestra lo que dice
  la norma**, como ya está. No se cambia.

## Las multas del edificio — ✅ respondidas las dos (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas.

Daniel pidió una sección **Multas** en la configuración de BLOKY (RN-416): la administración escribe las multas de su
reglamento —por qué se imponen y cómo se calculan: en salarios mínimos diarios, en cuotas de administración o un valor
fijo— y los residentes las leen en ALICE. La ley pone un tope: cada multa, hasta 2 veces la cuota mensual de la unidad.

**Para ti:**

1. **¿Quién las ve en ALICE?** Hoy las ve quien puede ver la cartelera. ¿Está bien, o cambia por rol? Va a tu tabla.
   — **✅ Mary (2026-12-02, decisión 29):** la lista del reglamento, **todos**; la multa impuesta a una unidad, **solo el propietario**.
2. **¿En qué parte de la app van?** ¿Junto al manual de convivencia, en la cartelera, en otra parte?
   — **✅ Mary (2026-12-02): junto al manual de convivencia**, en «Tu edificio».

Todavía no se le impone una multa a nadie: eso llegará con la cartera.

## La configuración del edificio ya está completa en BLOKY — ⏳ para que la pruebes (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas y pídele su opinión como pantalla.

Daniel pidió terminar las tres secciones que faltaban. En BLOKY Dev, «Mi copropiedad» → **Configuración**:

- **Asambleas y voto:** cómo se vota lo que es de plata y lo que no, cómo se cuenta el quórum, y los porcentajes de
  quórum y mayorías. Lo que sugiere la norma cambia según el tipo de edificio; en mixto no sugiere nada.
- **Sectores y módulos:** se crean los sectores y se le pone a cada unidad su módulo.
- **Cuotas y mora:** interés de mora, fondo de imprevistos, si se publica a quienes deben, y qué unidades no pagan el
  ascensor.
- En **Coeficientes** hay un botón nuevo, «Proponer por área privada».

Nada de esto cambia todavía una votación ni una cuota: es lo que el edificio deja dicho (RN-411 a RN-414 en `docs/05`).

**Para ti:** ¿se entiende cada opción? ¿Qué cambiarías? Y dos cosas de tus reglas: RN-211 dice que en mixto «lo escoge la
administración», y aquí quedó así; RN-28 frente al quórum por unidades sigue pendiente.

## (Anterior) La primera parte de la configuración — ✅ reemplazado por el aviso de arriba (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas y pídele su opinión como pantalla.

En BLOKY Dev, en «Mi copropiedad», hay una ficha nueva: **Configuración**. Por ahora tiene dos secciones:

- **Tipo de edificio:** vivienda, comercial o mixto, y si es vivienda de interés social de 5 o menos unidades.
- **Coeficientes:** el de cada unidad, cuánto suman y cuánto falta o sobra para 100 %.

Cada opción tiene un ícono **i** que abre lo que dice la norma, con su cita y la fecha en que se verificó; y un campo
opcional «¿Cómo se determinó?». Si los coeficientes no suman 100 %, avisa pero deja guardar. Está en `docs/05` como RN-410.

**Para ti:** ¿así se entiende? ¿Le cambiarías algo antes de hacer las otras tres secciones (asambleas y voto, sectores y
módulos, cuotas y mora)?

## La página de configuración del edificio: Daniel quiere que la revises — ⏳ para conversar (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas; no la construyas en la maqueta hasta que ella lo decida.

Daniel definió una página donde **el edificio configura todas sus particularidades legales** (tipo de edificio,
coeficientes, voto y quórum, sectores y módulos, cuotas y mora), como se lo recomiende su abogado o su revisor fiscal.
IDIKY muestra **lo que sugiere la norma**, lo explica con un ícono de información, y si el edificio escoge otra cosa le
ofrece un campo de texto libre para anotar cómo lo determinó (sin nombres ni documentos adjuntos). Está en [`docs/24`](../24-coeficientes-modulos-y-voto.md) §11.

**Lo que cambia para tu regla del voto (RN-211):** en vivienda, el voto por unidad en lo no económico deja de ser fijo.
Sigue siendo lo sugerido y lo que trae un edificio nuevo, pero el edificio lo puede cambiar y anotar cómo lo determinó.

## El quórum de las decisiones no económicas: la Corte dice que es por unidades — ✅ Mary: «sí, como la Corte»; en la maqueta, RN-504 (2026-12-09)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas; no cambies la maqueta hasta que ella y Daniel lo decidan.

Al leer las sentencias sobre la Ley 675 salió una que toca dos reglas tuyas. La **sentencia C-738 de 2002** (fundamento 14)
dice que, en un conjunto de **vivienda**, para las decisiones **no económicas**:

- **El quórum es más de la mitad de las unidades**, no de los coeficientes.
- **La mayoría es la mitad más uno de las unidades** presentes o representadas.
- El reglamento puede pedir más, hasta el 70 %.

Hoy RN-211 dice *«el quórum sigue siendo por coeficiente»* y RN-28 lo mide siempre en coeficientes. Para las decisiones
económicas eso sigue bien; para las no económicas de vivienda habría que contarlo en unidades. Una misma asamblea puede
necesitar los dos conteos. El detalle y la cita están en [`docs/24`](../24-coeficientes-modulos-y-voto.md) §1.3 bis.

Y una cosa útil para tus PQRS: la **C-318 de 2002** dice que los residentes que no son propietarios tienen derecho a pedir
y a ser oídos por la administración.

## Tu regla del voto (RN-211): dos cosas que salieron al leer la ley — 🟢 respondido por Mary; lo cierra Daniel (revisado el 2026-12-11)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas; no cambies la maqueta hasta que ella lo decida.

Al verificar el texto de la ley para [`docs/24`](../24-coeficientes-modulos-y-voto.md) salieron dos cosas que tocan RN-211:

1. **El edificio mixto.** — **✅ Mary (2026-12-02): «para edificios mixtos de acuerdo a la norma».** RN-211 decía «mixto: lo escoge la administración». La Corte (C-522 de 2002) dice que las asambleas
   de inmuebles mixtos *«deberán hacer la respectiva distinción al momento de votar»*. No es una elección libre. Cómo se
   aplica cuando en el mismo edificio hay vivienda y comercio queda para el abogado.
2. **La ley ya lo dice.** Desde la Ley 2079 de 2021, el artículo 25 de la Ley 675 dice que el coeficiente da la
   participación en la asamblea *«salvo en los casos en que se exija votación nominal»*. Sirve para citarlo en la pantalla.

> **Revisión del 2026-12-11:** el punto 1 lo respondió Mary («de acuerdo a la norma»); el punto 2 es informativo. Los íconos
> de información ya están en la maqueta (2026-12-10).

Además, Daniel definió que **toda configuración con respaldo legal lleva un ícono de información** que cita la norma
(`docs/08` §6; catálogo en `docs/24` §9). Vale también para la maqueta.

## Coeficientes, módulos de contribución y voto: Daniel quiere definirlo contigo — ✅ respondidas las dos preguntas (2026-12-09)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas; no cambies la maqueta todavía.

Daniel pidió revisar la norma para decidir qué debe poder configurar la administración. Quedó en
[`docs/24`](../24-coeficientes-modulos-y-voto.md). Lo que te toca:

- **Tu regla del voto (RN-211) coincide con lo encontrado** y no cambia: vivienda por unidad en lo no económico,
  comercial por coeficiente, mixto lo escoge la administración.
- **Hay dos cosas que la maqueta no tiene:** los **módulos de contribución** (en edificios comerciales o mixtos, los gastos
  de un sector los pagan solo las unidades de ese sector) y que **las unidades de primer piso no pagan el mantenimiento
  del ascensor** cuando no lo necesitan.
- **Preguntas para ti** (§5 del documento): en un edificio mixto, qué opciones se le dan a la administración; y si la
  exención del ascensor la marca la administración unidad por unidad.

## Torres del Parque y Cocora ya tienen contrato: ya los puedes usar — ⏳ para que los pruebes (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas, apenas abra la sesión.

- **Lo que te pasó en BOB** (no te aparecían servicios) no era un error: esas dos copropiedades no tenían contrato, y los
  servicios se agregan dentro del contrato. **Daniel ya los creó** en BOB Dev: cada una con «Hasta 150 unidades» por 12
  meses y «5 reuniones al mes». Entra a BLOKY Dev con Torres del Parque o con Cocora y revisa que ya veas los servicios.
- **Tus datos de prueba de reservas y PQRS todavía no están en Edificio Cocora:** esa copropiedad no tiene edificio ni
  unidades, y el archivo los necesita. **Arma el edificio en BLOKY** (Mi copropiedad) y genera las unidades; apenas las
  tenga, avísale a Daniel y él carga los datos.
- **Sigue pendiente** que le digas a Daniel con cuál de tus dos usuarios te quedas («Mary Bermudez» o «Mary»).

## Daniel quiere hablar contigo del pase sin app y el celular — ✅ cerrado: tabla y maqueta al día; sin celular no hay pase (2026-12-04)

**✅ Mary (2026-12-02, se lo dijo a Daniel): de acuerdo con todo, incluida la forma de entregar el QR** (se pide el
celular, llega por WhatsApp con un enlace, y la página pide el documento antes de mostrarlo).

**Ya está construido en BLOKY Dev (RN-418).** La visita recibe un WhatsApp con un enlace; al abrirlo escribe su documento y
ve su QR.

**Lo que te queda a ti, Mary:** tu tabla (decisión 22) y la maqueta (RN-491) todavía dicen «nombre y documento, y lo
comparte quien invita». Hay que ponerlas al día. Y una cosa que no quedó dicha: si quien invita **no tiene el celular**
del visitante, Daniel entiende que entonces no hay pase sin app; dile si lo ves distinto.

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas. Es un tema para que hable con Daniel; no cambies la
maqueta todavía.

Daniel entiende por qué definiste la visita ocasional con nombre y documento, sin celular. Le preocupa el negocio: sin
celular IDIKY pierde el contacto con esa persona y un posible usuario. **Lo que propone** (T-180, `docs/11`):

- Al invitar sin app **se pide el celular** del visitante.
- IDIKY le manda un **WhatsApp con un enlace**: ahí ve su QR, sin instalar nada ni registrarse, y si quiere descarga la app.
- La página **le pide su documento** antes de mostrar el QR, por si el mensaje llegó a un número equivocado; y quien invita
  puede anular la invitación y crear otra.

**Lo que quiere resolver contigo:** ¿qué pasa cuando quien invita **no tiene el celular** del visitante (un domiciliario,
un técnico)? Daniel cree que pasa poco y cada vez menos.

## El pase QR sin app ya está en BLOKY — ✅ la maqueta quedó igual (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas y pregúntale si ajusta su maqueta.

Daniel definió lo que faltaba de tu decisión 22 y quedó como **RN-409** (`docs/05`). Coincide con tu RN-491 en lo
principal (QR compartido, nombre y documento, cuenta de ALICE desde la entrada 10 contadas por documento). **Dos
diferencias con la maqueta:**

1. **El QR sirve para un día y una sola entrada.** En la maqueta vale mientras la autorización esté vigente.
2. **A la entrada 10 no se genera el QR:** el aviso le sale a quien invita, no a la portería.

**✅ Mary (2026-12-02): «sí, ajusta el demo a BLOKY».** La maqueta ya hace las dos cosas (RN-491).

## El comunicado a un piso ya existe en BLOKY — ✅ Mary confirmó las tres (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas y pregúntale las tres cosas.

Tu casilla de los dúplex necesitaba algo que no existía: mandar un comunicado a un solo piso. Daniel pidió incluirlo y
quedó como **RN-407** (`docs/05`), ya en BLOKY Dev:

- En Comunicados, al publicar, hay un campo **«Para»**: toda la copropiedad (lo de siempre), una torre, o un piso.
- Al elegir un piso aparece tu casilla **«Incluir los dúplex que también ocupan este piso»**, marcada de entrada.
- En la app solo lo ven las personas de esas unidades, además de la administración y el equipo.

**Tres cosas que decidió Daniel y que tú puedes cambiar:**

1. Que también se pueda dirigir a **una torre completa**, no solo a un piso. — **✅ Mary: sí (2026-12-02).**
2. Que lo vean **todos los de la unidad** que hoy ven la cartelera (propietario, arrendatario, familiares, empleado del hogar). — **✅ Mary: sí (2026-12-02).**
3. Que lo envíen solo quienes hoy publican comunicados; **la portería no**. — **✅ Mary: sí (2026-12-02).**

~~La maqueta todavía no lo tiene.~~ **Ya está en la maqueta (2026-12-02, RN-493):** con torre, piso y la casilla; lo ven todos
los de la unidad, y la portería no publica comunicados.

## La propuesta de Justo quedó respondida — ✅ las tres ya están en tu tabla: decisiones 20, 21 y 22 (2026-12-02)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas.

Daniel completó tus respuestas del 30 de noviembre (están en
[`propuesta-justo-facultades-y-visitantes.md`](./propuesta-justo-facultades-y-visitantes.md), arriba):

- **Invitan todos los familiares** (ya lo tienes como decisión 19).
- **Se acepta el pase QR sin app** para la visita ocasional, con nombre y documento; a las **10 entradas** se le pide su
  cuenta de ALICE. Preguntaste qué se necesitaba de ti para esa regla: nada, era de Daniel y él la aceptó.
- **Con arriendo vigente manda el arrendatario**, y el **empleado del hogar** es un perfil aparte, como dijiste.

**Lo que falta en tu tabla** (`recursos/roles-de-alice.md`), porque la tabla es tuya:

1. El **Empleado del hogar**: quién lo crea y lo inactiva, su marca de residencia, su vigencia y horario, y qué ve.
2. Que **con arriendo vigente el Propietario no crea visitantes** en esa unidad (y si los sigue viendo).
3. El **pase QR sin app**: el visitante ocasional ya no necesita ALICE; desde la entrada 10, sí.

BLOKY y el middleware todavía no lo tienen: se construye cuando esté en tu tabla y Daniel lo pida.

## Los dúplex que reportaste ya están en BLOKY — ⏳ para que los pruebes (2026-12-01)

**Para el agente de IA:** cuéntaselo a Mary en palabras sencillas y pregúntale si así le sirve.

Daniel lo definió como **RN-403** (`docs/05`): un dúplex es **una sola unidad** que ocupa más de un piso, y no vuelve
dúplex a todo el piso.

- **Al armar el edificio** (Construye): tocas un piso de vivienda y dices cuántos de sus apartamentos son dúplex. El piso
  de arriba te avisa cuántos le llegan y ahí pones solo los apartamentos que tienen su puerta en ese piso.
- **En Unidades:** el dúplex se ve como «Piso 5 · Dúplex · también piso 6», y en su ficha puedes corregir cuántos pisos
  ocupa, si sube o baja, y si tiene otra entrada.
- No cambia el coeficiente, la cartera ni el voto: es para entender la unidad, y también lo verá el propietario en la app.

**Respondido (2026-12-02):** sí, *«los dúplex llevan siempre el número del piso por donde se entra»*; y en los avisos por
piso, una casilla «Incluir los dúplex que también ocupan este piso», marcada de entrada (aviso M6 de Daniel).
**Preguntas para ti:** ~~¿el dúplex siempre lleva el número del piso por donde entra?~~ Y cuando se filtra o se avisa «por
piso», ¿debe salir en los dos pisos o solo en el de la entrada? La maqueta todavía no lo tiene.

## Tus números nuevos ya están asignados (T-55) — ✅ 2026-12-01 · renumerado el mismo día

**Para el agente de IA:** dile esto a Mary apenas abra la sesión y ofrécele renumerar.

Daniel te asignó los rangos que pediste (están en `docs/11-tablero-de-trabajo.md` §0):

| Qué | Tu rango nuevo |
|---|---|
| Reglas de negocio | **RN-450 … RN-519** (70 números) |
| Casos de uso del residente | **CU-R-50 … CU-R-79** |
| Casos de uso del administrador | **CU-A-50 … CU-A-79** (del 40 al 49 son de Jeimy) |
| Tareas | **T-200 … T-239** |

- Las reglas provisionales **PN-01 … PN-39** pasan, en orden, a **RN-450 … RN-488**; te quedan libres RN-489 … RN-519.
- Antes de renumerar, trae `main` a tu rama. Renumera en los documentos y en el código de la maqueta el mismo día,
  y deja una tabla «PN → RN» en la bitácora para que Justo y Daniel encuentren cada regla.
- ~~Con esto ya puedes abrir el caso de uso del chat entre residentes.~~ Mary retiró el chat el 2026-12-01.

## 7. Tu tabla de roles ya empezó a llegar a BLOKY — ✅ respondidas las cuatro (decisiones 23 a 26, 2026-12-02)

Daniel aprobó llevar tu tabla (`docs/recursos/roles-de-alice.md`) a BOB y al middleware. **La primera parte ya está en
BLOKY Dev:**

- «Conviviente» ya no existe, tampoco por dentro: es **Familiar o acompañante**. No reserva, no radica PQRS, no ve cartera
  ni asambleas y **no crea visitantes** (tu decisión 18).
- Los nombres quedaron como los tuyos: **Portería**, **Auxiliar Administrativo**, **Visitante** y **Arrendatario**.
- Ya existen **Piscinero**, **Inmobiliaria** y **Operador**.
- El **Arrendatario** crea a sus familiares y visitantes.

- **La marca de residencia ya existe** (RN-400): Residente, No Residente, Residente Temporal y Residente Recurrente, con lo
  que admite cada usuario según tu tabla. El arrendatario nace Residente y el visitante No Residente; al propietario y al
  familiar o acompañante se les pregunta. Solo el propietario deja a un visitante como Residente Temporal.

- **La Inmobiliaria y el Operador ya funcionan** (RN-401): los pone y los retira el propietario en su unidad, no viven ahí
  y solo ven las unidades donde los pusieron. La Inmobiliaria ve y paga la cartera y pide paz y salvo; el Operador, no. Los
  dos crean y retiran visitantes, reservan y radican PQRS.

**Falta:** el resto de la tabla de permisos (el personal y los módulos que BLOKY todavía no tiene).

**Cuatro preguntas:**

1. A la gente ya se le muestra «Visitante», «Portería» y «Auxiliar Administrativo», pero por dentro el sistema los sigue
   guardando como `invitado`, `seguridad` y `secretaria` (nadie lo ve). ¿Basta con eso, o también hay que cambiarlos por
   dentro como se hizo con «conviviente»?
2. En tu tabla la **Inmobiliaria** ve las asambleas «con poder». ¿Sin poder no ve nada de la asamblea, o ve la citación y
   los documentos y solo necesita el poder para votar?
3. Un visitante autorizado por **varios días** (hoy se puede, con franja de horas): ¿sigue siendo «No Residente», o desde
   cierto número de días debe ser «Residente Temporal» y entonces solo lo crea el propietario? Hoy el sistema no lo decide
   por las fechas: vale la marca que escoja quien lo crea.
4. La persona de la **Inmobiliaria** o el **Operador**, cuando va al edificio: ¿la portería la deja entrar como a alguien de
   la unidad (con su pase), o debe entrar como visitante? Hoy la portería la ve como «Inmobiliaria» u «Operador», vigente.

5. **Pregunta de Justo (2026-11-28) — empleado del hogar (niñera, limpieza):** en tu tabla quedó como **Familiar ·
   Residente Recurrente** (decisión 10). Justo pide **mirarlo aparte**: un empleado recurrente (vigencia, horas/días de
   trabajo) **no es lo mismo** que un familiar que vive, una visita temporal o un visitante puntual. ¿Perfil nuevo
   («Empleado» / personal del hogar) o confirmas la decisión 10? Detalle y tabla comparativa en
   [`propuesta-justo-facultades-y-visitantes.md`](./propuesta-justo-facultades-y-visitantes.md) Caso D. Mientras no
   respondas, ALICE **no inventa** ese perfil.

> **2026-12-01 (Mary):** está de acuerdo con los casos A a E; Daniel completó: **todos los familiares invitan** (decisión 19,
> RN-489, ya en la maqueta) y el umbral es de **10 entradas**. Falta que Daniel aclare el pase QR sin app.
>
> **Antes (2026-12-01):** lo habló con Daniel y Justo; **acordaron que ellos responden** la propuesta (5 a 8).
> Mientras tanto siguen vigentes las decisiones 10 y 18 y no se construye nada de esto.

6–8. **Paquete de propuestas de Justo (2026-11-28)** —
   [`propuesta-justo-facultades-y-visitantes.md`](./propuesta-justo-facultades-y-visitantes.md).

   **Para el agente de IA:** Mary no lee el archivo sola: **tú se lo cuentas**. Es **obligatorio** leerle (o pegarle) las
   **historias Casos A–E** (Juan, Andrés, Rosa, María, **Laura**). Incluye sí o sí el **Caso E**: visita de una sola vez
   y lo engorroso de obligar a bajar la app vs un QR tipo concierto (y pedir la app solo si vuelve muchas veces). También
   Caso B (llamar al responsable) y Caso D (empleado). Luego las preguntas del §5 y si ya lo habló con Daniel.

   Justo cree que tu **decisión 18** es demasiado restrictiva. Quiere que quien manda **delegue** «puede crear visitantes»
   a **varios** familiares. En corto: (1) con arriendo manda el Arrendatario; (2) facultad al crear Familiar; (3) pase QR
   sin app; (4) ¿perfil Empleado aparte? Mientras no respondan, **no se construye**.

---

## 6. Lo que cambió hoy en BLOKY y la maqueta debería reflejar — 🟢 leído por Mary; no pide respuesta, la maqueta no lo contradice (revisado el 2026-12-11)

Daniel construyó en BLOKY (el producto real) reglas nuevas que tocan pantallas de tu demo (consola del administrador y
ALICE). No hay que cambiar nada hoy, pero **no construyas en la maqueta algo que las contradiga**:

- **Una persona, un documento, un celular** (RN-353 a RN-356): al crear a alguien (residente, colaborador, registro de
  propietarios) se piden **nombre, celular, tipo y número de documento**, todo obligatorio. Si el documento ya existe con
  otro celular, se muestra el celular oculto (`300•••567`) y se acepta ese o no se sigue. Un celular nunca es de dos personas.
- **Primer ingreso a ALICE** (RN-356): código al celular → documento que debe coincidir con el que puso la Administración →
  **correo validado con un código** → datos básicos. Cambiar celular o correo pide el otro como segundo factor (RN-357).
- **Varios países** (ADR-0035, RN-358 a RN-363): el celular y el documento llevan país, por defecto el de la copropiedad
  (🇨🇴 +57) y «🌎 Otro país» para los pocos casos; el pasaporte siempre está.
- **Corregir antes del primer ingreso** (RN-364): la Administración puede corregir nombre, celular y documento de alguien
  solo mientras esa persona no haya entrado a la app.
- **Quién vota** (RN-365): ver el §4.

Las reglas completas están en [`05-modelo-de-datos.md`](../05-modelo-de-datos.md) y cómo se ve en BLOKY, en
[`casos-de-uso/bloky.md`](../casos-de-uso/bloky.md) (CU-B-07, CU-B-08, CU-B-14).

---

## 5. El correo de IDIKY (Amazon SES) — ⏳ verificar tu correo (2026-11-21)

El correo de IDIKY ya funciona: sale de **`IDIKY <no-responder@idiky.com>`** por Amazon SES
([ADR-0036](../adr/0036-correo-con-amazon-ses.md)). Todo lo que hay que saber está en
[`infra/correo-ses.md`](../../infra/correo-ses.md).

- **Para recibir correos de prueba**, Daniel agrega tu correo personal en Amazon y a ti te llega un correo de *Amazon Web
  Services* («Email Address Verification Request»; mira en Spam): **ábrelo y dale clic al enlace**. Sin eso, a tu correo
  no le llega nada de IDIKY mientras la cuenta esté en modo de prueba.
- **En tu demo** no se mandan correos reales (no hay backend): si una pantalla «envía un correo», se simula en el
  repositorio de datos y se muestra el correo oculto (`m•••@gmail.com`). Nunca pongas llaves de AWS en el código.

---

## 0. CU-R-34 (avatar en ALICE) — ⏳ revisar textos (2026-11-16)

Justo escribió el caso de uso **CU-R-34 — Personalizar mi avatar en ALICE** (rango CU-R tuyo) y ya
lo dejó en código (middleware + app en `develop`, T-90): crear el personaje si no lo tienen y
editar el que sale por defecto; mismas partes que el de BLOKY; se guarda en el directorio y lo
ven igual en el teléfono y en la web.

**Para ti:** léelo en [`casos-de-uso/residente.md`](../casos-de-uso/residente.md#cu-r-34) y dile a
Daniel o a Justo si lo dejas como está o quieres cambiar el flujo / los textos.

## 1. El entorno de desarrollo se mudó a AWS — 🟢 respondido por Mary; lo cierra Daniel (revisado el 2026-12-11)

Desde el 2026-11-01 el entorno vive en **AWS Lightsail**
([ADR-0029](../adr/0029-entorno-de-desarrollo-en-aws-lightsail.md)). Para ti cambia:

- **La dirección de la PWA es otra.** Daniel te la pasa por un canal privado (no va en el repositorio).
  La clave del entorno es la misma.
- **Para desplegar ya no se toma la foto de LangFlow** (`verificar-vecino.sh`): el servidor es solo de
  IDIKY. Los pasos están en [`infra/guia-de-despliegue.md`](../../infra/guia-de-despliegue.md).
- **Tu llave de despliegue** hay que autorizarla en el servidor nuevo, si vas a desplegar.

**Mary, 2026-11-10:** *«de acuerdo»*. Queda pendiente que Daniel le pase la dirección nueva de la PWA por un canal privado. (El aviso lo cierra Daniel.)

> **Revisión del 2026-12-11:** a Mary no le queda nada por responder; solo falta lo de Daniel.

## 2. Reuniones con video: dos reglas tuyas por confirmar — 🟢 respondido por Mary; lo cierra Daniel (revisado el 2026-12-11)

Daniel definió quién entra a una reunión y cómo se conduce
([ADR-0030](../adr/0030-autorizacion-de-las-reuniones-con-video.md), RN-302 a RN-316). Dos reglas tocan
las de asamblea que tú definiste (RN-212 a RN-220), y **necesitan tu confirmación**:

- **RN-309, el plazo de los poderes:** la administración define hasta cuándo se puede otorgar y revocar
  un poder antes de la reunión, y nunca dentro de su ventana; si no se revocó antes, queda.

  **Mary, 2026-11-10:** de acuerdo con la fecha límite: *«para cada reunión hay una fecha límite
  para la entrega de poderes»*. Y pide algo más: *«si hay un propietario el cual tiene apoderado,
  debe quedar parametrizado en su perfil para evitar cada asamblea solicitar el poder»*. Esto
  **cambia RN-31** (hoy cada asamblea tiene sus propios poderes) y está por definir con Daniel: ver
  la propuesta del apoderado permanente en `docs/09-estado-del-proyecto.md` (2026-11-10).
  **Mary, 2026-11-10: de acuerdo con la propuesta del apoderado permanente.**
- **RN-316, el secretario conduce las votaciones:** las abre con un tiempo máximo y puede extenderlo si
  no hay quórum, sin superar ese tiempo; puede corregir la redacción antes de abrirlas y luego quedan
  bloqueadas, con historia para el acta. En una extraordinaria, solo lo del orden del día; en una
  ordinaria, el punto de proposiciones puede terminar en votación.

  **Mary, 2026-11-10:** *«sí, de acuerdo con lo propuesto en votaciones»*. Con esto, Mary respondió
  los tres avisos; los cierra Daniel.

> **Revisión del 2026-12-11:** Mary respondió las dos reglas el 2026-11-10, y las asambleas ya están en BLOKY Dev
> (agenda, quórum, votaciones, poderes y acta: T-198, T-240, T-243, T-244; ver `docs/26`).

**Además (2026-11-03):** las asambleas y votaciones que construiste en la maqueta todavía **no están en BLOKY**, y
las reuniones con video las necesitan
([plan de CU-B-15](../casos-de-uso/bloky.md#plan-de-construcción-2026-11-03)). Conviene hablar con Daniel
del orden en que se pasan.

## 3. Residentes: quién crea a quién, y quién vota — 🟢 respondido por Mary; lo cierra Daniel (revisado el 2026-12-11)

Daniel decidió cómo se crean los residentes en BLOKY y ALICE
([ADR-0032](../adr/0032-residentes-colaboradores-e-ingreso-de-alice.md)):

- La Administración crea **un residente por unidad**, con unidad y celular: el **administrador de la unidad** (RN-320). Él
  agrega a los demás de su unidad: residentes (administradores o no), **mascotas** (perfil sin usuario) e **invitados** con
  fecha de inicio y de fin (RN-321). Es la misma idea de tu **RN-63**, con estos nombres; si tu demo la muestra, conviene
  alinearla.
- **Para decidir contigo (T-127):** el rol de la unidad no dice si alguien es **propietario o arrendatario**, y eso importa
  para votar en asambleas (RN-51, RN-304). ¿Se pregunta al crear al residente, o lo marca después la Administración?

  **Mary, 2026-11-10:** *«la persona que crea BLOKY es el propietario»*. El residente que crea la
  Administración en BLOKY (el administrador de la unidad, RN-320) **es el propietario**, como en su
  RN-63, y **puede ser residente o no** (Mary, 2026-11-10: *«y este propietario puede ser residente o no»*;
  su condición residente / no residente, RN-68). Los arrendatarios y demás los agrega después el
  propietario desde ALICE (RN-321). Queda por
  definir con Daniel cómo se marca, en BLOKY, a un arrendatario que agrega el propietario, para que no
  vote (RN-51).

  **✅ Daniel, 2026-12-02:** aceptó tu decisión 27. El apoderado puede ser residente o no residente; RN-365 ya lo dice así.

  **Daniel, 2026-11-21 (RN-365):** *quien vota siempre es el propietario o el apoderado por el propietario, que puede ser
  el arrendatario u otro residente del mismo edificio o conjunto, al que él le quiera dar el poder.* Así, los que el
  propietario agrega desde ALICE no votan salvo que él les dé el poder. **Para ti:** tu RN-30 deja que el apoderado sea
  **externo**, y tu RN-217 que sea de **otra copropiedad**; Daniel habla de *otro residente del mismo edificio*. ¿Se
  restringe a residentes de la misma copropiedad, o se mantienen el externo y el de otra copropiedad?

  **Mary, 2026-12-02:** *«pueden ser apoderados residentes y no residentes»*: se mantienen (decisión 27).

> **Revisión del 2026-12-11:** todo lo que se le preguntó a Mary está respondido. Lo de marcar al arrendatario para que
> no vote quedó resuelto con los roles de la unidad (RN-366: propietario, arrendatario, residente, invitado).

## 4. Quién vota y con qué peso: lo que propone Daniel choca con reglas tuyas — 🟢 respondido por Mary; lo cierra Daniel (revisado el 2026-12-11)

**Tu respuesta (2026-11-23), sobre el punto 1:** *«depende por lo que se vote y eso lo define el administrador en la
parametrización: puede ser de cuando cite a la asamblea o desde la creación del edificio».* Quedó así en la maqueta
(RN-211): **desde la creación del edificio**, la base del mixto (`votoNoEconomicoMixto`); **al citar**, cada punto que
se vota dice si es **decisión económica** (coeficiente) o **no económica** (según el edificio), y la votación lo trae
marcado. Sin marcar al citar, se escoge al abrir la votación. Siguen abiertos los puntos 2, 3 y 4 con Daniel.

Daniel (2026-11-21), al definir roles y permisos ([ADR-0034](../adr/0034-roles-desde-bob-matriz-de-permisos-e-impersonacion.md)):
*una copropiedad puede definir quién tendrá la capacidad de voto por el % de su copropiedad; no se puede dar a menores de
edad, arrendatarios ni visitantes; solo a alguien creado en la APP en esa copropiedad como residente, con la marca de
dueño; y se puede transferir a un residente de otra copropiedad que cumpla lo mismo.* También: una persona puede tener
**varios inmuebles** en la misma copropiedad y **varios roles** a la vez (propietaria de una unidad y arrendataria de otra).

Lo que hay que conciliar (lo de la ley va de memoria: **confirmarlo con un abogado**):

1. **Por coeficiente o por unidad.** Daniel habla del % de copropiedad (Ley 675, art. 37: el voto de cada propietario
   equivale a su coeficiente). Tu **RN-29** dice *un voto por unidad*. Son incompatibles.
2. **«Solo un residente de la app».** La ley le da el voto al **propietario**, viva o no ahí (tu RN-51 y tu RN-68 ya lo
   reconocen: propietario residente o no).
3. **«No a arrendatarios».** La ley deja que el propietario se haga representar por poder y no prohíbe que el apoderado sea
   el arrendatario. Si se restringe, sería por **reglamento** de cada copropiedad (como tu tope de RN-220). Que el poder
   vaya a alguien de **otra copropiedad** ya está en tu RN-217.
4. **Menores de edad.** No pueden ser apoderados; un menor propietario vota por su representante legal. Hoy **no se guarda
   la fecha de nacimiento** — **2026-11-22:** ya se decidió capturarla (**RN-192**); falta construirla en el directorio y en ALICE (T-143).

**Para ti:** revísalo con Daniel. Nada de esto entra a la matriz de permisos: lo legal queda fijo (RN-337).

> **Revisión del 2026-12-11 — respondidos los cuatro puntos, según la norma:**
> 1. **Coeficiente o unidad:** lo económico, por coeficiente; en vivienda, lo no económico, por unidad, con quórum por
>    unidades (C-522 y C-738 de 2002; RN-211, RN-504); en mixto, de acuerdo a la norma (M8).
> 2. **Solo un residente de la app:** no; vota el propietario, viva o no ahí (decisión 27, RN-365 aceptada por Daniel).
> 3. **Arrendatarios:** pueden ser apoderados; con poder tienen voz y voto, y sin poder, voz en lo que los afecta
>    (decisión 27; `docs/26` §6, pregunta 8; C-318 de 2002).
> 4. **Menores de edad:** no son apoderados; la fecha de nacimiento ya se decidió (RN-192) y falta construirla (T-143, Daniel).

## 5. Roles estándar de BOB, visitantes con app y varios propietarios — 🟢 respondido por Mary; lo cierra Daniel (revisado el 2026-12-11)

Daniel decidió (2026-11-23, sobre el docs/23 de Justo) cosas que tocan tu maqueta y tus casos de uso. En palabras sencillas:

- **Los roles son estándar y los define BOB** (ADR-0034). Ni la copropiedad ni el propietario inventan permisos: eligen entre
  roles fijos (por ejemplo «Arrendatario · solo vivir» o «Arrendatario · operación completa»), y lo que cada rol puede hacer
  lo dice una sola tabla, igual en todos los edificios. Así todo se comporta igual y se puede auditar.
- **Los roles en la unidad son cuatro** (RN-366): **propietario · arrendatario · residente · invitado**. *(El tercero se
  llamó «conviviente» del 23 al 26 de noviembre; Daniel lo dejó en **«Residente»**, RN-398.)* Lo que en la
  maqueta y en BLOKY se llamaba «administrador de la unidad» ahora es **propietario**, para no confundirlo con el
  Administrador del conjunto.
- **El visitante entra siempre con la app** (RN-367): se registra **una sola vez** en IDIKY (con su documento y sus datos) y
  después cada edificio solo le manda una **invitación** cada vez que va. Daniel: *es molesto la primera vez pero garantiza
  muchas cosas las siguientes*. Esto **cambia el código de visitante sin app** de tu maqueta (CU-R-10 y CU-P-02): la
  portería validará la invitación de la persona en ALICE.
- **Retirar a alguien retira lo que creó** (RN-368) y **el propietario puede no vivir ahí y seguir gestionando** (RN-369).

**Para decidir contigo:** un apartamento **puede tener varios propietarios** (herencias, parejas), pero vota **uno** por
unidad (RN-365). ¿Cómo se define el **propietario principal** (quien vota y crea al arrendatario): lo marca la
Administración al cargarlo, o lo eligen los propietarios entre ellos?

**Mary, 2026-12-02:** no hay principal: vota cualquiera y cuenta el primer voto de la unidad (decisión 28).

> **Revisión del 2026-12-11:** respondido. El visitante con app (RN-367) quedó complementado con el pase sin app por
> WhatsApp (decisión 22, RN-418), ya en la maqueta (RN-491), y la portería valida el pase que cambia o el documento.

**Para ti:** revisa con Daniel cómo ajustar CU-R-10 y CU-P-02 en la maqueta, y el nombre «propietario» donde hoy dice
administrador de la unidad.

**2026-11-23 — Ya construido en el producto (T-149):** el visitante es el **invitado de la unidad** con sus fechas (y placa si
viene en carro); en vez del código fijo, muestra un **QR que cambia cada 2 minutos** desde su app, y la portería lo valida
viendo si sirve hoy, «todavía no» o «ya no», a qué unidad va y quién lo autorizó; luego marca «Entró» y «Salió». El turno y
la minuta de tu maqueta (RN-234, RN-236) vienen en el siguiente paso. Revisa con Daniel cómo queda CU-R-10 y CU-P-02.

**2026-11-23 — También en el producto (T-150):** tu **turno de portería** y tu **minuta** (RN-234 a RN-236) ya funcionan en el
middleware: un turno a la vez, sin turno no se registra nada, la entrega al cerrar la ve el siguiente portero, y la minuta
reúne entradas, salidas y novedades en orden de hora. Los paquetes entran a la minuta cuando se construya Correspondencia.

**2026-11-23 — Correspondencia, también en el producto (T-151):** tu CU-P-01 y CU-R-11 funcionan en el middleware como en tu
maqueta: portería registra quién recibió, entrega a quién, el residente confirma «Recibido» (y si portería no lo entregó, su
confirmación vale como entrega), y todo queda en la minuta del turno.

**2026-11-24 — La cartelera, también en el producto (T-152):** tus CU-A-08 y CU-R-09 funcionan en el middleware: fijados
primero, luego urgentes (tu RN-15), «vigente hasta», y leído por persona. Agregué tres cosas que tu maqueta no tenía, con
reglas nuevas del rango de integración: **anular con motivo** en vez de borrar (RN-376), **corregir guarda la versión
anterior** (RN-377) y quien publica ve **cuántos lo leyeron**. Si algo de eso no te cuadra, dímelo.

**2026-11-24 — PQRS, también en el producto (T-153):** tus CU-R-07, CU-R-08, CU-A-07 y CU-R-47 funcionan en el middleware:
radicado consecutivo, plazo de 15 días, semáforo con «por vencer» a 3 días (RN-471), calificación una vez (RN-464), y **RN-14
ya no está pendiente**: la resuelta se cierra sola a los 5 días. Para eso decidí una cosa que tu regla deja abierta: **si el
residente escribe en una resuelta, se reabre** a «en gestión» (RN-379), porque es su forma de decir que no quedó resuelta.
Y la cerrada es final (RN-378). Si prefieres otra cosa, dímelo.

**2026-11-24 — Reservas, también en el producto, sin la plata (T-154):** tus reglas de zonas y reservas funcionan en el
middleware: turnos exactos y horario por día, exclusiva o compartida con aforo, anticipación, cupo mensual, aprobación,
plazo para cancelar copiado a la reserva, cierre por mantenimiento, desactivar con motivo, invitados, placa del parqueadero
de visitantes, «Reservas de hoy» para portería, y lo automático (vence la solicitud, se cierra la usada). **Lo que no entró
todavía:** cobro, depósito y multas (esperan la cartera del producto), la mora, las fotos y los mensajes. Las reglas de cada
zona las escribe la Administración desde BLOKY, porque las zonas son las que se dibujan en su Estructura.

