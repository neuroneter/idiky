# Casos de uso de BLOKY — el sistema de las copropiedades

Ámbito **`B`** (2026-09-21, [ADR-0013](../adr/0013-bloky-dev-separada-del-demo.md)). Son los
casos de uso propios de BLOKY que no existen en el demo. Cuando un caso de uso del demo
(`CU-A-NN`) se implemente en BLOKY conserva su identificador; aquí solo van los nuevos.

Quién entra a BLOKY lo define BOB ([`13-bob-copropiedades-y-contratos.md` §3](../13-bob-copropiedades-y-contratos.md)):
el **Administrador** y el **Delegado** de cada copropiedad, y después los perfiles que ellos
creen. BLOKY no crea a nadie por su cuenta.

---

### CU-B-01
## CU-B-01 — Ingresar a BLOKY

- **Actor principal:** Administrador o Delegado de una copropiedad
- **Precondiciones:** La copropiedad existe en BOB, está **activa** o **en implementación**, y la
  persona tiene en BOB una asignación **vigente** como Administrador o Delegado (basta uno de los
  dos perfiles para que la copropiedad pueda entrar).
- **Disparador:** Abre BLOKY.
- **Resultado esperado:** Queda dentro, con su nombre, la o las copropiedades a su cargo y el rol
  con el que entra a cada una. La sesión dura doce horas o hasta que la cierre.

**Flujo principal**
1. Escribe su **tipo y número de documento**. No hay contraseña: la identidad la prueban el celular
   o la cuenta de correo que IDIKY registró en BOB (RN-160).
2. BLOKY busca a la persona en BOB y comprueba que hoy tenga al menos una copropiedad a la que
   pueda entrar (RN-161, RN-162). Le muestra su nombre y **por dónde puede confirmar que es ella**:
   - **Código por SMS** al celular registrado, con la pista «••• 4567» (RN-163).
   - **Código por WhatsApp** al **mismo** celular registrado, con la misma pista, cuando el entorno
     tiene WhatsApp (Evolution, ADR-0033) (RN-332).
   - **Google** o **Microsoft**, con la cuenta registrada, pista «o•••@gmail.com» (RN-164). Se
     ofrece **solo el que corresponde al correo**: Gmail → Google; Hotmail, Outlook, Live o MSN →
     Microsoft; Yahoo → Yahoo; otro dominio → solo SMS y WhatsApp (RN-167, RN-332).
   Un solo código por intento, por el canal que elija ([docs/13 §4](../13-bob-copropiedades-y-contratos.md)).
3. **Por SMS o por WhatsApp:** recibe un código de seis números, válido diez minutos, y lo escribe.
   El código solo sirve por el canal por el que se pidió.
   **Por Google, Microsoft o Yahoo:** el navegador va al proveedor, la persona elige su cuenta y vuelve.
   BLOKY compara el correo que el proveedor verificó con el de BOB: tiene que ser el mismo.
4. Queda dentro. Si tiene varias copropiedades, las ve todas con su rol en cada una.

**Flujos alternativos**
- A1. El documento no está en BOB → «Quien te registra es IDIKY, al crear tu copropiedad».
- A2. Está en BOB pero sin asignación vigente, o su copropiedad es prospecto, suspendida o
  retirada → «Hoy no tienes una copropiedad activa a tu cargo. Escribe a operaciones@idiky.com».
- A3. Código incorrecto o vencido → puede pedir otro. Al **quinto** error en quince minutos el
  documento queda bloqueado quince minutos (RN-166).
- A4. Entró con una cuenta de Google o Microsoft cuyo correo **no es** el de BOB → se rechaza y
  vuelve a la puerta con el motivo. No se le dice cuál es el correo correcto.
- A5. El registro de BOB no tiene celular utilizable ni correo → no hay canal; se le manda a
  operaciones.
- A6. Cierra la sesión → la sesión queda revocada (RN-165); la cookie ya no sirve.

**Reglas de negocio**
- RN-160 a RN-167, en [`05-modelo-de-datos.md`](../05-modelo-de-datos.md).

**Lo que queda abierto**
- El perfil de portería y los perfiles internos que crean el Administrador y el Delegado entran
  por la misma puerta cuando existan (docs/13 §3.5); hoy BOB solo tiene los dos perfiles raíz.
- La clave de cuatro números y la huella del demo (ADR-0004) son de ALICE, la app del
  propietario; BLOKY no las usa.

**Desde el 2026-10-20 (ADR-0025):** el directorio de BLOKY es la **única casa de las personas**; el
Administrador y el Delegado los gestiona IDIKY desde BOB, que escribe en el directorio y no guarda
copia. Donde abajo dice «BOB», léase «el directorio» (las alternativas A1, A2, A4 y A5 cambian de
fuente, no de comportamiento). **Desde el 2026-10-20 la copia desde BOB está apagada** (T-89 pasos 5 y 7): crear un
Administrador en las pantallas viejas de BOB («Persona», «Asignación») ya no da acceso; se hace en el panel «Personas del cliente».

**Desde el 2026-10-03 (ADR-0022):** la persona se lee del **directorio de acceso** de BLOKY, que se
refresca desde BOB en cada ingreso (si BOB no responde, se entra con lo que tiene). Después de
entrar, cada copropiedad tiene su dirección (`/c/<id>`), con un selector en la barra para cambiar
sin salir, y la API comprueba el rol en cada petición: quitar un rol en BOB corta el acceso en
cuanto BOB avisa o en la siguiente conciliación.

**Estado en BLOKY Dev:** ✅ — en el repo `Bloky-Idiky`: `apps/bloky/src/features/acceso/` y `apps/bloky-api/src/acceso/`.
Probado el flujo por SMS contra un BOB simulado (`apps/bloky-api/pruebas/humo.ts`) y, el
2026-09-21, la identificación contra el BOB real en el servidor de desarrollo (bitácora). **Google y
Microsoft probados con cuentas reales el 2026-09-21** en `https://bloky-dev.idiky.com`
(ADR-0014); Google sigue «en pruebas» en su consola, solo para los usuarios de prueba.
La puerta **se adapta al aparato** (2026-09-21): hoja pegada abajo en el celular, tarjeta en la
tableta y dos paneles en el computador; muestra los dos pasos (Documento · Autenticación) y trae
el control del tamaño de la letra (CU-R-26).

---

> **Del CU-B-02 al CU-B-05 (2026-10-03, Daniel):** el primer módulo con datos, *configurar la
> copropiedad*, refinado sobre el prototipo clicable
> [«Arma tu copropiedad»](../prototipos/arma-tu-copropiedad/README.md) (abrir `index.html#demo`).
> El prototipo es la referencia visual de estos casos de uso: lo que aquí se describe, allá se
> puede tocar. La decisión de guardar los flujos como datos está en
> [ADR-0021](../adr/0021-flujos-de-uso-como-datos.md).

### CU-B-02
## CU-B-02 — Poner en marcha la copropiedad: primeros pasos y menú de BLOKY

- **Actor principal:** Administrador o Delegado de la copropiedad
- **Precondiciones:** Entró a BLOKY (CU-B-01) y la copropiedad está aprovisionada (T-77, ADR-0015).
- **Disparador:** Entra a una copropiedad.
- **Resultado esperado:** Sabe en todo momento qué le falta para usar BLOKY completo y puede
  llegar a cualquier módulo desde un menú agrupado por tarea.

**Los primeros pasos (RN-168).** Mientras la copropiedad no esté lista, el Inicio muestra un
camino con anillo de avance; cada paso dice qué falta y lleva a donde se hace:

| Paso | Qué se hace | Caso de uso | ¿Obligatorio? |
|---|---|---|---|
| 1. Arma tu copropiedad | Estructuras, unidades, espacios y sus relaciones, en el terreno | CU-B-03 | Sí |
| 2. Unidades y coeficientes | Matrícula, área y coeficiente de cada unidad privada (suman 100 %), a mano o por Excel | CU-B-06 | Sí, para cobrar y para asambleas |
| 3. Propietarios y residentes | Quién es dueño y quién vive en cada unidad | CU-B-07 | Sí, para cobrar y para notificar |
| 4. Tu equipo | Colaboradores (portería, zonas sociales, contador…) y sus grupos | CU-B-08 | Para alertas y aprobaciones |
| 5. Espacios y reglas de uso | El flujo de uso de cada espacio | CU-B-04 | Para abrir reservas |
| 6. Ubicación y fotos | Mapa, entradas, portería y galería | CU-B-09 | Opcional |

**El menú**, agrupado por la tarea y no por el tipo de documento (la misma idea que la contable):

| Entrada | Qué tiene |
|---|---|
| **Inicio** | Los primeros pasos mientras falten; después, el resumen de la copropiedad |
| **Pendientes** | Lo que espera una decisión de la administración, con contador (CU-B-05, RN-184) |
| **Mi copropiedad** | Estructura (el terreno) · Unidades y coeficientes · Personas · Equipo · Espacios y reglas de uso · Ubicación y fotos |
| **Convivencia** | Reservas · Comunicados · PQRS · Portería |
| **Dinero** | Cartera · Pagos · Multas |
| **Gobierno** | Asambleas · Procesos |

> **Actualización (2026-10-11, Daniel):** al entrar a un cliente, lo primero es su **estructura** (el
> terreno o la planta, RN-252), para ubicarse de forma gráfica; los primeros pasos quedan en el menú.
> El menú es una **barra de fichas** con dibujos isométricos (Estructura o Planta, Primeros pasos,
> Documentos, Ubicación y «Pronto», donde lo que aún no existe aparece como niveles bloqueados).

**Flujo principal**
1. Entra a la copropiedad. Si faltan pasos obligatorios, el Inicio muestra el camino con el
   siguiente paso destacado («Empieza por armar tu copropiedad»).
2. Toca un paso y llega a su pantalla; al terminarlo, vuelve al Inicio con el paso marcado y el
   anillo avanzado.
3. Con los seis pasos (o los obligatorios), el Inicio pasa a ser el resumen.

**Flujos alternativos**
- A1. Abre un módulo antes de tiempo → **los módulos están abiertos, con un aviso** de lo que
  falta y un enlace al paso (Daniel, 2026-10-03). Lo que **mueve plata** —liquidar cuotas,
  registrar pagos, causar— queda deshabilitado hasta completar los pasos 1, 2 y 3, con el motivo
  a la vista (RN-168).
- A2. Cambia algo de un paso ya hecho (p. ej., agrega una torre) → el paso sigue hecho; si el
  cambio deja algo incompleto (unidades nuevas sin coeficiente), el paso vuelve a «falta» y lo dice.

**Reglas de negocio:** RN-168, RN-184.

**El menú por grupos (T-155, Daniel, 2026-11-25:** *se está saturando el menú… ordenar por grupos de funcionalidades… sin
perder la estética***).** El riel tiene un botón por **grupo**, con su dibujo: **Mi copropiedad** (Estructura, Unidades, Mundo,
Ubicación, Perfil, Documentos) · **Personas** (Equipo, Usuarios) · **Convivencia** (Reuniones) · **Dinero** · **Gobierno**. Al
tocar un grupo se abre a su lado un panel con sus fichas; elegir una entra y cierra el panel. Lo que todavía no existe se ve
dentro de su grupo, con candado (ya no hay ficha «Pronto»). Una ficha se ve solo si el rol la deja ver (RN-384) y un grupo
solo si tiene alguna; a quien administra se le muestran todos. «Primeros pasos» es un botón pequeño al pie del riel. En el
celular el riel va arriba, con los grupos en una fila. Una pantalla nueva entra como ficha de su grupo: el riel no crece.

**Estado en BLOKY Dev:** ⬜ — hoy el interior es vacío a propósito (`features/inicio/InicioPage.tsx`).

---

### CU-B-03
## CU-B-03 — Armar la estructura de la copropiedad (el terreno)

- **Actor principal:** Administrador o Delegado
- **Precondiciones:** CU-B-02.
- **Disparador:** Paso 1 de los primeros pasos, o «Mi copropiedad → Estructura».
- **Resultado esperado:** La copropiedad tiene sus estructuras, unidades y espacios, dónde está
  cada cosa (contención) y a quién le sirve (asignación), y el croquis guardado.

