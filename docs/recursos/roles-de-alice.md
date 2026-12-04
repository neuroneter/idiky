# Roles de ALICE — la tabla que manda (Mary, 2026-11-26)

> **Para desarrolladores y agentes de IA: esta tabla es obligatoria.** Define los usuarios de las
> aplicaciones de IDIKY, quién crea a cada uno y quién lo inactiva. ALICE, BLOKY, BOB y el
> middleware **se rigen por ella**. **Si necesitas un rol, una marca o un permiso distinto, o si
> algo de tu código o de otra regla la contradice, no lo cambies: pregúntale a Mary**, que es la
> dueña de esta tabla. Mientras no responda, se construye lo que dice la tabla.
>
> **La fuente original** es el Excel [`roles-de-alice.xlsx`](./roles-de-alice.xlsx) (hoja
> «Usuarios»). Esta página lo transcribe tal cual para que se pueda buscar y leer en el repositorio.
> Si los dos no coinciden, manda el Excel; avísale a Mary para corregir la transcripción.

## 1. Los usuarios

| Usuario | Marca de residencia | Quién lo crea | Quién lo inactiva |
|---|---|---|---|
| **Administrador Idiky** | No aplica | El **primero** se crea al instalar el sistema (es el dueño); los demás, **otro Administrador Idiky** | **Otro Administrador Idiky**, nunca él mismo; **siempre queda al menos uno activo** |
| **Administrador Copropiedad** | No aplica | Administrador Idiky | Administrador Idiky |
| **Delegado** | No aplica | Administrador Idiky | Administrador Idiky, **solo por solicitud directa** a `operaciones@idiky.com`, con el soporte |
| **Presidente del consejo** | No aplica | Lo elige el consejo entre sus miembros; lo registra el **Administrador Copropiedad** con el acta del consejo | El Administrador Copropiedad con el acta; termina solo con una nueva elección |
| **Consejero** | No aplica | Lo elige la **asamblea**: queda registrado al cerrar la votación de la elección (RN-477) | Termina solo con la nueva elección; si renuncia, lo registra el Administrador Copropiedad con el acta |
| **Portería** | No aplica | Administrador Copropiedad | Administrador Copropiedad |
| **Auxiliar Administrativo** | No aplica | Administrador Copropiedad | Administrador Copropiedad |
| **Contador** | No aplica | Administrador Copropiedad | Administrador Copropiedad |
| **Revisor Fiscal** | No aplica | Administrador Copropiedad | Administrador Copropiedad |
| **Piscinero** | No aplica | Administrador Copropiedad | Administrador Copropiedad |
| **Aseo** | No aplica | Administrador Copropiedad | Administrador Copropiedad |
| **Mantenimiento** | No aplica | Administrador Copropiedad | Administrador Copropiedad |
| **Propietario** | Residente · No Residente ✅ | El Administrador Copropiedad crea **un** propietario; si hay más propietarios, **los crea ese primer propietario** | Igual: el Administrador Copropiedad al primero; los demás, el propietario que creó el Administrador |
| **Arrendatario** | Residente · Residente Temporal ✅ | Propietario | Propietario |
| **Inmobiliaria** | No aplica (no vive en la unidad); **solo ve las unidades que le asignan** | Propietario | Propietario |
| **Operador** | No aplica (no vive en la unidad); **solo ve las unidades que le asignan** | Propietario | Propietario |
| **Visitante** | Residente Temporal · No Residente (de un día) ✅ | Propietario y arrendatario, y **el familiar o acompañante mayor de edad, solo de un día** (decisión 19). **La visita ocasional entra con un QR sin app; desde la entrada 10 se le pide ALICE** (decisión 22). **Con arriendo vigente, solo el arrendatario y su familia**: el propietario no crea ni ve visitantes en esa unidad (decisión 21). **Solo el propietario** puede crear un visitante con marca de **Residente Temporal** | Quien lo creó; si lo creó un familiar, también el propietario o el arrendatario |
| **Familiar o acompañante** | Residente · Residente Temporal · No Residente ✅ (va de visita) · **Residente Recurrente** ✅ (viene ciertos días: empleada, niñera) | **Propietario o arrendatario** | **Quien lo creó, o el perfil superior a quien lo creó** |
| **Empleado del hogar** (niñera, aseo, interno) | **Residente Recurrente** ✅ | **Propietario o arrendatario** (decisión 20). Fechas opcionales; días y horario los fija quien lo crea | **Quien lo creó o el perfil superior** (si lo creó el arrendatario, también el propietario) |

## 2. Cómo se lee

- **Usuario** es el papel de la persona en la aplicación. **La marca de residencia** es aparte: dice
  si esa persona vive en la unidad (**Residente**), si vive por un tiempo (**Residente
  Temporal**), si no vive ahí (**No Residente**) o, solo para el familiar o acompañante, si
  viene con frecuencia (**Residente Recurrente**). Un propietario, por ejemplo, puede ser residente o
  no residente.
