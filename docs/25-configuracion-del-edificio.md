# 25 — La configuración del edificio: qué es, qué tiene y cómo está hecha

> **Estado:** 🟢 construida en BLOKY Dev (Daniel + IA, 2026-12-02). Este documento es **el mapa del módulo**: qué hace
> cada sección, dónde vive cada cosa, qué se probó, qué falta y a quién se le preguntó qué. El **marco legal** con las
> citas completas está en [`24-coeficientes-modulos-y-voto.md`](./24-coeficientes-modulos-y-voto.md); las **reglas**, en
> [`05-modelo-de-datos.md`](./05-modelo-de-datos.md) (RN-410 a RN-417); el **contrato para ALICE**, en
> [`20-alta-e-ingreso-desde-alice.md`](./20-alta-e-ingreso-desde-alice.md) §5.
>
> **No es un concepto legal.** IDIKY informa lo que dice la norma; el edificio decide, con su asesoría.
>
> **Relacionados:** T-182 a T-188 · RN-410 a RN-417 · RN-19, RN-28, RN-211 (Mary) · T-106 (asambleas)

---

## 1. Qué es

Una página de BLOKY, en **«Mi copropiedad» → Configuración**, donde el Administrador y el Delegado dejan dicho **cómo
funciona su edificio** en lo que la ley y su reglamento regulan: qué tipo de edificio es, sus coeficientes, cómo se vota,
sus sectores, cómo se cobra la mora y qué multas tiene.

**De dónde salió** (Daniel, 2026-12-02): *«hay cosas que legalmente no logramos resolver… tenemos que permitir que sea el
edificio quien configure todas estas particularidades… de acuerdo a como su abogado o revisor fiscal se los recomienda;
igualmente ofreceremos información»*.

**Lo más importante que hay que saber hoy:** la página **guarda decisiones**. Todavía **ninguna votación, cuota, interés
ni multa se calcula con ellas**, porque BLOKY no tiene asambleas ni cartera. Cuando existan, leerán de aquí.

## 2. Los principios (no se negocian)

| # | Principio | Cómo se cumple |
|---|---|---|
| 1 | **El edificio decide; IDIKY informa** | Ninguna opción está bloqueada. Lo que se sale de la norma **se avisa** y se deja guardar |
| 2 | **Cada opción explica la norma** | El ícono **i** abre qué dice la norma, con el artículo, una cita corta literal, el enlace y la fecha en que se verificó |
| 3 | **Se cita la ley, nunca un código interno** | En pantalla no aparece `RN-…`; una prueba automática lo revisa |
| 4 | **Una cita sin verificar no se muestra** | Cada cita se comprobó contra el texto de la ley o la sentencia antes de entrar al catálogo |
| 5 | **Lo sugerido sale del tipo de edificio** | Vivienda, comercial o mixto cambian lo que se sugiere; en mixto, donde la norma no resuelve, no se sugiere nada |
| 6 | **«¿Cómo se determinó?» es opcional** | Un solo campo de texto libre con un ejemplo que se borra al escribir. **No se pide nombre de abogado ni se adjunta concepto** (Daniel: *«parece que es un compromiso legal»*) |
| 7 | **Nada se borra** | Sectores, multas, tasas y salarios se **retiran** o se **corrigen dejando rastro**; todo cambio queda en el historial con quién y cuándo |
| 8 | **Los textos viven en un solo lugar** | El catálogo del middleware. Las pantallas no llevan textos legales: los piden |
| 9 | **Solo Administrador y Delegado** | Las rutas nacen cerradas a los demás roles |
| 10 | **Lo ya calculado no se reescribe** | Regla para cuando haya asambleas y cartera: cada asamblea, cuota, interés o multa guarda la configuración, la tasa y la resolución con que se hizo |

## 3. Las seis secciones

### 3.1 Tipo de edificio (RN-410)

| Ajuste | Opciones | Lo sugerido | Norma |
|---|---|---|---|
| Tipo de edificio | Vivienda · Comercial · Mixto | Nada: lo dice el reglamento | Ley 675, art. 3 |
| Vivienda de interés social o prioritario de 5 o menos unidades | No · Sí | Nada | Ley 675, arts. 25, 29 y 35 (Ley 2079 de 2021) |

De aquí depende lo sugerido en «Asambleas y voto» y el aviso de «Sectores y módulos».

### 3.2 Coeficientes (RN-410, RN-414)

