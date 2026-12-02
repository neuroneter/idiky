# Documentación — Idiky

Esta carpeta es la **fuente de verdad** del proyecto. Todo cambio funcional debe reflejarse
aquí antes o junto con el código.

## Índice

| # | Documento | Para qué sirve | Cambia... |
|---|---|---|---|
| 01 | [Visión y alcance](./01-vision-y-alcance.md) | Problema, objetivos, alcance dentro/fuera | Rara vez |
| 02 | [Glosario](./02-glosario.md) | Vocabulario del dominio (PH, coeficiente, cuota…) | Cuando aparece un término nuevo |
| 03 | [Actores y roles](./03-actores-y-roles.md) | Quién usa el sistema y qué permisos tiene | Poco |
| 04 | [Catálogo de casos de uso](./04-casos-de-uso.md) | Índice maestro de CU con estado | En cada iteración |
| 04a | [CU — Residente](./casos-de-uso/residente.md) | Detalle de los CU de la app móvil | En cada iteración |
| 04b | [CU — Administrador](./casos-de-uso/administrador.md) | Detalle de los CU de la consola | En cada iteración |
| 04c | [CU — BLOKY](./casos-de-uso/bloky.md) | Los CU propios del sistema real de las copropiedades (ámbito `B`) | En cada módulo de BLOKY Dev |
| 05 | [Modelo de datos](./05-modelo-de-datos.md) | Entidades, relaciones y tipos | Al agregar entidades |
| 06 | [Arquitectura](./06-arquitectura.md) | Estructura del código y decisiones técnicas | Al cambiar estructura |
| 07 | [Roadmap](./07-roadmap.md) | Fases, entregables y criterios de salida | Al cerrar una fase |
| 08 | [Convenciones](./08-convenciones.md) | Git, código, nombres, documentación | Rara vez |
| 09 | [Estado del proyecto](./09-estado-del-proyecto.md) | **Bitácora viva: qué está hecho y qué sigue** | En cada sesión de trabajo |
| 10 | [Equipo y orquestación](./10-equipo-y-orquestacion.md) | **Cómo trabajamos Jeimy, Mary y Daniel en paralelo** | Al cambiar la forma de trabajo |
| 11 | [Tablero de trabajo](./11-tablero-de-trabajo.md) | Tareas en curso, quién las tiene y en qué estado | Todos los días |
| 12 | [Levantamiento pendiente](./12-levantamiento-pendiente.md) | **Preguntas abiertas del producto, por responder** | Hasta cerrarlo |
| 13 | [BOB: cómo entra una copropiedad](./13-bob-copropiedades-y-contratos.md) | Planes y contrato, perfiles raíz, ficha, jerarquía e ingreso a BLOKY | Mientras dure el refinamiento (T-39) |
| 14 | [Desplegar la contable](./14-despliegue-de-la-contable.md) | Cómo se publica `apps/contable/` en el servidor de desarrollo | Al cambiar la forma de publicar |
| 15 | [Resumen de la rama de Mary](./15-resumen-de-la-rama-de-mary.md) | **Corte transversal**: qué contiene la rama hoy, qué se verificó contra la ley y qué está abierto — para revisarla sin leer 91 commits | Es un snapshot fechado: se rehace, no se mantiene |
| 16 | [Mapa de repositorios](./16-mapa-de-repositorios.md) | **Los seis repositorios de IDIKY**: qué sistema vive en cuál, cómo se relacionan y qué va dónde. `idiky` es el arnés | Al crear o mudar un repositorio |
| 17 | [Reglas de trabajo](./17-reglas-de-trabajo.md) | **Quién trabaja dónde y con qué ramas**: Mary y Jeimy en `idiky` con su rama y merge a `main`; Justo (APP) y Daniel (BLOKY) con Git Flow | Al cambiar la forma de trabajar |
| 18 | [Reuniones con video](./18-reuniones-con-video.md) | **Cómo se entra a una reunión con el pase firmado**: el contrato de `/entrar`, Jitsi en modo de pases, cómo conectar ALICE y qué falta (T-106) | Al cambiar el pase, Jitsi o la entrada desde una app |
| 19 | [Diagnóstico: ALICE, sesión y Polygon](./19-diagnostico-alice-sesion-y-polygon.md) | **T-87 para discutir con Daniel**: cómo se identifica la app, login doc+SMS, y cómo la firma de la passkey pasa por el middleware sin sacar la privada del teléfono | Al cerrar T-87 o cambiar el camino de cuentas |
| 20 | [El alta y el ingreso desde ALICE](./20-alta-e-ingreso-desde-alice.md) | **Contrato de la API del middleware para ALICE** (ADR-0032): ingreso por celular o documento, token de 30 días, completar el documento, el listado de copropiedades y unidades con su rol, la gestión de la unidad y las reuniones | Al construir T-124 o cambiar el contrato |
| 21 | [Delegado en BLOKY sin acceso a ALICE](./21-delegado-en-bloky-sin-acceso-a-alice.md) | **Hueco de producto (Justo 2026-11-15):** Delegado/Administrador entran a BLOKY (reuniones) pero RN-327 cierra ALICE; hechos en Dev y opciones para Daniel | Al decidir si amplían RN-327 |
| 22 | [Entrega de Mary, noviembre](./22-entrega-de-mary-2026-11.md) | **Corte de noviembre** (2026-11-20): lo construido en la maqueta, qué le toca a Daniel, Jeimy, Justo y al abogado, y **qué falta para sacar la app a un edificio real** | Snapshot fechado: se rehace, no se mantiene |
| 23 | [Propietario, arrendatario y vínculos](./23-propietario-arrendatario-y-vinculos.md) | **Borrador (Justo):** cadena CSV → propietario → arrendatario/familia/visitantes; qué ve ALICE en `lugares`; tres “contratos” que no se mezclan; diagramas Mermaid | Mientras se acuerda con Daniel; luego ADR |
| 24 | [Coeficientes, módulos de contribución y voto](./24-coeficientes-modulos-y-voto.md) | **El marco legal de la configuración (Daniel, 2026-12-02):** qué dicen la Ley 675 y las sentencias sobre coeficientes, voto, quórum, módulos, mora y multas, con sus citas; el catálogo de íconos de información y la revisión periódica de normas. Lo construido está en el 25 |
| 25 | [La configuración del edificio](./25-configuracion-del-edificio.md) | **El mapa del módulo (Daniel, 2026-12-02):** sus principios, las seis secciones con cada ajuste y su norma, lo que IDIKY administra desde BOB (tasas de mora y salario mínimo), lo que ve ALICE, dónde está cada cosa, qué se probó, qué falta y las preguntas abiertas a Mary, Jeimy, Justo y el abogado |
| 26 | [La asamblea con agenda y tiempos](./26-asamblea-con-agenda-y-tiempos.md) | **Idea de Daniel (2026-12-02), sin definir:** pasos obligatorios, agenda con el tiempo de cada punto a la vista, control de las intervenciones y el salón físico de toda asamblea |
| — | [Recursos](./recursos/README.md) · **[Roles de ALICE](./recursos/roles-de-alice.md)** | **Los archivos que mandan.** La tabla de usuarios de Mary (2026-11-26): quién crea y quién inactiva a cada uno, y su marca de residencia. **Obligatoria; un cambio se le pregunta a Mary** | Solo Mary |
| — | [Avisos Justo](./avisos/justo.md) | Temas abiertos de Justo con Daniel (directorio, cadena, Jitsi, ALICE) | Cuando se abre o cierra un aviso |
| — | [Avisos Daniel](./avisos/daniel.md) | **Estado cadena / contratos / ALICE para que Daniel revise**: hecho, temporal, pendiente de deploy | Cuando Justo deja trabajo a medias o temporal |
| — | [Guía Evolution / WhatsApp](../infra/guia-de-evolution.md) | **Cómo entrar al Manager y mandar mensajes** en Dev (T-131, ADR-0033); la API key solo en el servidor | Al cambiar Evolution o el número de IDIKY |
| — | [ADR](./adr/) | Decisiones de arquitectura con su justificación | Al tomar una decisión relevante |

> El **13** está reservado para el sistema de gestión (BOB), que llega desde la rama de
> infraestructura. Por eso el despliegue de la contable quedó en el 14 y no en el 13.

> ⚠️ **Antes de construir funcionalidad nueva:** el demo v0.1 se hizo sobre supuestos, no
> sobre el alcance definitivo. Hay que cerrar primero
> [`12-levantamiento-pendiente.md`](./12-levantamiento-pendiente.md).

## Cómo usar esta documentación en una sesión nueva (humano o IA)

1. Lee [`09-estado-del-proyecto.md`](./09-estado-del-proyecto.md) → sabrás dónde quedó todo.
2. Lee el caso de uso que vas a implementar en [`04-casos-de-uso.md`](./04-casos-de-uso.md).
3. Lee [`06-arquitectura.md`](./06-arquitectura.md) → sabrás dónde poner el código.
4. Implementa.
5. **Actualiza** el estado del CU en el catálogo y añade una entrada a la bitácora en `09`.

> Regla de oro: si una decisión no está escrita, no existe. Si cambias el comportamiento
> del sistema y no actualizas el caso de uso, has creado deuda de contexto.