- **El Delegado** (2026-11-26) es el otro perfil raíz de la copropiedad, junto al Administrador
  Copropiedad, y no es la misma persona que él. Con consejo de administración, es su presidente; sin
  consejo, lo nombra la asamblea. Lo crea y lo cambia IDIKY desde BOB
  ([`docs/13`](../13-bob-copropiedades-y-contratos.md) §3).
- **Los usuarios de la administración** (Portería, Auxiliar Administrativo, Contador, Revisor Fiscal,
  Piscinero) **los crea y los inactiva el Administrador Copropiedad**, y no llevan marca de
  residencia.
- **Nadie se borra: se inactiva**, siempre con quién y cuándo (regla del proyecto).

## 2 bis. Decisiones de Mary sobre la tabla

| # | Fecha | Decisión |
|---|---|---|
| 1 | 2026-11-26 | Se incluye al **Delegado** (§1): lo crea el Administrador Idiky y lo inactiva el Administrador Idiky solo por solicitud directa a `operaciones@idiky.com`, con el soporte. **Confirmado por Mary** (*«lo definido para el delegado está okey»*). |
| 2 | 2026-11-26 | **«Conviviente» no existe** en la legislación ni en la terminología colombiana de propiedad horizontal: *«Conviviente no existe en la legislación o en la terminología colombiana»*. **No se usa** en pantallas, mensajes, documentos ni en el código nuevo. Quien vive en la unidad sin ser propietario ni arrendatario es **Familiar o acompañante** (o Visitante), con su **marca de residencia**. |
| 3 | 2026-11-26 | **Al familiar o acompañante lo inactiva quien lo creó o el perfil superior a ese** (*«lo inactiva el que lo creó o el perfil superior a este»*). Por ejemplo, si lo creó el arrendatario, lo inactiva el arrendatario o el propietario. **Esta lectura la confirmó Mary** (*«sí, está bien»*). |
| 6 | 2026-11-26 | **Consolidación con el catálogo de BOB y BLOKY** (§4 ter): queda **Portería** (no «Seguridad»); queda **Auxiliar Administrativo** (no «Secretaría»); se **crea Piscinero**; se **agregan Aseo, Mantenimiento, Presidente del consejo y Consejero**; queda **Arrendatario**, que es el de BLOKY «Arrendatario · solo vivir»; se incluye **Inmobiliaria y operador**, que **reemplaza** a «Arrendatario · operación completa»; queda **Familiar o acompañante** y se **elimina «conviviente»**; queda **Visitante** (no «Invitado»); se **agrega la marca de residencia** como dato. |
| 7 | 2026-11-26 | **Quién crea e inactiva a los cinco nuevos**: Presidente del consejo, lo elige el consejo y lo registra el Administrador Copropiedad con el acta; Consejero, lo elige la asamblea (queda al cerrar la votación); Aseo y Mantenimiento, el Administrador Copropiedad; Inmobiliaria y operador, el Propietario (no vive en la unidad). Propuesta aceptada por Mary (*«sí, déjalo así»*). |
| 8 | 2026-11-26 | **Inmobiliaria y Operador son dos roles distintos**, y cada uno **solo ve lo de las unidades que le asignan** (*«son dos roles diferentes y solo ven lo de las unidades asignadas»*). Los dos los crea e inactiva el Propietario (decisión 7). |
| 9 | 2026-11-26 | **Marcas de residencia: valen las reglas de octubre** (*«tienes razón para la 1, 2 y 3, actualizar la tabla; confirmo lo mencionado en octubre»*): el **propietario** es Residente o No Residente (no hay propietario temporal); el **arrendatario** es Residente o Residente Temporal (arrienda para vivir ahí); el **visitante** es de un día (No Residente) o Residente Temporal, nunca Residente. |
| 10 | 2026-11-26 | **El visitante frecuente se reemplaza por el familiar o acompañante** (*«visitante frecuente se reemplaza por familiar o acompañante»*): quien viene ciertos días (empleada, niñera) es **familiar o acompañante con marca Residente Recurrente**; escoge los días, entra con código esos días y no necesita la app. |
| 11 | 2026-11-26 | **El familiar o acompañante puede ser No Residente** (*«el familiar puede ir solo de visita, por esta razón puede ser no residente»*): es de la familia, no vive en la unidad y va de visita. |
| 12 | 2026-11-27 | **Con BLOKY, el visitante entra con su ALICE** (*«del 1 al 3 toma lo de BLOKY»*; RN-367): le llega la invitación al celular, entra a su app y en portería muestra su **pase**, un QR que **cambia cada dos minutos** (RN-371). Quien lo invita ya no comparte un código. |
| 13 | 2026-11-27 | **Al visitante y al residente recurrente se les autoriza por días y, si se quiere, por una franja de horas** (RN-392), **sin días de la semana**. Cambia lo de «escoge los días» de la decisión 10. |
| 14 | 2026-11-27 | **Para crear a cualquier persona se pide siempre nombre, celular, tipo y número de documento**, como en BLOKY (*«5 y 6 como lo tiene BLOKY»*). Solo el menor de edad puede ir sin celular. El celular se registra con su **país**, Colombia por defecto (RN-483). |
| 15 | 2026-11-27 | **Mantenimiento ve toda la bandeja de PQRS** (RN-380), como en BLOKY; antes solo las de daños (nota ¹¹). |
| 16 | 2026-11-27 | **Los cargos del edificio se cargan a mano o salen de la elección** (*«al iniciar un contrato con una copropiedad, los del consejo se deben cargar manual»*): la administración agrega a los que ya estaban (consejo, comité, revisor fiscal); la siguiente elección los reemplaza. |
| 17 | 2026-11-27 | **«Residente» es una marca, no un usuario** (*«tú tienes un perfil con el nombre residente y eso es una marca»*): en IDIKY los usuarios son los de §1 y «Residente» es la marca de residencia de cada uno. Lo que BLOKY llama usuario «Residente» es el **Familiar o acompañante** de esta tabla. |
| 18 | 2026-11-27 | ~~**El familiar o acompañante no crea visitantes**~~ (reemplazada por la 19) (*«no, el familiar no puede crear visitantes»*): al Visitante lo crean solo el Propietario y el Arrendatario. Aquí la tabla se aparta de BLOKY (RN-370), que deja a su «Residente» crear invitados. |
| 19 | 2026-12-01 | **Todos los familiares invitan: reemplaza la decisión 18** (Mary, de acuerdo con los casos A a E de la propuesta de Justo; completó Daniel: *«invitan todos los familiares»*). El familiar o acompañante **mayor de edad** crea visitantes **de un día**, sin pedírselo al propietario o al arrendatario; el menor no. Retiran esa invitación quien la creó, el propietario o el arrendatario. **Umbral de 10 entradas:** a la visita que entra muchas veces se le pide su cuenta de ALICE; queda por registrar cuando Daniel aclare el pase QR sin app (caso E). (RN-489) |
| 20 | 2026-12-02 | **Empleado del hogar, perfil aparte** (propuesta de Justo, caso D; aceptado por Daniel). *«Lo puede crear el propietario o arrendatario, residente recurrente, puede tener o no fechas: a veces los empleados son internos y solo salen los domingos; lo parametriza quien lo crea.»* Lo crean el **Propietario o el Arrendatario**; marca **Residente Recurrente**; **fechas opcionales** y días y horario que fija quien lo crea (el interno, sin fecha de fin). Lo inactiva **quien lo creó o el perfil superior** (Mary, 2026-12-02). **Qué ve en la app** (Mary, 2026-12-02: *«agrégalos todos»*): su **pase** para entrar, los **paquetes por recoger** de la unidad, **pedir ayuda a la portería**, los **teléfonos útiles y emergencias**, y la **cartelera** y el **calendario** del edificio, solo para leer. Nada más. |
| 21 | 2026-12-02 | **Con arriendo vigente, manda el arrendatario** (propuesta de Justo, caso C; aceptado por Daniel). *«El propietario no puede crear visitantes y no ve los visitantes.»* Mientras el arriendo esté vigente, en esa unidad los visitantes los crea, ve y retira el **Arrendatario** (y sus familiares, decisión 19); el **Propietario** no los crea ni los ve. Al vencer o terminar el arriendo, el propietario lo recupera. Sigue siendo el dueño: vota, ve su cartera y crea o termina el arriendo. |
| 22 | 2026-12-02 | **Pase QR sin app para la visita ocasional** (propuesta de Justo, caso E; aceptado por Daniel). Quien invita registra **nombre y documento** del visitante y le comparte un **QR** (como la entrada a un concierto); el visitante entra con él **sin bajar ALICE**. Desde la **entrada número 10** se le pide su cuenta de ALICE. Cambia lo de la decisión 12 para la visita ocasional: quien viene seguido sí entra con su app. **Actualizada el 2026-12-04** (con Daniel, RN-418 de BLOKY): se pide también **el celular** de la visita y el pase **le llega por WhatsApp** con un enlace; al abrirlo escribe su documento y ve el QR. **Sin celular no hay pase sin app** (Mary: *«sí»*). |
| 23 | 2026-12-02 | **La inmobiliaria ve de la asamblea lo que ve el propietario** (*«ve lo que debe ver el propietario: es quien lo representa»*): la citación, los documentos, el orden del día y las actas de las unidades que le asignaron. **Votar** sigue siendo con el poder del propietario (Ley 675, art. 37). |
| 24 | 2026-12-02 | **El visitante de varios días es Residente Temporal** (*«es correcto: si reside varios, pasa a ser residente temporal»*). El de **un día** es No Residente; desde **dos días**, **Residente Temporal**, y por eso lo crea **solo el propietario** (decisión 9), o **el arrendatario si la unidad está arrendada**. Se deduce de las fechas, no de lo que escoja quien lo crea. **Con arriendo vigente** (decisión 21), al de varios días **lo crea el arrendatario** (Mary, 2026-12-02). |
| 25 | 2026-12-02 | **La inmobiliaria o el operador en la portería** (*«si está arrendada la unidad o alquilada, entra como visitante»*): con la unidad **arrendada o alquilada** (hay alguien viviendo), su persona entra **como visitante**, invitada por quien vive ahí. Con la unidad **desocupada**, entra **con su propio pase**, como alguien de la unidad (Mary, 2026-12-02). |
| 26 | 2026-12-02 | **Los nombres por dentro, como deben ser** (*«deberían quedar como debe ser»*): también en el sistema, no solo en pantalla, se usan los nombres de esta tabla. En BLOKY y el middleware: `invitado` → `visitante`, `seguridad` → `porteria`, `secretaria` → `auxiliar_administrativo` (como ya se hizo con `conviviente` → `familiar`). |
| 27 | 2026-12-02 | **Quién puede ser apoderado** (*«pueden ser apoderados residentes y no residentes»*): el apoderado **no tiene que vivir en el edificio**: puede ser un residente, alguien que no vive ahí o de otra copropiedad, como ya dicen RN-30 y RN-217. No se restringe a residentes del mismo edificio (lo que proponía RN-365). Un menor de edad no puede ser apoderado (ley). |
| 28 | 2026-12-02 | **Varios propietarios, un voto por unidad** (*«solo cuenta un voto por unidad»*; *«sí, déjalo así»*). **Cualquiera de los propietarios** de la unidad puede votar por ella; **el primero que vota** es el voto de la unidad y los demás ven que ya votó. No se marca un propietario principal. Si no se ponen de acuerdo, le dan poder a uno. |
| 29 | 2026-12-02 | **Las multas del edificio** (RN-416 de Daniel). *«Las multas las ve quien las tiene»*: **la lista del reglamento** (qué conductas se multan y cómo se calculan) la ven **todos** en ALICE, como el manual de convivencia (*«sí, todos»*). **La multa que se le impone a una unidad** la ve **solo el propietario** (no el arrendatario ni los familiares), aunque la falta la haya cometido otro de la unidad. **Dónde va en la app** (*«junto al manual de convivencia»*): en «Tu edificio», al lado del manual de convivencia. |
| 4 | 2026-11-26 | **Al familiar o acompañante lo crean el propietario o el arrendatario** (*«lo pueden crear el propietario o arrendatario»*). |
| 5 | 2026-11-26 | **Administrador Idiky**, el rol más alto (el dueño, el equipo de IDIKY): el primero se crea al instalar el sistema; los demás los crea otro Administrador Idiky. Lo inactiva **otro** Administrador Idiky, nunca él mismo, y **siempre queda al menos uno activo**: así IDIKY nunca queda sin dueño y quien se va o pierde su clave se bloquea el mismo día. Propuesta aceptada por Mary (*«sí, déjalo así»*). |