- Cuánto suman, cuántas unidades hay y cuántas no tienen coeficiente.
- La tabla por estructura, con el área privada y el coeficiente de cada unidad para corregir (hasta 6 decimales).
- Antes de guardar dice cuánto quedarían sumando. **Si no da 100 % avisa y deja guardar.**
- **«Proponer por área privada»** (Ley 675, art. 26): calcula área de la unidad sobre área total, ajustado para sumar
  exactamente 100. Solo llena la tabla; no guarda. Si a una unidad le falta el área, no propone.
- Dos fichas que explican: para qué sirve el coeficiente (arts. 25 a 27) y que cambiarlo es reforma del reglamento con el
  70 % (art. 28).

### 3.3 Asambleas y voto (RN-411)

| Ajuste | Opciones o valor | Sugerido | Norma |
|---|---|---|---|
| Decisiones de plata y de convivencia | Solo explica | — | Sentencia C-522 de 2002 |
| El voto en las decisiones de plata | Por coeficiente · Un voto por unidad | Por coeficiente | Ley 675, art. 37 |
| El voto en las que no son de plata | Un voto por unidad · Por coeficiente | Vivienda: unidad · Comercial: coeficiente · Mixto: nada | C-522 de 2002; art. 25 (Ley 2079 de 2021) |
| Cómo se cuenta el quórum en las que no son de plata | En unidades · En coeficientes | Vivienda: unidades · Comercial: coeficientes · Mixto: nada | Art. 45; C-738 de 2002, fundamento 14 |
| Quórum para sesionar | Más del … % | 50. Avisa por fuera de 50 a 70 | Art. 45 |
| Mayoría para decidir | Más del … % de los presentes | 50. Avisa por fuera de 50 a 70 | Art. 45 |
| Mayoría calificada | El … % de todo el edificio | 70. Avisa si no es 70 | Arts. 45 y 46 |
| Segunda convocatoria | Solo explica | — | Art. 41 |

### 3.4 Sectores y módulos (RN-412)

- Se crean los **sectores** (nombre y, opcional, qué gastos cubre), se renombran y se retiran.
- A cada unidad del sector se le pone su **módulo** (un porcentaje); dejarlo vacío la saca. **Si no suman 100 % avisa.**
- Una unidad puede estar en varios sectores.
- Si el edificio está como de vivienda, avisa que la ley los contempla para comerciales o mixtos (arts. 3 y 31) y deja
  crearlos.

### 3.5 Cuotas y mora (RN-411, RN-413, RN-415)

| Ajuste | Opciones o valor | Sugerido | Norma |
|---|---|---|---|
| Interés de mora | El de la ley · Uno menor, aprobado por la asamblea | El de la ley | Ley 675, art. 30 |
| La tasa que aprobó la asamblea (solo si es «uno menor») | El … % mensual | — | Art. 30 |
| Fondo de imprevistos | El … % del presupuesto del año | 1. Avisa si es menos | Art. 35 |
| Cobro del fondo | Se cobra · Suspendido por la asamblea | Nada | Art. 35 |
| Publicar a quienes están en mora | No · Sí, solo dentro de la copropiedad | Nada | Art. 30; C-328 de 2019 |
| Unidades que no pagan el ascensor | Se marcan una por una | Ninguna se marca sola | Art. 29, par. 3 |

**La tarjeta «El interés de la ley en <mes>»** aparece cuando rige «el de la ley». Muestra la tasa del mes en efectivo
anual y su equivalente mensual, el interés bancario corriente, la resolución con su enlace y su archivo, los meses
anteriores y la frase lista para los soportes de pago. Si IDIKY no ha registrado el mes, lo dice y **no aplica la del
mes anterior**.

### 3.6 Multas (RN-416, RN-417)

- Lo que dice la ley (arts. 58 a 62): son por obligaciones **no pecuniarias**, con requerimiento escrito previo; cada una
  hasta **2 veces** la cuota mensual del infractor y sumadas hasta **10**; con derecho a defenderse.
- **El catálogo de multas del edificio:** nombre, por qué se impone (escrito para el residente), cómo se calcula y el
  artículo del reglamento. Tres formas de cálculo: **salarios mínimos diarios**, **veces la cuota de administración** o
  **valor fijo**. El tope se avisa.
- Las multas en salarios mínimos dicen **cuánto valen hoy en pesos**, con el salario mínimo del año y su norma (cuando
  IDIKY lo ha registrado). Es el valor antes del tope, que depende de la cuota de cada unidad.
- **Quién impone las multas:** la asamblea o el consejo (art. 60). Sin sugerencia.
- **Intereses de mora sobre las multas:** no o sí. **Sin sugerencia:** la ley fija el interés para las expensas y no dice
  que una multa lo cause.
- **Es el catálogo, no las multas impuestas.** Imponerle una multa a una unidad llega con la cartera.

## 4. Lo que administra IDIKY desde BOB

