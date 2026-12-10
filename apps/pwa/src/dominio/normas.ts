/**
 * El catálogo de los íconos de información (Daniel, 2026-12-02, `docs/08` §6 bis y `docs/24` §9; Mary, 2026-12-10:
 * «me gusta»). Cada configuración que sale de una norma tiene aquí **una entrada**: qué hace, en palabras sencillas,
 * la norma que la respalda y la fecha en que se verificó. Los textos viven en este solo lugar, no en cada pantalla.
 *
 * **Una cita sin verificar no se muestra.** Todas las de aquí se leyeron en la fuente y están en `docs/24` §1 y §7
 * o en `docs/26` §6. Se citan leyes y sentencias, nunca códigos internos. En el producto, este catálogo vive en el
 * middleware y se revisa dos veces por semestre (`docs/24` §10).
 */

export interface CitaNorma {
  /** «Ley 675 de 2001, art. 60» o «Corte Constitucional, sentencia C-738 de 2002». */
  norma: string
  /** Una cita corta, literal o resumida, de lo que dice. */
  dice: string
  enlace?: string
}

export interface EntradaNorma {
  titulo: string
  /** Qué hace esta configuración, en palabras sencillas. */
  explicacion: string
  citas: CitaNorma[]
  /** Cuándo se verificó contra la fuente. */
  verificada: string
}

const LEY_675 = 'https://normas.cra.gov.co/Gestor/Docs/ley_0675_2001.htm'