## 3. Lo que la tabla todavía no dice

*(Nada: la tabla quedó completa el 2026-11-26, con los permisos de todos los usuarios. Lo que choca
con otros sistemas está en la §4 y la §4 ter.)*

## 4. Lo que hoy choca con la tabla — para que Mary y Daniel lo concilien

**No lo resuelvas por tu cuenta.** Hasta que Mary y Daniel lo decidan, no se construye nada nuevo que
contradiga la tabla.

| Dónde | Qué dice hoy | Qué dice la tabla |
|---|---|---|
| RN-366 y RN-398 (`docs/05-modelo-de-datos.md`), BLOKY y BOB | Cuatro roles en la unidad: Propietario · Arrendatario · **Residente** (identificador `conviviente`, que según la decisión 2 **no debe existir**: hay que cambiarlo en la API, la matriz y la base) · **Invitado** | **Propietario · Arrendatario · Visitante · Familiar o acompañante**, y «Residente» es una **marca de residencia**, no un rol |
| RN-366 | El invitado tiene fechas | El **Visitante** con marca de **Residente Temporal** solo lo crea el propietario |
| La maqueta `apps/pwa` (`dominio/tipos.ts`, `RolResidencia`) | `propietario` · `arrendatario` · `familiar` · `autorizado` | Falta «Visitante» como usuario de la unidad; «autorizado» no está en la tabla |
| `docs/03-actores-y-roles.md` | Residente · Propietario no residente · Administrador · Portería · Consejo | Faltan Auxiliar Administrativo, Contador, Revisor Fiscal y Piscinero; el consejo no es un usuario de la tabla |
| `docs/23-propietario-arrendatario-y-vinculos.md` (Justo) | Propietario · arrendatario · conviviente · invitado | Lo mismo que la primera fila |