Dos datos no los escribe el edificio porque son iguales para todos y cambian con el tiempo. Los registra IDIKY en BOB, en
**Contenido**, y BLOKY los lee:

| Catálogo en BOB | Qué es | Cada cuánto | Qué se escribe | Qué se calcula solo |
|---|---|---|---|---|
| **Tasas de mora** (RN-415) | El interés bancario corriente de «crédito de consumo y ordinario» que certifica la Superintendencia Financiera | **Cada mes** | Mes (`2026-11`), el valor, la resolución, y su enlace o su archivo | El tope de mora (una vez y media) y su equivalente mensual |
| **Salario mínimo** (RN-417) | El salario mínimo legal mensual | **Cada año** | Año, el valor en pesos, la norma que lo fijó, y su enlace o su archivo | El salario diario (la treintava parte) |

Los dos son **registros históricos:** no se borran, el mes o el año no cambia una vez creado, y cada corrección guarda
lo que decía antes y cuándo. El enlace o el archivo es obligatorio: el edificio debe poder ver la norma.

**Para tener en cuenta al escribirlos:** en el panel de BOB el decimal va **con coma** (18,89).

**Recordatorio mensual:** la tarea programada «IDIKY · tasa de mora del mes» corre el día 1, busca la certificación en
la página de la Superintendencia y deja un aviso a Daniel con los datos listos para copiar. **No registra nada en BOB.**

## 5. Lo que ve el residente en ALICE

Por ahora, una sola cosa: **las multas del edificio** (`GET /api/app/c/:copropiedadId/multas`), con su explicación, cómo
se calculan, cuánto valen hoy las que van en salarios mínimos, el tope de la ley y el derecho a defenderse. La ve quien
puede ver la cartelera (**por confirmar con Mary**). La pantalla la construye Justo.

## 6. Dónde está cada cosa

| Qué | Dónde |
|---|---|
| El catálogo de ajustes, con sus textos y citas | `Bloky-Idiky/apps/bloky-api/src/dominio/configuracion.ts` (`AJUSTES_DE_CONFIGURACION`) |
| Las reglas (funciones puras) | El mismo archivo: `sugeridoPara`, `avisoDeAjuste`, `resumenDeCoeficientes`, `coeficientesPorArea`, `sectorLimpio`, `tasaDeMoraLegal`, `tasaMensualDe`, `tasaDelMes`, `fraseDeMora`, `multaLimpia`, `comoSeCalculaLaMulta`, `valorDeMulta`, `multaEnPesosHoy` |
| Las rutas de BLOKY | `apps/bloky-api/src/configuracion/rutas.ts` (todas bajo `/api/c/:id/configuracion/…`) |
| La lectura de BOB | `apps/bloky-api/src/configuracion/tasas.ts` y `salarios.ts` |
| La ruta de ALICE | `apps/bloky-api/src/alice/rutas.ts` |
| La pantalla | `apps/bloky/src/features/configuracion/Configuracion.tsx` y `configuracion.css` |
| Las tablas de cada copropiedad | Migraciones 036 (`configuracion`, `configuracion_cambio`), 037 (`sector`, `sector_unidad`, `unidad.exenta_ascensor`) y 038 (`multa_tipo`) |
| Los catálogos de BOB | `BOB-Idiky/apps/gestion/src/api/tasa-de-mora/` y `salario-minimo/`; sus reglas en `src/bob/middlewares.ts` |
| Las pruebas | `apps/bloky-api/pruebas/humo.ts` (RN-410 a RN-417) y `BOB-Idiky/apps/gestion/scripts/probar-bob.mjs` (RN-415, RN-417) |

**Para agregar un ajuste nuevo:** una entrada en `AJUSTES_DE_CONFIGURACION` con su explicación, sus citas **ya
verificadas** y la fecha. La pantalla lo muestra sola si es de opciones o de número. La prueba automática rechaza un
ajuste sin explicación, sin cita con enlace o con un código interno en sus textos.

**Cuando cambie una norma:** la revisión periódica (`docs/24` §10; el 1 de febrero, mayo, agosto y noviembre) lo avisa en
`avisos/daniel.md`. Se corrige el texto y la fecha de verificación en el catálogo; lo que cada edificio escogió no se toca.

## 7. Cómo se hizo, paso a paso

| Tarea | Qué | Reglas |
|---|---|---|
| T-182 | Leer la ley y las sentencias: coeficientes, módulos, voto, mora (`docs/24`) | — |
| T-183 | Diseñar la página: el edificio configura, IDIKY informa; sin nombres ni soportes | — |
| T-184 | Primera parte: tipo de edificio y coeficientes | RN-410 |
| T-185 | Asambleas y voto, sectores y módulos, cuotas y mora, propuesta por área | RN-411 a RN-414 |
| T-186 | La tasa de mora de cada mes, en BOB y a la vista en BLOKY | RN-415 |
| T-187 | Las multas del edificio, y su lectura para ALICE | RN-416 |
| T-188 | El salario mínimo de cada año, en BOB; las multas en pesos | RN-417 |