export const NORMAS = {
  quien_sanciona: {
    titulo: 'Quién decide las sanciones',
    explicacion:
      'Las sanciones las impone la asamblea, o el consejo si la asamblea o el reglamento le dieron esa facultad. La administración abre el proceso y avisa, pero no sanciona sola.',
    citas: [{ norma: 'Ley 675 de 2001, art. 60', dice: 'Las sanciones las impone la asamblea general o el consejo de administración, cuando se le haya atribuido esa facultad, respetando el procedimiento del reglamento y el debido proceso.', enlace: LEY_675 }],
    verificada: '2026-12-04',
  },
  paso_previo: {
    titulo: 'El paso antes de decidir',
    explicacion:
      'Si el reglamento o el manual de convivencia piden pasar primero por el comité de convivencia o por una conciliación, el caso no se decide sin ese paso. El comité busca un acuerdo; no impone sanciones.',
    citas: [{ norma: 'Ley 675 de 2001, art. 58', dice: 'Para los conflictos de la vida en comunidad se puede acudir al comité de convivencia o a los mecanismos alternos de solución de conflictos.', enlace: LEY_675 }],
    verificada: '2026-12-04',
  },
  multas: {
    titulo: 'Las multas y su tope',
    explicacion:
      'Una multa solo existe si la contempla el reglamento, el manual o la asamblea. Cada multa no puede pasar de dos veces la cuota mensual de la unidad, y todas juntas no pueden pasar de diez. Antes de imponerla, la persona se defiende.',
    citas: [{ norma: 'Ley 675 de 2001, arts. 59 y 60', dice: 'Multas sucesivas, que no podrán ser superiores, cada una, a dos veces el valor de las expensas necesarias mensuales; sumadas, no más de diez. Con debido proceso.', enlace: LEY_675 }],
    verificada: '2026-12-04',
  },
  voto: {
    titulo: 'Cómo se cuentan los votos',
    explicacion:
      'Lo que es de plata se vota por coeficiente. En un edificio de vivienda, lo que no es de plata se vota una unidad, un voto. En un mixto se hace la distinción al votar.',
    citas: [
      { norma: 'Ley 675 de 2001, art. 37', dice: 'El voto de cada propietario equivale al porcentaje de su coeficiente.', enlace: LEY_675 },
      { norma: 'Corte Constitucional, sentencia C-522 de 2002', dice: 'En los inmuebles de vivienda, el coeficiente cuenta solo para las decisiones de contenido económico; las demás, un voto por unidad.', enlace: 'https://www.corteconstitucional.gov.co/relatoria/2002/c-522-02.htm' },
    ],
    verificada: '2026-12-02',
  },
  quorum: {
    titulo: 'El quórum',
    explicacion:
      'La asamblea sesiona con más de la mitad de los coeficientes. En vivienda, para lo que no es de plata, además deben estar más de la mitad de las unidades. En segunda convocatoria basta un número plural de propietarios.',
    citas: [
      { norma: 'Ley 675 de 2001, arts. 41 y 45', dice: 'Sesiona con un número plural de propietarios que representen más de la mitad de los coeficientes; la segunda convocatoria, con cualquier número plural.', enlace: LEY_675 },
      { norma: 'Corte Constitucional, sentencia C-738 de 2002', dice: 'En vivienda, para las decisiones no económicas, el quórum y la mayoría se cuentan en unidades y no en coeficientes.', enlace: 'https://www.corteconstitucional.gov.co/relatoria/2002/C-738-02.htm' },
    ],
    verificada: '2026-12-02',
  },
  mora_voto: {
    titulo: 'Las unidades en mora',
    explicacion: 'Por ley, el propietario en mora vota. Solo se le puede quitar el voto si el reglamento del edificio lo dice.',
    citas: [{ norma: 'Ley 675 de 2001, art. 37', dice: 'Todos los propietarios tienen derecho a participar en las deliberaciones y a votar.', enlace: LEY_675 }],
    verificada: '2026-12-02',
  },
  poderes: {
    titulo: 'Los poderes',
    explicacion:
      'El propietario puede hacerse representar con un poder. La ley no fija un tope de poderes por apoderado; lo puede fijar el reglamento.',
    citas: [
      { norma: 'Ley 675 de 2001, art. 37', dice: 'La asamblea la constituyen los propietarios, o sus representantes o delegados.', enlace: LEY_675 },
      { norma: 'Ministerio de Vivienda, concepto 2024EE0038703', dice: 'Basta la identificación y firma del poderdante y del apoderado y las facultades de voz y voto en la asamblea.', enlace: 'https://www.minvivienda.gov.co/sites/default/files/conceptos_juridicos/2024ee0038703-representacion-ag-y-ca-ph.pdf' },
    ],
    verificada: '2026-12-04',
  },
  interes_mora: {
    titulo: 'El interés de mora',
    explicacion:
      'El edificio escoge si cobra interés de mora. La tasa la fija la ley: una y media veces el interés bancario corriente, salvo que la asamblea apruebe una menor.',
    citas: [{ norma: 'Ley 675 de 2001, art. 30', dice: 'El retardo en el pago de expensas causará intereses de mora, equivalentes a una y media veces el interés bancario corriente, sin perjuicio de que la asamblea establezca un interés inferior.', enlace: LEY_675 }],
    verificada: '2026-12-02',
  },
  coeficientes: {
    titulo: 'Cambiar un coeficiente',
    explicacion: 'Los coeficientes solo los cambia la asamblea, con el 70 %, y en cuatro casos que dice la ley, como un error de cálculo.',
    citas: [{ norma: 'Ley 675 de 2001, art. 28', dice: 'La asamblea, con el voto de al menos el 70 % de los coeficientes, puede autorizar reformas cuando hubo errores aritméticos o no se tuvieron en cuenta los parámetros legales, entre otros casos.', enlace: LEY_675 }],
    verificada: '2026-12-02',
  },
  peticiones: {
    titulo: 'El plazo para responder una PQRS',
    explicacion:
      'Una petición se responde en 15 días hábiles. Los residentes que no son propietarios también pueden pedir y ser oídos por la administración.',
    citas: [
      { norma: 'Ley 1755 de 2015, art. 14', dice: 'Toda petición deberá resolverse dentro de los quince días siguientes a su recepción.' },
      { norma: 'Corte Constitucional, sentencia C-318 de 2002', dice: 'Los moradores no propietarios pueden ejercer ante las autoridades internas el derecho de petición y el de ser oídos en las decisiones que puedan afectarlos.', enlace: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=97340' },
    ],
    verificada: '2026-12-04',
  },
  datos_personales: {
    titulo: 'Los datos personales',
    explicacion: 'Lo que ve todo el edificio no lleva correos, celulares ni documentos de las personas. Lo de una persona se le dice solo a ella.',
    citas: [
      { norma: 'Ley 1581 de 2012', dice: 'Protección de datos personales: se usan solo para su finalidad y con acceso restringido.' },
      { norma: 'Corte Constitucional, sentencia C-328 de 2019', dice: 'Se permite una circulación restringida de los datos de quienes incumplen, solo dentro de la copropiedad.', enlace: 'https://www.corteconstitucional.gov.co/relatoria/2019/c-328-19.htm' },
    ],
    verificada: '2026-12-04',
  },
} satisfies Record<string, EntradaNorma>

export type ClaveNorma = keyof typeof NORMAS