## 4 ter. La tabla frente al catálogo de BOB y BLOKY — ✅ consolidada por Mary (decisión 6)

Leído el 2026-11-26 en `Bloky-Idiky`, rama `develop` (`apps/bloky-api/src/permisos/inicial.ts`): es
el catálogo con el que arranca el middleware y que se edita en BOB (RN-333, ADR-0034).

| Tabla de Mary | Catálogo de BOB y BLOKY (`id`, nombre en pantalla) | Qué hay que decidir |
|---|---|---|
| Administrador Idiky | No está en el catálogo: son los usuarios de Strapi en BOB (el equipo de IDIKY, con el rol de soporte para impersonar) | Nada: queda fuera del catálogo |
| Administrador Copropiedad | `administrador`, Administrador | Coinciden |
| Delegado | `delegado`, Delegado | Coinciden |
| Portería | `seguridad`, Seguridad | ✅ Queda **Portería** |
| Auxiliar Administrativo | `secretaria`, Secretaría | ✅ Queda **Auxiliar Administrativo** |
| Contador | `contador`, Contador | Coinciden |
| Revisor Fiscal | `revisor_fiscal`, Revisor fiscal | Coinciden |
| Piscinero | **No existe** | ✅ **Se crea** |
| *(no estaba)* | `aseo`, Aseo · `mantenimiento`, Mantenimiento | ✅ **Se agregan** a la tabla |
| *(no estaba)* | `presidente_consejo`, Presidente del consejo · `consejero`, Consejero | ✅ **Se agregan** a la tabla |
| Propietario | `propietario`, Propietario | Coinciden |
| Arrendatario | **Dos**: `arrendatario_operacion` (operación completa) y `arrendatario_solo_vivir` (solo vivir) | ✅ **Arrendatario** = «solo vivir»; «operación completa» lo **reemplazan la Inmobiliaria y el Operador**, dos roles distintos (decisión 8) |
| Familiar o acompañante | `conviviente`, se muestra «Residente» | ✅ Queda **Familiar o acompañante**; **se elimina `conviviente`** |
| Visitante | `invitado`, Invitado | ✅ Queda **Visitante** |
| Marca de residencia | **No existe** como dato | ✅ **Se agrega** |