## 8. Qué se probó y qué no

**Probado:**

- Pruebas automáticas del middleware («Todo paso») y de BOB (86 de 86), con un caso por cada regla.
- En pantalla, en la copropiedad «Pruebas IDIKY» de BLOKY Dev: guardar el tipo; corregir y devolver un coeficiente; la
  propuesta por área (519 unidades, suma 100) sin guardarla; el voto con su sugerencia «para vivienda»; un quórum de 80
  que avisa y uno de 60,5 que se guardó y se devolvió a 50; un sector con dos unidades, creado y retirado; una unidad sin
  ascensor, marcada y devuelta; una multa creada, cambiada a 3 cuotas (avisa el tope) y retirada.
- De punta a punta con BOB: las tasas de noviembre y diciembre de 2026 registradas en BOB Dev y vistas en BLOKY Dev.

**No probado:**

- Una copropiedad sin unidades.
- Cargar el archivo de una resolución en BOB y abrirlo desde BLOKY (las tasas quedaron con enlace).
- La lectura de multas desde ALICE con un residente real.
- El salario mínimo de punta a punta: su catálogo de BOB **no está publicado** (ver §9).

**Lo que quedó guardado en «Pruebas IDIKY»:** tipo Vivienda, vivienda de interés social «No», quórum 50, interés «el de la
ley», una tasa propia de prueba de 1,5 (sin efecto), fondo 1 %. Un ajuste guardado se cambia, pero no vuelve a «sin
definir».

## 9. Lo que falta

| Qué | De quién depende |
|---|---|
| **Publicar en BOB el catálogo «Salario mínimo»** (está en `develop` de `BOB-Idiky`) y registrar el de 2026 | El sí de Daniel para desplegar BOB |
| Que las **asambleas** usen el voto, el quórum y las mayorías | T-106 |
| Que la **cartera** use la mora, el fondo, los sectores, el ascensor y las multas, y guarde con cada cobro la tasa y la resolución | Cartera en BLOKY; Jeimy |
| **Imponer** una multa a una unidad (requerimiento, descargos, decisión, cobro) | Cartera; Mary |
| El **presupuesto por sector** | Cartera; Jeimy |
| La **pantalla de multas en ALICE** | Justo |
| Quién en IDIKY registra la tasa cada mes y el salario cada año | Daniel |
| Llevar la página a la **maqueta** | Mary |

## 10. Las preguntas abiertas

**Para Mary** (`avisos/mary.md`): si la página se entiende como pantalla; quién ve las multas en ALICE y en qué parte;
RN-211 («en mixto lo escoge la administración») y RN-28 frente al quórum por unidades.

**Para Jeimy** (`avisos/jeimy.md`, aviso 4): si la mora se liquida con la tasa de cada mes; si va solo sobre la cuota
atrasada; si el equivalente mensual está bien o se divide entre 12; si la tasa propia va por mes o en efectivo anual;
cómo llega el fondo de imprevistos a la cuota; las cuentas por sector; con qué cuenta se registra una multa y si lleva
intereses; si el salario diario es la treintava parte del mensual.

**Para el abogado:** en un edificio **mixto**, cómo se hace la distinción al votar; si la mayoría calificada puede medirse
en unidades; si los gastos de un sector los votan solo sus propietarios; si una multa sin pagar genera intereses.

**Para Justo** (`avisos/justo.md`): la pantalla de multas en ALICE.

## 11. Decisiones que tomó la IA al construir (para confirmar)

- La tasa propia del edificio se guarda **por mes**.
- La mayoría calificada **avisa** si no es 70 %.
- El cobro del fondo, la publicación de morosos, quién impone las multas y los intereses sobre multas **no traen
  sugerencia**.
- Las multas en ALICE las ve **quien puede ver la cartelera**.
- BLOKY muestra primero las unidades de **primer piso** para el ascensor, pero no marca ninguna.
- Se registró en BOB Dev la tasa de **diciembre de 2026** además de la de noviembre, porque es el mes en curso.
- Sobre el salario mínimo de 2026 ($ 1.750.905): lo fijó el Decreto 1469 de 2025 y lo volvió a fijar el Decreto 159 de
  2026 tras una orden judicial. **Cuál de los dos se cita lo decide quien lo registre**; por eso la norma es un campo.