**Flujo principal**
1. Ve el **terreno**: una cuadrícula con el nombre de la copropiedad, un resumen («5 torres ·
   1 oficina · 154 unidades · 64 puestos de trabajo») y el anillo de avance.
2. Del **catálogo** (pestañas **Estructura** y **Espacios**) arrastra al terreno y suelta donde va:
   - **Estructura:** Agrupación (etapa, sector, bloque, zona social, zona comercial), Torre,
     Manzana, **Oficina** (RN-186) y Locales.
   - **Espacios:** Parqueaderos, Depósitos, Portería, Salón social, Piscina, Gimnasio, Parque
     infantil, Entrada vehicular y **Otro espacio**, que abre «Crea tu espacio» para elegir ícono y
     nombre (RN-185).
3. **Toca** una cosa para configurarla en el panel (pisos, apartamentos por piso, locales en el
   primer piso, casas, cantidad, renombrar, duplicar, quitar); **dos toques o clic derecho** abren
   el popup de configurar (CU-B-04).
4. **«Está dentro de» (contención, RN-170):** suelta algo encima de una torre, oficina o
   agrupación y queda dentro, dibujado con ella. Se saca con la ×, arrastrándolo fuera o con el
   selector «Está en». Lo que está dentro se toca y se configura ahí mismo.
5. **«Pertenece a» (asignación, RN-172):** en parqueaderos y depósitos asigna cuántos puestos son
   de cada torre; se dibujan líneas hacia ellas y el resto queda para visitantes.