**La matriz sembrada tampoco coincide con la §4 bis.** Por ejemplo, `conviviente` reserva y radica
PQRS, y `contador` solo ve pagos y paz y salvo. Se concilia cuando Mary cierre la tabla de arriba.

## 4 bis. Qué puede ver y hacer cada usuario — ✅ CONFIRMADA por Mary (2026-11-26)

> **Es obligatoria desde el 2026-11-26**: Mary respondió las seis dudas (abajo) y confirmó el resto.
> La aplican la matriz de BOB y el middleware (ADR-0034: Ver · Crear · Editar · Anular, por rol y
> módulo), ALICE y BLOKY. Un cambio se le pregunta a Mary. **Lo que fija la ley no se configura** (quién vota, quórum,
> poderes): manda la Ley 675. Las celdas con ✅ ya las confirmó Mary.

**Cómo se lee:** **G** gestiona todo el edificio (ve, crea, edita y anula) · **V** ve todo el
edificio · **S** lo de su unidad: lo ve y lo pide · **s** solo ve lo de su unidad · **—** no lo ve:
**no se le muestra** (Mary, 2026-11-20) · **Soporte** ✅ solo con pase de impersonación, que queda
registrado (ADR-0034; confirmado por Mary).

Columnas: **AI** Administrador Idiky · **AC** Administrador Copropiedad · **Del** Delegado ·
**Aux** Auxiliar Administrativo · **Cont** Contador · **RF** Revisor Fiscal · **Port** Portería ·
**Pisc** Piscinero · **Prop** Propietario · **Arr** Arrendatario · **Fam** Familiar o acompañante ·
**Vis** Visitante.

| Módulo | AI | AC | Del | Aux | Cont | RF | Port | Pisc | Prop | Arr | Fam | Vis |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1. Contrato y alta de la copropiedad (BOB) | G | V | V | — | — | — | — | — | — | — | — | — |
| 2. Estructura, unidades y parametrización | Soporte | G | G | V | V | V | — | — | — | — | — | — |
| 3. Usuarios: crear e inactivar (según la §1) | G | G | G | V | — | — | — | — | S | S | — | — |
| 4. Cartera: cuotas, estado de cuenta, pagos y acuerdos | Soporte | G | G | V ✅ | G | V | — | — | S | S | — | — |
| 5. Paz y salvo y certificados | Soporte | G | G | Prepara ✅ ⁹ | G | V | — | — | S | S | — | — |
| 6. Contabilidad (la contable) | — | V | V | — | G | V | — | — | — | — | — | — |
| 7. Cuentas claras e informes | — | G | G | V | G | V | — | — | V | V | V | — |
| 8. Asambleas: citación, documentos, asistencia y actas | Soporte | G | G | V | V | V | — | — | S | s ¹ | — | — |
| 9. Votar y dar poder | — | — | — | — | — | — | — | — | Ley | Con poder ¹ | — | — |
| 10. Reservas de zonas comunes | Soporte | G | G | G | — | — | V | V ² | S | S | — ✅ | — |
| 11. PQRS | Soporte | G | G | G | — | — ✅ | — | — | S | S | — ✅ | — |
| 12. Comunicados, encuestas y calendario | Soporte | G | G | G | V | V | V | V | V ³ | V ³ | V | V ⁴ |
| 13. Visitantes y accesos | Soporte | V | V | V | — | — | G | — | S | S | s | s ⁵ |
| 14. Correspondencia y objetos perdidos | Soporte | G | G | G | — | — | G | — | s | s | s | — |
| 15. Minuta y novedades | Soporte | V | V | V | — | V | G | S ² | — | — | — | — |
| 16. Trasteos y obras en apartamentos | Soporte | G | G | G | — | — | V ⁶ | — | S | S | — | — |
| 17. Documentos y proyectos del edificio | Soporte | G | G | G | V | V | — | — | V | V | V | — |
| 18. Pedir ayuda | — | V | V | V | — | — | G ⁷ | — | S | S | S | S ⁴ |
| 19. Clasificados entre vecinos | Soporte | G ⁸ | G ⁸ | — | — | — | — | — | S | S | S | — |
| 20. Vehículos y mascotas | Soporte | G | G | G | — | — | V | — | S | S | s | — |

¹ El arrendatario no vota: la asamblea es de propietarios. Ve la asamblea y vota **solo si tiene
poder** del propietario (RN-30). ² El piscinero, solo lo de la piscina: sus reservas y las novedades
que registra. ³ Responde las encuestas de su unidad (una por unidad). ⁴ Solo el visitante con marca
de **Residente Temporal**. ⁵ Su pase de entrada. ⁶ Marca el trasteo como realizado. ⁷ Atiende el
pedido de ayuda. ⁸ Modera: retira un aviso que no cumple las normas. ⁹ El Auxiliar Administrativo **prepara** el paz y salvo o el certificado, pero **no sale hasta que lo aprueba el Administrador Copropiedad** (o el Delegado).

**Para que Mary decida:**
1. ✅ **Respondida (Mary, 2026-11-26):** el **Administrador Idiky entra a los datos de la copropiedad
   solo como soporte**. Llega a toda la información (*«tiene el poder de la información»*), pero
   antes **abre un pase con el motivo**, y queda quién entró, a qué edificio, cuándo, por qué y qué
   hizo (ADR-0034). Así IDIKY responde con pruebas si una copropiedad pregunta quién miró sus datos
   (Ley 1581).
2. ✅ **Respondida (Mary, 2026-11-26):** el **Auxiliar Administrativo solo ve la cartera** (*«solo ve la cartera»*): no registra pagos, ni acuerdos, ni ajustes.
3. ✅ **Respondida (Mary, 2026-11-26):** el Familiar o acompañante **no puede reservar zonas comunes ni radicar PQRS** (*«no puede reservar zonas comunes y radicar PQRS»*).
4. ✅ **Respondida (Mary, 2026-11-26):** el **Revisor Fiscal no ve las PQRS**; si necesita una para su control, se la pide a la administración (opción A).
6. ✅ **Respondida (Mary, 2026-11-26):** el **Auxiliar Administrativo sí emite paz y salvos y
   certificados, pero los debe aprobar el administrador** (*«puede emitir paz y salvos y
   certificados pero lo debe aprobar el administrador»*).
5. ✅ **Respondida (Mary, 2026-11-26):** el **Piscinero no necesita nada más** (*«el piscinero no necesita nada más»*): su columna queda como está.

### El empleado del hogar (decisión 20) — ✅ Mary, 2026-12-02

| Módulo | Empleado del hogar |
|---|---|
| Visitantes | Solo **su propio pase** para entrar (no invita) |
| Correspondencia | **s**: los paquetes por recoger de su unidad |
| Pedir ayuda a la portería | **S**: lo pide |
| Comunicados (cartelera y calendario) | **V**: solo leer |
| Directorio: teléfonos útiles y emergencias | **V** |
| Todo lo demás (cuenta, asambleas, PQRS, reservas, personas, clasificados, cuentas claras…) | **—** no se le muestra |

### Los usuarios nuevos (decisión 6) — ✅ CONFIRMADOS por Mary (2026-11-26)

**Mary, 2026-11-26:** *«confirmo los permisos de Presidente del consejo, Consejero, Aseo y
Mantenimiento»*: esas cuatro columnas son **obligatorias**. Después confirmó las de la **Inmobiliaria y el
Operador** (*«el resto queda así, confirmo»*). **Toda la tabla es obligatoria.** Mismas letras y mismos módulos de arriba. **Pres** Presidente del consejo · **Cons** Consejero ·
**Aseo** · **Mant** Mantenimiento · **Inmo** Inmobiliaria · **Oper** Operador. La Inmobiliaria y el
Operador **solo ven las unidades que les asignan** (decisión 8). El Presidente y el Consejero
**conservan además lo que tienen como propietarios**.