6. Mueve, alinea y duplica. Lo que suelta cae donde lo ve, ajustado a una cuadrícula fina; con
   algo seleccionado, las flechas lo afinan (RN-173). Todo se puede **deshacer**.
   **Quitar** algo (el botón del panel, o la tecla **Suprimir**/**Borrar** con algo seleccionado;
   Daniel, 2026-10-03) **pregunta antes**: qué se quita, que lo de dentro queda suelto y sus
   asignaciones se pierden, y que se recupera con Deshacer. El botón por defecto es «Cancelar»:
   un Enter sin leer no quita nada.
7. Guarda: el croquis queda con la posición de cada cosa (RN-173).
8. **Pisos por tramos (RN-242 a RN-244, 2026-10-11):** doble clic en una torre u oficina (o
   «Construir pisos») abre **el constructor**: la torre en grande, piso por piso, que se pinta con
   bloques de una paleta, crece y hace sótanos con manijas, y trae plantillas. Por debajo es una pila de tramos —sótanos, locales, vivienda, oficinas, zonas comunes, terraza— con
   sus unidades por piso; un tramo de vivienda puede tener **terraza privada**, y uno de uso
   «terraza» es **zona común** (en la azotea o en un piso intermedio). El dibujo muestra la pila, y
   un espacio dentro del edificio dice en qué piso está.

**Flujos alternativos**
- A1. Copropiedad grande → **Duplicar** una torre ya configurada, o **Importar desde Excel**
  (la ruta experta: ver el árbol antes de confirmar). El detalle de la importación se escribe con CU-B-06.
- A2. Quita una torre o agrupación con cosas dentro → lo de dentro queda suelto (RN-171). Si ya
  tiene historia (unidades con propietarios, reservas), en el producto se **retira**, no se borra.
- A2b. **Quita una estructura que tiene unidades** (RN-343, 2026-11-21) → al guardar, BLOKY avisa
  «Al quitar ‹Torre 1› se retiran sus 64 unidades (quedan en el historial; no se borran). ¿Sigo?»
  con *Sí, retirar las unidades* o *No, deshacer*. Si alguna unidad tiene residentes (vigentes o
  bloqueados), no se deja: primero se retiran en «Unidades».
- A2c. **Empezar de nuevo** (RN-347, aprobado por Daniel el 2026-11-21) → botón en el terreno. El Administrador ve qué se
  retira (estructuras con sus unidades, agrupaciones vacías, unidades sin estructura) y qué se queda (las estructuras con
  unidades con residentes, enteras, y quiénes son esos residentes), escribe el nombre de la copropiedad y BLOKY retira, sin
  borrar, en un lote. Lo lleva a Armar desde documentos. En «Unidades → Retiradas» ve el lote y puede **restaurarlo** si
  no armó nada encima. Es el camino para corregir un documento equivocado sin pedirle a IDIKY.
- A3. Intenta meter una torre en otra, o algo dentro de sí mismo → no se deja (RN-170).

**Reglas de negocio:** RN-169 a RN-173, RN-185, RN-186; quitar una estructura retira sus unidades, RN-343; la pila de pisos y las terrazas, RN-242 a RN-244; pisos mixtos y el piso de cada espacio, RN-245 y RN-246; la agrupación como capa de color, RN-247.

**Lo que queda abierto**
- ¿Las agrupaciones se anidan (etapa → sector → torres)? Hoy no (RN-170); docs/13 §6 lo permite.
- Asignar parqueaderos también a manzanas y oficinas, y asignar **arrastrando** del parqueadero a
  la torre; la asignación también dentro del popup.
- El arrastre del producto usa eventos de puntero (computador, tableta y teléfono) y guías de
  alineación; el del prototipo es el nativo del navegador y solo sirve con ratón.

**Estado en BLOKY Dev:** 🟡 (2026-10-03) — el terreno funciona y guarda en el esquema de cada
copropiedad (`elemento`, `estructura_version`), con arrastre por eventos de puntero, contención,
asignación, deshacer y control de versión (dos personas no se pisan). Faltan la importación desde
Excel y las guías de alineación. **2026-10-11:** se ve como un juego, en isométrico (torres con su altura y
ventanas, césped, etapas como parcelas de color, etiquetas flotantes; `Sprite.tsx`). Código: `apps/bloky/src/features/estructura/` y
`apps/bloky-api/src/estructura/`.

---

### CU-B-04
## CU-B-04 — Configurar un espacio y su flujo de uso

- **Actor principal:** Administrador (el Delegado: ver «Lo que queda abierto»)
- **Precondiciones:** El espacio o la agrupación existe (CU-B-03).
- **Disparador:** Dos toques o clic derecho sobre el espacio, o «⚙ Configurar» en el panel.
- **Resultado esperado:** El espacio dice quién lo puede usar, cuándo, con qué autorizaciones,
  cuánto cuesta y cómo se paga, a quién se avisa y qué pasa si no se cumple; y el administrador
  lo comprobó con una persona de prueba antes de guardar.

**El popup tiene dos pestañas** (las estructuras solo la primera, RN-169):

- **General:** nombre, ícono (en «Otro espacio»), «Está en» (su contenedor), descripción corta y
  **condiciones y reglas de uso** (texto, un renglón por punto, RN-182).
- **Flujo de uso:** todo lo demás se arma con **bloques** (RN-174). No hay pestaña de capacidad
  ni de horario: el flujo lo estructura (Daniel, 2026-10-03).

**El catálogo de bloques**

| Categoría | Bloques |
|---|---|
| ◆ Preguntas (abren Sí y No) | ¿Está en horario? (con sus franjas por día) · ¿Qué edad tiene? · ¿A qué hora? · ¿Qué día? · ¿Quién es? · ¿Cuántos van? · ¿Está en mora? (ver abierto) |
| ⧗ Reserva y uso | Pide reserva previa (turno, anticipación) · Aforo máximo (exclusivo o compartido) · Reservas al mes · Horas por uso |
| ✔ Autorizaciones | Aprueba la administración · Aprueba el consejo · Va con un adulto responsable · Acepta las condiciones de uso |
| ↺ Después de reservar | ¿Canceló? · ¿Canceló tarde? · ¿Llegó a tiempo? · Cancelar y liberar la zona · Multa · ★ Camino completo (RN-178, RN-179) |
| 🔑 Acceso | Código de acceso (RN-181) |
| $ Pagos | Alquiler · Reserva · Aseo · Mantenimiento · Depósito · Otro cobro; cada uno por reserva, hora o persona, con quién lo autoriza y cómo se paga (RN-176, RN-177) |
| 🔔 Alertas | Por dónde, a quién, cuándo y el mensaje (RN-180) |
| ⚑ Finales | Puede usarlo · No puede usarlo (con el porqué que verá el residente) |

**Flujo principal**
1. Abre el popup. Ve el flujo: «🙋 Alguien quiere usar *Salón social*» arriba, «Si nada lo
   detiene → puede usarlo» abajo y, si el espacio está dentro de una agrupación con flujo, un
   bloque gris «Primero pasa por el flujo de *Zona social*» (RN-175).
2. Arranca de una **plantilla** (salón con alquiler, piscina con horarios, gimnasio por edades) o
   en blanco.
3. **Arrastra bloques** del catálogo y los encaja entre otros; un toque los pone al final. Cada
   bloque se edita ahí mismo, se mueve y se quita. Las preguntas abren dos caminos que se juntan
   debajo: así se combina cualquier regla («¿entre 19:00 y 21:00? → ¿menor de 18? → no puede»).
4. Las **misiones** le dicen qué falta: un bloque, algo en cada camino de cada pregunta, quién
   autoriza cada cobro y multa, por dónde y a quién va cada alerta y código, y probarlo.
5. **Prueba:** elige una persona (perfil, edad, día, hora, cuántos van, si reservó, cómo va su
   pago, si llegó o canceló) y una ficha recorre el flujo. Ve el camino que tomó, el veredicto
   (puede · pendiente · no puede · cancelada), lo que debe cumplir, lo que paga y cómo, la tarjeta
   del código, la **línea de tiempo de las alertas** y, si hubo multa, **la tarjeta tal como la
   verá el residente en la app**.
6. Guarda. El flujo queda como datos, versionado (ADR-0021).

**Flujos alternativos**
- A1. Un cobro o una multa sin quién los autoriza, una alerta o código sin medio o destinatario,
  una franja que termina antes de empezar → no deja guardar y dice qué falta (RN-176, RN-180).
- A2. Cambia el flujo de un espacio con reservas → las reservas hechas siguen con el flujo con
  que se hicieron (RN-183).
- A3. Crea un grupo de colaboradores desde una alerta («+ grupo») → queda disponible para todas
  las alertas (CU-B-08).

**Reglas de negocio:** RN-169, RN-174 a RN-183.

**Relación con las zonas comunes del demo (Mary, CU-A-10).** El demo configura las zonas con
campos fijos (RN-104 a RN-129). En BLOKY esas mismas reglas son bloques; ninguna se pierde:

| Regla del demo | En el flujo de BLOKY |
|---|---|
| RN-104 fotos y especificaciones | General (descripción, condiciones) y paso 6 (fotos) |
| RN-105 turnos que caben exactos en el horario | Pide reserva previa (turno) + ¿Está en horario? |
| RN-106 cambiar las reglas no toca lo reservado | RN-183 |
| RN-109 cobro por uso y depósito con respaldo | Pagos (con quién lo autoriza) |
| RN-110 multa por no cancelar, del catálogo | Camino «Después de reservar» + Multa — **cambia: ver abajo** |
| RN-111 exclusiva o compartida · RN-113 cuántos van | Aforo máximo (modo) · ¿Cuántos van? |
| RN-114 horario por día | ¿Está en horario? (franjas) |
| RN-116 portería deja entrar a los invitados | Alerta a portería · Código de acceso |
| RN-119 cobro por uso a la cuenta de cobro | Pago «con la cuota de administración» |
| RN-122, RN-123 solicitudes que vencen y se deciden | Aprueba la administración + Pendientes |
| RN-124 condiciones aceptadas | Acepta las condiciones de uso (con el texto de General) |
| RN-125 recordatorio | Alerta a quien reservó, X antes |
| RN-128 hasta cuándo se cancela | ¿Canceló tarde? |

**Lo que cambia frente al demo:** la multa por no asistir o cancelar tarde **se carga directo** en
la cuenta de cobro y el residente la puede **refutar** desde la app; la administración la retira o
la mantiene (RN-179). En el demo (RN-110, RN-39) la multa no se cobra sola: pasa por el proceso
sancionatorio. Mary debe conocerlo antes de seguir con reservas (T-84).

**Lo que queda abierto** (T-85)
- **¿Está en mora?** Restringir zonas comunes por deuda es delicado en Colombia: el bloque lleva la
  marca ⚖ «solo si el reglamento lo permite» hasta que lo revise alguien con criterio jurídico.
- ¿El Delegado arma flujos, o solo el Administrador?
- ¿La refutación de una multa tiene plazo?
- ¿El depósito puede ir con la cuota? (un depósito que llega después del uso no garantiza nada).
- El pago en línea por IDIKY y la conexión del código con cerraduras, torniquetes y lectores QR
  aparecen como «próximamente»: cada uno con su ADR.
- Enviar alertas pide un programador de tareas y proveedores de correo, SMS y llamada; con costo,
  posiblemente como servicio adicional del plan (docs/13 §2).

**La parte de reservas ya está (T-156, 2026-11-25).** En BLOKY → Convivencia → **Reservas** → «Zonas y reglas», cada zona
común de la Estructura (salón, piscina, gimnasio, parque, espacio, parqueadero) muestra sus reglas y deja ponerlas o
cambiarlas: horario (uno para todos los días, o cada día el suyo y días que no abre), duración del turno, uso exclusivo o
compartido con su aforo, reservas al mes por unidad, anticipación, hasta cuándo se cancela, si la Administración aprueba y,
en un parqueadero, si es el de visitantes. También **desactivarla**, **reactivarla** y **cerrarla por mantenimiento** entre
dos fechas (con motivo; cancela las reservas que caen dentro). La pestaña «Reservas» es la bandeja de CU-A-06. Pagos y
alertas de cada espacio siguen pendientes.

**Estado en BLOKY Dev:** ⬜

---

### CU-B-05
## CU-B-05 — Resolver los pendientes: soportes de pago y refutaciones de multas

- **Actor principal:** Administrador (o el colaborador al que se le delegue)
- **Precondiciones:** Hay algo esperando decisión.
- **Disparador:** Entra a **Pendientes** (el contador lo avisa) o le llega la alerta.
- **Resultado esperado:** Cada pendiente queda decidido, con motivo, y quien lo originó lo sabe.

**Flujo principal**
1. Ve la bandeja con los pendientes de todos los módulos, el más antiguo arriba, cada uno con su
   origen (espacio, reserva, unidad) y cuánto lleva esperando.
2. **Soporte de pago** (RN-177): ve el soporte (foto o PDF), el valor, la cuenta y el plazo.
   **Aprueba** → la reserva se confirma y el pago entra como recaudo; **rechaza con motivo** → el
   residente lo sabe y puede cargar otro mientras el plazo siga abierto.
3. **Refutación de multa** (RN-179): ve la multa, su motivo y la refutación del residente con su
   adjunto. **Retira** → el cargo queda anulado en la cuenta de cobro (no se borra); **mantiene con
   respuesta** → el residente ve la respuesta.
4. **Reserva por aprobar** (bloque «Aprueba la administración»): aprueba o rechaza con motivo.

**Flujos alternativos**
- A1. Vence el plazo de un soporte sin cargar → la reserva se libera sola y el pendiente desaparece
  con esa constancia (RN-177).

**Reglas de negocio:** RN-177, RN-179, RN-184.

**Lo que queda abierto**
- Cómo entra a la contabilidad el pago aprobado (recaudo con recibo de caja): coordinar con la
  contable de Jeimy (regla de la plata que entra).
- El lado del residente —cargar el soporte, ver y refutar la multa, ver el código y las alertas—
  es de ALICE: lo definen Mary y Justo (T-84).

**Estado en BLOKY Dev:** ⬜

---

### CU-B-10
## CU-B-10 — Armar la copropiedad desde sus documentos (con IA)

- **Actor principal:** Administrador o Delegado
- **Precondiciones:** CU-B-02. La API tiene configurada la IA (`ANTHROPIC_API_KEY`); si no, la
  pantalla lo dice y queda el camino a mano (CU-B-03).
- **Disparador:** «Mi copropiedad → Estructura → Armar desde documentos».
- **Resultado esperado:** El terreno y las unidades quedan armados a partir del reglamento de
  propiedad horizontal, cada unidad con su área, su coeficiente y la página de donde salió, después
  de que una persona revisó y confirmó la propuesta. Decisión: [ADR-0023](../adr/0023-bloky-nativo-para-agentes.md).

**Flujo principal**
1. Sube el PDF del reglamento (o del capítulo de coeficientes), escaneado o no, de hasta 32 MB.
2. BLOKY lo lee en segundo plano (RN-189: Haiku → Sonnet → Opus según la validación) y la pantalla
   muestra «Leyendo…», con el tiempo que va; se puede salir y volver.
3. Ve **la propuesta**: cuántas estructuras y unidades, los controles de RN-188 con su resultado
   (✓ o el motivo), las filas dudosas destacadas para revisar contra el documento, las
   observaciones de la lectura y la tabla de unidades por estructura con su página.
4. **Confirma** (RN-187): el terreno recibe las etapas como agrupaciones y las torres (o
   parqueaderos, depósitos, locales) con sus pisos y unidades por piso, y las unidades quedan
   guardadas con su fuente. Lo lleva al terreno para acomodar el croquis.

**Flujos alternativos**
- A1. La lectura no pasa la validación en ningún peldaño → la propuesta se ve con sus motivos y
  no se puede confirmar; puede subir otro documento o seguir a mano.
- A2. El terreno ya tiene estructuras → la propuesta se puede revisar pero no confirmar (RN-187). Para
  volver a armar, se quitan del terreno, y con ellas **se retiran sus unidades** (RN-343); la pantalla ofrece
  **«Empezar de nuevo»** (RN-347, CU-B-03 A2c).
- A2b. **El documento parece de otra copropiedad** (RN-344, 2026-11-21) → la propuesta muestra *«Se va a
  armar en ‹copropiedad de BOB› · NIT …»*, lo que dice el documento y las diferencias (nombre, NIT,
  dirección). Si no coincide o no se puede comprobar, el botón de confirmar solo se habilita al marcar
  «Sí, este documento es de ‹copropiedad›»; el middleware rechaza la confirmación sin esa marca.
- A3. Descarta la propuesta → queda registrada como descartada; no toca nada.
- A4. Ya hay una lectura en curso en la copropiedad → espera a que termine (RN-189).

**Reglas de negocio:** RN-187 a RN-189; el documento se guarda y se transcribe (RN-240, RN-241, CU-B-11); la copropiedad se comprueba al confirmar (RN-344).

**Lo que queda abierto**
- Unir una propuesta con un terreno ya armado (emparejar torres por nombre).
- Varios documentos en un mismo paquete (reglamento, reformas, planos) y partir los grandes en
  pedazos de menos de 100.000 tokens para la tarifa base de Haiku (ADR-0023 §5).
- Marcar en el terreno lo que vino de la IA y ver la página del documento al lado del dato
  (el archivo ya se guarda desde el 2026-10-11: ADR-0019, CU-B-11).

**Estado en BLOKY Dev:** 🟡 (2026-10-11) — **desplegado** (`68c8b19.bloky-9ab02d8`, con la IA configurada) desde
`develop` (`5979f5c`): subir el PDF, lectura en segundo plano con la escalera, validación,
propuesta con la página de cada unidad, confirmar en el terreno y la tabla `unidad`. Probado contra
la API de Anthropic con el reglamento de Oasis (Haiku pasó al primer peldaño, 0,02 US$) y en la app
con la API simulada. Falta la prueba de Daniel en Torres del Parque. Código: `apps/bloky-api/src/{ia,alta}/` y
`apps/bloky/src/features/alta/`. **2026-11-21 (T-140):** la comprobación de la copropiedad (RN-344) en
`feature/T-140-unidades-huerfanas` de `Bloky-Idiky`, sin desplegar; probada en la app con la API simulada
(el reglamento de Oasis en Altos del Bosque: no coincide, pide la marca).

---

### CU-B-11
## CU-B-11 — Los documentos de la copropiedad y su versión digital

- **Actor principal:** Administrador o Delegado
- **Precondiciones:** CU-B-02. El almacén de archivos configurado (ADR-0019); la versión digital,
  además, con la IA configurada (ADR-0023).
- **Disparador:** «Mi copropiedad → Documentos», o subir el reglamento en CU-B-10 (que lo guarda solo).
- **Resultado esperado:** Los documentos de la copropiedad (reglamento, reformas, planos, actas)
  están guardados y cada uno tiene su versión digital: el texto de cada página y su índice, listos
  para leer, buscar y para que el chat de IA los use citando artículo y página.

**Flujo principal**
1. Ve la lista de documentos: tipo, título, quién lo subió y cuándo, páginas, y el estado de la
   versión digital («Transcribiendo… 30 de 120 páginas», «Lista»).
2. Sube un documento (PDF hasta 32 MB) con su tipo y título; BLOKY lo guarda (RN-240) y lo
   transcribe en segundo plano (RN-241).
3. Abre un documento: el índice a un lado (capítulos, artículos) y el texto página por página; el
   botón «Ver el PDF» abre el original.
4. Busca una palabra en todos los documentos («mascotas», «parqueadero») y ve en qué documento y
   página aparece.

**Flujos alternativos**
- A1. El mismo archivo ya está → se reutiliza; no se transcribe dos veces (RN-240).
- A2. La transcripción falla en un tramo → la versión digital queda «fallida» con lo que alcanzó y
  se puede reintentar; el PDF sigue guardado.

**Reglas de negocio:** RN-240, RN-241.

**Lo que queda abierto**
- El chat de IA que responde con esta versión digital (ADR-0023).
- Corregir a mano la transcripción de una página.
- Fotos y planos como imagen (CU-B-09).

**Estado en BLOKY Dev:** 🟡 (2026-10-11) — desplegado (`221a6fd.bloky-b9b2944`) con R2 (bucket `idiky-dev`) y la IA:
subir, guardar, transcribir por tramos, buscar y leer por página. Falta la prueba de Daniel y el chat de IA.
Código: `apps/bloky-api/src/{almacen,documentos}/` y `apps/bloky/src/features/documentos/`.

---

### CU-B-09
## CU-B-09 — Ubicar la copropiedad: su dirección y el plano real

- **Actor principal:** Administrador o Delegado
- **Precondiciones:** CU-B-02.
- **Disparador:** «Mi copropiedad → Ubicación», el paso 6 de los primeros pasos o el botón del terreno.
- **Resultado esperado:** La copropiedad tiene su dirección y su punto, y el terreno se dibuja
  dentro de su barrio real: las calles y carreras con su nombre, los vecinos y los parques, a escala
  y con el norte (ADR-0017).

**Flujo principal** (rehecho el 2026-10-11 con Daniel: *ellos conocen el lugar*)
1. Escribe **la ciudad y el barrio** (el barrio es opcional) y toca «Ir al mapa»: el mapa va a esa
   zona (satélite o calles).
2. **Mueve y acerca el mapa hasta que el pin del centro quede sobre su conjunto.** Si sabe la
   dirección, puede escribirla como atajo («Carrera 68 # 74-80», RN-248): si se encuentra, el mapa se
   acerca solo; si no, no pasa nada y sigue moviéndolo.
3. «📍 Mi conjunto está aquí» guarda el punto al instante; **las calles del barrio se descargan en
   segundo plano** (RN-249) y el terreno avisa «Descargando las calles…» hasta que aparecen; si los
   servidores fallan, se puede reintentar. La primera vez, la copropiedad se centra en su punto.
4. En el terreno ve su copropiedad sobre el barrio, con zoom para acercar y alejar.
5. **Demarcar (RN-250):** en el terreno, «🗺 Ver el mapa» parte la pantalla: a un lado el terreno, al
   otro el mapa real (calles o satélite). Marca el lote moviendo las esquinas del recuadro y pone
   las entradas; todo aparece al instante en el terreno y queda guardado para los demás.
6. **Ajustar el plano al lote (RN-251):** el terreno no crece ni hace scroll: el plano se arrastra
   con el mouse o el dedo, como un mapa, y la rueda acerca alrededor del cursor. Al abrir, el lote
   llena la pantalla y lo de afuera se oscurece («⌖» lo vuelve a encajar). El plano se gira para
   que el lote quede derecho: solo, la primera vez, por su lado más largo, o con ⟲ ⟳ de 15° y
   «Auto»; las torres se mueven con el barrio. Las torres y oficinas van a escala real, con su
   ancho y fondo en metros.

**Flujos alternativos**
- A1. No encuentra el barrio → el mapa queda en la ciudad y lo dice; la persona lo mueve hasta su conjunto.
- A2. Los servidores del mapa no responden al descargar el barrio → el punto ya quedó guardado; el terreno lo dice y deja reintentar.

**Reglas de negocio:** RN-248, RN-249, RN-250, RN-251.

**Lo que queda abierto:** calcar los bloques sobre el satélite y asociarlos a las torres; las
calles de acceso; el catastro abierto; tomar la dirección de la escritura en «Armar desde
documentos»; las fotos (galería en R2, ADR-0019).

**Comentarios de la QA (2026-10-23)** y lo que se hace, en dos entregas:
1. ✅ **El mapa con Leaflet** (ADR-0028): zoom suave hacia el cursor, pellizco; el lote se dibuja arrastrando y se mueve (✥),
   gira (⟳) y estira entero; el lote que ya conoce el mapa de la ciudad se ofrece («Usar este lote»). En BLOKY Dev
   (`dab3eb4.bloky-81476d8`).
2. **El asistente «Ubicar la copropiedad»**, en tres pasos y al terminar «Armar desde documentos»: dónde queda (la dirección
   ya escrita, el mapa abre encima), cuál es el lote (el sugerido o dibujado) y dónde está cada torre (las torres de
   Estructura sobre el satélite, dentro del lote, para arrastrarlas a su edificio). Pendiente.

**Estado en BLOKY Dev:** 🟡 (2026-10-11) — desplegado (`08eda9a.bloky-6f68e3b`): ubicar, descargar el
barrio, demarcar el lote y las entradas (RN-250) y ajustar el plano al lote (RN-251). Falta calcar
los bloques sobre el satélite y tomar la dirección de la escritura. Código:
`apps/bloky-api/src/ubicacion/` y `apps/bloky/src/features/ubicacion/`.

---

### CU-B-12
## CU-B-12 — Armar la planta de un espacio de trabajo

> Solo para los clientes cuyo negocio es **espacio de trabajo** (RN-252, ADR-0024; en BOB, tipo **oficina**, RN-285): una
> empresa o un coworking que administra su espacio por reservas. En una copropiedad, las oficinas son unidades
> privadas y se arman en el terreno (CU-B-03, RN-253). **Puede ser solo un área** —unos pisos o una oficina— dentro de
> un edificio o conjunto que IDIKY no administra: se arman solo las sedes y los pisos que administra (RN-286).

- **Actor principal:** Administrador o Delegado del espacio de trabajo
- **Precondiciones:** CU-B-01; el cliente está aprovisionado en BLOKY con negocio `espacio_trabajo`.
- **Disparador:** «Mi espacio de trabajo → Planta» o el paso 1 de los primeros pasos.
- **Resultado esperado:** El espacio tiene sus pisos con sus recintos (salas, oficinas privadas,
  zonas de puestos, recepción, baños…) y sus puestos, con áreas y capacidades, listos para
  reservar (CU-B-13). Referencia: el modo «Plano» de Spot.

**Flujo principal**
0. La primera vez crea su **sede** (RN-259): el nombre de la oficina, el edificio, la dirección, la
   ciudad y el país. Después puede agregar más sedes (otros edificios, ciudades o países) y pasar
   de una a otra; cada sede tiene sus propios pisos.
1. Para cada piso nuevo elige una **plantilla**: piso abierto, oficinas con pasillo, coworking,
   sótano de parqueo o vacío, y el tamaño del piso en metros.
2. Ve la **planta en isométrico, con el estilo de juego del terreno** (2026-10-11, Daniel: *se
   siente de cuadritos*): losa, fachada con ventanas, suelos con su material, muros en corte y los
   muebles de cada tipo (escritorios, mesa de juntas, sofás, cocineta, baños, ascensores), con el
   nombre de cada recinto flotando. Se arrastra y se acerca con la rueda, como el terreno (RN-251).
3. **Agrega espacios** desde el catálogo «Espacios», cada uno con su miniatura isométrica (zona de
   puestos, sala, oficina privada, recepción…; en el código y en las reglas se llaman recintos) y
   los **mueve y ajusta arrastrando sus esquinas**, de a 0,5 m (RN-254). No se pueden montar uno
   sobre otro.
4. Al tocar un recinto, en el panel cambia su nombre, su tipo, su tamaño, su capacidad y si se puede
   reservar (RN-255).
5. En una zona de puestos o una oficina, **«Llenar de puestos»** la llena de escritorios
   numerados; también se agregan, mueven, **duplican** y quitan uno por uno (RN-256).
5a. Agrega **parqueaderos de carros, motos o bicicletas** donde van (un sótano, por ejemplo): los
   cupos salen del tamaño del área y se ven con sus líneas y vehículos (RN-260).
5b. **Amobla** cada espacio desde la pestaña «Objetos»: mesas de juntas de 4 a 16 personas, mesas
   de comedor, mesitas de café, sofás, salas y sillas de espera, poltronas, matas y tableros, cada
   uno con su miniatura (RN-258). Se arrastran, se giran, se les cambia la capacidad y se duplican;
   un espacio también se duplica con todo lo que tiene (Cmd/Ctrl + D).
6. **Agrega pisos** (vacíos o como copia de otro, para los pisos iguales) y pasa de uno a otro.
7. Todo se guarda solo, con versión, y se puede deshacer (RN-257). El resumen dice el área, los
   puestos, las salas, las oficinas y la capacidad total.

**Flujos alternativos**
- A1. Otra persona cambió la planta mientras tanto → no se pisa; se avisa y se recarga.
- A2. Un recinto quedaría fuera del piso o encima de otro → no se suelta ahí; vuelve a su lugar.

**Reglas de negocio:** RN-252, RN-254, RN-255, RN-256, RN-257, RN-258, RN-259, RN-260.

**Lo que queda abierto:** muros en ángulo y puertas; ubicar cada sede en el mapa (CU-B-09); las reservas (CU-B-13); los
miembros y empresas que reservan; tarifas.

**Estado en BLOKY Dev:** 🟡 (2026-10-11) — desplegado (`2a10ec0.bloky-e1f5ab7`) con BOB `gestion-581faf5`; cliente de prueba **Cowork Centro 93** (espacio de trabajo) aprovisionado, administrado por Olga Lucía Henao. Falta la prueba de Daniel. Código: `apps/bloky/src/features/planta/` y `apps/bloky-api/src/planta/`.

---

### CU-B-14
## CU-B-14 — Tu equipo: los colaboradores y sus horarios

> Para los dos negocios (RN-252). Daniel (2026-10-11): *que sea muy entretenido crearlos… y el
> horario fácil de ajustar en cualquier momento… que tengan movimiento, algo divertido*.

- **Actor principal:** Administrador o Delegado
- **Precondiciones:** CU-B-01; el cliente está aprovisionado.
- **Disparador:** la ficha «Equipo» del menú.
- **Resultado esperado:** Cada persona que trabaja en la copropiedad o en el espacio de trabajo
  está en BLOKY con su nombre, su cargo, su personaje y su horario de la semana; se ve quién está en
  turno ahora y quién cubre cada hora de hoy.

**Flujo principal**
1. Ve **la sala**: los colaboradores como personajes animados (respiran, parpadean, caminan,
   saludan al pasar el ratón). Quien está en turno camina por la zona de trabajo; quien no,
   descansa en la banca. Debajo, **«Hoy»** muestra quién cubre cada hora, con la hora actual.
2. **Crea un colaborador** como quien arma un personaje en un juego: (1) su nombre y su cargo, con
   hombres y mujeres mezclados en las tarjetas (el vigilante, la portera…); el cargo lo viste con su
   kit (gorra, ropa, lo de la mano, insignia); (2) **el creador de personajes**: primero **hombre o
   mujer** (cambia la figura y pone primero sus peinados; a la mujer no le ofrece barba), y luego
   galerías de piel, ojos, boca, cabello, color de cabello, barba, gafas, lo de la
   cabeza, ropa, color de la ropa, lo de la mano e insignia; cada opción se ve puesta sobre el mismo
   personaje, y 🎲 arma uno al azar; (3) un turno de un toque y los días. Se une al equipo con su saludo.
3. Toca a alguien para ver su ficha: cambia su nombre o su cargo («Ponerle la ropa de…» lo viste
   con el kit del cargo nuevo) y **edita su personaje** en el mismo creador.
4. **Ajusta el horario** en la grilla de la semana (RN-262), de dos maneras:
   - **Escribiendo las horas:** toca un turno y se abre una tarjeta con el día, «Desde» y «Hasta»
     (de media en media hora), con Guardar y Quitar; toca un hueco o «＋ Agregar turno» para crear
     uno, en uno o varios días. Si termina antes de empezar, pasa al día siguiente. Avisa del cruce
     antes de guardar.
   - **Con el mouse:** arrastra en un día vacío para crear, arrastra el turno para moverlo, y sus
     agarraderas de arriba y de abajo para cambiar el inicio o el fin (el borde va adonde está el
     cursor). También pone turnos de un toque en los días marcados.
   - **Actividades** (RN-264): con «＋ Agregar actividad» (o eligiendo «Actividad» en la tarjeta de un
     turno nuevo) agenda el almuerzo, una pausa activa, una capacitación o una actividad social, con su
     nombre y su color. Pueden ir en paralelo con un turno o con otras actividades (solo dos turnos no se
     cruzan); se dibujan rayadas encima del turno, lado a lado si se cruzan, y no suman horas de trabajo; en la ficha se
     ve «Almuerzo ahora» cuando toca.
5. Todo se guarda solo, con versión, y se deshace con Ctrl/Cmd + Z (RN-263).

**Flujos alternativos**
- A1. Un turno se cruzaría con otro de la misma persona → no se acepta; vuelve y se avisa.
- A2. Alguien deja de trabajar → se **retira** (no se borra) y se puede traer de vuelta.

**Acceso a la app** (RN-323, RN-350, RN-354; T-123, T-142, 2026-11-21): en la ficha del colaborador, «Dar acceso» con su
**celular y documento** (el nombre ya lo tiene), con la misma revisión que en Unidades; «Quitar acceso» lo finaliza. «Ver ›»
abre su **ficha con lo que llenó en ALICE** (documento, celular, correo, personaje, si ya entró). Mientras no haya entrado,
«Corregir datos» (RN-364).

**Reglas de negocio:** RN-261, RN-262, RN-263, RN-264; el acceso a la app, RN-323, RN-350, RN-353, RN-354, RN-364.

**Lo que queda abierto:** novedades del día (incapacidades, reemplazos), marcar llegada y salida,
avisos a los colaboradores, sus permisos en BLOKY (perfiles, CU-B-01) y que **cada colaborador
ajuste su propio personaje desde su app** con las mismas partes (RN-261).

**Estado en BLOKY Dev:** ⚪ (2026-10-11) — en `develop` de `Bloky-Idiky` (`develop` con el creador por partes, hombre y mujer, el horario con tarjeta y las actividades en paralelo), probado con la
API simulada; falta desplegar. Código: `apps/bloky/src/features/equipo/` y `apps/bloky-api/src/equipo/`.

---

### CU-B-08
## CU-B-08 — Tu equipo y sus grupos: el mundo

> Daniel (2026-10-21): *como si fuera un mundo… agregar el espacio donde está el grupo administrativo, una oficina, con
> sus turnos y descansos… la junta de copropiedad y las comisiones (convivencia, salud…) se conforman de residentes… la
> junta no tiene calendario individual pero sí como junta, cuando se reúnen*. Amplía CU-B-14 (los colaboradores).

- **Actor principal:** Administrador o Delegado
- **Precondiciones:** CU-B-01; el cliente está aprovisionado.
- **Disparador:** la ficha «Equipo» del menú.
- **Resultado esperado:** Todos los grupos de la copropiedad se gestionan desde un solo tablero: cada grupo de trabajo en su
  espacio, y el consejo y las comisiones con sus miembros y su calendario.

**Flujo principal**
1. Ve **el mundo, como un juego** (Daniel, 2026-10-21: *moverse por portales… un muñequito genérico… no dividamos en Turno y
   Descanso*): **un lugar a la vez, a escena completa** —un espacio de trabajo con su dibujo (garita, oficina, cuarto de
   herramientas, jardín, recepción, bodega u otro), o la sala de juntas del consejo o de una comisión—. **Tu muñequito**
   —**es tu personaje**: el de la persona que entró, el mismo en todas las copropiedades; tocándolo se personaliza con el
   creador del equipo (RN-297)— se mueve con las flechas (o W A S D) o tocando el piso. **Para ir a otro lugar** se pisa el
   **puerta «↩ Volver»**, que lleva al pasillo de su grupo (CU-B-16), y desde ahí se llega a cualquier lugar; arriba, la
   **barra de lugares** salta directo. *(2026-10-23: cada lugar es un cuarto isométrico con el arte de Kenney y su puerta
   «↩ Volver» lleva al pasillo de su grupo; la entrada y los pasillos están en CU-B-16, RN-300.)* **Sin adornos:** lo que se ve en un
   lugar tiene que servir para algo (Daniel, 2026-10-21). Todos comparten el espacio: quien
   está **en turno** camina, con su barrita verde; quien está **fuera** queda quieto y tenue, con 🌙 y **cuándo vuelve**
   («Vuelve L 6:00»). La primera vez, BLOKY propone
   **Portería y vigilancia**, **Aseo y mantenimiento** y **Administración**, y pasa a cada colaborador al suyo según su cargo.
2. **Agrega espacios** («＋ Espacio de trabajo»), les cambia el nombre y el dibujo, y los retira cuando no tienen a nadie.
3. Al crear un colaborador elige **dónde trabaja**; en su ficha lo cambia de espacio.
4. **Consejo y comisiones** son lugares del mundo, casitas del plano: la mesa con sus miembros sentados y,
   en un tablero, su próxima reunión (al tocarlo, su calendario). Crea el
   **consejo de administración** (uno) y las **comisiones** que necesite (convivencia, salud, seguridad…).
5. En cada uno, **los miembros**: «Agregar miembro» los **elige de los residentes** de las unidades (RN-351, 2026-11-21), con
   su cargo en el grupo (presidente —uno—, vicepresidente, secretario, vocal, **Delegado**, miembro, suplente). Aparecen con
   **el avatar que armaron en la app** y ordenados por cargo, en la lista y en su espacio del mundo (RN-352). Los que se
   escribieron antes a mano quedan «por vincular» hasta elegirlos de la lista.
6. Y **su calendario**: no tienen turnos, se reúnen. Programa reuniones presenciales (con lugar) o virtuales; a una virtual le
   **crea su sala con video** (CU-B-15), invitando a los miembros que tienen correo o celular.

**Flujos alternativos**
- A1. Un espacio con colaboradores no se retira: primero se pasan a otro.
- A2. Un miembro sale del grupo: queda retirado, no se borra. Una reunión cancelada queda en el calendario como cancelada (y su
  sala con video también se cancela).

**Reglas de negocio:** RN-294, RN-295, RN-296, RN-297, RN-351, RN-352 (y las de CU-B-14).

**Lo que queda abierto:** los permisos del consejo en ALICE (en la matriz de roles, con Justo, T-137); que una reunión que se cambia de
fecha mueva también su sala con video; actas y decisiones del consejo; el calendario de cada colaborador (novedades).

**Estado en BLOKY Dev:** 🟡 (2026-10-21) — desplegado (`c819b8a.bloky-3fb38ce`), probado en local con la API simulada (el
mundo, un consejo con su presidenta, una reunión virtual con su sala). Código: `apps/bloky/src/features/equipo/` (`grupos.tsx`)
y `apps/bloky-api/src/equipo/`. **2026-11-21:** el consejo se elige de los residentes, cargo Delegado y avatares (T-126).

---

### CU-B-16
## CU-B-16 — El mundo de la copropiedad

> Daniel (2026-10-21): *crear una conexión entre la estructura y este mundo… que como administrador, empleado, integrante de la
> junta o residente pueda no solo tener acceso a estas áreas para ver quiénes están trabajando, incluso después tener un chat…
> sino también navegar por el edificio de forma virtual, como un juego: que las zonas comunes definidas en Estructura las pueda
> visitar y tengan una representación gráfica*. Amplía CU-B-08 (el mundo del equipo).

- **Actor principal:** Administrador o Delegado (después: colaboradores, consejo, residentes desde ALICE)
- **Precondiciones:** CU-B-01; la copropiedad tiene su terreno en Estructura (CU-B-03).
- **Disparador:** la ficha **«Mundo»** del menú (abre en el plano); también desde «Equipo», con el lugar «Plano» o el portal del piso.
- **Resultado esperado:** Recorrer la copropiedad como un juego y llegar a cada lugar para ver quién está y, con el tiempo,
  hacer ahí lo que corresponde (reservar, avisar, conversar).

**Por partes:**

| Parte | Qué | Estado |
|---|---|---|
| 1 | **La entrada y los pasillos**, en cuartos isométricos con el arte de Kenney (ADR-0027): una puerta por grupo, un pasillo por grupo con las puertas de sus lugares, «Volver» siempre en el mismo sitio (RN-300) | 🟡 BLOKY Dev (2026-10-23) |
| 1c | **Decorar** cada cuarto: mover, girar, agregar o quitar muebles (T-118, RN-301) | 🟡 BLOKY Dev (2026-10-23); falta quién decora qué con los roles |
| 1b | **Adentro de una torre**: su vestíbulo con la portería y un **ascensor**; en cada piso, las puertas de lo que hay (gimnasio, terraza, salón, sótanos) | Pendiente |
| 2 | **Acciones en cada lugar**: reservar el salón o el BBQ (con CU-B-13), avisar una visita en la portería, horario y aforo del gimnasio o la piscina | Pendiente |
| 3 | **Quién ve qué**: colaboradores, consejo y residentes (con CU-B-07 y ALICE) | Pendiente |
| 4 | **Presencia y chat** con quienes están en un lugar (necesita tiempo real) | Pendiente |

**Flujo principal (parte 1)**

> Cómo se llegó aquí (2026-10-21 a 2026-10-23). Se probaron, en este orden: un mapa caminable con los dibujos del terreno;
> una plaza con los portales en fila; un plano con caminos en estrella; un plano en cuadrícula de calles. Daniel: *no me gusta
> como lo estamos planteando, me gustaba más como antes teníamos las puertas, era más sencillo de entender; solo nos faltaría
> entender cómo manejar la complejidad de muchas puertas*. Se volvió a las puertas, organizadas en pasillos como el castillo de
> un juego, y con arte de verdad: *la gráfica es muy de niño de 5 años* (ADR-0027).

1. Llega a **la entrada**: un cuarto isométrico (piso de baldosas, dos paredes con puertas y ventanas) con **una puerta por
   grupo** (RN-300): 🌳 Zonas comunes, 🧹 Equipo, 🏛️ Consejo y comisiones, 🏢 Torres. Si un grupo tiene un solo lugar, la
   puerta lleva directo a él.
2. Cada grupo es **un pasillo** con las puertas de sus lugares; nunca más de 6 por cuarto (si son más, el grupo se parte).
3. **«↩ Volver»** está siempre en el mismo sitio (la pared izquierda, adelante) y lleva un nivel atrás; vuelve a salir frente a
   la puerta del lugar de donde viene. El letrero dice dónde está: «Entrada › Zonas comunes › Salón social».
4. Se camina con las flechas (↑ hacia el fondo, → a la derecha) o tocando el piso; los muebles no se atraviesan. Al acercarse,
   la puerta se ilumina; al llegar, entra. Las torres dicen «por dentro llega pronto» (parte 1b).
5. **Cada lugar es su cuarto**, con muebles que dicen qué es: la portería (mostrador, monitor de cámaras), la oficina, la bodega
   (cajas, estantes), el jardín, la sala de juntas (mesa, televisor para las reuniones virtuales) y el salón social (sala,
   mesa, barra con cafetera). El gimnasio, la piscina y el parque, mientras llega su arte, son un salón de espera con su tono.
   Las personas están en sus puestos (los colaboradores con su turno, los miembros con su cargo).
6. Una **zona común** muestra su tablero honesto («Aquí podrás… pronto»); la sala de juntas, su próxima reunión.
7. Arriba, la **barra de lugares** salta directo.
8. **Decorar** (RN-301): «🛋️ Decorar» abre la barra de decorar. Toca un mueble y arrástralo (o muévelo con las flechas), gíralo
   (↻ o R), quítalo (🗑 o Supr), o agrega otro del catálogo (sala, oficina, comedor, plantas y exterior, tapetes, bodega).
   «Como venía» vuelve al diseño de BLOKY; «Guardar» lo deja así para todos. Lo nuevo no cae en el agua de la piscina.
9. **La piscina** tiene su agua hundida en el piso, con borde de piedra, las paredes de adentro, la escalera y el reflejo que se
   mueve; alrededor, la ducha, bancas y plantas. No se camina por el agua.

**Reglas de negocio:** RN-300 (las puertas y los pasillos); RN-301 (decorar); las de CU-B-08 y RN-297 (tu personaje); el elemento del espacio se valida con RN-294.

**Lo que queda abierto:** las torres por dentro con su ascensor (1b) y las etapas; decorar (1c, T-118); el arte del gimnasio,
y el parque (otro paquete de Kenney; la piscina ya tiene la suya); que el mundo también lo tenga el negocio «espacio de trabajo» con su planta.

**Estado en BLOKY Dev:** 🟡 (2026-10-23) — la entrada y los pasillos con el arte de Kenney, desplegados (`4a4b4f3.bloky-d510929`).
Probado en local con un terreno de ejemplo, tres espacios y un consejo de prueba: Entrada → Zonas comunes → Salón social →
«↩ Zonas comunes» (vuelve frente a su puerta) → «↩ Entrada» → Torres → Torre 1 avisa «pronto»; la bodega, la oficina y la sala
de juntas con sus miembros; en el celular cabe sin desbordarse. Código: `apps/bloky/src/features/equipo/mundo.tsx`
(`edificio`, `disenoDe`) y `sala-iso.tsx` (`SalaIso`, `acomodarPuertas`, `DISENOS`).

---

### CU-B-15
## CU-B-15 — Reuniones con video

> Para los dos negocios (RN-252). Daniel (2026-10-20): las reuniones son **de BLOKY**; BOB solo define
> si el cliente puede usarlas y **cuántas al mes**. Diagrama: `docs/diagramas/reuniones-y-usuarios.drawio`, página 2.

- **Actor principal:** Administrador o Delegado
- **Precondiciones:** CU-B-01; el cliente está aprovisionado y **tiene reuniones contratadas** en BOB: un
  plan o un servicio adicional con «Reuniones con video al mes» mayor que 0, en una contratación vigente.
- **Disparador:** la ficha «Reuniones» del menú.
- **Resultado esperado:** La reunión queda programada con su sala propia, cuenta contra el cupo de su mes
  y queda en la bitácora.

**Flujo principal**
1. Ve el mes (se cambia con ‹ ›), **cuántas reuniones ha programado y cuántas le permite lo contratado**
   (RN-276), y las reuniones del mes con su estado: programada, en curso, terminada o cancelada.
2. Toca **«Programar reunión»**: escribe el tema, la fecha, la hora (de Colombia) y la duración (de 15 minutos a
   4 horas), y agrega invitados con su nombre y su correo o celular (RN-277).
3. BLOKY confirma con BOB el cupo del mes, la guarda con una **sala que no se adivina** (RN-280) y la muestra
   con «Abrir sala» y «Copiar enlace».
4. A la hora, abre la sala; los invitados entran con el enlace y esperan en la sala de espera hasta que los admite.

**Flujos alternativos**
- A1. El mes ya llenó su cupo → no se programa; se cancela otra o se piden más a IDIKY (RN-278).
- A2. Lo contratado no incluye reuniones → la pantalla lo dice y no ofrece programar.
- A3. BOB no responde → no se programa (no se sabe si hay cupo); la lista sí se ve.
- A4. Cancelar: antes de que empiece y con un motivo; no se borra y libera el cupo (RN-279).

**Reglas de negocio:** RN-276, RN-277, RN-278, RN-279, RN-280.

**Lo que queda abierto (T-106):** que BLOKY **firme el pase** (JWT) para abrir la sala sin cuenta de Jitsi y que
Jitsi **la cierre a tiempo** (aviso 3 de Justo); **enviar las invitaciones** (correo, SMS o aviso en ALICE); registrar
la asistencia; y ligarla a las asambleas (RN-92, RN-94: hay decisiones que una reunión no presencial no puede tomar).

**Estado en BLOKY Dev:** 🟡 (2026-10-20) — desplegado (`dd5d598.bloky-c20ca05`, BOB `dd5d598.gestion-021a320`). Hoy la
sala se abre con una cuenta de Jitsi. Código: `apps/bloky/src/features/reuniones/` y `apps/bloky-api/src/reuniones/`.

### Segunda parte — entrar, conducir y cerrar (definida el 2026-11-03, ADR-0030, T-106)

> Daniel (2026-11-03). Lo de arriba sigue valiendo para programar y cancelar; esto define **quién entra
> y cómo se conduce**. Reemplaza lo de «Lo que queda abierto». Las reglas de votación (RN-309, RN-316)
> están **por confirmar con Mary**.

- **Actores:** el anfitrión y sus suplentes, el secretario, los propietarios o sus apoderados, y los
  invitados.
- **Precondición nueva:** al programar se definen **el anfitrión y sus suplentes** (RN-313), y si se
  quiere el secretario (RN-314); las invitaciones se otorgan hasta antes de empezar (RN-305).

**Flujo principal**
1. **Invitar:** la Administración, la Junta o el anfitrión agregan invitados (nombre y correo o
   celular). Al guardar, cada uno recibe **su enlace personal** (RN-329). Mientras BLOKY no envía
   correos (T-109), en la reunión se pulsa **«Copiar invitación»** (o «Copiar todas») y se envía por
   WhatsApp o correo; después, BLOKY lo enviará solo (RN-305). Los enlaces solo los ven quienes los
   reparten (RN-330).
1b. **El invitado entra:** abre su enlace (sin usuario ni contraseña), ve la reunión y, desde 30 minutos
   antes, pulsa «Entrar a la reunión»: el middleware le da un pase de invitado con su nombre (RN-329).
2. **Entrar:** cada persona pulsa «Entrar a la reunión» en ALICE o BLOKY; el middleware revisa su
   derecho (RN-304) y le entrega el pase firmado (RN-302). Desde ALICE puede pedir **«Enviarme el
   enlace al correo»** para entrar desde un computador (RN-311). Una conexión por persona (RN-307).
3. **Abrir:** quien llega antes espera; la reunión se abre cuando entra el anfitrión (RN-312). Si se
   desconecta, asume el siguiente suplente (RN-313).
4. **Conducir:** el anfitrión asigna al secretario si no estaba (RN-314). El secretario admite a los
   invitados de la sala de espera (RN-306), da la palabra y con ella la cámara y el micrófono, si no los
   abrió para todos (RN-315).
5. **Votar:** el secretario abre cada votación con su tiempo máximo (RN-316); se vota **en ALICE**
   (RN-310), un solo votante por unidad (RN-308).
6. **Cerrar:** al acercarse la hora prevista hay avisos; el anfitrión o el secretario la extienden o
   la terminan (RN-312). Al cerrarse salen todos.

**Flujos alternativos**
- B1. Quien dio poder entra: ve y oye, no vota (RN-308).
- B2. Revocar un poder dentro de la ventana de la reunión: no se puede (RN-309).
- B3. La misma persona entra desde otro aparato: la conexión anterior sale (RN-307).
- B4. Alguien sin derecho ni invitación pide el pase: no se le da (RN-304).
- B5. Una votación se acaba sin quórum: el secretario la extiende, sin superar su tiempo fijado (RN-316).
- B6. El invitado abre su enlace antes de tiempo: ve a qué hora puede entrar y «Volver a revisar» (RN-312).
- B7. Se quita a un invitado de la lista, o la reunión se cancela: su enlace deja de servir (RN-329).

**Reglas de negocio:** RN-302 a RN-317, RN-329, RN-330.

### Plan de construcción (2026-11-03)

T-106 **no se puede construir completo todavía**: depende de piezas que no existen. Se hace por
partes, empezando por lo que sí se puede.

| Pieza que falta | Para qué la necesita | Estado | Quién |
|---|---|---|---|
| Envío de correos | Invitaciones (RN-305) y «Enviarme el enlace al correo» (RN-311) | ❌ BLOKY no envía correos: es **T-109** | Daniel |
| Propietarios por unidad y coeficientes | Quién vota por qué unidad (RN-304, RN-308) | ❌ **CU-B-06** y **CU-B-07** por escribir. Hoy el directorio sabe que alguien es propietario de la copropiedad, no de qué unidad | Daniel, con Mary |
| Asambleas y votaciones en BLOKY | El secretario abre votaciones; se vota en ALICE (RN-310, RN-316) | ❌ Existen en la maqueta (`apps/pwa`), no en BLOKY. RN-309 y RN-316 **por confirmar con Mary** | Mary define, Daniel construye |
| Jitsi en modo de pases | Que Jitsi rechace a quien no traiga pase | ⏳ Aviso 3 | Justo |
| ALICE | «Entrar a la reunión», el enlace al correo y votar | ⏳ | Justo |

**Primera entrega (middleware y BLOKY, Daniel):**

1. Par de llaves: la privada en los secretos del middleware, la pública para Jitsi (RN-302).
2. Al programar: anfitrión, suplentes y secretario opcional, entre personas del directorio (RN-313, RN-314); el título libre (RN-303).
3. Estados *programada → abierta → cerrada*, con abrir, extender, terminar y asignar secretario solo por el anfitrión o el secretario (RN-312, RN-314).
4. «Entrar a la reunión»: el middleware comprueba el derecho con lo que hoy existe (su rol en la reunión, invitado, o asignación de propietario en la copropiedad) y entrega el pase firmado con su rol (RN-302, RN-304). El formato, en [ADR-0030](../adr/0030-autorizacion-de-las-reuniones-con-video.md#formato-del-pase-propuesta-por-acordar-con-justo).
5. Pantallas en BLOKY para todo lo anterior, pruebas del middleware y despliegue en BLOKY Dev.

**Estado de la primera entrega (2026-11-03):** ✅ hecha en `Bloky-Idiky` (`develop`, rama
`feature/T-106-pase-reuniones`) y desplegada en BLOKY Dev. El pase se pide en
`POST /api/c/:id/reuniones/:rid/entrar` y la llave pública se sirve en
`/api/jitsi/llaves/<sha256 de idiky-reuniones-1>.pem`. La llave privada la crea `infra/bloky/secretos.sh`. **Detalles
fijados al construir, por confirmar con Daniel:** la Administración entra por derecho (RN-304); se entra desde 30
minutos antes (RN-312); hasta 5 suplentes, y el suplente que abre o asume conduce (RN-313); se extiende de a 15
minutos, hasta 4 horas cada vez (RN-312). Probado con pruebas del middleware (reglas y una firma real verificada con
la llave pública); **la pantalla no se ha probado con una reunión real**.

**Editar una reunión (2026-11-04, RN-317):** mientras siga programada se corrige todo menos la sala, con
«Editar» en la lista (`POST /api/c/:id/reuniones/:rid/editar`). Salió al probar: una reunión puesta a otra hora
por error no tenía arreglo. En BLOKY Dev (`9cb0cbe.bloky-dfc28d4`).

**Jitsi en modo de pases (2026-11-04):** en la primera prueba, Jitsi aún tenía cuentas internas y no reconocía al
anfitrión ni al suplente. Se pasó a `AUTH_TYPE=jwt` con la llave pública del middleware (`Jitsi-Streaming-Idiky`,
`infra/jitsi/comun.env`) y BLOKY manda el pase (`BLOKY_JITSI_ACEPTA_PASES=si`; con `no`, el enlace va sin pase).
**La puerta ya está cerrada:** probado con pases reales, el anfitrión entra como moderador, el participante como
participante y sin pase no se entra. **Falta en Jitsi:** que la sala espere al anfitrión, cámara y micrófono por
permiso y avisar quién entra y sale (Justo). Después, en este orden: lo que falta de Jitsi (Justo) →
T-109 (correos: invitaciones y enlace) → CU-B-06 y CU-B-07 (unidades y propietarios) → asambleas y
votaciones en BLOKY (con Mary) → ALICE (Justo).

### Tercera parte — sala de espera, asistencia, correos y participaciones (2026-12-03; T-246, T-247 y T-248)

> Daniel (2026-12-03): la sala de espera, la cámara y el micrófono y la asistencia **se manejan desde Jitsi**; las reglas de
> quien pide la palabra **son de cada reunión** y pueden cambiar entre asambleas; quien agota sus participaciones puede pedir
> más, y **solo el anfitrión o el secretario deciden**. Esta parte está escrita para que de aquí salgan los manuales:
> los nombres entre «comillas» son los que se ven en pantalla.

**Quién es quién en una reunión**

| Papel | Quién es | Qué puede hacer de lo que sigue |
|---|---|---|
| **Anfitrión** | Quien se escogió al programar (por defecto, quien la programa). Si falta, el **suplente** que la abre o la asume ocupa su lugar | Admite invitados, modera micrófonos, da la palabra, da tiempo de más, concede o niega participaciones, envía correos, ve la asistencia |
| **Secretario** | Opcional; se asigna al programar o durante la reunión | Lo mismo que el anfitrión |
| **Administración** | Administrador y Delegado, aunque no conduzcan | Envía correos y ve la asistencia. No da la palabra ni concede participaciones si no conduce |
| **Participante** | Quien entra por derecho propio: el propietario, su apoderado, la Administración | Entra directo al video, pide la palabra, pide más participaciones |
| **Invitado** | Una persona de fuera, con su enlace personal | Entra al video cuando lo admiten. No pide la palabra desde su enlace ni vota |

#### A. La sala de espera (RN-520)

1. Toda sala de video **nace con la sala de espera encendida**. Nadie tiene que activarla.
2. Quien entra con **«Entrar»** desde BLOKY o desde ALICE **pasa directo**: el anfitrión, los suplentes, el secretario y los
   participantes. Jitsi muestra primero su pantalla «Entrar a la reunión», con el nombre de la persona ya puesto.
3. El **invitado** abre su enlace personal, ve a qué reunión lo invitaron y pulsa **«Entrar a la reunión»**. En Jitsi le
   aparece **«Pidiendo entrar a la reunión…»** y espera.
4. A quien modera le sale, abajo a la izquierda, el aviso **«Quiere unirse a la reunión»** con el nombre del invitado y los
   botones **«Admitir»** y **«Rechazar»**. También puede admitirlo desde la lista de participantes.
5. Admitido, el invitado entra con su nombre. **El nombre es el de su invitación y no se puede cambiar** dentro de la sala.

- Si quien modera sale un momento, la sala de espera **sigue encendida**: los invitados esperan a que vuelva.
- Un enlace de invitado que se reenvía a otra persona entra con el nombre del invitado original: por eso es personal.
- Sin pase no se entra: el enlace de la sala, a secas, no sirve.

#### B. La cámara y el micrófono (RN-315)

1. **Todos entran con el micrófono apagado.** Cada quien lo enciende cuando va a hablar.
2. Si la mesa quiere que el micrófono se abra **solo con permiso**: quien modera abre la **lista de participantes**, pulsa
   **«⋯»** (abajo, junto a «Silenciar a todos») y, bajo **«Permitir a los asistentes»**, desmarca **«Desmutearse a sí
   mismos»** (y, si quiere, «Iniciar su vídeo»).
3. Desde ahí, quien quiera hablar levanta la mano en Jitsi y quien modera le pide activar el micrófono.
4. **«Silenciar a todos»** apaga los micrófonos de una vez.

Esto es de Jitsi: BLOKY no lo enciende ni lo apaga. **Hoy el micrófono no se abre solo cuando se da la palabra** (ver «Lo que
falta»).

#### C. La asistencia al video (RN-521)

1. Jitsi le avisa al middleware cada vez que alguien **entra** a la sala o **sale** de ella. No hay que hacer nada.
2. En **Reuniones**, en la tarjeta de una reunión **en curso o terminada**, la Administración y quien conduce abren
   **«Asistencia al video»**.
3. Por cada persona se ve: **a qué hora entró**, **a qué hora salió** (o «sigue en la sala»), **cuánto tiempo estuvo** y, si
   entró varias veces, cuántas. Los invitados aparecen marcados como «invitado».
4. Con la reunión en curso, la lista se actualiza sola cada 15 segundos.

- Dos conexiones a la vez de la misma persona (dos pestañas) **cuentan una sola vez** en el tiempo.
- **Dice quién estuvo conectado, no por qué unidad ni cómo votó.** El quórum y el voto de una asamblea se llevan aparte, por
  unidad, en el tablero (RN-429).
- Las reuniones hechas antes del 2026-12-03 no tienen este registro.

#### D. Los correos (RN-522, RN-523)

1. **A los invitados se les escribe solo.** Al guardar la reunión (al programarla o al editarla), a cada invitado **que tenga
   correo** le llega la invitación: a qué lo invitan, cuándo, quién la conduce y **su enlace personal**. A quien solo tiene
   celular, quien conduce le copia el enlace con **«Copiar invitación»** y se lo manda.
2. **A los propietarios los cita una persona, con un botón, y solo a una asamblea.** En la tarjeta de la reunión programada se
   abre **«Correos»** y se pulsa **«Enviar la citación (N)»**. BLOKY pregunta «Se le va a enviar la citación por correo a N
   personas. ¿Enviar?». Le llega a **cada propietario vigente con correo**, una vez aunque tenga varias unidades, con la clase
   de asamblea, el tema, la fecha y la hora y **el orden del día tal como está escrito**.
3. En **«Correos»** se ve, por cada persona, cómo va: **sin enviar**, **enviado**, **enviado antes de cambiar la fecha**,
   **no salió** o **no tiene correo**. De su correo se muestra solo una pista (`a•••@dominio`).
4. **Si la reunión cambia de fecha u hora**, a los invitados se les vuelve a escribir al guardar. A los propietarios hay que
   volver a pulsar el botón: la lista muestra quiénes tienen la fecha anterior.
5. **«Volver a enviar a todos»** repite el correo a todos los que tienen uno.
6. **Al cancelar** la reunión, a quien ya tenía una invitación o una citación le llega un aviso con el motivo, una sola vez.

- Los correos se envían **solo mientras la reunión esté programada**; abierta, terminada o cancelada, ya no.
- Salen de a uno por segundo: una citación a un edificio grande tarda varios minutos. La pantalla dice «Se están enviando…».
- **«Enviado» quiere decir que el correo salió, no que la persona lo leyó.**
- **El correo no reemplaza la convocatoria que exija el reglamento.** Es un medio más; BLOKY no afirma que con él se cumplió
  el plazo de citación.
- Los correos salen de `no-responder@idiky.com` y nadie lee las respuestas (`infra/correo-ses.md`).

#### E. Las participaciones y el tiempo de cada quien (RN-426, RN-524, RN-525)

**Al programar** una reunión con agenda, en **«La palabra»**, se escogen las reglas **de esa reunión**:

| Lo que se escoge | Opciones | Si no se cambia |
|---|---|---|
| «Cada intervención» | 1 a 5 minutos | 2 minutos |
| «Intervenciones por punto» | 1 a 20 | 6 |
| «Veces por persona en un punto» | 1 a 3 | 1 |
| «Veces por persona en toda la reunión» | 1 a 20, o «Sin tope» | 5 |
| «Cada extensión de tiempo» | 30 segundos, 1 minuto, 1 minuto y medio, 2 minutos | 30 segundos |
| «Extensiones por intervención» | 1 a 5 | 1 |
| «Participaciones de más que se pueden conceder a una persona» | «Ninguna: no se pueden pedir», o 1 a 5 | 2 |

Se pueden corregir mientras la reunión siga programada. **Abierta, ya no cambian.**

**Durante la reunión**, en el tablero (Reuniones → «Conducir la agenda» o «Ver cómo va»), en la tarjeta **«La palabra»**:

1. **Antes de pedirla**, cada persona lee cuántas le quedan: *«Te quedan 1 participación en este punto y 3 en toda la
   reunión. Cada una dura 2 min.»*
2. Pulsa **«✋ Pedir la palabra»** y entra a la fila. El texto cambia a *«Estás en la fila: esta participación ya cuenta.
   Después te quedan…»*. Puede salirse con **«Ya no quiero la palabra»**, y no le cuenta.
3. Quien conduce pulsa **«Dar la palabra a …»**. A todos les aparece quién habla, una barra y **el reloj con lo que le
   queda**. A quien habla le aparece además, en grande: *«Tienes la palabra. Te quedan 1:45 de 2:00.»*
4. A los **5 segundos** del final suena un pitido (cada quien lo activa una vez con «🔔 Activar el pitido»). **Al acabarse el
   tiempo se pierde la palabra sola.**
5. **Darle más tiempo:** quien conduce pulsa **«Dar 1 minuto más (1 de 2)»**. El reloj de todos suma ese tiempo. Cuando se
   dieron las que permite la reunión, el botón desaparece.
6. **Cuando a alguien no le quedan participaciones**, lee *«No te quedan participaciones en este punto.»* y, si la reunión lo
   permite, le aparece **«Pedir más participaciones»**.
7. Al pulsarlo lee *«Pediste más participaciones. El anfitrión o el secretario deciden.»* Al anfitrión y al secretario les
   aparece **«Piden más participaciones»**, con el nombre de la persona, cuántas ya se le concedieron y los botones
   **«Conceder una»** y **«Negar»**.
8. **Concedida**, a la persona le vuelve a quedar una participación (*«Te han concedido 1 de más.»*) y puede pedir la palabra.
   **Negada**, lee quién no se la concedió y no puede volver a pedirla **en ese punto**; en otro punto sí.

- Una participación de más **sube en uno** el tope de la persona en el punto en que la pidió y en toda la reunión. La fila
  del punto sigue teniendo su máximo («Intervenciones por punto»).
- Una solicitud que nadie resolvió **se da por negada al pasar al punto siguiente**.
- Quien conduce puede **«Anotar a alguien del salón»** (con su nombre) o a quien presenta el punto, que **no cuenta** en los
  máximos.
- **Solo deciden el anfitrión y el secretario.** El suplente decide únicamente si abrió la reunión o la asumió, es decir,
  si está haciendo de anfitrión. El Administrador que no conduce no concede.
- A una reunión programada antes del 2026-12-03 le valen las reglas de entonces: una extensión de 30 segundos y sin
  participaciones de más.
- No se guarda lo que la persona dijo: solo quién habló, en qué punto, cuándo y cuánto.

#### F. El video y el tablero en la misma pantalla (RN-526, ADR-0038)

1. Con la reunión **abierta**, quien conduce entra por **Reuniones → «Conducir la agenda»**; los demás, por **«Ver cómo va»**.
2. Arriba a la izquierda está la tarjeta **«Video»**. Se pulsa **«Entrar al video aquí»**.
3. **La primera vez, el navegador pregunta si BLOKY puede usar la cámara y el micrófono.** Hay que aceptar: sin eso se ve y se
   oye a los demás, pero no se puede hablar. (El permiso que ya se le había dado a Jitsi en otra pestaña no sirve aquí.)
4. El video queda a la izquierda. A la derecha siguen el **punto en curso** con su reloj y **«La palabra»**: quién habla, la
   fila, cuántas participaciones le quedan a quien mira y, cuando habla, *«Tienes la palabra. Te quedan 0:53 de 1:00.»*
5. Sobre el video dice **«Tu micrófono está apagado»** o **«encendido»**.
6. **Al recibir la palabra, el micrófono se abre solo** (*«Tienes la palabra: se abrió tu micrófono.»*). **Al terminar, o al
   acabarse el tiempo, se cierra solo** (*«Terminó tu intervención: se cerró tu micrófono.»*). A quien conduce no se le cierra.
7. **«Salir del video»** cierra el video y deja el tablero.

- Si la persona ya estaba en el video en otro aparato o en otra pestaña, BLOKY pregunta: **«Traer la reunión aquí»** o
  **«Dejarla donde está»** (una persona, un dispositivo).
- **«Entrar»**, en la lista de Reuniones, sigue abriendo el video en otra pestaña, sin tablero. Sirve si el video no carga aquí.
- Las reuniones **sin agenda** no tienen tablero: se entra con «Entrar».
- El micrófono lo mueve el navegador de cada quien, y la persona puede volver a tocarlo. **Quien de verdad silencia es quien
  modera, desde Jitsi** (sección B). El invitado, que entra por su enlace, no tiene tablero.

**Reglas de negocio de esta parte:** RN-315, RN-426 a RN-428, RN-520 a RN-526.

**Estado (2026-12-03):** 🟡 en BLOKY Dev (`bdfde6e.bloky-2c2bdfa`) y Jitsi Dev (`513bb6a.jitsi-074a32c`). Código:
`Bloky-Idiky/apps/bloky-api/src/reuniones/{rutas,avisos-jitsi,correos}.ts`, `apps/bloky/src/features/reuniones/{TableroAgenda,AsistenciaVideo,CorreosReunion}.tsx`
y `Jitsi-Streaming-Idiky/infra/jitsi/{comun.env,idiky-eventos.cfg.lua}`.

**Probado en «Pruebas IDIKY»:** el anfitrión pasa directo, el invitado espera y se admite, y la asistencia queda anotada
(«Prueba T-246»); la invitación sale sola, y a una dirección que el servicio rechaza queda como «no salió» («Prueba T-247»);
dos correos reales aceptados por el servicio hacia el correo de quien prueba, la invitación y su reenvío por cambio de hora
(«Prueba de correo»); y pedir, dar, extender dos veces (la tercera no), agotar, pedir más, no poder pedir dos veces,
conceder y volver a pedir («Prueba T-248»).

**Sin probar:** que ALICE entre igual tras el cambio de Jitsi; rechazar a un invitado; la moderación de micrófonos con varias
personas; una citación a muchos propietarios; el aviso de cancelación; negar una solicitud desde la pantalla; y todo lo de la
palabra con **dos personas distintas** (se probó con una sola, que conducía y pedía).

**Lo que falta:**
- **Probar que el micrófono se abre y se cierra con la palabra** (sección F). El video dentro de BLOKY ya carga, pero en la
  prueba el navegador no tenía el permiso de micrófono para BLOKY y ese permiso lo da una persona.
- **ALICE** (Justo): mostrar el contador, el reloj propio y «Pedir más participaciones». Contrato en `docs/avisos/justo.md`.
- Cambiar las reglas de la palabra con la reunión ya abierta (hoy no se puede).
- El acceso de producción del correo, antes de citar a un edificio real.

---

### CU-B-06
## CU-B-06 — Las unidades de la copropiedad, con su código

> Daniel (2026-11-05): *el proceso para crear residentes inicia por crear la distribución de la propiedad, generando cada unidad
> con su código dentro de la propiedad; esto se puede hacer una vez esté definida toda la estructura, también si se hace
> cargando el documento de reglamento en PDF*. Decisión: [ADR-0032](../adr/0032-residentes-colaboradores-e-ingreso-de-alice.md).

- **Actor principal:** Administrador o Delegado
- **Precondiciones:** CU-B-03 (la estructura armada) o CU-B-10 (el reglamento confirmado).
- **Resultado esperado:** cada unidad (apartamento, casa, oficina, local, parqueadero, depósito…) existe con un **código único
  en la copropiedad** (`T2-502`, RN-318), lista para crearle su residente (CU-B-07).

**Flujo principal**
1. Abre **Unidades**: ve las unidades por estructura, con su código, piso, tipo, área y coeficiente.
2. Si salieron del reglamento (CU-B-10), ya están. Si la estructura se armó a mano, pulsa **«Generar desde la estructura»**:
   BLOKY crea las que faltan con su identificador y su código (RN-319), sin tocar las que existen.
3. Puede **editar el código** de una unidad (RN-318).
4. **Ninguna unidad vigente queda escondida** (RN-345, 2026-11-21): las que quedaron sin estructura en el terreno se ven en
   el grupo **«Sin estructura»**, con la estructura quitada y el aviso; el resumen las cuenta aparte. Las retira
   la propia Administración con **«Retirar estas unidades»** (RN-347; solo las que no tienen residentes); el informe de RN-346 es el
   respaldo de soporte.
5. **«Retiradas»** (RN-347): lo retirado por lote —cuándo, quién, cómo, cuántas— con sus unidades; el último «Empezar de nuevo»
   se puede **restaurar** si no se armó nada encima.

**Lo que queda abierto:** el coeficiente a mano y el sugerido por área; la carga desde Excel; la matrícula inmobiliaria.

**Estado:** 🟡 BLOKY Dev (2026-11-05): ficha «Unidades» con el código, «Generar desde la estructura» y editar el código (T-120). **2026-11-21 (T-140):** el grupo «Sin estructura» en `feature/T-140-unidades-huerfanas`, sin desplegar.

---

### CU-B-07
## CU-B-07 — Los residentes de cada unidad

> Daniel (2026-11-05): *se crean desde BLOKY y solo los puede crear el Administrador y el Delegado, pero solo se crea un residente
> por unidad; este residente obtiene el rol administrador de su unidad y puede crear otros residentes solo de su unidad…*
> Decisión: [ADR-0032](../adr/0032-residentes-colaboradores-e-ingreso-de-alice.md). Contrato con ALICE:
> [docs/20](../20-alta-e-ingreso-desde-alice.md).

- **Actor principal:** Administrador o Delegado (en BLOKY); el administrador de la unidad (en ALICE)
- **Precondiciones:** CU-B-06 (la unidad existe con su código).
- **Resultado esperado:** cada unidad tiene su administrador, que entra a ALICE y gestiona a los de su unidad.

**Flujo principal (BLOKY)**
1. En **Unidades**, elige una unidad sin administrador y escribe **nombre, celular, tipo y número de documento** del residente
   (todo obligatorio desde el 2026-11-21, RN-354). El celular y el documento traen el **país de la copropiedad** por defecto
   (🇨🇴 +57); «🌎 Otro país» solo si hace falta, y pueden ser distintos (RN-360, RN-361). El documento y el celular se validan
   con la regla de su país, que define BOB (RN-358, RN-359).
2. **BLOKY revisa antes de crear** (RN-353, RN-354): si el documento ya está en IDIKY con otro celular, lo dice con el celular
   oculto (`300•••567`) y la Administración **acepta ese celular** o no continúa; si el celular es de otra persona, no se deja
   (un celular, una persona). Luego lo crea como **administrador de la unidad** (RN-320). **Nunca existe una persona sin
   documento.**
3. Puede **bloquear, desbloquear o finalizar** a cualquier residente, por unidad (RN-324).
4. **Para muchas unidades a la vez** (RN-328, RN-355): «⬇ Descargar CSV», llena en Excel **nombre, celular,
   `tipo_documento`, `numero_documento`** (y `pais_documento` si no es el de la copropiedad) del primer residente de cada
   unidad y «⬆ Cargar CSV». Cada fila pasa por la misma revisión del paso 2. El CSV es una **plantilla**: trae todas las unidades, también las que faltan por
   generar desde la estructura. BLOKY muestra qué hará con cada fila —crear, ya estaba, sin celular o error con su línea y
   motivo— y solo crea al confirmar (si hace falta, genera primero las unidades).
5. **Ve cómo está conformada cada unidad** (RN-348, 2026-11-21): en la tabla, cuántas personas, mascotas e invitados vigentes
   tiene; al tocarla, su **ficha** con las personas (rol, celular, si ya entró a ALICE, quién la agregó), las mascotas, los
   invitados con su vigencia y el **historial** de quienes salieron. Filtros (*sin administrador*, *sin entrar aún*, *con
   invitados vigentes*, *con bloqueados*) y un resumen arriba. Desde la ficha **bloquea, desbloquea o retira** a cualquiera, sin
   editar sus datos personales (RN-349).
6. **Corrige a alguien que todavía no ha entrado** (RN-364): mientras la persona nunca haya entrado a ALICE, «Editar» en su
   ficha deja cambiar su nombre, celular y documento, con las mismas revisiones. Después de su primer ingreso, solo ella cambia
   sus datos desde la app (RN-357).

**Flujo principal (ALICE, Justo)**
1. La persona entra con su **celular** (con el país, 🇨🇴 +57 por defecto) y el código por WhatsApp. La primera vez escribe su
   **documento**, que **debe coincidir** con el que reportó la Administración (RN-356); luego, un **correo validado con un
   código** y sus datos básicos (el correo: por construir, T-143). Contrato: [docs/20](../20-alta-e-ingreso-desde-alice.md).
2. Ve **dónde está** —sus copropiedades, sus unidades y su rol en cada una— y elige a qué unidad entrar (RN-326).
3. Si es administrador de la unidad, agrega **residentes** (administradores o no), **mascotas** (sin usuario) e **invitados**
   con fecha de inicio y de fin (RN-321); a las personas, con su documento y la misma revisión de RN-354.

**Reglas de negocio:** RN-320 a RN-328, RN-163, RN-166; la composición de cada unidad, RN-348 y RN-349; una persona, un
documento, un celular, RN-353 a RN-357; varios países, RN-358 a RN-363; corregir antes del primer ingreso, RN-364; quién vota,
RN-365; los colaboradores entran con su celular (RN-323) y su ficha (RN-350), desde Equipo (CU-B-14).

**Lo que queda abierto:** el correo con código y el cambio de celular o correo en ALICE (T-143, Justo); los países en ALICE
(T-146); en Dev, las dos «Mary» que comparten celular (por eso aún no hay índice único de celular en la base); conciliar con
Mary el peso del voto (RN-365, aviso a Mary §4; el apoderado externo quedó aceptado el 2026-12-02, decisión 27). *Resueltos el 2026-11-21:* quién vota (T-127), el
consejo vinculado a sus residentes (T-126).

**Estado:** 🟡 BLOKY Dev (2026-11-05): en «Unidades», crear al administrador de cada unidad, bloquearlo y retirarlo (T-121, T-122); **2026-11-21:** la composición de cada unidad, filtros, resumen y ficha con historial (RN-348, RN-349, T-141, `6634b5a.bloky-e5640b7`); el ingreso de ALICE y la gestión de la unidad en el middleware (T-124, docs/20). **2026-11-21 (tarde):** documento obligatorio con revisión previa y celular único (T-142), países y «Otro país», editar antes
del primer ingreso (T-145, `bloky-bd4a324`). Falta ALICE (T-125, T-143, T-146, Justo).

---

### CU-B-18
## CU-B-18 — Quién entra y con qué rol: los roles de BOB asignados a personas

> Daniel (2026-11-21): *el Administrador o Delegado usará los perfiles o roles que desde BOB se definan, para mantener
> estandarizado todo el desarrollo.* Reemplaza el borrador de la mañana (perfiles libres por copropiedad).
> Decisión: [ADR-0034](../adr/0034-roles-desde-bob-matriz-de-permisos-e-impersonacion.md). Lo de BOB: [docs/13 §9](../13-bob-copropiedades-y-contratos.md).

- **Actor principal:** Administrador o Delegado.
- **Actor secundario:** la persona que recibe el rol.
- **Precondiciones:** CU-B-01; BOB ya definió los roles y su matriz de permisos (docs/13 §9).
- **Disparador:** la ficha **«Usuarios»** del menú, que solo ven el Administrador y el Delegado (RN-338).
- **Resultado esperado:** cada persona que trabaja o participa en la copropiedad entra a BLOKY o a ALICE con los roles que
  le corresponden, y ve y hace solo lo que la matriz de BOB permite a esos roles.

**Flujo principal**
1. En **Usuarios** ve a todas las personas con rol en la copropiedad, agrupadas por categoría (Administración, Consejo de
   administración, Colaboradores, Residentes), con sus roles, su estado y desde cuándo. El Administrador y el Delegado
   aparecen fijos: los asigna BOB.
2. **Agrega a una persona:** escribe su tipo y número de documento. Si ya está en el directorio de IDIKY, BLOKY muestra su
   nombre y la pista de su celular y correo; si no, pide su nombre y un celular o un correo (RN-267, RN-338).
3. Elige uno o varios **roles de la categoría Colaboradores** del catálogo de BOB (Secretaría, Seguridad, Aseo,
   Mantenimiento, Contador, Revisor fiscal…) y, si quiere, la fecha **hasta**. Guarda. BLOKY muestra qué podrá ver y hacer,
   leído de la matriz.
4. Los demás roles nacen donde ya se gestionan: los del **Consejo de administración** al ser miembro en CU-B-08 (el
   presidente del consejo tiene el rol Presidente); los de **Residentes** en CU-B-07 y desde ALICE (RN-320, RN-321).
5. La persona entra como cualquiera (CU-B-01 en BLOKY, docs/20 en ALICE). Ve solo los módulos en los que alguno de sus roles
   tiene permiso (RN-339).
6. La Administración puede **quitarle un rol, bloquearla, desbloquearla o retirarla**; el efecto es inmediato (RN-336).

**Flujos alternativos**
- A1. El documento es del Administrador o del Delegado de esta copropiedad → ya entra con su rol; no se le agregan
  colaboradores desde aquí.
- A2. La persona existe pero sin celular ni correo utilizables → se avisa: no podría entrar. Sus datos de contacto **no se
  cambian desde aquí** (RN-338).
- A3. Alguien entra a un módulo que su rol no permite (por un enlace guardado) → «Tu rol no incluye este módulo»; el
  middleware responde 403 (RN-336).
- A4. Alguien sin «Usuarios» intenta asignar roles → el middleware responde 403 (RN-338).

**Reglas de negocio:** RN-333 a RN-342; RN-161 y RN-327 (ampliadas por RN-339), RN-163, RN-261, RN-267, RN-295.

**Lo que queda abierto**
- **Avisarle a la persona** que ya tiene acceso (WhatsApp o correo con el enlace), ¿sí?
- **El voto** en las asambleas (quién, cómo, poderes): aviso abierto a Mary, no se configura en la matriz (RN-337).
- La marca de **propietario o arrendatario** en cada unidad (T-127).

**Como quedó construido (T-134, 2026-11-24)**
- La persona nueva nace con su **nombre y su celular** (el correo es opcional): el código para entrar va al celular.
- El Consejo y los Residentes se muestran **contados**, con el enlace a Equipo y a Unidades, donde se manejan; los roles del
  Consejo todavía no dan permisos (T-126).
- Quien tiene un cargo en Equipo aparece con el rol que le da su cargo; ese se cambia en Equipo.
- Qué pide cada pantalla de BLOKY en la matriz: RN-384. Qué es un rol asignado: RN-385. Con qué roles entra cada quien: RN-386.

**Estado:** 🟡 En BLOKY Dev (2026-11-24, T-134), probado por la API. Sigue: T-136 (impersonación), T-137 (ALICE).