| Módulo | Pres | Cons | Aseo | Mant | Inmo | Oper |
|---|---|---|---|---|---|---|
| 1. Contrato y alta de la copropiedad (BOB) | — | — | — | — | — | — |
| 2. Estructura, unidades y parametrización | V | V | — | — | — | — |
| 3. Usuarios: crear e inactivar | — | — | — | — | S ¹³ | S ¹³ |
| 4. Cartera: cuotas, estado de cuenta, pagos y acuerdos | V | V | — | — | S | — |
| 5. Paz y salvo y certificados | V | V | — | — | S | — |
| 6. Contabilidad (la contable) | V | V | — | — | — | — |
| 7. Cuentas claras e informes | V | V | — | — | s ✅ ¹⁴ | — |
| 8. Asambleas: citación, documentos, asistencia y actas | V | V | — | — | s ²³ | — |
| 9. Votar y dar poder | Ley | Ley | — | — | Con poder ¹ | — |
| 10. Reservas de zonas comunes | V | V | V ¹⁰ | V ¹⁰ | S | S |
| 11. PQRS | V | V | — | V E ¹¹ | S | S |
| 12. Comunicados, encuestas y calendario | V | V | V | V | V | V |
| 13. Visitantes y accesos | — | — | — | — | S | S |
| 14. Correspondencia y objetos perdidos | — | — | — | — | s | s |
| 15. Minuta y novedades | V | V | S ¹² | S ¹² | — | — |
| 16. Trasteos y obras en apartamentos | V | V | — | V | S | — |
| 17. Documentos y proyectos del edificio | V | V | — | V | V | V |
| 18. Pedir ayuda | — | — | — | — | — | S |
| 19. Clasificados entre vecinos | — | — | — | — | — | — |
| 20. Vehículos y mascotas | — | — | — | — | — | s |

²³ Lo que ve el propietario que representa (decisión 23); para votar necesita su poder.

¹⁰ Para alistar o cerrar la zona. ¹¹ Ve toda la bandeja y atiende las de daños (registra lo que hizo). Hasta el 2026-11-27 eran solo las de daños (decisión 15).
¹² Registra las novedades de su trabajo. ¹³ Crea y retira a los **visitantes** de las unidades que le asignan.
¹⁴ **Mary, 2026-11-26:** en las cuentas claras, la Inmobiliaria **solo ve lo de la unidad o las
unidades a su cargo**, no el informe de todo el edificio.

**La diferencia (confirmada por Mary):** la **Inmobiliaria** maneja el arriendo (paga la administración, pide paz y salvo, trasteos) y el
**Operador** maneja la estadía de la gente en la unidad (visitantes y huéspedes, reservas, PQRS), sin
la plata.

## 4 quater. Cómo quedó en la maqueta (`apps/pwa`, 2026-11-26)

- La tabla está, celda por celda, en `apps/pwa/src/dominio/permisos.ts` (RN-478). Una prueba la compara.
- El demo tiene un perfil por usuario: Delegada, Presidenta del consejo, Consejero, Auxiliar
  Administrativa, Contador, Revisora Fiscal, Piscinero, Aseo, Mantenimiento (consola) e Inmobiliaria
  y Operador (ALICE), además de los que ya había.
- **El piscinero solo ve las reservas de la piscina** (Mary, 2026-11-26): la reserva y el calendario,
  sin el informe ni las zonas. La copropiedad marca cuál zona es la piscina.
- **Aseo, Mantenimiento y el Piscinero registran sus novedades** en la minuta del edificio, también
  desde el celular, y **Mantenimiento ve todas las PQRS** y atiende las de daños (RN-481; decisión 15).
- **El visitante tiene su ALICE** (decisión 12): en el demo, Juan Sebastian Restrepo, visitante de la 402,
  ve en su inicio el pase que cambia cada dos minutos, y la portería lo lee (o, de respaldo, busca su
  documento). La autorización va por días y una franja de horas opcional (decisión 13).
- **La administración agrega a mano a quien ya está en un cargo** (decisión 16), en Asambleas.
- **Lo que la maqueta todavía no hace:** la contabilidad es la contable de Jeimy, no la consola.
- **La marca de residencia quedó decidida** (decisiones 9 y 10) y aplicada en la maqueta, donde se
  llama «condición»: el visitante frecuente pasó a ser familiar o acompañante, **residente recurrente**.
- **El familiar o acompañante también es No Residente** cuando no vive ahí y **va de visita** (decisión
  11): tiene la app, pero no sale en la lista de residentes de la portería.

## 4 quinquies. Lo que BLOKY debe ajustar (2026-11-27)

- ~~El familiar o acompañante no invita visitantes (decisión 18)~~. **Desde el 2026-12-01 (decisión 19), el
  familiar mayor de edad sí invita, de un día**, como el «Residente» de BLOKY (RN-370): BLOKY ya no tiene
  que cambiar en eso. Falta el pase QR sin app y el umbral de 10 entradas (caso E), que aclara Daniel.

## 4 sexies. Cómo quedó en la maqueta (`apps/pwa`, 2026-12-02)

- **Decisión 21 → RN-490:** con arriendo vigente, el propietario no ve ni crea visitantes (en el demo, Gustavo en la 301).
- **Decisión 22 → RN-491:** la visita sin cuenta de ALICE entra con un QR que se le comparte («Compartir el pase»);
  desde la entrada 10, la portería le pide la app.
- **Decisión 20 → RN-492:** el empleado del hogar, con su perfil y su pase (en el demo, Rosa Elena Quintero, de la 402).

## 5. Historia

| Fecha | Qué | Quién |
|---|---|---|
| 2026-11-26 | Primera versión, desde `roles-de-alice.xlsx` | Mary |
| 2026-11-26 | Se agrega el **Delegado** (en el Excel y aquí), con lo que dice `docs/13` §3 | Mary |
| 2026-11-26 | Quién inactiva al **familiar o acompañante** (en el Excel y aquí) | Mary |
| 2026-11-26 | Quién crea al **familiar o acompañante** (en el Excel y aquí) | Mary |
| 2026-11-26 | Quién crea e inactiva al **Administrador Idiky** (en el Excel y aquí) | Mary |
| 2026-11-26 | **Propuesta** de qué puede ver y hacer cada usuario (§4 bis), por confirmar | IA, para Mary |
| 2026-11-26 | Mary responde las seis dudas y **confirma la tabla de permisos** (§4 bis) | Mary |
| 2026-11-26 | **Consolida** la tabla con el catálogo de BOB y BLOKY: cinco usuarios nuevos y los nombres que quedan (decisión 6; en el Excel y aquí) | Mary |
| 2026-11-26 | Quién crea e inactiva a los cinco usuarios nuevos (decisión 7; en el Excel y aquí) | Mary |
| 2026-11-26 | Inmobiliaria y Operador, dos roles (decisión 8). **Confirma los permisos** de Presidente del consejo, Consejero, Aseo y Mantenimiento | Mary |
| 2026-11-26 | Confirma los permisos de la Inmobiliaria (cuentas claras solo de sus unidades) y del Operador. **La tabla queda completa** | Mary |
| 2026-11-26 | **Aplicada en la maqueta** (RN-478, §4 quater) | IA, con Mary |
| 2026-11-26 | El piscinero solo ve la piscina; marcas de residencia de octubre; el visitante frecuente pasa a familiar o acompañante, residente recurrente (decisiones 9 y 10) | Mary |
| 2026-11-26 | El familiar o acompañante también puede ser No Residente (decisión 11) | Mary |
| 2026-11-27 | Se alinea con BLOKY: visitante con app y pase que cambia, franja de horas, datos obligatorios, Mantenimiento con toda la bandeja y cargos cargados a mano (decisiones 12 a 17) | Mary |
| 2026-11-27 | El familiar o acompañante no crea visitantes (decisión 18) | Mary |
| 2026-11-27 | **Excel al día**: filas de Consejero, Revisor Fiscal, Visitante y Familiar, y hoja nueva «Decisiones» (12 a 18) | Mary + IA |
| 2026-11-27 | El celular se registra con su **país** (Colombia por defecto; decisión 14, RN-483) | Mary |
| 2026-12-01 | Todos los familiares mayores invitan visitas de un día; reemplaza la 18 (decisión 19; en el Excel y aquí) | Mary |
| 2026-12-02 | Empleado del hogar: quién lo crea, su marca y su horario (decisión 20; en el Excel y aquí) | Mary |
| 2026-12-02 | Con arriendo vigente, el propietario no crea ni ve visitantes (decisión 21; en el Excel y aquí) | Mary |
| 2026-12-02 | Pase QR sin app para la visita ocasional; ALICE desde la entrada 10 (decisión 22; en el Excel y aquí) | Mary |
| 2026-12-02 | La inmobiliaria ve la asamblea como el propietario; vota con su poder (decisión 23) | Mary |
| 2026-12-02 | El visitante de varios días es Residente Temporal (decisión 24) | Mary |
| 2026-12-02 | La inmobiliaria o el operador entran como visitantes si la unidad está arrendada o alquilada (decisión 25) | Mary |
| 2026-12-02 | Los nombres por dentro, como los de la tabla (decisión 26) | Mary |
| 2026-12-02 | Con la unidad arrendada, al visitante de varios días lo crea el arrendatario (decisión 24) | Mary |
| 2026-12-02 | Con la unidad desocupada, la inmobiliaria o el operador entran con su propio pase (decisión 25) | Mary |
| 2026-12-02 | El apoderado puede ser residente o no residente (decisión 27) | Mary |
| 2026-12-02 | Varios propietarios: vota cualquiera y cuenta el primer voto de la unidad (decisión 28) | Mary |
| 2026-12-02 | Las multas: la lista la ven todos; la impuesta, solo el propietario (decisión 29) | Mary |
| 2026-12-04 | El pase sin app llega por WhatsApp y sin celular no hay pase sin app (decisión 22 actualizada) | Mary |
