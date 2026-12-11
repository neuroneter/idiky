/**
 * Reglas de negocio del dominio (RN-xx de docs/05-modelo-de-datos.md).
 *
 * IMPORTANTE: funciones puras, sin React y sin acceso a datos. Son la unica
 * definicion de cada regla; las pantallas las consumen, no las reimplementan.
 * Cuando exista el backend, este archivo se comparte con el servidor.
 */

import type {
  AreaNovedad,
  PlazoPoderes,
  CargoElegido,
  PreguntaAsamblea,
  CargoEleccion,
  Postulacion,
  CanalCitacion,
  FechaHoraISO,
  EnvioCitacion,
  TipoAsamblea,
  Acta,
  Correspondencia,
  Residencia,
  AvanceProyecto,
  FuenteProyecto,
  PreguntaProyecto,
  Proyecto,
  VerificacionActa,
  Asamblea,
  PuntoOrdenDelDia,
  Asistencia,
  FormaAsistencia,
  MayoriaExigida,
  ModalidadAsamblea,
  Poder,
  CategoriaRegistro,
  CondicionRegistro,
  TipoIdentificacion,
  ConceptoSancion,
  OrganoSancionador,
  PasoPrevioSancion,
  EstadoSancion,
  OrigenRespaldo,
  Sancion,
  RolUsuario,
  Cuota,
  EstadoCuota,
  FechaISO,
  Imputacion,
  EstadoCuentaCongelado,
  MovimientoCuenta,
  Pago,
  Periodo,
  Pqrs,
  RegistroPersona,
  CierreZona,
  HorarioDia,
  ModoUsoZona,
  MultaNoCancelar,
  RespaldoCobroZona,
  Hora,
  Reserva,
  RolResidencia,
  TipoCuota,
  Unidad,
  DestinoComunicado,
  Visitante,
  Votacion,
  Voto,
  ZonaComun,
  BaseDeVoto,
  Copropiedad,
} from './tipos'
import { formatearFecha, formatearFechaHora } from '../utilidades/formato'
import type {
  AcuerdoPago,
  ObjetoEncontrado,
  CanalAviso,
  MotivoMensaje,
  PreferenciasAvisos,
  TemaAviso,
  AlertaAyuda,
  AvisoClasificado,
  AscensorTrasteo,
  DepositoTrasteo,
  EstadoPermiso,
  PermisoObra,
  ReglasTrasteo,
  TrabajadorObra,
  Trasteo,
  CategoriaDocumentoEdificio,
  Encuesta,
  InformeMensual,
  OpcionEncuesta,
  PagoProgramado,
  ProntoPago,
  RubroInforme,
  TipoAviso,
  TipoAyuda,
  TipoEventoEdificio,
} from './tipos'

/** Resultado de validar una operacion contra las reglas del dominio. */
export interface ResultadoValidacion {
  valido: boolean
  motivo?: string
}

/**
 * Plazo de respuesta a una PQRS (RN-13). **Desde el 2026-12-04 son 15 días hábiles** (RN-501, Mary, del caso de un
 * edificio real): es el término del derecho de petición (Ley 1755 de 2015, art. 14), y la Corte lo aplica a la
 * administración y al consejo de una copropiedad. Antes eran 15 días calendario.
 */
export const SLA_PQRS_DIAS = 15

/** Dia del mes en que vencen las cuotas por defecto (RN-23). */
export const DIA_VENCIMIENTO_CUOTA = 10

// ---------------------------------------------------------------------------
// Fechas — se trabaja con cadenas ISO para evitar desfases de zona horaria
// ---------------------------------------------------------------------------

export function hoyISO(): FechaISO {
  const ahora = new Date()
  const mes = String(ahora.getMonth() + 1).padStart(2, '0')
  const dia = String(ahora.getDate()).padStart(2, '0')
  return `${ahora.getFullYear()}-${mes}-${dia}`
}

export function ahoraISO(): string {
  return new Date().toISOString()
}

export function periodoActual(): Periodo {
  return hoyISO().slice(0, 7)
}

export function sumarDias(fecha: FechaISO, dias: number): FechaISO {
  const base = new Date(`${fecha}T12:00:00`)
  base.setDate(base.getDate() + dias)
  const mes = String(base.getMonth() + 1).padStart(2, '0')
  const dia = String(base.getDate()).padStart(2, '0')
  return `${base.getFullYear()}-${mes}-${dia}`
}

// ---------------------------------------------------------------------------
// RN-223 — Los festivos de Colombia (Mary, 2026-10-13). Se calculan, no se
// cargan: la Ley 51 de 1983 («Ley Emiliani») los fija con tres reglas, y asi el
// calendario sirve para cualquier ano sin que nadie lo actualice.
//   1. Fijos, caigan el dia que caigan: 1 ene, 1 may, 20 jul, 7 ago, 8 dic, 25 dic.
//   2. Se trasladan al lunes siguiente si no caen en lunes: 6 ene, 19 mar,
//      29 jun, 15 ago, 12 oct, 1 nov y 11 nov.
//   3. Atados a la Pascua: jueves y viernes santos (fijos), y Ascension,
//      Corpus Christi y Sagrado Corazon (trasladados al lunes).
// ---------------------------------------------------------------------------

/** Domingo de Pascua (algoritmo gregoriano anonimo, de Meeus/Jones/Butcher). */
function domingoDePascua(anio: number): FechaISO {
  const a = anio % 19
  const b = Math.floor(anio / 100)
  const c = anio % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const mes = Math.floor((h + l - 7 * m + 114) / 31)
  const dia = ((h + l - 7 * m + 114) % 31) + 1
  return `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
}

/** Si no es lunes, el lunes siguiente (Ley 51 de 1983). */
function alLunes(fecha: FechaISO): FechaISO {
  const dia = new Date(`${fecha}T12:00:00`).getDay()
  return dia === 1 ? fecha : sumarDias(fecha, (8 - dia) % 7)
}

const festivosPorAnio = new Map<number, Set<FechaISO>>()

/** RN-223 — Los festivos de Colombia de un año. */
export function festivosDeColombia(anio: number): Set<FechaISO> {
  const guardados = festivosPorAnio.get(anio)
  if (guardados) return guardados
  const f = (mes: number, dia: number) => `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
  const pascua = domingoDePascua(anio)
  const festivos = new Set<FechaISO>([
    f(1, 1), f(5, 1), f(7, 20), f(8, 7), f(12, 8), f(12, 25),
    ...[f(1, 6), f(3, 19), f(6, 29), f(8, 15), f(10, 12), f(11, 1), f(11, 11)].map(alLunes),
    sumarDias(pascua, -3),
    sumarDias(pascua, -2),
    alLunes(sumarDias(pascua, 39)),
    alLunes(sumarDias(pascua, 60)),
    alLunes(sumarDias(pascua, 68)),
  ])
  festivosPorAnio.set(anio, festivos)
  return festivos
}

/** RN-223 — Si la fecha es festivo en Colombia. */
export function esFestivo(fecha: FechaISO): boolean {
  return festivosDeColombia(Number(fecha.slice(0, 4))).has(fecha.slice(0, 10))
}

/**
 * Suma **dias habiles**: salta sabados, domingos **y festivos de Colombia**
 * (RN-223).
 *
 * Hace falta porque la Ley 675 cuenta asi sus plazos: los veinte dias habiles
 * del acta (art. 47) y el tercer dia habil de la segunda convocatoria (art. 41).
 */
export function sumarDiasHabiles(fecha: FechaISO, dias: number): FechaISO {
  let resultado = fecha
  let restantes = dias
  while (restantes > 0) {
    resultado = sumarDias(resultado, 1)
    const diaSemana = new Date(`${resultado}T12:00:00`).getDay()
    if (diaSemana !== 0 && diaSemana !== 6 && !esFestivo(resultado)) restantes -= 1
  }
  return resultado
}

/** Corre una fecha `meses` hacia atras. Usa el calendario, no 30 dias por mes. */
export function restarMeses(fecha: FechaISO, meses: number): FechaISO {
  const base = new Date(`${fecha}T12:00:00`)
  base.setMonth(base.getMonth() - meses)
  const mes = String(base.getMonth() + 1).padStart(2, '0')
  const dia = String(base.getDate()).padStart(2, '0')
  return `${base.getFullYear()}-${mes}-${dia}`
}

/** Diferencia en dias entre dos fechas ISO (positiva si `hasta` es posterior). */
export function diasEntre(desde: FechaISO, hasta: FechaISO): number {
  const a = new Date(`${desde.slice(0, 10)}T12:00:00`).getTime()
  const b = new Date(`${hasta.slice(0, 10)}T12:00:00`).getTime()
  return Math.round((b - a) / 86_400_000)
}

// ---------------------------------------------------------------------------
// Cartera
// ---------------------------------------------------------------------------

/**
 * RN-46, RN-47 — Una cuota extraordinaria no existe sin el acta que la aprobo.
 *
 * **Solo la ordinaria puede ir sin respaldo.** Es la del mes, la que sostiene el
 * edificio y la que el reglamento ya autoriza de una vez y para siempre. Todo lo
 * demas es un cobro que alguien decidio en algun momento, y el copropietario
 * tiene derecho a saber quien y cuando.
 *
 * Y no basta con marcar «asamblea»: hace falta **cual** acta y **para que**
 * (RN-47, RN-48). «Aprobado en asamblea» sin fecha no se puede comprobar, y sin
 * destinacion no se puede reclamar cuando la plata se va a otra cosa.
 */
export function respaldoDeCuotaCompleto(parametros: {
  tipo: TipoCuota
  referencia?: string
  justificacion?: string
}): boolean {
  if (parametros.tipo !== 'extraordinaria') return true
  return !!parametros.referencia?.trim() && !!parametros.justificacion?.trim()
}

/**
 * RN-04 — Una cuota es `vencida` si su vencimiento ya paso y aun tiene saldo.
 * RN-75 — Si tiene abonos parciales pero todavia debe algo, esta `abonada`.
 * El estado real siempre se deriva del saldo, nunca se lee del campo guardado.
 */
export function estadoRealCuota(cuota: Cuota, hoy: FechaISO = hoyISO()): EstadoCuota {
  if (cuota.saldo <= 0) return 'pagada'
  if (cuota.fechaVencimiento < hoy) return 'vencida'
  return cuota.saldo < cuota.valor ? 'abonada' : 'pendiente'
}

export function cuotaPendiente(cuota: Cuota): boolean {
  return cuota.saldo > 0
}

/** RN-03 — Saldo de una unidad: lo que queda por pagar de todas sus cuotas. */
export function calcularSaldo(cuotas: Cuota[]): number {
  return cuotas.reduce((total, cuota) => total + cuota.saldo, 0)
}

/** Saldo de las cuotas ya vencidas (subconjunto del saldo total). */
export function calcularSaldoVencido(cuotas: Cuota[], hoy: FechaISO = hoyISO()): number {
  return cuotas
    .filter((cuota) => estadoRealCuota(cuota, hoy) === 'vencida')
    .reduce((total, cuota) => total + cuota.saldo, 0)
}

/** Cuanto se ha abonado a una cuota. */
export function abonadoDeCuota(cuota: Cuota): number {
  return cuota.valor - cuota.saldo
}

/** RN-21 — Dias de mora contados desde la cuota vencida mas antigua. */
export function diasDeMora(cuotas: Cuota[], hoy: FechaISO = hoyISO()): number {
  const vencidas = cuotas
    .filter((cuota) => estadoRealCuota(cuota, hoy) === 'vencida')
    .map((cuota) => cuota.fechaVencimiento)
    .sort()
  if (vencidas.length === 0) return 0
  return diasEntre(vencidas[0], hoy)
}

/**
 * Desde cuándo hay algo pendiente: el vencimiento de la cuota vencida más
 * antigua. Es lo que se le dice al propietario en vez de «N días de mora»
 * (`docs/08-convenciones.md` §6 bis: que no se sienta juzgado).
 */
export function pendienteDesde(cuotas: Cuota[], hoy: FechaISO = hoyISO()): FechaISO | undefined {
  return cuotas
    .filter((cuota) => estadoRealCuota(cuota, hoy) === 'vencida')
    .map((cuota) => cuota.fechaVencimiento)
    .sort()[0]
}

/**
 * Una unidad esta en mora si tiene al menos una cuota vencida. RN-71: no
 * distingue el origen —ordinaria, extraordinaria, multa en firme o uso de
 * zona—; la vencida pesa igual.
 */
export function estaEnMora(cuotas: Cuota[], hoy: FechaISO = hoyISO()): boolean {
  return cuotas.some((cuota) => estadoRealCuota(cuota, hoy) === 'vencida')
}

/**
 * RN-221 — Si la unidad no puede votar por estar en mora. Solo cuando el
 * edificio lo configuro porque su reglamento lo dice; por defecto vota (Ley
 * 675, art. 37; T-633 de 2003). Asiste y delibera igual: lo que se restringe
 * es el voto, y la restriccion es de la **unidad** —tambien para su apoderado—.
 */
export function motivoNoVotaPorMora(
  copropiedad: { morososNoVotan?: boolean } | undefined,
  cuotasDeLaUnidad: Cuota[],
  hoy: FechaISO = hoyISO(),
): string | undefined {
  if (!copropiedad?.morososNoVotan || !estaEnMora(cuotasDeLaUnidad, hoy)) return undefined
  return 'El reglamento de este edificio pide estar al día con las cuotas para votar. Puedes asistir y opinar como siempre, y en cuanto te pongas al día podrás votar.'
}

/**
 * RN-42 — Si el edificio cobra interés de mora. Por defecto sí (Ley 675,
 * art. 30: el retardo «causará» intereses); el administrador puede marcar que
 * su edificio no lo cobra.
 */
export function cobraInteresMora(copropiedad: { cobraInteresMora?: boolean } | undefined): boolean {
  return copropiedad?.cobraInteresMora ?? true
}

/**
 * RN-225 — **La cuota ordinaria se genera sola cada mes** (CU-S-01; Mary,
 * 2026-11-10: *«constrúyela»*). El administrador configura una vez el valor por
 * punto de coeficiente y el dia del mes (1 a 28); desde ese dia, si el periodo
 * todavia no tiene su ordinaria, Idiky la genera para todas las unidades, igual
 * que la generacion manual (CU-A-05). Nunca dos veces el mismo periodo (RN-22).
 * Las extraordinarias siguen siendo manuales: cada una necesita su acta (RN-46).
 */
export function periodoAGenerar(
  config: { activa: boolean; dia: number } | undefined,
  yaTieneOrdinaria: (periodo: string) => boolean,
  hoy: FechaISO = hoyISO(),
): string | undefined {
  if (!config?.activa) return undefined
  const periodo = hoy.slice(0, 7)
  if (Number(hoy.slice(8, 10)) < config.dia) return undefined
  return yaTieneOrdinaria(periodo) ? undefined : periodo
}

/** RN-225 — La próxima fecha en que se generará sola, para decirla en pantalla. */
export function proximaGeneracion(
  config: { activa: boolean; dia: number },
  yaTieneOrdinaria: (periodo: string) => boolean,
  hoy: FechaISO = hoyISO(),
): FechaISO | undefined {
  if (!config.activa) return undefined
  const dia = String(config.dia).padStart(2, '0')
  const esteMes = `${hoy.slice(0, 7)}-${dia}`
  if (!yaTieneOrdinaria(hoy.slice(0, 7))) return esteMes < hoy ? hoy : esteMes
  const [a, m] = hoy.slice(0, 7).split('-').map(Number)
  const siguiente = m === 12 ? `${a + 1}-01` : `${a}-${String(m + 1).padStart(2, '0')}`
  return `${siguiente}-${dia}`
}

/**
 * RN-226 — **Recordatorio de pago, con cuidado** (CU-S-06; Mary, 2026-11-10:
 * *«solamente recordar un par de días antes del vencimiento»* y *«con los
 * propietarios debemos ser cuidadosos y estratégicos»*). Si el edificio lo
 * activó, a los propietarios les llega **un solo** mensaje amable unos días
 * antes de que venza una cuota con saldo (dos, por defecto). **No hay mensaje
 * de cuota vencida**, y una cuota pagada no se recuerda: a quien paga se le
 * dan las gracias (ver `registrarPago`).
 */
export function recordatorioQueToca(
  cuota: { saldo: number; fechaVencimiento: FechaISO; recordatorios?: { antes?: string } },
  config: { activo: boolean; diasAntes: number } | undefined,
  hoy: FechaISO = hoyISO(),
): 'antes' | undefined {
  if (!config?.activo || cuota.saldo <= 0 || cuota.recordatorios?.antes) return undefined
  const vence = cuota.fechaVencimiento.slice(0, 10)
  return hoy <= vence && hoy >= sumarDias(vence, -config.diasAntes) ? 'antes' : undefined
}

export const DIAS_RECORDATORIO_PAGO = 2

/**
 * RN-230 — **La placa** (CU-R-15). Carro y moto la llevan; la bicicleta, no. Se
 * guarda en mayúsculas y sin espacios ni guiones, para que la portería la
 * encuentre como la lea. Formato colombiano: tres letras y tres números en el
 * carro (ABC123); tres letras, dos números y una letra en la moto (ABC12D).
 */
export function normalizarPlaca(placa: string): string {
  return placa.toUpperCase().replace(/[^A-Z0-9]/g, '')
}

export function motivoPlacaInvalida(tipo: 'carro' | 'moto' | 'bicicleta', placa: string | undefined): string | undefined {
  if (tipo === 'bicicleta') return undefined
  const p = normalizarPlaca(placa ?? '')
  if (!p) return tipo === 'carro' ? 'Falta la placa del carro.' : 'Falta la placa de la moto.'
  if (tipo === 'carro' && !/^[A-Z]{3}\d{3}$/.test(p)) return 'La placa de un carro son tres letras y tres números, como ABC123.'
  if (tipo === 'moto' && !/^[A-Z]{3}\d{2}[A-Z]?$/.test(p)) return 'La placa de una moto son tres letras, dos números y una letra, como ABC12D.'
  return undefined
}

/**
 * RN-232 — **El directorio** (CU-R-17). Lo arma la administración, en grupos:
 * el edificio, emergencias, servicios públicos y proveedores. Las emergencias
 * van primero. Se desactiva, no se borra.
 *
 * RN-233 — **A los proveedores solo los ven la administración y el consejo**
 * (Mary, 2026-11-12: *«los proveedores solo los viera el administrador y
 * consejo»*): son información de trabajo, no del residente.
 */
export const GRUPOS_CONTACTO: ReadonlyArray<{ id: 'edificio' | 'emergencias' | 'servicios' | 'proveedores'; texto: string }> = [
  { id: 'emergencias', texto: 'Emergencias' },
  { id: 'edificio', texto: 'El edificio' },
  { id: 'servicios', texto: 'Servicios públicos' },
  { id: 'proveedores', texto: 'Proveedores' },
]

export function veProveedores(
  copropiedad: { consejo?: string[] } | undefined,
  personaId: string,
  esAdministracion: boolean,
): boolean {
  return esAdministracion || !!copropiedad?.consejo?.includes(personaId)
}

/**
 * RN-234 a RN-237 — **La portería** (Mary, 2026-11-12: *«sí, constrúyelo»*).
 *
 * - RN-234: el portero **abre y cierra su turno**. Hay un turno abierto a la
 *   vez por copropiedad; sin turno abierto no se registran ingresos ni
 *   novedades. Al cerrarlo puede dejar escrita la entrega para quien sigue.
 * - RN-235: el ingreso de un visitante se registra **solo con su código
 *   válido**, peatonal o **vehicular, con placa**. Mientras está adentro no se
 *   vuelve a registrar su entrada; al irse se marca la salida.
 * - RN-236: **la minuta del turno** es todo lo que pasó entre la apertura y el
 *   cierre: entradas y salidas, paquetes recibidos y entregados, y novedades.
 *   La lee la administración; nada se borra (RN-61).
 * - RN-237: por la **placa** la portería reconoce un vehículo: de un residente
 *   (CU-R-15) o de un visitante autorizado hoy.
 */
export function enTurno(fecha: string, turno: { abiertoEn: string; cerradoEn?: string }): boolean {
  return fecha >= turno.abiertoEn && (!turno.cerradoEn || fecha <= turno.cerradoEn)
}

/** RN-05 — Prorrateo de una cuota extraordinaria por coeficiente. */
export function prorratearPorCoeficiente(valorTotal: number, coeficiente: number): number {
  return Math.round((valorTotal * coeficiente) / 100)
}

/** Cuotas con saldo, de la mas antigua a la mas reciente: el orden de imputacion. */
export function cuotasPorAntiguedad(cuotas: Cuota[]): Cuota[] {
  return cuotas
    .filter(cuotaPendiente)
    .sort((a, b) => a.fechaVencimiento.localeCompare(b.fechaVencimiento))
}

/**
 * RN-06 — Un pago se imputa primero a la deuda mas antigua.
 * RN-76 — El abono puede cubrir una cuota solo en parte: se reparte hasta
 * agotar el valor recibido. Lo que sobra no se imputa y queda a favor.
 */
export function imputarPago(cuotas: Cuota[], valor: number): Imputacion[] {
  const imputaciones: Imputacion[] = []
  let restante = valor
  for (const cuota of cuotasPorAntiguedad(cuotas)) {
    if (restante <= 0) break
    const aplicado = Math.min(restante, cuota.saldo)
    imputaciones.push({ cuotaId: cuota.id, valor: aplicado })
    restante -= aplicado
  }
  return imputaciones
}

/** Suma de lo repartido entre cuotas. */
export function totalImputado(imputaciones: Imputacion[]): number {
  return imputaciones.reduce((total, linea) => total + linea.valor, 0)
}

/** RN-76 — Parte del pago que no quedo aplicada a ninguna cuota. */
export function saldoAFavorDelPago(valor: number, imputaciones: Imputacion[]): number {
  return Math.max(0, valor - totalImputado(imputaciones))
}

/**
 * Valida el reparto de un abono antes de aplicarlo: nada negativo, nada por
 * encima del saldo de la cuota, y nada por encima del valor recibido.
 */
export function validarImputacion(parametros: {
  valor: number
  imputaciones: Imputacion[]
  cuotas: Cuota[]
}): ResultadoValidacion {
  const { valor, imputaciones, cuotas } = parametros
  if (valor <= 0) return { valido: false, motivo: 'El valor del pago debe ser mayor que cero.' }

  for (const linea of imputaciones) {
    if (linea.valor < 0) {
      return { valido: false, motivo: 'No se puede imputar un valor negativo a una cuota.' }
    }
    const cuota = cuotas.find((c) => c.id === linea.cuotaId)
    if (!cuota) return { valido: false, motivo: 'Se intento imputar a una cuota inexistente.' }
    if (linea.valor > cuota.saldo) {
      return {
        valido: false,
        motivo: `No se puede abonar mas de lo que debe la cuota "${cuota.concepto}".`,
      }
    }
  }

  if (totalImputado(imputaciones) > valor) {
    return { valido: false, motivo: 'Estas repartiendo mas de lo que se recibio.' }
  }
  return { valido: true }
}

// ---------------------------------------------------------------------------
// Recibos de caja
// ---------------------------------------------------------------------------

/** RN-77 — Numero de recibo de caja: consecutivo por copropiedad, sin reuso. */
export function numeroRecibo(consecutivo: number): string {
  return `RC-${String(consecutivo).padStart(5, '0')}`
}

/** RN-78 — Solo se puede anular un recibo que este aplicado. */
export function sePuedeAnular(pago: Pago): boolean {
  return pago.estado === 'aplicado'
}

/**
 * RN-18 — Porcentaje de recaudo sobre lo facturado en un periodo.
 * Cuenta lo efectivamente abonado, no solo las cuotas saldadas: un abono
 * parcial tambien es recaudo.
 */
export function porcentajeRecaudo(cuotas: Cuota[], periodo: Periodo): number {
  const delPeriodo = cuotas.filter((cuota) => cuota.periodo === periodo)
  const facturado = delPeriodo.reduce((total, cuota) => total + cuota.valor, 0)
  if (facturado === 0) return 0
  const recaudado = delPeriodo.reduce((total, cuota) => total + abonadoDeCuota(cuota), 0)
  return Math.round((recaudado / facturado) * 100)
}

/**
 * RN-23 — Fecha de vencimiento de un periodo: el día que fija el edificio
 * (T-59, Mary 2026-11-23: «hay estándares que dicen el 10 y otros el día 15»);
 * sin día, el 10.
 */
export function vencimientoDelPeriodo(periodo: Periodo, dia: number = DIA_VENCIMIENTO_CUOTA): FechaISO {
  return `${periodo}-${String(dia).padStart(2, '0')}`
}

/** RN-23 (T-59) — El día de vencimiento va del 1 al 28, para que exista en todos los meses. */
export function motivoDiaVencimientoInvalido(dia: number): string | null {
  return Number.isInteger(dia) && dia >= 1 && dia <= 28 ? null : 'El día de vencimiento va del 1 al 28.'
}

// ---------------------------------------------------------------------------
// Reservas
// ---------------------------------------------------------------------------

/** El momento en que empieza el turno de una reserva, en milisegundos. */
export function inicioDeReserva(reserva: Pick<Reserva, 'fecha' | 'horaInicio'>): number {
  return new Date(`${reserva.fecha}T${reserva.horaInicio}:00`).getTime()
}

/** El momento en que termina el turno de una reserva, en milisegundos. */
export function finDeReserva(reserva: Pick<Reserva, 'fecha' | 'horaFin'>): number {
  return new Date(`${reserva.fecha}T${reserva.horaFin}:00`).getTime()
}

export function reservaOcupaFranja(reserva: Reserva): boolean {
  return reserva.estado === 'solicitada' || reserva.estado === 'confirmada'
}

/** RN-09 — No puede haber dos reservas activas de la misma zona en la misma franja. */
export function franjaOcupada(
  reservas: Reserva[],
  zonaId: string,
  fecha: FechaISO,
  horaInicio: string,
): boolean {
  return reservas.some(
    (reserva) =>
      reserva.zonaId === zonaId &&
      reserva.fecha === fecha &&
      reserva.horaInicio === horaInicio &&
      reservaOcupaFranja(reserva),
  )
}

/** RN-10 — La reserva debe respetar la anticipacion minima de la zona. */
export function cumpleAnticipacion(
  zona: ZonaComun,
  fecha: FechaISO,
  horaInicio: string,
  ahora: Date = new Date(),
): boolean {
  const inicio = inicioDeReserva({ fecha, horaInicio })
  const horasDeMargen = (inicio - ahora.getTime()) / 3_600_000
  return horasDeMargen >= zona.anticipacionMinimaHoras
}

/** Reservas activas de una unidad en el mes de la fecha dada (cupo de uso justo). */
export function reservasDelMes(
  reservas: Reserva[],
  unidadId: string,
  fecha: FechaISO,
): number {
  const periodo = fecha.slice(0, 7)
  return reservas.filter(
    (reserva) =>
      reserva.unidadId === unidadId &&
      reserva.fecha.startsWith(periodo) &&
      reservaOcupaFranja(reserva),
  ).length
}

/**
 * Valida una solicitud de reserva completa.
 * Aplica RN-08 (mora), RN-09 (franja ocupada) y RN-10 (anticipacion), mas el
 * cupo mensual por unidad.
 */
export function validarReserva(parametros: {
  zona: ZonaComun
  fecha: FechaISO
  horaInicio: string
  unidadId: string
  cuotasDeLaUnidad: Cuota[]
  reservas: Reserva[]
  ahora?: Date
  /** En una zona compartida, cuantas personas van (RN-111). */
  personas?: number
}): ResultadoValidacion {
  const { zona, fecha, horaInicio, unidadId, cuotasDeLaUnidad, reservas, ahora } = parametros
  const personas = parametros.personas ?? 1

  if (!zonaActiva(zona)) {
    return { valido: false, motivo: 'Esta zona no está recibiendo reservas.' }
  }
  if (!horarioDelDia(zona, fecha)) {
    return { valido: false, motivo: `${zona.nombre} no abre los ${NOMBRES_DIA[diaDeLaSemana(fecha)]}.` }
  }
  const cierre = cierreEnFecha(zona, fecha)
  if (cierre) {
    return {
      valido: false,
      motivo: `La zona está cerrada por mantenimiento del ${fechaCorta(cierre.desde)} al ${fechaCorta(cierre.hasta)}.`,
    }
  }
  if (estaEnMora(cuotasDeLaUnidad)) {
    return {
      valido: false,
      motivo: 'Para reservar zonas comunes, el reglamento pide estar al día con las cuotas. En cuanto te pongas al día, podrás reservar.',
    }
  }
  const motivoFranja = motivoFranjaNoDisponible(zona, reservas, fecha, horaInicio, unidadId, personas)
  if (motivoFranja) return { valido: false, motivo: motivoFranja }
  if (!cumpleAnticipacion(zona, fecha, horaInicio, ahora)) {
    return {
      valido: false,
      motivo: `Debes reservar con al menos ${zona.anticipacionMinimaHoras} horas de anticipacion.`,
    }
  }
  if (reservasDelMes(reservas, unidadId, fecha) >= zona.cupoMensualPorUnidad) {
    return {
      valido: false,
      motivo: `Alcanzaste el cupo de ${zona.cupoMensualPorUnidad} reservas para este mes.`,
    }
  }
  return { valido: true }
}

/** Franjas horarias reservables de una zona, segun su ventana y duracion de bloque. */
export function franjasDeZona(
  zona: Pick<ZonaComun, 'horaInicio' | 'horaFin' | 'duracionBloqueHoras' | 'horarioSemanal'>,
  fecha?: FechaISO,
): Array<{ inicio: string; fin: string }> {
  const franjas: Array<{ inicio: string; fin: string }> = []
  // RN-114 — Con fecha, el horario de ese dia; un dia que no abre no tiene franjas.
  const horario = fecha ? horarioDelDia(zona, fecha) : zona
  if (!horario) return franjas
  const [horaInicio] = horario.horaInicio.split(':').map(Number)
  const [horaFin] = horario.horaFin.split(':').map(Number)
  for (let h = horaInicio; h + zona.duracionBloqueHoras <= horaFin; h += zona.duracionBloqueHoras) {
    franjas.push({
      inicio: `${String(h).padStart(2, '0')}:00`,
      fin: `${String(h + zona.duracionBloqueHoras).padStart(2, '0')}:00`,
    })
  }
  return franjas
}

/**
 * RN-128 — **Una reserva se cancela solo antes de su límite, nunca después del
 * turno.**
 *
 * «Debe ser posible cancelar antes, y el administrador debe tener un campo en
 * el que parametrice este dato y que este se vea en la vista de la reserva al
 * residente» (Mary, 2026-10-02). Hasta hoy se podía cancelar cualquier reserva
 * del día, aunque el turno ya hubiera pasado, y así se esquivaban el cobro por
 * uso y el «no se presentó» (RN-119, RN-121); y una reserva ya cerrada se podía
 * volver a cancelar.
 *
 * Ahora cada zona dice **hasta cuántas horas antes del turno** se puede
 * cancelar (0: hasta que empiece). El límite se copia a la reserva al crearla,
 * como su precio (RN-118), y el residente lo ve al reservar y en cada reserva
 * suya, con la fecha y la hora exactas. Pasado el límite ya no se cancela: si no
 * va, la administración cierra la reserva como «no se presentó».
 *
 * Es distinto del plazo para cancelar **sin multa** (RN-110): se puede cancelar
 * con multa entre los dos. La administración cancela solo antes de que empiece
 * el turno (RN-115); después, lo que corresponde es cerrarla. Una reserva
 * cerrada, rechazada, vencida o ya cancelada no se cancela.
 */
export const MAXIMO_HORAS_LIMITE_CANCELACION = 720

/** Si el turno de la reserva ya empezó. */
export function yaEmpezo(reserva: Reserva, ahora: Date = new Date()): boolean {
  return inicioDeReserva(reserva) <= ahora.getTime()
}

export function horasLimiteCancelacion(reserva: Reserva, zona?: Pick<ZonaComun, 'horasLimiteCancelacion'>): number {
  return reserva.horasLimiteCancelacion ?? zona?.horasLimiteCancelacion ?? 0
}

/** El momento hasta el que se puede cancelar: el inicio del turno menos el límite. */
export function limiteParaCancelar(reserva: Reserva, zona?: Pick<ZonaComun, 'horasLimiteCancelacion'>): Date {
  const inicio = inicioDeReserva(reserva)
  return new Date(inicio - horasLimiteCancelacion(reserva, zona) * 3_600_000)
}

/** RN-128 — El residente puede cancelar: activa, sin cerrar y antes de su límite (CU-R-06). */
export function sePuedeCancelar(
  reserva: Reserva,
  zona?: Pick<ZonaComun, 'horasLimiteCancelacion'>,
  ahora: Date = new Date(),
): boolean {
  if (!reservaOcupaFranja(reserva) || reserva.cierre) return false
  return ahora.getTime() < limiteParaCancelar(reserva, zona).getTime()
}

// ---------------------------------------------------------------------------
// PQRS
// ---------------------------------------------------------------------------

/** RN-13 — Fecha limite de respuesta segun el SLA. */
export function calcularFechaLimite(fechaRadicacion: FechaISO): FechaISO {
  return sumarDiasHabiles(fechaRadicacion.slice(0, 10), SLA_PQRS_DIAS)
}

export function pqrsAbierta(pqrs: Pqrs): boolean {
  return pqrs.estado === 'abierta' || pqrs.estado === 'en_gestion'
}

/** Una PQRS abierta cuya fecha limite ya paso incumple el SLA. */
export function pqrsFueraDeSla(pqrs: Pqrs, hoy: FechaISO = hoyISO()): boolean {
  return pqrsAbierta(pqrs) && pqrs.fechaLimite < hoy
}

/** Dias restantes de SLA; negativo si ya vencio. */
export function diasRestantesSla(pqrs: Pqrs, hoy: FechaISO = hoyISO()): number {
  return diasEntre(hoy, pqrs.fechaLimite)
}

// ---------------------------------------------------------------------------
// Visitantes
// ---------------------------------------------------------------------------

/**
 * RN-16 — El codigo solo es valido **dentro** de su vigencia.
 *
 * La vigencia tiene dos puntas y las dos cuentan: un visitante autorizado para el
 * sabado no puede entrar hoy. Antes de `vigenciaDesde` el codigo esta `programado`;
 * despues de `vigenciaHasta`, `vencido`. Ambas fechas son inclusive.
 */
export function estadoRealVisitante(
  visitante: Visitante,
  hoy: FechaISO = hoyISO(),
): Visitante['estado'] {
  if (visitante.estado === 'revocado') return 'revocado'
  if (visitante.vigenciaHasta < hoy) return 'vencido'
  if (visitante.vigenciaDesde > hoy) return 'programado'
  // El visitante frecuente solo entra los días escogidos (2026-10-02).
  if (visitante.dias && visitante.dias.length > 0) {
    const dia = new Date(`${hoy}T12:00:00`).getDay()
    if (!visitante.dias.includes(dia)) return 'programado'
  }
  return 'activo'
}

// ---------------------------------------------------------------------------
// Unidades
// ---------------------------------------------------------------------------

export function etiquetaUnidad(unidad: Unidad): string {
  return `${unidad.torre} · ${unidad.numero}`
}

/** RN-19 — La suma de coeficientes de una copropiedad debe ser 100 %. */
export function sumaCoeficientes(unidades: Unidad[]): number {
  return Number(unidades.reduce((total, unidad) => total + unidad.coeficiente, 0).toFixed(4))
}

// ---------------------------------------------------------------------------
// RN-222 — Los coeficientes **no se cambian**: los fija el reglamento. Lo que
// si se hace es **corregir un error** de quien los cargo (Mary, 2026-10-13),
// con motivo, quedando el historial. La suma tiene que dar 100 % (RN-19), y no
// se corrige con una asamblea instalada: alteraria el quorum y el peso de los
// votos de una sesion viva. Lo ya votado no cambia: la asistencia y el voto
// guardan el coeficiente del momento (RN-37).
// ---------------------------------------------------------------------------

/** RN-19, RN-222 — Cuanto le falta (o sobra) a la suma para dar 100 %. */
export function diferenciaCoeficientes(coeficientes: number[]): number {
  return Number((coeficientes.reduce((t, c) => t + c, 0) - 100).toFixed(4))
}

export function motivoNoCorrigeCoeficientes(
  asambleas: Array<{ copropiedadId: string; estado: string; titulo: string }>,
  copropiedadId: string,
): string | undefined {
  const viva = asambleas.find((a) => a.copropiedadId === copropiedadId && a.estado === 'instalada')
  return viva
    ? `Hay una asamblea instalada («${viva.titulo}»): corregir un coeficiente ahora cambiaría su quórum y el peso de sus votos. Ciérrala primero.`
    : undefined
}

/**
 * RN-27 — El peso del voto de una unidad en asamblea es su coeficiente.
 *
 * Confirmado por el equipo el 2026-08-26: el coeficiente no es solo un dato de
 * consulta, es lo que determina cuanto vale el voto de la unidad.
 *
 * Hoy solo lo usa la pantalla de consulta (CU-R-24). Cuando exista el modulo de
 * asambleas, esta es **la unica definicion** del peso del voto: la votacion debe
 * llamar aqui y no volver a leer `unidad.coeficiente` por su cuenta.
 */
export function pesoDelVoto(unidad: Unidad): number {
  return unidad.coeficiente
}

// ---------------------------------------------------------------------------
// Asambleas y votaciones — CU-R-13, CU-R-20
// ---------------------------------------------------------------------------

/**
 * RN-51 — Vota el propietario de la unidad, no quien la habita.
 *
 * Mary lo dijo asi el 2026-08-27: «el propietario va a tener la opcion para
 * votar los puntos de una asamblea». El arrendatario usa la copropiedad pero no
 * decide sobre ella; el voto va con la propiedad, igual que la cuota.
 *
 * Ojo: falta confirmar que pasa con el rol `autorizado` y con el apoderado
 * (CU-R-23), que vota unidades que no son suyas. Mientras no este definido, la
 * unica puerta abierta es la del propietario.
 */
export function puedeVotar(rol?: RolResidencia): boolean {
  return rol === 'propietario'
}

/** RN-29 — Un voto por unidad y por votacion. */
export function yaVoto(votos: Voto[], votacionId: string, unidadId?: string): Voto | undefined {
  if (!unidadId) return undefined
  return votos.find((voto) => voto.votacionId === votacionId && voto.unidadId === unidadId)
}

// ---------------------------------------------------------------------------
// CU-A-18 — La administración prepara, abre, cierra y anula votaciones
// ---------------------------------------------------------------------------

/**
 * RN-213 — **Qué necesita una votación para quedar preparada.** Una pregunta que
 * se entienda, al menos dos opciones distintas y **si la decisión es de contenido
 * económico, escogido a propósito**: no viene marcado, porque decide cómo se
 * cuenta (RN-211) y equivocarse cambia el resultado (Mary, 2026-10-02: «debe
 * seleccionar»). Y un punto tiene **una sola votación vigente**: si hay que
 * repetirla, la anterior se anula primero (RN-34).
 */
export function faltaParaPrepararVotacion(parametros: {
  pregunta: string
  opciones: string[]
  contenidoEconomico: boolean | undefined
  punto: { seVota: boolean } | undefined
  votacionVigenteDelPunto: boolean
}): string | undefined {
  if (!parametros.punto?.seVota) return 'Ese punto del orden del día no se somete a votación.'
  if (parametros.votacionVigenteDelPunto) {
    return 'Ese punto ya tiene una votación. Si hay que repetirla, anula primero la anterior.'
  }
  if (parametros.pregunta.trim().length < 5) return 'Escribe la pregunta que se va a votar.'
  const opciones = parametros.opciones.map((o) => o.trim()).filter(Boolean)
  if (opciones.length < 2) return 'Una votación necesita al menos dos opciones.'
  if (new Set(opciones.map((o) => o.toLowerCase())).size !== opciones.length) {
    return 'Hay dos opciones iguales.'
  }
  if (parametros.contenidoEconomico === undefined) {
    return 'Escoge si la decisión es de contenido económico: de eso depende cómo se cuentan los votos.'
  }
  return undefined
}

/**
 * RN-212 — **Cuándo se puede abrir una votación.** Con la asamblea **instalada**
 * —que ya verificó su quórum al inicio (RN-215)— y si la sesión **puede tomar
 * esa decisión** (RN-94: la calificada no se vota en una reunión no
 * presencial). Devuelve el motivo para decirlo en el botón, no un «no» mudo.
 */
export function motivoNoAbreVotacion(parametros: {
  asamblea: Pick<Asamblea, 'estado' | 'modalidad'>
  votacion: Pick<Votacion, 'estado'>
  punto: { mayoria?: MayoriaExigida }
}): string | undefined {
  if (parametros.votacion.estado !== 'preparada') return 'Esta votación ya no está preparada.'
  // RN-215 — El quórum se verificó al instalar: no se vuelve a medir aquí.
  if (parametros.asamblea.estado !== 'instalada') return 'Primero instala la asamblea (con quórum).'
  const admisible = decisionAdmisibleEnLaSesion(parametros.asamblea, parametros.punto)
  if (!admisible.admisible) return admisible.motivo
  return undefined
}

/**
 * RN-214 — **La asamblea no se cierra con votaciones abiertas.** Cerrarla con una
 * abierta dejaría un resultado a medias en el acta; primero se cierran (o se
 * anulan) las votaciones.
 */
export function votacionesAbiertas(votaciones: Votacion[], asambleaId: string): Votacion[] {
  return votaciones.filter((v) => v.asambleaId === asambleaId && v.estado === 'abierta')
}

/** La votación vigente de un punto: la que no se anuló (RN-34). */
export function votacionVigente<T extends Pick<Votacion, 'puntoId' | 'estado'>>(votaciones: T[], puntoId: string): T | undefined {
  return votaciones.find((v) => v.puntoId === puntoId && v.estado !== 'anulada')
}

/** La votacion solo recibe votos mientras este abierta (RN-34). */
export function votacionRecibeVotos(votacion: Votacion): boolean {
  return votacion.estado === 'abierta'
}

export interface ConteoOpcion {
  opcionId: string
  texto: string
  /** Suma de coeficientes que eligieron la opcion (RN-27). */
  coeficiente: number
  unidades: number
}

export interface ConteoVotacion {
  porOpcion: ConteoOpcion[]
  /** Coeficiente total que voto. NO es el quorum: eso es otra cosa (RN-28). */
  coeficienteVotante: number
  unidadesVotantes: number
}

/**
 * Cuenta una votacion por coeficiente, no por cabezas (RN-27, RN-29).
 *
 * **No dice si el punto se aprobo**, y eso es a proposito: para eso hace falta la
 * mayoria exigida —simple, calificada, unanimidad— y el quorum con que se instalo
 * la asamblea, que son justo las reglas que el equipo tiene pendientes (RN-28,
 * T-10). Contar es aritmetica; declarar aprobado es derecho.
 */
export function contarVotacion(
  votacion: Votacion,
  votos: Voto[],
): ConteoVotacion {
  const emitidos = votos.filter((voto) => voto.votacionId === votacion.id)
  const porOpcion = votacion.opciones.map((opcion) => {
    const suyos = emitidos.filter((voto) => voto.opcionId === opcion.id)
    return {
      opcionId: opcion.id,
      texto: opcion.texto,
      coeficiente: Number(
        suyos.reduce((total, voto) => total + voto.coeficiente, 0).toFixed(4),
      ),
      unidades: suyos.length,
    }
  })
  return {
    porOpcion,
    coeficienteVotante: Number(
      emitidos.reduce((total, voto) => total + voto.coeficiente, 0).toFixed(4),
    ),
    unidadesVotantes: emitidos.length,
  }
}

/** Orden de la lista: primero lo que esta pasando, despues lo que viene, al final lo cerrado. */
export function ordenAsamblea(asamblea: Asamblea): number {
  return { instalada: 0, convocada: 1, cerrada: 2, sin_quorum: 3, cancelada: 4 }[asamblea.estado]
}

// ---------------------------------------------------------------------------
// Modalidad y asistencia — ADR-0007
//
// **La asistencia es la constante; el video es la variable.** El video existe en
// dos de las tres modalidades y en ninguna es el sistema de registro: por eso lo
// puede poner un tercero (Zoom, Meet) sin que Idiky pierda nada.
// ---------------------------------------------------------------------------

/** Que exige cada modalidad al convocar, y como se le explica a quien convoca. */
export const MODALIDADES: ReadonlyArray<{
  id: ModalidadAsamblea
  texto: string
  /** Que le pasa a quien asiste. */
  detalle: string
  exigeLugar: boolean
  exigeEnlace: boolean
}> = [
  {
    id: 'presencial',
    texto: 'Presencial',
    detalle: 'Se reúnen en un lugar. No hay transmisión.',
    exigeLugar: true,
    exigeEnlace: false,
  },
  {
    id: 'virtual',
    texto: 'Virtual',
    detalle: 'Se reúnen por Zoom, Meet, Teams o Vimeo. Idiky enlaza esa reunión o transmisión.',
    exigeLugar: false,
    exigeEnlace: true,
  },
  {
    id: 'mixta',
    texto: 'Mixta',
    // Ya se puede decir que suman al mismo quorum: lo respondio Mary el
    // 2026-09-10 y ademas lo dice la ley (RN-92). Se siguen contando por
    // separado porque el acta necesita el reparto, no porque pesen distinto.
    detalle: 'Unos en el salón y otros conectados. Las dos formas pesan igual.',
    exigeLugar: true,
    exigeEnlace: true,
  },
]

export function definicionModalidad(modalidad: ModalidadAsamblea) {
  return MODALIDADES.find((m) => m.id === modalidad)!
}

// ---------------------------------------------------------------------------
// RN-98 — La herramienta se reconoce por el enlace, y **una transmision no es
// una reunion**.
//
// «Incluyamos Vimeo como una opcion, dejando las salvedades» (Mary,
// 2026-09-28). Entra sin tocar ADR-0007: un enlace es un enlace. Lo que si
// cambia es **como interviene quien esta conectado**: en Zoom, Meet o Teams
// habla; en Vimeo o YouTube ve y oye, e interviene por el chat de la
// transmision. Y eso importa por la ley: el art. 42 de la Ley 675 admite la
// reunion no presencial cuando los copropietarios pueden **deliberar** por
// un medio de comunicacion simultanea o sucesiva. Con una transmision de una
// sola via, la deliberacion depende de ese chat.
//
// Idiky **lo dice, no lo impide** (mismo criterio que el tope de poderes,
// RN-30): quien convoca ve la salvedad y decide; el copropietario conectado
// sabe por donde intervenir; y queda como pregunta para el abogado si el
// chat basta para deliberar (§3 bis).
// ---------------------------------------------------------------------------

export type HerramientaTransmision = 'zoom' | 'meet' | 'teams' | 'vimeo' | 'youtube' | 'otra'

export const HERRAMIENTAS_TRANSMISION: ReadonlyArray<{
  id: HerramientaTransmision
  nombre: string
  /** Fragmentos del dominio que la identifican. */
  dominios: string[]
  /** `true`: transmision de una sola via — se ve, no se habla. */
  unaVia: boolean
  /** Como interviene quien esta conectado. Se le dice al copropietario. */
  comoIntervenir: string
}> = [
  { id: 'zoom', nombre: 'Zoom', dominios: ['zoom.us', 'zoom.com'], unaVia: false, comoIntervenir: 'Pides la palabra en la reunión.' },
  { id: 'meet', nombre: 'Meet', dominios: ['meet.google.com'], unaVia: false, comoIntervenir: 'Pides la palabra en la reunión.' },
  { id: 'teams', nombre: 'Teams', dominios: ['teams.microsoft.com', 'teams.live.com'], unaVia: false, comoIntervenir: 'Pides la palabra en la reunión.' },
  { id: 'vimeo', nombre: 'Vimeo', dominios: ['vimeo.com'], unaVia: true, comoIntervenir: 'Ves y oyes la asamblea; intervienes por el chat de la transmisión.' },
  { id: 'youtube', nombre: 'YouTube', dominios: ['youtube.com', 'youtu.be'], unaVia: true, comoIntervenir: 'Ves y oyes la asamblea; intervienes por el chat de la transmisión.' },
  { id: 'otra', nombre: 'la reunión', dominios: [], unaVia: false, comoIntervenir: 'Pides la palabra en la reunión.' },
]

/** Que herramienta hay detras del enlace. Sin enlace, nada. */
export function herramientaDeEnlace(enlace?: string) {
  if (!enlace?.trim()) return undefined
  let host = ''
  try {
    host = new URL(enlace.trim()).hostname.toLowerCase()
  } catch {
    host = enlace.trim().toLowerCase()
  }
  return (
    HERRAMIENTAS_TRANSMISION.find((h) => h.dominios.some((d) => host === d || host.endsWith('.' + d))) ??
    HERRAMIENTAS_TRANSMISION[HERRAMIENTAS_TRANSMISION.length - 1]
  )
}

/**
 * RN-98 — La salvedad que ve quien convoca, o `null` si no hace falta: solo
 * cuando hay gente conectada (virtual o mixta) y el canal es de una via.
 */
export function salvedadCanalDeUnaVia(asamblea: {
  modalidad: ModalidadAsamblea
  enlaceTransmision?: string
}): string | null {
  if (asamblea.modalidad === 'presencial') return null
  const herramienta = herramientaDeEnlace(asamblea.enlaceTransmision)
  if (!herramienta?.unaVia) return null
  return (
    `${herramienta.nombre} es una transmisión de una sola vía: los conectados ven y oyen, pero no hablan. ` +
    'Intervienen por el chat de la transmisión y votan en Idiky. La Ley 675 (art. 42) exige que en la reunión ' +
    'no presencial los copropietarios puedan deliberar; si el chat basta para eso es una pregunta para el abogado.'
  )
}

/**
 * RN-99 — La grabacion se enlaza y el acta la cita; no reemplaza nada.
 *
 * Solo tiene sentido cuando hubo transmision y la asamblea ya empezo: antes no
 * hay nada grabado.
 */
export function admiteGrabacion(asamblea: Asamblea): boolean {
  return asamblea.modalidad !== 'presencial' && asamblea.estado !== 'convocada' && asamblea.estado !== 'cancelada'
}

/**
 * ADR-0007 — La convocatoria esta completa segun **su** modalidad.
 *
 * Una asamblea virtual sin enlace no dice donde es, y una presencial sin lugar
 * tampoco. Es el mismo examen que el respaldo de un cobro (RN-45): lo que se
 * exige depende de que clase de cosa se esta creando, no de un formulario que
 * pide todo por si acaso.
 */
export function convocatoriaCompleta(asamblea: {
  modalidad: ModalidadAsamblea
  lugar?: string
  enlaceTransmision?: string
}): boolean {
  const definicion = definicionModalidad(asamblea.modalidad)
  if (definicion.exigeLugar && !asamblea.lugar?.trim()) return false
  if (definicion.exigeEnlace && !asamblea.enlaceTransmision?.trim()) return false
  return true
}

/** Formas de asistir que admite la modalidad (ADR-0007). */
export function formasDeAsistir(modalidad: ModalidadAsamblea): FormaAsistencia[] {
  if (modalidad === 'presencial') return ['presencial']
  if (modalidad === 'virtual') return ['virtual']
  return ['presencial', 'virtual']
}

/** La asistencia de una unidad a una asamblea, si la marco. */
export function asistenciaDeUnidad(
  asistencias: Asistencia[],
  asambleaId: string,
  unidadId: string,
): Asistencia | undefined {
  return asistencias.find((a) => a.asambleaId === asambleaId && a.unidadId === unidadId)
}

/**
 * RN-92 — **La forma de asistir no cambia lo que pesa la unidad.**
 *
 * «La asistencia virtual pesa igual que la presencial» (Mary, 2026-09-10), y la
 * ley dice lo mismo por dos lados. El art. 42 de la Ley 675 admite la reunion no
 * presencial «de conformidad con **el quorum requerido para el respectivo
 * caso**» —el mismo quorum, no uno propio— y el Decreto 398 de 2020, art. 1, lo
 * deja escrito para las mixtas: «Las disposiciones legales y estatutarias sobre
 * convocatoria, quorum y mayorias de las reuniones presenciales seran igualmente
 * aplicables a las reuniones no presenciales… y a las reuniones mixtas».
 *
 * Por eso `coeficiente` es **una sola suma**: quien esta en el salon y quien
 * esta conectado entran al mismo total. El reparto por forma se sigue llevando,
 * pero **para el acta, no para el quorum** — el art. 47 exige decir quien
 * asistio y como, y en una mixta eso es justamente lo que hay que poder mostrar.
 *
 * La distincion que si importa no es donde estaba la persona sino **si es
 * propietario o apoderado** (RN-51, RN-30): esa si cambia si suma.
 */
export function resumenAsistencia(
  asistencias: Asistencia[],
  asambleaId: string,
): {
  unidades: number
  coeficiente: number
  presenciales: number
  virtuales: number
} {
  const dela = asistencias.filter((a) => a.asambleaId === asambleaId)
  return {
    unidades: dela.length,
    coeficiente: dela.reduce((total, a) => total + a.coeficiente, 0),
    presenciales: dela.filter((a) => a.forma === 'presencial').length,
    virtuales: dela.filter((a) => a.forma === 'virtual').length,
  }
}

/**
 * RN-28 — **¿Hay quorum?** Ley 675 de 2001, articulos 41 y 45.
 *
 * Verificado contra la norma el 2026-09-10, y conviene escribir lo que dice
 * porque de memoria se repite mal:
 *
 * > «La asamblea general sesionara con un **numero plural de propietarios** de
 * > unidades privadas que representen por lo menos, **mas de la mitad de los
 * > coeficientes** de propiedad» (art. 45).
 *
 * Tres cosas que no son lo que uno diria:
 *
 * 1. **Son dos condiciones, no una.** «Numero plural» significa **dos
 *    propietarios como minimo**: una sola unidad con el 60 % del edificio **no
 *    hace quorum**. Es lo que impide que un solo dueno mayoritario sesione solo.
 * 2. **Se supera la mitad, no se alcanza.** Con 50 exacto no hay quorum; con
 *    50,5 si. El «51 %» que se dice de memoria deja fuera asambleas validas.
 * 3. **El 50 + 1 no es esto.** Ese es el umbral de la *decision*, y sobre lo
 *    representado en la sesion, no sobre el edificio (ver `resultadoVotacion`).
 *
 * Y la valvula de escape (art. 41): si la primera convocatoria no pudo sesionar,
 * **la segunda sesiona con cualquier numero plural de propietarios, sea cual sea
 * el coeficiente**. Sin eso, una copropiedad donde la gente no va quedaria
 * paralizada para siempre.
 *
 * Lo que se cuenta es **la unidad**, este quien este y **este donde este**: la
 * forma de asistir no cambia el peso (RN-92).
 */
export function hayQuorum(
  asamblea: Asamblea,
  resumen: { unidades: number; coeficiente: number },
  quorumMinimo: number,
): boolean {
  // Numero plural: en las dos convocatorias.
  if (resumen.unidades < 2) return false
  if (asamblea.numeroConvocatoria === 2) return true
  return resumen.coeficiente > quorumMinimo
}

/**
 * RN-504 — **En vivienda, lo que no es de plata tiene quórum por unidades** (Mary, 2026-12-09; Corte
 * Constitucional, C-738 de 2002, fundamento 14). Para votar una decisión **no económica** en un edificio de
 * vivienda, deben estar presentes o representadas **más de la mitad de las unidades**, no de los coeficientes
 * (la mayoría ya se cuenta por unidades: RN-211). En segunda convocatoria basta el número plural (art. 41).
 * Devuelve el motivo si falta; si no, `null`.
 */
export function faltaQuorumPorUnidades(
  asamblea: Pick<Asamblea, 'numeroConvocatoria'>,
  resumen: { unidades: number },
  unidadesEdificio: number,
): string | null {
  if (asamblea.numeroConvocatoria === 2 || unidadesEdificio === 0) return null
  if (resumen.unidades * 2 > unidadesEdificio) return null
  const necesarias = Math.floor(unidadesEdificio / 2) + 1
  return `Esta decisión no es de plata: en vivienda el quórum se cuenta por unidades (Corte Constitucional, C-738 de 2002). Hay ${resumen.unidades} de ${unidadesEdificio}; se necesitan al menos ${necesarias}.`
}

/** Lo que le falta al quorum, en coeficiente. `0` si ya lo hay. */
export function faltaParaQuorum(
  asamblea: Asamblea,
  resumen: { unidades: number; coeficiente: number },
  quorumMinimo: number,
): number {
  if (hayQuorum(asamblea, resumen, quorumMinimo)) return 0
  if (asamblea.numeroConvocatoria === 2) return 0
  return Number((quorumMinimo - resumen.coeficiente).toFixed(4))
}

/**
 * RN-211 — **Sobre qué se cuenta una votación: coeficiente o unidades.**
 *
 * La Ley 675 (art. 37) dice que el voto vale lo que el coeficiente. La Corte
 * Constitucional (C-522 de 2002) la dejó vigente **con una condición**: en los
 * inmuebles **de vivienda**, el coeficiente cuenta **solo para las decisiones
 * de contenido económico**; las demás se votan **un voto por unidad privada**,
 * sin importar el coeficiente (votar todo por coeficiente concentra el poder en
 * los dueños de las unidades más grandes).
 *
 * - Decisión económica → coeficiente, siempre.
 * - No económica, residencial → una unidad, un voto. Fijo: lo dice la Corte
 *   (Mary, 2026-10-02: «sí» a que no se pueda cambiar).
 * - No económica, comercial → coeficiente: la condición es para vivienda.
 * - No económica, mixto → lo que escoja la administración según su reglamento
 *   (pregunta abierta para el abogado; sin escoger, por unidad).
 *
 * «Por cabeza» es **por unidad**, no por persona: tres dueños de un apartamento
 * siguen siendo un voto (RN-29).
 */
export function baseDeVoto(
  copropiedad: Pick<Copropiedad, 'tipo'> | undefined,
  votacion: Pick<Votacion, 'contenidoEconomico' | 'alcanceMixto'>,
): BaseDeVoto {
  if (votacion.contenidoEconomico) return 'coeficiente'
  if (!copropiedad || copropiedad.tipo === 'residencial') return 'unidad'
  if (copropiedad.tipo === 'comercial') return 'coeficiente'
  // RN-505 — Mixto: la distinción se hace al votar, decisión por decisión (C-522 de 2002). Lo que toca la vivienda,
  // un voto por unidad; lo que toca solo lo comercial, por coeficiente. Sin decirlo, se protege a la vivienda.
  return votacion.alcanceMixto === 'comercial' ? 'coeficiente' : 'unidad'
}

/**
 * El umbral en unidades enteras, para decirlo como se dice en una asamblea:
 * «al menos 7 unidades». La simple se **supera**; la calificada se **alcanza**.
 */
export function unidadesNecesarias(umbral: number, mayoria: MayoriaExigida): number {
  return mayoria === 'simple' ? Math.floor(umbral) + 1 : Math.ceil(umbral)
}

/**
 * RN-224 — Como se nombra cada mayoria y de donde sale. La simple y la
 * calificada las fija la Ley 675 (arts. 45 y 46); la **unanimidad** la exige el
 * reglamento para ciertos puntos (Mary, 2026-10-13): todas las unidades o todo
 * el coeficiente del edificio, a favor.
 */
export const MAYORIAS: ReadonlyArray<{ id: MayoriaExigida; nombre: string; corto: string; cifra: string; fuente: string }> = [
  { id: 'simple', nombre: 'Mayoría simple', corto: 'simple (más de la mitad)', cifra: 'más de la mitad', fuente: 'art. 45' },
  { id: 'calificada', nombre: 'Mayoría calificada', corto: 'calificada (70 %)', cifra: '70 % del edificio', fuente: 'art. 46' },
  { id: 'unanimidad', nombre: 'Unanimidad', corto: 'unanimidad (100 %)', cifra: 'todo el edificio', fuente: 'reglamento' },
]

export function definicionMayoria(mayoria: MayoriaExigida) {
  return MAYORIAS.find((m) => m.id === mayoria)!
}

/** Si en este edificio la administración escoge la base de las no económicas (solo el mixto). */
export function baseNoEconomicaEditable(copropiedad: Pick<Copropiedad, 'tipo'> | undefined): boolean {
  // RN-505 — Ya ningún edificio escoge una forma para todo: en el mixto, la distinción se hace al votar.
  void copropiedad
  return false
}

/** RN-505 — En un mixto, una decisión no económica tiene que decir a qué toca. */
export function faltaAlcanceMixto(
  copropiedad: Pick<Copropiedad, 'tipo'> | undefined,
  votacion: { contenidoEconomico?: boolean; alcanceMixto?: Votacion['alcanceMixto'] },
): string | null {
  if (copropiedad?.tipo !== 'mixto' || votacion.contenidoEconomico !== false || votacion.alcanceMixto) return null
  return 'El edificio es mixto: di si la decisión toca la vivienda o solo lo comercial. Es la distinción al votar que pide la Corte (C-522 de 2002).'
}

/**
 * RN-74 — **¿Se aprobo el punto?** Ley 675 de 2001, articulos 45 y 46.
 *
 * Las dos mayorias se miden **sobre bases distintas**, y confundirlas es el
 * error que anula una votacion:
 *
 * - **Simple** (art. 45): «el voto favorable de la **mitad mas uno de los
 *   coeficientes representados en la respectiva sesion**». La base es **lo que
 *   asistio**, no el edificio.
 * - **Calificada** (art. 46): «el **setenta por ciento (70 %) de los
 *   coeficientes que integran el edificio** o conjunto». Aqui la base **si** es
 *   el edificio entero, y por eso es tan dificil de alcanzar — es a proposito.
 *
 * Se devuelve tambien `base` para poder **decir sobre que se calculo**: un
 * resultado que no dice su base es un numero que nadie puede comprobar.
 */
export function resultadoVotacion(parametros: {
  conteo: ConteoVotacion
  mayoria: MayoriaExigida
  /** Coeficiente representado en la sesion (asistencia), para la simple. */
  coeficienteRepresentado: number
  /** Coeficiente total del edificio, para la calificada. Normalmente 100. */
  coeficienteEdificio: number
  /**
   * RN-211 — Sobre qué se cuenta. Por unidad, las mismas dos mayorías se miden
   * en unidades: las representadas en la sesión (simple) o las del edificio
   * (calificada). Sin decirlo, por coeficiente.
   */
  baseDeVoto?: BaseDeVoto
  unidadesRepresentadas?: number
  unidadesEdificio?: number
}): {
  /** `valor` es coeficiente o unidades, según `porUnidad`. */
  aprobada?: { opcionId: string; texto: string; coeficiente: number; valor: number }
  umbral: number
  base: number
  baseTexto: string
  porUnidad: boolean
} {
  const { conteo, mayoria, coeficienteRepresentado, coeficienteEdificio } = parametros
  const porUnidad = parametros.baseDeVoto === 'unidad'
  // La calificada y la unanimidad se miden sobre el **edificio entero**; la
  // simple, sobre lo representado en la sesion.
  const sobreElEdificio = mayoria !== 'simple'
  const base = porUnidad
    ? sobreElEdificio
      ? (parametros.unidadesEdificio ?? 0)
      : (parametros.unidadesRepresentadas ?? 0)
    : sobreElEdificio
      ? coeficienteEdificio
      : coeficienteRepresentado
  const umbral = mayoria === 'unanimidad' ? base : mayoria === 'calificada' ? base * 0.7 : base / 2
  const baseTexto = porUnidad
    ? sobreElEdificio
      ? 'de las unidades del edificio'
      : 'de las unidades representadas en la sesión'
    : sobreElEdificio
      ? 'del coeficiente del edificio'
      : 'del coeficiente representado en la sesión'

  // La calificada y la unanimidad se **alcanzan**; la simple se **supera** (mas
  // de la mitad). No es un detalle: con exactamente la mitad, la simple no pasa.
  // La tolerancia es para la suma de coeficientes con decimales (RN-19).
  const valorDe = (opcion: ConteoOpcion) => (porUnidad ? opcion.unidades : opcion.coeficiente)
  const ganadora = conteo.porOpcion.find((opcion) =>
    mayoria === 'simple' ? valorDe(opcion) > umbral : valorDe(opcion) >= umbral - 1e-6,
  )

  return {
    aprobada: ganadora
      ? { opcionId: ganadora.opcionId, texto: ganadora.texto, coeficiente: ganadora.coeficiente, valor: valorDe(ganadora) }
      : undefined,
    umbral: Number(umbral.toFixed(4)),
    base: Number(base.toFixed(4)),
    baseTexto,
    porUnidad,
  }
}

// ---------------------------------------------------------------------------
// El acta — Ley 675 de 2001, articulo 47 · CU-A-20
// ---------------------------------------------------------------------------

/**
 * RN-35 — Un acta se genera **de una asamblea cerrada**, no antes.
 *
 * Antes de cerrar no hay de que dar fe: podrian entrar mas asistentes y abrirse
 * mas votaciones, y un acta que cambia sola no es un acta.
 */
export function puedeGenerarActa(asamblea: Asamblea): boolean {
  return asamblea.estado === 'cerrada'
}

/**
 * Art. 47 — El plazo para verificarla y ponerla a disposicion.
 *
 * «Dentro del termino que fije el reglamento y, en su defecto, dentro de los
 * **veinte (20) dias habiles** siguientes al de la respectiva reunion».
 */
export const DIAS_HABILES_ACTA = 20

export function limiteVerificacionActa(fechaAsamblea: string): FechaISO {
  return sumarDiasHabiles(fechaAsamblea.slice(0, 10), DIAS_HABILES_ACTA)
}

/**
 * Que le falta al acta para poder aprobarse (art. 47).
 *
 * Devuelve **la lista de lo que falta**, no un booleano: un boton que se niega
 * sin decir por que obliga a adivinar, y aqui lo que falta son cosas concretas
 * y distintas entre si.
 */
export function faltaEnActa(acta: Acta, hoy: FechaISO = hoyISO()): string[] {
  const falta: string[] = []
  if (!acta.presidenteId) falta.push('quién presidió la asamblea')
  if (!acta.secretarioId) falta.push('quién actuó como secretario')
  if (acta.desarrollo.trim().length < 20) falta.push('el desarrollo de la reunión')
  // RN-95 — Con comision, el plazo no es opcional: sin el, la revision no
  // termina nunca y el acta tampoco.
  if (actaTieneComision(acta) && !acta.limiteComision) {
    falta.push('el plazo máximo de la comisión verificadora')
  }
  const pendientes = verificadoresQueBloquean(acta, hoy)
  if (pendientes.length > 0) {
    falta.push(
      pendientes.length === 1
        ? 'la revisión de un miembro de la comisión verificadora'
        : `la revisión de ${pendientes.length} miembros de la comisión verificadora`,
    )
  }
  return falta
}

// ---------------------------------------------------------------------------
// RN-93 — La comision verificadora del acta: **opcional**.
//
// «Dejala como una opcion para que el administrador seleccione, **a veces hay
// revision**» (Mary, 2026-09-10). Y es exacto: la Ley 675 no la exige. El
// art. 47 pide que el acta la firmen el presidente y el secretario y no
// menciona ninguna comision — la designa la asamblea o la impone el reglamento,
// asi que la app **no puede exigirla ni puede ignorarla**.
//
// De ahi la forma: una lista que puede estar vacia. Vacia, el acta se aprueba
// como siempre; con gente, no se aprueba hasta que todos revisen. Sin ninguna
// bandera aparte que se pueda desincronizar de los datos.
// ---------------------------------------------------------------------------

/** Si esta asamblea designo comision. Vacio es una respuesta, no un dato falta. */
export function actaTieneComision(acta: Acta): boolean {
  return acta.verificadores.length > 0
}

/**
 * RN-93 — **Una revision vale sobre el texto que se reviso.**
 *
 * Si el acta se edita despues de que alguien la reviso, esa revision deja de
 * valer: reviso otra cosa. Lo contrario permitiria recoger las firmas y despues
 * cambiar el texto, que es precisamente el fraude que una comision existe para
 * impedir.
 *
 * **No se borra nada** (RN-61): la revision queda con su fecha y se ve que
 * quedo sin efecto. Que el administrador edito despues es, en si mismo, un dato
 * del expediente.
 */
export function verificacionVigente(acta: Acta, verificacion: VerificacionActa): boolean {
  return verificacion.verificadaEn >= (acta.editadaEn ?? acta.creadaEn)
}

/** Las revisiones que todavia valen sobre el texto de hoy. */
export function verificacionesVigentes(acta: Acta): VerificacionActa[] {
  return acta.verificaciones.filter((v) => verificacionVigente(acta, v))
}

/** Quienes de la comision no han revisado —o revisaron un texto ya cambiado. */
export function verificadoresPendientes(acta: Acta): string[] {
  const yaRevisaron = new Set(verificacionesVigentes(acta).map((v) => v.personaId))
  return acta.verificadores.filter((personaId) => !yaRevisaron.has(personaId))
}

// ---------------------------------------------------------------------------
// RN-95 — La comision tiene un plazo maximo, y lo fija el administrador.
//
// «Para la revision del acta debe existir un plazo maximo que lo define el
// administrador» (Mary, 2026-09-17). Sin plazo, un solo miembro que no revise
// deja el acta en borrador para siempre, y con ella las decisiones de la
// asamblea. El plazo es lo que impide que la comision —que existe para
// garantizar el acta— termine bloqueandola.
//
// Dos cosas fijas alrededor de lo que el administrador decide:
// - **No puede pasar del termino del art. 47** (`limiteVerificacion`): el acta
//   tiene que estar a disposicion en esos veinte dias habiles, con o sin
//   revision. Un plazo de comision mas largo obligaria al administrador a
//   incumplir la ley para respetarlo.
// - **Vencido, no se borra nada** (RN-61): quien no reviso queda en el acta
//   como «no reviso dentro del plazo». La comision fue designada por la
//   asamblea y el acta tiene que decir que paso con ella.
// ---------------------------------------------------------------------------

/**
 * Por que no sirve una fecha como plazo de la comision, o `null` si sirve.
 *
 * Devuelve el motivo y no un booleano por lo mismo que `faltaEnActa`: el
 * formulario lo muestra tal cual, y el repositorio lo lanza tal cual.
 */
export function motivoPlazoComisionInvalido(
  acta: Pick<Acta, 'limiteVerificacion'>,
  limiteComision: FechaISO,
  hoy: FechaISO = hoyISO(),
): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(limiteComision)) return 'El plazo tiene que ser una fecha.'
  if (limiteComision < hoy) return 'El plazo de la comisión no puede estar en el pasado.'
  // El tope legal solo se aplica mientras existe: si el termino del art. 47 ya
  // paso, el acta ya va tarde y acortar mas a la comision no lo remedia.
  const tope = topePlazoComision(acta, hoy)
  if (tope && limiteComision > tope) {
    return 'El plazo de la comisión no puede pasar del término para poner el acta a disposición (Ley 675, art. 47).'
  }
  return null
}

/**
 * Hasta donde puede llegar el plazo de la comision: el termino del art. 47,
 * **mientras no haya pasado**. Pasado, no hay tope (`undefined`) — ver arriba.
 */
export function topePlazoComision(
  acta: Pick<Acta, 'limiteVerificacion'>,
  hoy: FechaISO = hoyISO(),
): FechaISO | undefined {
  return acta.limiteVerificacion >= hoy ? acta.limiteVerificacion : undefined
}

/** La comision ya no tiene tiempo: hubo plazo y `hoy` lo pasó. */
export function comisionVencida(acta: Acta, hoy: FechaISO = hoyISO()): boolean {
  return actaTieneComision(acta) && !!acta.limiteComision && hoy > acta.limiteComision
}

/**
 * Quienes de la comision todavia **detienen** la aprobacion: los pendientes,
 * mientras el plazo corre. Vencido el plazo, nadie — la espera termino.
 */
export function verificadoresQueBloquean(acta: Acta, hoy: FechaISO = hoyISO()): string[] {
  return comisionVencida(acta, hoy) ? [] : verificadoresPendientes(acta)
}

/** Quienes no revisaron **y ya no pueden**: lo que el acta deja escrito. */
export function verificadoresFueraDePlazo(acta: Acta, hoy: FechaISO = hoyISO()): string[] {
  return comisionVencida(acta, hoy) ? verificadoresPendientes(acta) : []
}

/**
 * El acta paso la revision. **Sin comision, pasa sola**: no hay nada que pasar.
 * **Con el plazo vencido, tambien** (RN-95): lo que quedo sin revisar consta,
 * pero ya no detiene el acta.
 */
export function actaVerificada(acta: Acta, hoy: FechaISO = hoyISO()): boolean {
  return verificadoresQueBloquean(acta, hoy).length === 0
}

/**
 * En que va el acta. **Se deriva, no se guarda**: un estado guardado que
 * depende de otros campos es un estado que tarde o temprano los contradice.
 */
export function estadoActa(
  acta: Acta,
  hoy: FechaISO = hoyISO(),
): 'borrador' | 'en_verificacion' | 'aprobada' {
  if (acta.estado === 'aprobada') return 'aprobada'
  if (actaTieneComision(acta) && !actaVerificada(acta, hoy)) return 'en_verificacion'
  return 'borrador'
}

/**
 * RN-35 — **Un acta aprobada no se edita.**
 *
 * Y no se edita de verdad: la comprobacion vive en el repositorio, no en un
 * boton escondido. Para corregirla se emite un **acta aclaratoria** que la
 * referencia (CU-A-20, A2) — corregir el pasado y corregirlo *a la vista* no
 * son lo mismo, y de un acta lo segundo es lo unico admisible.
 */
export function actaCongelada(acta: Acta): boolean {
  return acta.estado === 'aprobada'
}

/** El acta de una asamblea, si ya se genero. */
export function actaDeAsamblea(actas: Acta[], asambleaId: string): Acta | undefined {
  return actas.find((acta) => acta.asambleaId === asambleaId && !acta.aclaraActaId)
}

/** La mayoria que exige un punto. Sin decir nada, la general de la ley. */
export function mayoriaDelPunto(punto: { mayoria?: MayoriaExigida }): MayoriaExigida {
  return punto.mayoria ?? 'simple'
}

/**
 * RN-94 — **Hay decisiones que esta sesion no puede tomar, aunque se voten.**
 *
 * El paragrafo del articulo 46 es facil de pasar por alto y caro de pasar por
 * alto: «Las decisiones previstas en este articulo **no podran tomarse en
 * reuniones no presenciales**, ni en reuniones de segunda convocatoria, salvo
 * que en este ultimo caso se obtenga la mayoria exigida por esta ley». Y el
 * mismo articulo cierra: las decisiones adoptadas en contravencion suya son
 * **absolutamente nulas**.
 *
 * O sea que no es una recomendacion ni un umbral mas alto: es una **puerta
 * cerrada**. Una copropiedad puede reunirse por Zoom para todo (art. 42,
 * RN-92), pero no para reformar el reglamento ni para aprobar la extraordinaria
 * grande. Sin esto, Idiky abriria la votacion, sumaria los coeficientes y el
 * acta reportaria «se APRUEBA» una decision que nace nula — que es el peor de
 * los errores posibles en este modulo, porque nadie se entera hasta que alguien
 * la impugna.
 *
 * **La segunda convocatoria no se bloquea**: la ley la admite si aun asi se
 * obtiene el 70 %, y eso ya lo comprueba `resultadoVotacion`, que nunca relaja
 * el umbral de la calificada.
 *
 * **La mixta se trata como no presencial, y es una deduccion, no una cita.** El
 * art. 46 dice «no presenciales» y en 2001 no existia la mixta. Quien la trae al
 * caso es el Decreto 398 de 2020, art. 1: «Las reglas relativas a las reuniones
 * no presenciales seran igualmente aplicables a las reuniones mixtas». Se sigue
 * el camino conservador —restringe, no habilita— y **queda anotado como pregunta
 * para el abogado** (§3 bis): si se resolviera que la mixta con quorum presencial
 * suficiente si puede, esto se afloja en una linea.
 */
export function decisionAdmisibleEnLaSesion(
  asamblea: { modalidad: ModalidadAsamblea },
  punto: { mayoria?: MayoriaExigida },
): { admisible: boolean; motivo?: string } {
  if (mayoriaDelPunto(punto) !== 'calificada') return { admisible: true }
  if (asamblea.modalidad === 'presencial') return { admisible: true }
  return {
    admisible: false,
    motivo:
      'Las decisiones de mayoría calificada no pueden tomarse en reuniones no presenciales ' +
      '(Ley 675 de 2001, artículo 46, parágrafo). Este punto tiene que llevarse a una sesión ' +
      'presencial: lo que se decida aquí sería absolutamente nulo.',
  }
}

/**
 * RN-215 — **La asistencia se registra el día de la asamblea, antes de
 * instalarla**: es la que da el quórum, y el quórum se verifica al inicio (Mary,
 * 2026-10-11). Después de instalada, quien llega tarde todavía se registra. No
 * antes del día: marcarse presente dos semanas antes no es asistir.
 */
export function admiteAsistencia(asamblea: Asamblea, hoy: FechaISO = hoyISO()): boolean {
  if (asamblea.estado === 'instalada') return true
  return asamblea.estado === 'convocada' && asamblea.fechaHora.slice(0, 10) === hoy
}

/**
 * RN-215 — **Se instala con quórum**, medido con la asistencia de ese momento.
 * Lo que pase después no lo deshace: el quórum se verifica al inicio.
 */
export function motivoNoSeInstala(
  asamblea: Asamblea,
  resumen: { unidades: number; coeficiente: number },
  quorumMinimo: number,
): string | undefined {
  if (asamblea.estado !== 'convocada') return 'Solo se instala una asamblea convocada.'
  if (!hayQuorum(asamblea, resumen, quorumMinimo)) {
    return resumen.unidades < 2
      ? 'No hay quórum: hace falta al menos otro propietario presente (número plural).'
      : 'No hay quórum: la asistencia registrada no alcanza el coeficiente que exige la ley (art. 45).'
  }
  return undefined
}

/**
 * RN-216 — **Si no se reúne el quórum, se cita a una segunda convocatoria**
 * (Mary, 2026-10-11; Ley 675 de 2001, art. 41): «se convocará a una nueva
 * reunión que se realizará el **tercer día hábil siguiente** al de la
 * convocatoria inicial, a las **ocho pasado meridiano (8:00 p. m.)**, la cual
 * sesionará y decidirá válidamente con un **número plural de propietarios**,
 * cualquiera que sea el porcentaje de coeficientes representados». La fecha y
 * la hora son las de la ley salvo que el reglamento diga otra cosa: por eso la
 * administración las puede ajustar. Solo desde una primera convocatoria, el día
 * de la asamblea y sin quórum.
 */
export const HORA_SEGUNDA_CONVOCATORIA = '20:00'

// ---------------------------------------------------------------------------
// RN-33 — Antelacion de la convocatoria (Ley 675 de 2001, art. 39; Mary,
// 2026-10-12). La ordinaria se cita con **al menos 15 dias calendario**; si no,
// no se convoca. La extraordinaria no tiene plazo en la ley —lo fija el
// reglamento—: con menos de 15 dias se avisa, no se impide. La segunda
// convocatoria tiene su fecha en la ley (art. 41) y no se mide.
// ---------------------------------------------------------------------------

export const DIAS_ANTELACION_ORDINARIA = 15

export function antelacionConvocatoria(
  convocatoria: { tipo: TipoAsamblea; fechaHora: FechaHoraISO; numeroConvocatoria?: 1 | 2 },
  hoy: FechaISO = hoyISO(),
): { dias: number; bloquea?: string; aviso?: string } {
  const dias = diasEntre(hoy, convocatoria.fechaHora.slice(0, 10))
  if ((convocatoria.numeroConvocatoria ?? 1) === 2 || dias >= DIAS_ANTELACION_ORDINARIA) return { dias }
  if (convocatoria.tipo === 'ordinaria') {
    return {
      dias,
      bloquea: `La asamblea ordinaria se cita con al menos ${DIAS_ANTELACION_ORDINARIA} días calendario de anticipación (Ley 675, art. 39). Faltan ${Math.max(dias, 0)}: escoge una fecha desde el ${formatearFecha(sumarDias(hoy, DIAS_ANTELACION_ORDINARIA))}.`,
    }
  }
  return {
    dias,
    aviso: `Faltan ${Math.max(dias, 0)} días. La ley no fija plazo para la extraordinaria: revisa que cumpla el que diga el reglamento.`,
  }
}

// ---------------------------------------------------------------------------
// RN-219 — La citacion va a **cada propietario**, no al arrendatario (Ley 675,
// art. 39: «a cada uno de los propietarios … a la ultima direccion
// registrada»). Le llega en la app siempre; al correo si lo tiene; y si no
// tiene correo, la administracion la imprime y la entrega. Queda constancia de
// a quien, cuando y por donde: una asamblea mal convocada se puede anular.
// ---------------------------------------------------------------------------

export function canalesDeCitacion(persona: { email: string }): CanalCitacion[] {
  return persona.email.trim() ? ['app', 'correo'] : ['app', 'impresa']
}

/** RN-219 — Las impresas que la administracion todavia no ha entregado. */
export function citacionesPorEntregar(envios: EnvioCitacion[] = []): EnvioCitacion[] {
  return envios.filter((e) => e.canales.includes('impresa') && !e.impresaEntregadaEn)
}

export function fechaSegundaConvocatoria(fechaPrimera: FechaISO): FechaISO {
  return sumarDiasHabiles(fechaPrimera.slice(0, 10), 3)
}

export function motivoNoCitaSegunda(
  asamblea: Asamblea,
  resumen: { unidades: number; coeficiente: number },
  quorumMinimo: number,
  hoy: FechaISO = hoyISO(),
): string | undefined {
  if (asamblea.numeroConvocatoria !== 1) return 'Ya es una segunda convocatoria: sesiona con cualquier número plural.'
  if (asamblea.estado !== 'convocada') return 'Solo se cita la segunda de una asamblea convocada que no se instaló.'
  if (asamblea.fechaHora.slice(0, 10) !== hoy) return 'La falta de quórum se constata el día de la asamblea.'
  if (hayQuorum(asamblea, resumen, quorumMinimo)) return 'Hay quórum: la asamblea se puede instalar.'
  return undefined
}

/** El quórum de una asamblea ya instalada es el que tuvo al instalarse (RN-215). */
export function quorumDeLaSesion(
  asamblea: Asamblea,
  resumen: { unidades: number; coeficiente: number },
  quorumMinimo: number,
): boolean {
  if (asamblea.quorumAlInstalar) return true
  return hayQuorum(asamblea, resumen, quorumMinimo)
}

// ---------------------------------------------------------------------------
// Poderes — RN-29, RN-30 · CU-A-19
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// RN-96 — El poder que el propietario envia en foto **no vale hasta que la
// administracion lo valide**.
//
// «Que el propietario lo envie adjuntando una foto del documento» (Mary,
// 2026-09-17). Es la tercera puerta, y se distingue de las otras dos en quien
// vio el papel: en CU-A-19 lo tuvo el administrador en la mano, en CU-R-23 no
// hay papel porque respalda la sesion. Aqui el papel lo vio el propietario, y
// lo que hace valido un poder en papel es que **la administracion** lo vea.
// Mientras tanto la unidad no esta representada: vota su propietario, como si
// el poder no existiera. Un rechazo lleva motivo y no se borra (RN-61).
// ---------------------------------------------------------------------------

/** Enviado desde la app y todavia sin mirar por la administracion. */
export function poderEsperandoValidacion(poder: Poder): boolean {
  return poder.validacion?.estado === 'esperando'
}

export function poderRechazado(poder: Poder): boolean {
  return poder.validacion?.estado === 'rechazado'
}

// ---------------------------------------------------------------------------
// RN-217 y RN-218 — El poder dado desde la app lo acepta el apoderado, si tiene
// la app, y lo recibe la administracion (T-46; Mary, 2026-10-02 y 2026-10-11).
//
// «Tiene la app» es ser usuario en **alguna** copropiedad: un vinculo vigente
// con una unidad, sea o no de este edificio. El apoderado externo —cuyo unico
// vinculo es este poder— no tiene donde aceptar, y entonces basta con que la
// administracion lo reciba. Mientras falte un paso, **vota el propietario**,
// como con el poder por validar (RN-96).
// ---------------------------------------------------------------------------

/** RN-217 — Si la persona usa Idiky: tiene un vinculo vigente en alguna copropiedad. */
export function tieneLaApp(
  residencias: Array<{ personaId: string; desde: FechaISO; hasta?: FechaISO; cierre?: unknown }>,
  personaId: string,
  hoy: FechaISO = hoyISO(),
): boolean {
  return residencias.some((r) => r.personaId === personaId && !r.cierre && residenciaVigente(r, hoy))
}

/** RN-217 — El apoderado todavia no lo acepta. */
export function poderEsperandoAceptacion(poder: Poder): boolean {
  return poder.aceptacion?.estado === 'esperando'
}

/** RN-217 — El apoderado dijo que no: la unidad queda libre para dar otro. */
export function poderNoAceptado(poder: Poder): boolean {
  return poder.aceptacion?.estado === 'no_aceptado'
}

/** RN-218 — La administracion todavia no lo da por recibido. */
export function poderEsperandoRecepcion(poder: Poder): boolean {
  return poder.recepcion?.estado === 'esperando'
}

/** Lo que le falta al poder para representar, en el orden en que se destraba. */
export function faltaAlPoder(poder: Poder): 'aceptacion' | 'recepcion' | 'validacion' | undefined {
  if (poderEsperandoValidacion(poder)) return 'validacion'
  if (poderEsperandoAceptacion(poder)) return 'aceptacion'
  if (poderEsperandoRecepcion(poder)) return 'recepcion'
  return undefined
}

/**
 * Un poder representa cuando no esta revocado **y esta validado** (RN-96), y,
 * si se dio desde la app, **aceptado y recibido** (RN-217, RN-218). Los que no
 * llevan esos datos lo estan por construccion. **No se borra** (RN-61).
 */
export function poderVigente(poder: Poder): boolean {
  return !poder.revocadoEn && !poderRechazado(poder) && !poderNoAceptado(poder) && !faltaAlPoder(poder)
}

/**
 * Vigente **o esperando**: lo que ocupa el lugar de representante de la unidad.
 * Un poder por validar no representa, pero si impide dar otro mientras tanto —
 * si no, el propietario podria dejar dos en cola y la administracion validar
 * los dos.
 */
export function poderEnCurso(poder: Poder): boolean {
  return !poder.revocadoEn && !poderRechazado(poder) && !poderNoAceptado(poder)
}

/** El poder en curso de la unidad (vigente o por validar), si lo hay. */
export function poderEnCursoDeUnidad(
  poderes: Poder[],
  asambleaId: string,
  unidadId: string,
): Poder | undefined {
  return poderes.find(
    (poder) => poder.asambleaId === asambleaId && poder.unidadId === unidadId && poderEnCurso(poder),
  )
}

/**
 * El ultimo poder que la administracion rechazo a esta unidad, **si no hay
 * otro en curso**: es lo que el propietario necesita ver para corregir y
 * volver a enviar. Con uno en curso, el rechazo anterior ya es historia.
 */
export function ultimoPoderRechazadoDeUnidad(
  poderes: Poder[],
  asambleaId: string,
  unidadId: string,
): Poder | undefined {
  if (poderEnCursoDeUnidad(poderes, asambleaId, unidadId)) return undefined
  return poderes
    .filter((p) => p.asambleaId === asambleaId && p.unidadId === unidadId && (poderRechazado(p) || poderNoAceptado(p)))
    .sort((a, b) => b.registradoEn.localeCompare(a.registradoEn))[0]
}

/**
 * RN-220 — El tope de poderes por apoderado, si el reglamento lo fija (Mary,
 * 2026-10-13: *«en la configuración del edificio … cuántos poderes se puede por
 * persona»*). Cuenta los vigentes **y los en tramite**: si no, dos por
 * aceptar o por validar pasarian el tope al completarse. Sin tope no hay nada
 * que comprobar (RN-30: la ley no lo fija).
 */
export function motivoTopePoderes(
  poderes: Poder[],
  asambleaId: string,
  apoderadoId: string,
  tope: number | undefined,
  /** RN-229 — Quién otorga el nuevo: las unidades de un mismo propietario cuentan como uno. */
  otorgadoPor?: string,
): string | undefined {
  if (!tope) return undefined
  // RN-229 — Se cuentan **propietarios** representados, no unidades (Mary, 2026-11-10).
  const propietarios = new Set(
    poderes
      .filter((p) => p.asambleaId === asambleaId && p.apoderadoId === apoderadoId && poderEnCurso(p))
      .map((p) => p.otorgadoPor),
  )
  if (otorgadoPor && propietarios.has(otorgadoPor)) return undefined
  const lleva = propietarios.size
  if (lleva < tope) return undefined
  return `Esa persona ya representa a ${lleva} ${lleva === 1 ? 'propietario' : 'propietarios'} en esta asamblea, y el reglamento del edificio permite ${tope} por persona.`
}

/**
 * RN-228 — **La inmobiliaria de la unidad** (Mary, 2026-11-10: *«en las
 * opciones para el propietario, crear la opción para elegir si tiene el
 * apartamento por inmobiliaria y si esta es la que asiste a asambleas y paga la
 * administración»*). Exige soporte, que la administración revisa (*«debe
 * existir algún soporte»*). Recibida: si asiste a las asambleas, es el
 * apoderado de la unidad en cada una (como RN-227); si paga la administración,
 * a ella le llegan los recordatorios y las gracias (RN-226).
 */
export function inmobiliariaVigente(
  inmobiliaria: { retiradaEn?: string; revision: { estado: string } } | undefined,
): boolean {
  return !!inmobiliaria && !inmobiliaria.retiradaEn && inmobiliaria.revision.estado === 'recibida'
}

/**
 * RN-227 — **El apoderado permanente** (Mary, 2026-11-10). El propietario lo
 * deja en su perfil una vez; lo acepta el apoderado si tiene la app (RN-217) y
 * lo recibe la administración (RN-218), **una sola vez**. Desde ahí, en cada
 * asamblea convocada o instalada, Idiky le crea a la unidad el poder de esa
 * asamblea: cada asamblea sigue teniendo su poder (RN-31), pero el propietario
 * no lo pide cada vez. Si una vez prefiere ir él, lo quita para esa asamblea; o
 * lo retira del todo. Respeta el tope del edificio (RN-220).
 */
export function faltaAlApoderadoPermanente(
  apoderado: { aceptacion?: { estado: string }; recepcion?: { estado: string } },
): 'aceptacion' | 'recepcion' | undefined {
  if (apoderado.aceptacion?.estado === 'esperando') return 'aceptacion'
  if (apoderado.recepcion?.estado === 'esperando') return 'recepcion'
  return undefined
}

export function apoderadoPermanenteVigente(
  apoderado: { retiradoEn?: string; aceptacion?: { estado: string }; recepcion?: { estado: string } } | undefined,
): boolean {
  return !!apoderado && !apoderado.retiradoEn && apoderado.aceptacion?.estado !== 'no_aceptado' && !faltaAlApoderadoPermanente(apoderado)
}

/** Los poderes vigentes de una asamblea. */
export function poderesDeAsamblea(poderes: Poder[], asambleaId: string): Poder[] {
  return poderes.filter((poder) => poder.asambleaId === asambleaId && poderVigente(poder))
}

/** Quien representa a esta unidad en esta asamblea, si alguien la representa. */
export function poderDeUnidad(
  poderes: Poder[],
  asambleaId: string,
  unidadId: string,
): Poder | undefined {
  return poderesDeAsamblea(poderes, asambleaId).find((poder) => poder.unidadId === unidadId)
}

/**
 * RN-30 — **El tope no existe en el codigo porque no existe en la ley.**
 *
 * Revisado el 2026-09-10 contra la Ley 675 de 2001: **no fija ningun tope** de
 * poderes por apoderado. Lo puede fijar el **reglamento** de cada copropiedad
 * —la practica comun son tres o cuatro— y mientras este no lo haga, no hay nada
 * que comprobar.
 *
 * Lo que si se puede hacer, y se hace, es **poner el dato a la vista**: cuantas
 * unidades y cuanto coeficiente acumula cada apoderado, para que el
 * administrador lo juzgue con el reglamento en la mano. Ver
 * `acumuladoPorApoderado`.
 */
export function acumuladoPorApoderado(
  poderes: Poder[],
  asambleaId: string,
  coeficienteDe: (unidadId: string) => number,
): Array<{ apoderadoId: string; unidades: number; coeficiente: number }> {
  const porPersona = new Map<string, { apoderadoId: string; unidades: number; coeficiente: number }>()
  for (const poder of poderesDeAsamblea(poderes, asambleaId)) {
    const actual = porPersona.get(poder.apoderadoId) ?? {
      apoderadoId: poder.apoderadoId,
      unidades: 0,
      coeficiente: 0,
    }
    actual.unidades += 1
    actual.coeficiente += coeficienteDe(poder.unidadId)
    porPersona.set(poder.apoderadoId, actual)
  }
  return [...porPersona.values()].sort((a, b) => b.coeficiente - a.coeficiente)
}



// ---------------------------------------------------------------------------
// Solicitudes — lo que el residente le pidio a la administracion
// ---------------------------------------------------------------------------

/**
 * Cuantas solicitudes de la unidad estan esperando respuesta.
 *
 * Es la suma de dos cosas que la persona vive igual —«pedi algo y no me han
 * contestado»— aunque en el modelo sean distintas: una PQRS sin cerrar y una
 * reserva sin aprobar. El paz y salvo no cuenta: se emite solo, no lo aprueba
 * nadie.
 *
 * Vive aqui y no en el cascaron porque es la definicion de «solicitud
 * pendiente», y esa la usa el contador de la pestana hoy y manana quien la
 * necesite.
 */
export function solicitudesEsperandoRespuesta(pqrs: Pqrs[], reservas: Reserva[]): number {
  return (
    pqrs.filter(pqrsAbierta).length +
    reservas.filter((reserva) => reserva.estado === 'solicitada').length
  )
}


// ---------------------------------------------------------------------------
// Porteria — CU-P-01, CU-P-02
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Registro de personas — RN-57 a RN-62 · CU-R-27, CU-R-28
//
// Tres actos separados: **registrar**, **adjuntar** y **autorizar**. Nunca los
// hace la misma persona en el mismo momento, y de ahi sale todo lo demas.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Debido proceso sancionatorio — RN-39, RN-69 · CU-A-23, CU-R-29
//
// La Ley 675 de 2001 exige que el copropietario sea oido antes de sancionarlo.
// **Los terminos no los fija la app**: los fija el reglamento de cada
// copropiedad, y aqui se leen de sus parametros (RN-49).
// ---------------------------------------------------------------------------

/**
 * Las seis etapas, con lo que significan y quien tiene la pelota.
 *
 * Saber **de quien es el turno** es la mitad de lo que hace util esta pantalla:
 * un expediente en el que los dos creen que espera al otro es un expediente que
 * se vence solo.
 */
export const ETAPAS_SANCION: Record<
  EstadoSancion,
  { texto: string; chip: string; turno: 'copropietario' | 'administracion' | 'nadie' }
> = {
  notificada: { texto: 'Esperando descargos', chip: 'chip chip--alerta', turno: 'copropietario' },
  en_estudio: { texto: 'Descargos por revisar', chip: 'chip chip--info', turno: 'administracion' },
  resuelta: { texto: 'Sancionada, puede impugnar', chip: 'chip chip--alerta', turno: 'copropietario' },
  impugnada: { texto: 'Impugnación por resolver', chip: 'chip chip--info', turno: 'administracion' },
  firme: { texto: 'En firme', chip: 'chip chip--error', turno: 'nadie' },
  archivada: { texto: 'Archivada', chip: 'chip chip--exito', turno: 'nadie' },
}

/** Un expediente sigue vivo mientras alguien pueda hacer algo con el. */
export function sancionEnCurso(sancion: Sancion): boolean {
  return sancion.estado !== 'firme' && sancion.estado !== 'archivada'
}

/**
 * RN-69 — El copropietario puede hablar mientras su plazo no se venza.
 *
 * Se compara con la fecha limite que se **copio al imponer la sancion**, no con
 * el parametro de hoy: si la copropiedad cambia el termino manana, los
 * expedientes en curso conservan el que se les notifico. Cambiar las reglas a
 * mitad del proceso es exactamente lo que el debido proceso prohibe.
 */
export function puedePresentarDescargos(sancion: Sancion, hoy: FechaISO = hoyISO()): boolean {
  return sancion.estado === 'notificada' && hoy <= sancion.limiteDescargos
}

export function puedeImpugnar(sancion: Sancion, hoy: FechaISO = hoyISO()): boolean {
  return (
    sancion.estado === 'resuelta' &&
    !!sancion.limiteImpugnacion &&
    hoy <= sancion.limiteImpugnacion
  )
}

/**
 * RN-39 — Cuando la sancion puede quedar en firme, que es cuando nace la cuota.
 *
 * Dos caminos: **se vencio el plazo de impugnacion sin que impugnara**, o
 * **se resolvio la impugnacion**. Nunca antes: una multa que se cobra mientras
 * el copropietario todavia puede impugnarla es una multa cobrada sin proceso.
 */
export function puedeQuedarEnFirme(sancion: Sancion, hoy: FechaISO = hoyISO()): boolean {
  if (sancion.estado === 'impugnada') return true
  return (
    sancion.estado === 'resuelta' &&
    !!sancion.limiteImpugnacion &&
    hoy > sancion.limiteImpugnacion
  )
}

/** Dias que le quedan a quien tenga el turno. Negativo si ya se vencio. */
export function diasDePlazo(sancion: Sancion, hoy: FechaISO = hoyISO()): number | null {
  if (sancion.estado === 'notificada') return diasEntre(hoy, sancion.limiteDescargos)
  if (sancion.estado === 'resuelta' && sancion.limiteImpugnacion) {
    return diasEntre(hoy, sancion.limiteImpugnacion)
  }
  return null
}

// ---------------------------------------------------------------------------
// Catalogo de multas — RN-38, RN-40 · CU-A-22
// ---------------------------------------------------------------------------

/**
 * Como se cita cada origen del respaldo (RN-38).
 *
 * No es cosmetica: **decide que se le pide a quien parametriza**. Un reglamento
 * se cita por articulo y un acta por fecha, y pedir «referencia» a secas deja
 * que cada quien escriba una cosa distinta — que es lo que hace que despues nadie
 * pueda comprobar nada.
 */
export const ORIGENES_RESPALDO: ReadonlyArray<{
  id: OrigenRespaldo
  texto: string
  /** Que se escribe en `referencia`. */
  etiqueta: string
  ejemplo: string
}> = [
  {
    id: 'reglamento',
    texto: 'Reglamento de propiedad horizontal',
    etiqueta: 'Artículo del reglamento',
    ejemplo: 'Artículo 42',
  },
  {
    id: 'manual',
    texto: 'Manual de convivencia',
    etiqueta: 'Artículo del manual',
    ejemplo: 'Artículo 14, numeral 3',
  },
  {
    id: 'asamblea',
    texto: 'Acta de asamblea',
    etiqueta: 'Fecha del acta',
    ejemplo: 'Asamblea ordinaria del 15 de marzo de 2026',
  },
  {
    id: 'otro',
    texto: 'Otro documento',
    etiqueta: 'Dónde lo dice',
    ejemplo: 'Artículo 4',
  },
]

/**
 * RN-38 — El respaldo de un concepto de multa esta completo.
 *
 * Se exige **siempre** la referencia, y **ademas el nombre del documento cuando
 * el origen es `otro`**. Sin ese campo, «otro» seria la puerta por donde se
 * escapa el principio entero: bastaria marcarlo para no justificar nada, y el
 * respaldo dejaria de ser comprobable (Mary, 2026-09-08).
 *
 * «Resolucion del consejo N.º 12 del 3 de marzo, articulo 4» se puede ir a
 * buscar; «otro» a secas, no.
 */
export function respaldoCompleto(concepto: {
  origen: OrigenRespaldo
  referencia: string
  documento?: string
}): boolean {
  if (!concepto.referencia.trim()) return false
  if (concepto.origen === 'otro') return !!concepto.documento?.trim()
  return true
}

/** Como se lee el respaldo de un concepto, en una linea. */
export function textoRespaldo(concepto: {
  origen: OrigenRespaldo
  referencia: string
  documento?: string
}): string {
  const nombre =
    concepto.origen === 'otro'
      ? (concepto.documento ?? 'Otro documento')
      : (ORIGENES_RESPALDO.find((o) => o.id === concepto.origen)?.texto ?? concepto.origen)
  return `${nombre} · ${concepto.referencia}`
}

/**
 * RN-72 — Cuantas veces se sanciono **en firme y dentro de la ventana** a esta
 * unidad por esta conducta.
 *
 * Solo cuentan las firmes, y es deliberado: un proceso archivado termino en que
 * **no hubo infraccion**, y uno todavia abierto no ha establecido nada. Contar
 * cualquiera de los dos seria agravar una multa con hechos que nadie probo — que
 * es justo lo que el debido proceso existe para impedir (RN-69, RN-70).
 *
 * **Y la reincidencia caduca** (Mary, 2026-09-09): un antecedente deja de
 * agravar cuando pasa la ventana que fija el reglamento —`mesesReincidencia`,
 * doce meses en esta copropiedad—. Una multa de hace cuatro anos no dice nada
 * sobre quien vive alli hoy.
 */
export function vecesSancionada(
  sanciones: Sancion[],
  unidadId: string,
  conceptoId: string,
  mesesVigencia: number,
  hoy: FechaISO = hoyISO(),
): number {
  const desde = restarMeses(hoy, mesesVigencia)
  return sanciones.filter(
    (sancion) =>
      sancion.unidadId === unidadId &&
      sancion.conceptoId === conceptoId &&
      sancion.estado === 'firme' &&
      // La ventana se cuenta desde la **imposicion**, no desde la firmeza
      // (Mary, 2026-09-09: «la reincidencia caduca al ano»). Es la fecha con la
      // que la sancion esta fechada, y sobre todo **no se estira**: si contara
      // desde la firmeza, un proceso largo —con descargos e impugnacion—
      // alargaria la ventana, y quien se defendio quedaria expuesto mas tiempo
      // que quien no dijo nada. Defenderse no puede costar caro.
      sancion.fechaImposicion.slice(0, 10) >= desde,
  ).length
}

/**
 * RN-72 — El valor y la norma que aplican, segun sea la primera vez o no.
 *
 * **La mitad importante de esta funcion es la que no hace nada.** Si el concepto
 * no tiene reincidencia parametrizada, devuelve el valor base por muchas veces
 * que la unidad haya reincidido: agravar una multa sin un documento que lo diga
 * es inventarse una sancion, y eso no lo puede hacer ni el administrador ni la
 * app (RN-38, RN-49).
 */
export function multaAplicable(
  concepto: ConceptoSancion,
  vecesPrevias: number,
): { valor: number; respaldo: string; reincidencia: boolean; llamadoAtencion?: boolean } {
  // RN-496 — Si el reglamento dice que la primera vez solo hay llamado de atención, la primera vez no hay multa.
  if (vecesPrevias === 0 && concepto.primeraVez === 'llamado_atencion') {
    return { valor: 0, respaldo: textoRespaldo(concepto), reincidencia: false, llamadoAtencion: true }
  }
  // Con llamado la primera vez, la «segunda» es la multa base; el agravado, desde la tercera.
  const previasParaAgravar = concepto.primeraVez === 'llamado_atencion' ? vecesPrevias - 1 : vecesPrevias
  if (previasParaAgravar > 0 && concepto.reincidencia) {
    return {
      valor: concepto.reincidencia.valor,
      respaldo: textoRespaldo(concepto.reincidencia),
      reincidencia: true,
    }
  }
  return { valor: concepto.valor, respaldo: textoRespaldo(concepto), reincidencia: false }
}

/**
 * RN-495 — **Quién decide las sanciones** (Mary, 2026-12-04). La Ley 675 (art. 60) se las da a la asamblea, o al
 * consejo **si la asamblea o el reglamento le dieron esa facultad**. Lo normal es el consejo; algunos edificios lo
 * dejan en la asamblea. Sin dato, el consejo.
 */
export const NOMBRE_ORGANO_SANCIONADOR = { consejo: 'El consejo de administración', asamblea: 'La asamblea de propietarios' } as const

export function organoSancionador(copropiedad?: { decideSanciones?: OrganoSancionador }): OrganoSancionador {
  return copropiedad?.decideSanciones ?? { organo: 'consejo', respaldo: '' }
}

/** RN-495 — Si al consejo le falta decir qué norma o qué acta le dio la facultad de sancionar. */
export function motivoOrganoSancionadorInvalido(config: Pick<OrganoSancionador, 'organo' | 'respaldo'>): string | null {
  if (config.organo === 'consejo' && config.respaldo.trim().length < 5) {
    return 'Di qué le da al consejo la facultad de sancionar: el artículo del reglamento o el acta de la asamblea (Ley 675, art. 60).'
  }
  return null
}

/** RN-495 — La decisión de sancionar o archivar la toma el órgano, y queda con su acta. */
export function motivoDecisionSinActa(acta: string, organo: OrganoSancionador['organo']): string | null {
  if (acta.trim().length < 3) {
    return organo === 'consejo'
      ? 'Escribe el acta del consejo en la que se tomó la decisión.'
      : 'Escribe el acta de la asamblea en la que se tomó la decisión.'
  }
  return null
}

/** RN-500 — Los pasos previos, como se dicen en pantalla. */
export const NOMBRE_PASO_PREVIO = {
  ninguno: 'Ninguno: se decide directamente',
  comite_convivencia: 'Pasar por el comité de convivencia',
  conciliacion: 'Una conciliación con las partes',
} as const

/**
 * RN-500 — Si el reglamento o el manual piden un paso antes de decidir y todavía no se hizo, el motivo; si no,
 * `null`. El demo no impone pasos: aplica los que diga el edificio, con el artículo que los pide.
 */
export function faltaPasoPrevio(
  config: { paso: PasoPrevioSancion; respaldo: string } | undefined,
  sancion: Pick<Sancion, 'pasoPrevio'>,
): string | null {
  if (!config || config.paso === 'ninguno' || sancion.pasoPrevio) return null
  return config.paso === 'comite_convivencia'
    ? `Antes de decidir hay que pasar por el comité de convivencia (${config.respaldo}).`
    : `Antes de decidir hay que intentar una conciliación con las partes (${config.respaldo}).`
}

/** RN-500 — Si el edificio dice que pide un paso, tiene que decir qué artículo lo pide. */
export function motivoPasoPrevioInvalido(config: { paso: PasoPrevioSancion; respaldo: string }): string | null {
  if (config.paso !== 'ninguno' && config.respaldo.trim().length < 5) {
    return 'Di qué artículo del reglamento o del manual pide este paso.'
  }
  return null
}

/**
 * RN-503 — **Lo que ven todos no lleva datos personales** (Mary, 2026-12-04, del caso de un edificio real: un
 * mensaje en el grupo de todos y un correo sin copia oculta). Si el texto de un comunicado trae un correo, un
 * celular o un número de documento, se dice cuál; si no, `null`.
 */
export function datoPersonalEnTexto(texto: string): 'correo' | 'celular' | 'documento' | null {
  if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(texto)) return 'correo'
  if (/(^|\D)3\d{2}[\s.-]?\d{3}[\s.-]?\d{4}(\D|$)/.test(texto)) return 'celular'
  if (/(^|\D)\d{1,3}(\.\d{3}){2,3}(\D|$)|(^|\D)\d{7,10}(\D|$)/.test(texto)) return 'documento'
  return null
}

/** RN-497 — Los tipos de prueba, como se dicen en pantalla. */
export const TIPOS_PRUEBA = { foto: 'Foto', video: 'Video', documento: 'Documento', testimonio: 'Testimonio' } as const

/** RN-497 — Una prueba se puede agregar mientras el proceso no se haya decidido. */
export function puedeAgregarPrueba(sancion: Pick<Sancion, 'estado'>): boolean {
  return sancion.estado === 'notificada' || sancion.estado === 'en_estudio'
}

/**
 * RN-498 — **Lo decidido no se vuelve a abrir** (Mary, 2026-12-04). Si ya hay un proceso **archivado o en firme**
 * para la misma unidad, la misma conducta y los mismos hechos (la misma fecha), no se abre otro: sería volver a
 * juzgar lo mismo. Hechos nuevos, sí.
 */
export function procesoYaDecidido(
  sanciones: Sancion[],
  datos: { unidadId: string; conceptoId: string; fechaHechos: FechaISO },
): Sancion | undefined {
  return sanciones.find(
    (s) =>
      s.unidadId === datos.unidadId &&
      s.conceptoId === datos.conceptoId &&
      s.fechaHechos === datos.fechaHechos &&
      (s.estado === 'archivada' || s.estado === 'firme'),
  )
}

/** RN-499 — Hay una recusación sin decidir: el proceso no se puede resolver hasta que se decida. */
export function recusacionPendiente(sancion: Pick<Sancion, 'recusacion'>): boolean {
  return !!sancion.recusacion && !sancion.recusacion.decision
}

/** RN-40 — Los que se pueden imponer hoy. Los inactivos siguen existiendo. */
export function conceptosActivos(conceptos: ConceptoSancion[]): ConceptoSancion[] {
  return conceptos.filter((concepto) => concepto.activo)
}

/**
 * RN-67 — Quien puede mirar los soportes, y que queda cuando los mira.
 *
 * Dos accesos distintos, y conviene no confundirlos:
 *
 *  - **Mientras se decide**, quien tiene que autorizar ve las dos fotos a la
 *    vista. Es el acto: comparar la cara con el documento *es* autorizar. Pedirle
 *    un clic extra ahi seria estorbo, no cuidado.
 *  - **Despues de autorizado**, las fotos quedan guardadas y **abrirlas es un
 *    acto deliberado que deja constancia** (Mary, 2026-09-07: la administracion
 *    puede verlas, «con registro»). Una foto de cedula archivada que cualquiera
 *    abre sin dejar rastro es una foto de cedula sin dueno.
 *
 * No se trata de desconfiar de la administracion: se trata de que el dia que un
 * titular pregunte «¿quien vio mi documento?», la respuesta exista.
 *
 * Quien puede: **la administracion siempre** —responde legalmente por el
 * tratamiento— y **quien registro a la persona**.
 *
 * ## La porteria es un caso aparte, y va al reves de lo que parecia
 *
 * «La porteria debe poder ver la foto porque, ¿como reconoce al que ingresa?»
 * (Mary, 2026-09-07). Es cierto y es su trabajo: un portero que nunca vio la cara
 * de quien vive ahi no puede distinguirlo de un desconocido, y menos de noche o
 * en un turno nuevo.
 *
 * Pero ve **solo el rostro, nunca el documento**. Es la diferencia entre
 * *reconocerte* y *tener tu identidad*: para lo primero basta una cara; lo
 * segundo es un dato que la porteria no necesita para nada, y que ademas suele
 * quedar en manos de personal de una empresa externa que rota.
 *
 * Su consulta **no deja constancia individual**, y es deliberado: mirar caras es
 * su tarea de todo el dia, y un registro de cada mirada seria ruido que esconde
 * los accesos que si importan. Lo que se registra es quien abre **el documento**,
 * que es el dato sensible.
 */
export function puedeVerSoportes(parametros: {
  creadoPor: string
  personaId: string
  rol: RolUsuario
  /**
   * La misma cadena de RN-65 (Mary, 2026-10-02): el propietario ve los soportes
   * de lo que registró su arrendatario, porque también responde por ello.
   */
  heredadoPor?: readonly string[]
}): boolean {
  if (parametros.rol === 'admin') return true
  if (parametros.heredadoPor?.includes(parametros.personaId)) return true
  return parametros.creadoPor === parametros.personaId
}

/** La porteria ve el rostro de quien vive ahi; el documento, nunca. */
export function puedeVerRostros(rol: RolUsuario | undefined): boolean {
  return rol === 'porteria' || rol === 'admin'
}

/** Si mirarlos deja constancia. Solo despues de decidir; durante, es el acto. */
export function verSoportesDejaConstancia(registro: RegistroPersona): boolean {
  return registro.estado === 'autorizado'
}

/**
 * RN-65 — Quien inhabilita depende de quien creo.
 *
 * «Lo que crea el propietario lo puede inhabilitar el propietario o el
 * administrador de la propiedad, y lo que crea el administrador de la propiedad
 * lo puede inhabilitar el administrador de la propiedad o quien este designe con
 * el perfil» (Mary, 2026-09-07).
 *
 * Es **la cadena de RN-63 leida al reves**: se crea hacia abajo y se inhabilita
 * hacia arriba. Puede inhabilitar quien creo, y cualquiera que este por encima
 * suyo en la cadena — nunca por debajo.
 *
 * Lo que esto impide, y es el punto: **un propietario no puede sacar de la unidad
 * a un copropietario que registro la administracion**. Si pudiera, dos duenos de
 * un mismo apartamento tendrian cada uno el boton para borrar al otro, y ganaria
 * el que llegara primero.
 *
 * Los vinculos que **no salieron de un registro** —los de la semilla, y en el
 * producto real los que existian antes de Idiky— se tratan como creados por la
 * administracion: es lo conservador, porque deja la decision en el eslabon de
 * arriba en vez de repartirla.
 *
 * **Pendiente:** «o quien este designe con el perfil». Delegar la facultad exige
 * un modelo de perfiles que todavia no existe (T-08); hoy la administracion la
 * ejerce directamente.
 */
export function puedeInhabilitar(parametros: {
  /** Quien creo el vinculo. `undefined` = lo creo la administracion. */
  creadoPor?: string
  /** Quien quiere inhabilitarlo. */
  personaId: string
  /** Su rol de sesion: el administrador esta por encima de cualquier propietario. */
  rol: RolUsuario
  /**
   * Los propietarios que heredan el vinculo porque quien lo creo ya no esta en
   * la unidad: tras una venta, el arrendatario sigue y ahora responde por el el
   * nuevo dueño (Mary, 2026-10-02).
   */
  heredadoPor?: readonly string[]
}): boolean {
  if (parametros.rol === 'admin') return true
  if (parametros.heredadoPor?.includes(parametros.personaId)) return true
  return !!parametros.creadoPor && parametros.creadoPor === parametros.personaId
}

/**
 * RN-63 — La cadena de registro: cada eslabon crea el siguiente, y solo ese.
 *
 * «El administrador de Idiky crea al administrador del edificio, y el
 * administrador del edificio crea a un propietario, y el propietario a otros
 * propietarios de su propiedad» (Mary, 2026-09-07).
 *
 *   Idiky (operador)  ->  administrador de la copropiedad
 *   administrador     ->  propietario de una unidad
 *   propietario       ->  otros propietarios, arrendatarios y temporales de SU unidad
 *   propietario o arrendatario -> visitantes de su unidad
 *
 * Esto **no reemplaza** a RN-53, la corrige: la cuenta sigue naciendo vinculada,
 * lo que cambia es quien la vincula segun el eslabon. Y explica por que nadie se
 * registra solo: en una copropiedad no existe el «crea tu cuenta», porque el
 * derecho a estar aqui se lo da a uno alguien que ya esta.
 *
 * Nadie puede saltarse un eslabon. Que el administrador pudiera crear
 * arrendatarios directamente parece un atajo comodo y es justamente lo que
 * rompe la trazabilidad: el propietario dejaria de saber quien vive en su
 * unidad.
 *
 * **El operador de Idiky todavia no existe en el demo**: es un actor por encima
 * de la copropiedad y su consola es trabajo de otra fase. Aqui esta el eslabon
 * escrito para que el modelo no lo olvide.
 */
export const CADENA_DE_REGISTRO: ReadonlyArray<{
  quien: string
  registra: string
  donde: string
}> = [
  { quien: 'Operador de Idiky', registra: 'Administrador de la copropiedad', donde: 'La plataforma' },
  { quien: 'Administrador', registra: 'Propietario de una unidad', donde: 'La copropiedad' },
  { quien: 'Propietario', registra: 'Propietarios, arrendatarios y temporales', donde: 'Su unidad' },
  { quien: 'Propietario o arrendatario', registra: 'Visitantes', donde: 'Su unidad' },
]

/**
 * RN-60 — Quien puede registrar a quien.
 *
 * El **propietario** registra a quien va a vivir en su unidad —otros
 * propietarios y arrendatarios— porque es el titular del derecho de dominio y
 * quien responde por la unidad ante la copropiedad. El **arrendatario** vive
 * ahi, pero no dispone de quien mas vive ahi: puede registrar **visitantes** y
 * nada mas.
 *
 * El `autorizado` no registra a nadie. Es alguien a quien un residente le dio
 * acceso; darle la facultad de traer mas gente convierte una autorizacion en una
 * cadena sin dueno.
 */
const CATEGORIAS_POR_ROL: Record<RolResidencia, readonly CategoriaRegistro[]> = {
  propietario: ['propietario', 'arrendatario', 'familiar', 'visitante', 'empleado'],
  // El arrendatario registra a su familia y a sus visitas (2026-10-02), y al empleado del hogar (RN-492).
  arrendatario: ['familiar', 'visitante', 'empleado'],
  // El familiar mayor de edad registra visitas de un día, y nada más (Mary,
  // 2026-10-02). El menor, a nadie.
  // RN-489 (Mary, 2026-12-01; propuesta de Justo, casos A y B; completó Daniel): **todos los familiares
  // invitan**: el familiar o acompañante mayor de edad registra visitas de un día, sin pedírselo a quien
  // manda en la unidad. Reemplaza la decisión 18 (2026-11-27), que no lo dejaba. El menor, a nadie.
  familiar: ['visitante'],
  autorizado: [],
  // RN-492 — El empleado del hogar no registra a nadie.
  empleado: [],
  // RN-478 — La inmobiliaria y el operador crean y retiran visitantes de las unidades que les asignan.
  inmobiliaria: ['visitante'],
  operador: ['visitante'],
}

export function categoriasQuePuedeRegistrar(
  rol: RolResidencia | undefined,
  esMenor = false,
): readonly CategoriaRegistro[] {
  if (rol === 'familiar' && esMenor) return []
  return rol ? CATEGORIAS_POR_ROL[rol] : []
}

/**
 * Lo que cada quien puede escoger en «cómo se queda»: el familiar, solo «de un
 * día». **Al visitante frecuente lo registra quien vive en la unidad** (Mary,
 * 2026-10-02): el propietario no residente no, porque no es su casa.
 */
export function condicionesQuePuedeRegistrar(
  rol: RolResidencia | undefined,
  categoria: CategoriaRegistro,
  resideAqui = true,
): readonly CondicionRegistro[] {
  if (rol === 'familiar') return ['no_residente']
  const posibles = condicionesPosibles(categoria)
  return resideAqui ? posibles : posibles.filter((c) => c !== 'frecuente')
}

export function puedeRegistrar(
  rol: RolResidencia | undefined,
  categoria: CategoriaRegistro,
  esMenor = false,
  condicion?: CondicionRegistro,
  resideAqui = true,
): boolean {
  if (!categoriasQuePuedeRegistrar(rol, esMenor).includes(categoria)) return false
  return !condicion || condicionesQuePuedeRegistrar(rol, categoria, resideAqui).includes(condicion)
}

/**
 * RN-63 — Lo que registra la administración: **el primer propietario** de una
 * unidad, y nada más.
 *
 * «El propietario lo crea el Administrador de la Copropiedad, si hay más de un
 * propietario los crea el usuario creado por el administrador» y «arrendatarios
 * los crea el propietario de la propiedad» (Mary, 2026-10-02). Si la unidad ya
 * tiene propietario —vigente o con su registro en curso—, el siguiente lo
 * registra él. Cuando se vende, la administración inhabilita al anterior y
 * registra al nuevo: la unidad queda otra vez sin propietario.
 */
export function motivoNoRegistraAdministracion(
  categoria: CategoriaRegistro,
  unidadTienePropietario: boolean,
): string | undefined {
  if (categoria !== 'propietario') {
    return 'La administración registra al propietario; los arrendatarios, temporales y visitantes los registra él.'
  }
  if (unidadTienePropietario) {
    return 'Esta unidad ya tiene propietario: los demás propietarios los registra él desde su app.'
  }
  return undefined
}

/**
 * RN-59 — Quien autoriza es quien responde por la unidad.
 *
 * «El propietario o arrendatario segun sea el caso» (Mary, 2026-09-07): quien
 * creo el registro es quien lo autoriza. No es un tramite doble por gusto —
 * entre crear y autorizar pasa algo, que es que la persona adjunta sus soportes,
 * y autorizar es decir «los vi y son quien dice ser».
 */
export function puedeAutorizar(registro: RegistroPersona, personaId: string): boolean {
  return (
    registro.creadoPor === personaId &&
    registro.estado === 'esperando_autorizacion' &&
    !esperaAlPropietario(registro)
  )
}

/**
 * RN-210 — Si el edificio lo tiene activado, ¿esta copropiedad pide la
 * aprobación del propietario? Sin el dato, sí.
 */
export function aprobacionPropietarioActiva(copropiedad: { aprobacionPropietario?: boolean } | undefined): boolean {
  return copropiedad?.aprobacionPropietario !== false
}

/**
 * RN-60 — El arrendatario registra visitantes, también temporales; **si la
 * estadía pasa de una semana, la aprueba el propietario** (Mary, 2026-10-02:
 * «el arrendatario puede registrar un visitante temporal de un par de días; si
 * es más de una semana debe ser aprobado por el propietario»). Quien se queda
 * más de una semana ya casi vive ahí, y eso lo decide el dueño.
 */
export const DIAS_SIN_APROBACION_DEL_PROPIETARIO = 7

export function requiereAprobacionPropietario(
  rolDeQuienRegistra: RolResidencia | undefined,
  registro: Pick<RegistroPersona, 'categoria' | 'condicion' | 'vigenciaDesde' | 'vigenciaHasta'>,
  /** RN-210 — Lo que escogió la administración del edificio. */
  activa = true,
): boolean {
  return (
    activa &&
    rolDeQuienRegistra === 'arrendatario' &&
    // RN-210 — Las estadías temporales de la familia y de los visitantes. El
    // visitante frecuente no: lo registra quien vive ahí, sin aprobación
    // (Mary, 2026-10-02).
    (registro.categoria === 'visitante' || registro.categoria === 'familiar') &&
    registro.condicion === 'temporal' &&
    !!registro.vigenciaDesde &&
    !!registro.vigenciaHasta &&
    diasEntre(registro.vigenciaDesde, registro.vigenciaHasta) > DIAS_SIN_APROBACION_DEL_PROPIETARIO
  )
}

/** Quién es, leído del vínculo: el `autorizado` es un visitante temporal. */
export function categoriaDeResidencia(residencia: Pick<Residencia, 'rol'>): CategoriaRegistro {
  return residencia.rol === 'autorizado' ? 'visitante' : residencia.rol
}

/**
 * El visitante que no se vincula sino que sale con un código: el de un día y el
 * frecuente (2026-10-02). El frecuente entra los días escogidos hasta su fecha.
 */
export function saleConCodigo(clase: Pick<RegistroPersona, 'categoria' | 'condicion'>): boolean {
  // RN-478 — El residente recurrente (el familiar o acompañante que viene ciertos días) entra con
  // código esos días, como antes el visitante frecuente.
  // RN-492 — El empleado del hogar no: queda vinculado a la unidad (tiene su ALICE) y además lleva su pase.
  if (clase.categoria === 'empleado') return false
  return (clase.categoria === 'visitante' && clase.condicion === 'no_residente') || clase.condicion === 'frecuente'
}

/** Cómo se queda hoy, leído del vínculo vigente (RN-62, RN-68). */
export function condicionDeResidencia(residencia: Pick<Residencia, 'hasta' | 'reside'>): CondicionRegistro {
  if (residencia.hasta) return 'temporal'
  return residencia.reside ? 'residente' : 'no_residente'
}

/**
 * RN-68 — Lo que se puede cambiar de un vínculo vigente sin repetir el trámite
 * (Mary, 2026-10-02): la condición y la fecha de salida. Al visitante temporal
 * solo se le cambia la fecha: «de un día» no aplica a quien ya está.
 */
export function condicionesParaCambiar(residencia: Pick<Residencia, 'rol'>): readonly CondicionRegistro[] {
  const categoria = categoriaDeResidencia(residencia)
  return categoria === 'visitante' ? ['temporal'] : condicionesPosibles(categoria)
}

/**
 * RN-60 — Para entrar a la app hace falta a dónde mandar el código: al
 * propietario y al arrendatario se les exige **celular o correo** (Mary,
 * 2026-10-02). Al visitante no: entra con su código de portería.
 */
export function faltaContacto(
  categoria: CategoriaRegistro,
  telefono: string,
  email: string,
  menorDeEdad = false,
  condicion?: CondicionRegistro,
): boolean {
  // Al menor no se le exige (2026-10-02): muchas veces no tiene celular ni correo.
  if (menorDeEdad) return false
  void condicion
  void categoria
  // RN-353, RN-367 (BLOKY, adoptadas por Mary el 2026-11-27): toda persona adulta tiene **celular**,
  // también el visitante y el residente recurrente: entran con su ALICE y su cuenta de IDIKY.
  void email
  return !telefono.trim()
}

/**
 * Los documentos de identidad que se aceptan. La tarjeta de identidad y el
 * registro civil solo para menores de edad (2026-10-02).
 */
export const TIPOS_IDENTIFICACION: Record<TipoIdentificacion, { texto: string; soloMenores: boolean }> = {
  cc: { texto: 'Cédula de ciudadanía', soloMenores: false },
  ce: { texto: 'Cédula de extranjería', soloMenores: false },
  pasaporte: { texto: 'Pasaporte', soloMenores: false },
  ti: { texto: 'Tarjeta de identidad', soloMenores: true },
  rc: { texto: 'Registro civil', soloMenores: true },
}

/** Quién puede ser menor de edad: la familia y las visitas, no el titular. */
export function admiteMenor(categoria: CategoriaRegistro): boolean {
  return categoria === 'familiar' || categoria === 'visitante'
}

/** El visitante frecuente necesita al menos un día de la semana. */
export const NOMBRES_DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'] as const

/** Cuántos días antes de la salida se avisa a quien registró (2026-10-02). */
export const DIAS_AVISO_FIN_DE_ESTADIA = 2

/** Si toca avisar que una estadía temporal termina pronto, y no se ha avisado. */
export function debeAvisarseFinDeEstadia(
  residencia: Pick<Residencia, 'hasta' | 'avisoFinPara'>,
  hoy: FechaISO = hoyISO(),
): boolean {
  if (!residencia.hasta || residencia.avisoFinPara === residencia.hasta) return false
  const faltan = diasEntre(hoy, residencia.hasta)
  return faltan >= 0 && faltan <= DIAS_AVISO_FIN_DE_ESTADIA
}

/** El registro espera que el propietario apruebe la estadía (RN-60). */
export function esperaAlPropietario(registro: RegistroPersona): boolean {
  return !!registro.aprobacionPropietario && !registro.aprobacionPropietario.aprobadoPor && registroEnCurso(registro)
}

/**
 * RN-57 — Los soportes se le exigen **a quien se queda a dormir**.
 *
 * «El tramite le corresponde a quien se queda a dormir» (Mary, 2026-09-07). El
 * propietario, el arrendatario y el visitante temporal —el huesped de Airbnb, el
 * familiar unas semanas— usan las zonas comunes o la app, y la porteria los ve:
 * ahi las dos fotos y la autorizacion valen lo que cuestan. La visita de una
 * tarde (visitante no residente), no.
 *
 * No es una comodidad, es seguridad: **pedirle cedula fotografiada a quien viene
 * a almorzar es el requisito que hace que la gente deje de registrar visitas y
 * las meta sin avisar**. Un tramite que se evade protege menos que uno liviano
 * que se cumple.
 */
export function exigeSoportes(clase: ClaseRegistro): boolean {
  return !esVisitaDeUnDia(clase) || !!clase.pedirFotos
}

/** Quién es y cómo se queda: lo que decide el trámite (RN-57, RN-62). */
export type ClaseRegistro = Pick<RegistroPersona, 'categoria' | 'condicion' | 'pedirFotos'>

/**
 * La visita de un día: visitante **no residente**. Es la única que no lleva
 * fotos y sale con su código de una vez (RN-57). El visitante **temporal** —el
 * huésped de Airbnb, el familiar unas semanas— se queda a dormir y lleva el
 * trámite completo.
 */
export function esVisitaDeUnDia(clase: ClaseRegistro): boolean {
  return clase.categoria === 'visitante' && clase.condicion === 'no_residente'
}

/**
 * RN-68 — Las condiciones que se pueden escoger para cada quién (Mary,
 * 2026-10-02). El propietario no es temporal. Solo él puede ser no residente —tiene la unidad
 * arrendada o vacía—; «en el caso del arrendatario no puede tener la categoría
 * de no residente»: arrienda para vivir ahí. Y el visitante no es residente:
 * quien vive ahí no es una visita.
 */
const CONDICIONES: Record<CategoriaRegistro, readonly CondicionRegistro[]> = {
  // «No existe un propietario temporal» (Mary, 2026-10-02).
  propietario: ['residente', 'no_residente'],
  arrendatario: ['residente', 'temporal'],
  // La familia o el acompañante vive ahí, siempre o un tiempo (2026-10-02), o viene ciertos días:
  // **residente recurrente** (Mary, 2026-11-26: «visitante frecuente se reemplaza por familiar o
  // acompañante»). En los datos sigue siendo `frecuente`.
  // Y **no residente**: el familiar que no vive ahí y va de visita (Mary, 2026-11-26).
  familiar: ['residente', 'no_residente', 'temporal', 'frecuente'],
  // RN-478 — Ya no hay visitante frecuente: es de un día o temporal (Mary, 2026-11-26).
  visitante: ['no_residente', 'temporal'],
  // RN-492 — El empleado del hogar es Residente Recurrente (Mary, 2026-12-02; decisión 20).
  empleado: ['frecuente'],
  // RN-478 — No viven en la unidad (Mary, 2026-11-26).
  inmobiliaria: ['no_residente'],
  operador: ['no_residente'],
}

export function condicionesPosibles(categoria: CategoriaRegistro): readonly CondicionRegistro[] {
  return CONDICIONES[categoria]
}

// ---------------------------------------------------------------------------
// RN-97 — La marca «No obligatorio»: el administrador exime de los soportes.
//
// «Una opcion para el administrador que le permita colocarle una marca para que
// un propietario, arrendatario o visitante que no quiera adjuntar la foto y/o
// el documento no lo haga» (equipo, 2026-09-17). Es una excepcion a RN-57, y
// por eso tiene tres limites: la pone **el administrador**, se pone **sobre un
// registro concreto** —no sobre la copropiedad, que dejaria RN-57 sin efecto— y
// **queda escrito quien la puso**. Al visitante no le hace falta: ya no lleva
// fotos (RN-57).
//
// Con la marca, el registro no tiene nada que esperar de la persona: pasa a la
// autorizacion de quien lo creo, y la persona entra a Idiky como todos, con un
// codigo a su celular o correo (CU-R-01, desde el 2026-10-01).
// ---------------------------------------------------------------------------

/** Si a este registro se le pueden eximir los soportes: solo a quien los debe. */
export function admiteMarcaNoObligatorio(registro: RegistroPersona): boolean {
  return exigeSoportes(registro) && registroEnCurso(registro)
}

/** Este registro lleva la marca y por eso no trae fotos. */
export function sinSoportesPorMarca(registro: RegistroPersona): boolean {
  return exigeSoportes(registro) && !!registro.soportesNoObligatorios
}

/**
 * Un registro no pasa de la espera de soportes sin las dos fotos (RN-57) —
 * salvo que el administrador lo haya marcado como no obligatorio (RN-97).
 */
export function soportesCompletos(registro: RegistroPersona): boolean {
  if (!exigeSoportes(registro)) return true
  if (registro.soportesNoObligatorios) return true
  return !!registro.fotoDocumento && !!registro.fotoPersona
}


/**
 * RN-62 — La vigencia depende de la condición, no del capricho de quien registra.
 *
 * El residente y el no residente se quedan hasta que los inhabiliten: ponerle
 * fecha de fin a quien compró un apartamento no tiene sentido. El **temporal**
 * —sea propietario, arrendatario o visitante— **exige** fecha de salida, y la
 * visita de un día también (es su único día).
 */
export function exigeVigencia(clase: ClaseRegistro): boolean {
  // RN-492 — Al empleado del hogar, las fechas son opcionales: el interno puede no tener fecha de fin.
  if (clase.categoria === 'empleado') return false
  return clase.condicion === 'temporal' || clase.condicion === 'frecuente' || esVisitaDeUnDia(clase)
}

/**
 * RN-62 — **El visitante es de un solo dia** (Mary, 2026-09-07).
 *
 * No se registra un rango: se registra el dia en que viene, y ese dia entra y
 * sale. Es lo que mantiene separadas las dos formas de visita — una
 * autorizacion de visitante no residente «del 5 al 20» es un visitante temporal
 * sin sus soportes, y por ahi se cuela justo lo que RN-57 pide para quien se queda a
 * dormir.
 *
 * Tambien es lo que hace barato no pedirle fotos: una autorizacion que caduca
 * esta misma noche no es una llave.
 */
export function soloUnDia(clase: ClaseRegistro): boolean {
  return esVisitaDeUnDia(clase)
}

/**
 * El rol con el que queda vinculada la persona. La visita de un día no se
 * vincula: sale con su código. El visitante temporal queda como `autorizado`.
 */
export function rolDeRegistro(clase: ClaseRegistro): RolResidencia | undefined {
  if (esVisitaDeUnDia(clase)) return undefined
  if (clase.categoria === 'visitante') return clase.condicion === 'temporal' ? 'autorizado' : undefined
  return clase.categoria
}

/** RN-68 — La marca de residente: la lleva quien no es «no residente». */
export function marcaResidente(clase: ClaseRegistro): boolean {
  return clase.condicion !== 'no_residente'
}

/** Un registro sigue vivo mientras espera algo de alguien. */
export function registroEnCurso(registro: RegistroPersona): boolean {
  return registro.estado === 'esperando_soportes' || registro.estado === 'esperando_autorizacion'
}

/**
 * Los residentes vigentes de una unidad (RN-61).
 *
 * Vigente = sin fecha de fin, o con una fecha de fin que todavia no llega.
 * **Desvincular no borra**: cierra el vinculo con fecha, y el historico queda
 * para poder responder despues quien vivia aqui en tal fecha.
 */
export function residenciaVigente(
  residencia: { desde: FechaISO; hasta?: FechaISO },
  hoy: FechaISO = hoyISO(),
): boolean {
  if (residencia.desde > hoy) return false
  return !residencia.hasta || residencia.hasta >= hoy
}

/**
 * RN-52 — La porteria hace lo de la entrada, y nada mas.
 *
 * Registra y entrega correspondencia, y valida visitantes. **No ve la cartera**
 * ni las PQRS: quien debe cuanto no es asunto de la porteria, y el portero suele
 * ser empleado de una empresa de vigilancia externa, no de la copropiedad.
 *
 * La lista vive aqui, en el dominio, y no en el menu: un permiso que solo existe
 * como pestana escondida no es un permiso (T-16).
 */
const PERMISOS: Record<RolUsuario, readonly string[]> = {
  residente: ['cartera:propia', 'reservas:propias', 'pqrs:propias', 'visitantes:propios'],
  admin: ['cartera', 'unidades', 'reservas', 'pqrs', 'comunicados', 'correspondencia'],
  porteria: ['correspondencia', 'visitantes:validar', 'residentes:reconocer'],
}

export function puede(rol: RolUsuario | undefined, permiso: string): boolean {
  return !!rol && PERMISOS[rol].includes(permiso)
}

/** A donde entra cada rol al iniciar sesion. */
export function rutaInicial(rol: RolUsuario): string {
  return { residente: '/app', admin: '/admin', porteria: '/porteria' }[rol]
}

// ---------------------------------------------------------------------------
// Proyectos — RN-100, RN-101 · CU-A-28, CU-R-32
// ---------------------------------------------------------------------------

export type EstadoProyecto = 'planeado' | 'en_curso' | 'terminado'

/** Los avances del mas viejo al mas nuevo. */
export function avancesDelProyecto(proyecto: Proyecto): AvanceProyecto[] {
  return [...proyecto.avances].sort((a, b) => a.fecha.localeCompare(b.fecha))
}

export function ultimoAvance(proyecto: Proyecto): AvanceProyecto | undefined {
  const avances = avancesDelProyecto(proyecto)
  return avances[avances.length - 1]
}

/**
 * RN-100 — **El avance del proyecto es el ultimo avance registrado.**
 *
 * No un promedio, no el mayor: el ultimo. Si la obra retrocedio —se
 * desmonto lo hecho, se cambio el contratista— el tablero tiene que decirlo,
 * no esconderlo detras del maximo alcanzado.
 */
export function porcentajeProyecto(proyecto: Proyecto): number {
  return ultimoAvance(proyecto)?.porcentaje ?? 0
}

/**
 * En que va el proyecto. **Se deriva, no se guarda** (mismo criterio que el
 * estado del acta): sin avances esta planeado; con avances, en curso; al
 * 100 %, terminado.
 */
export function estadoProyecto(proyecto: Proyecto): EstadoProyecto {
  if (proyecto.avances.length === 0) return 'planeado'
  return porcentajeProyecto(proyecto) >= 100 ? 'terminado' : 'en_curso'
}

/**
 * RN-100 — Por que no se puede registrar este avance, o `null` si se puede.
 *
 * El porcentaje es un entero entre 0 y 100. **Puede ser menor que el
 * anterior** —las obras retroceden— pero entonces el detalle es obligatorio:
 * un tablero que baja del 60 al 40 sin decir por que es peor que uno que no
 * se actualiza. Se devuelve el motivo, no un booleano, para que el
 * formulario lo muestre tal cual y el repositorio lo lance tal cual.
 */
export function motivoAvanceInvalido(
  proyecto: Proyecto,
  avance: { porcentaje: number; titulo: string; detalle: string; pagado?: number },
): string | null {
  if (!Number.isInteger(avance.porcentaje) || avance.porcentaje < 0 || avance.porcentaje > 100) {
    return 'El avance es un número entero entre 0 y 100.'
  }
  if (avance.titulo.trim().length < 3) return 'Escribe qué se hizo: es lo que le llega al propietario.'
  const anterior = porcentajeProyecto(proyecto)
  if (avance.porcentaje < anterior && avance.detalle.trim().length < 10) {
    return `El proyecto iba en ${anterior} %. Si retrocede, explica por qué en el detalle.`
  }
  // RN-238 — Lo pagado es acumulado: no es negativo y, si baja, se explica.
  if (avance.pagado !== undefined) {
    if (!Number.isFinite(avance.pagado) || avance.pagado < 0) return 'Lo pagado no puede ser negativo.'
    const pagadoAntes = pagadoProyecto(proyecto)
    if (pagadoAntes !== undefined && avance.pagado < pagadoAntes && avance.detalle.trim().length < 10) {
      return 'Lo pagado es lo acumulado de la obra: si es menor que antes, explica por qué en el detalle.'
    }
  }
  if (estadoProyecto(proyecto) === 'terminado') {
    return 'El proyecto ya está terminado. Si hay algo más que hacer, es otro proyecto.'
  }
  return null
}

/**
 * RN-238 — **Lo pagado de la obra es lo del ultimo avance que lo dijo.** Es un
 * acumulado, como el porcentaje: el avance que no lo trae no lo cambia. Sin
 * ningun dato, `undefined` (no es lo mismo «no se ha pagado» que «no se sabe»).
 */
export function pagadoProyecto(proyecto: Proyecto): number | undefined {
  const conPago = avancesDelProyecto(proyecto).filter((a) => a.pagado !== undefined)
  return conPago.length > 0 ? conPago[conPago.length - 1].pagado : undefined
}

/** RN-238 — Que parte del presupuesto va pagada, en %, o `null` si falta un dato. */
export function porcentajePagado(proyecto: Proyecto): number | null {
  const pagado = pagadoProyecto(proyecto)
  if (pagado === undefined || !proyecto.presupuesto) return null
  return Math.round((pagado / proyecto.presupuesto) * 100)
}

export const TEXTO_FUENTE_PROYECTO: Record<FuenteProyecto, string> = {
  cuota_extraordinaria: 'Cuota extraordinaria',
  fondo_imprevistos: 'Fondo de imprevistos',
  presupuesto_ordinario: 'Presupuesto del año (cuota de administración)',
  otro: 'Otra fuente',
}

/** RN-239 — Largo de una pregunta o una respuesta sobre la obra. */
export const LARGO_PREGUNTA_PROYECTO = { minimo: 10, maximo: 500 }

/** RN-239 — Por que no se puede enviar esta pregunta (o respuesta), o `null`. */
export function motivoPreguntaInvalida(texto: string, que: 'pregunta' | 'respuesta' = 'pregunta'): string | null {
  const largo = texto.trim().length
  if (largo < LARGO_PREGUNTA_PROYECTO.minimo) {
    return que === 'pregunta' ? 'Cuéntanos un poco más tu pregunta.' : 'Escribe la respuesta completa.'
  }
  if (largo > LARGO_PREGUNTA_PROYECTO.maximo) {
    return `Máximo ${LARGO_PREGUNTA_PROYECTO.maximo} caracteres.`
  }
  return null
}

/**
 * RN-239 — **Que preguntas ve un propietario**: todas las respondidas (sin el
 * nombre de quien pregunto) y las suyas que esperan respuesta. Las pendientes
 * de otros no: una pregunta sin respuesta a la vista de todos se lee como
 * reclamo, y el propietario que pregunto no queda expuesto.
 */
export function preguntasVisibles(proyecto: Proyecto, personaId: string): PreguntaProyecto[] {
  return [...(proyecto.preguntas ?? [])]
    .filter((p) => p.respuesta || p.personaId === personaId)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
}

/** RN-239 — Las que la administracion debe responder, la mas vieja primero. */
export function preguntasPorResponder(proyecto: Proyecto): PreguntaProyecto[] {
  return [...(proyecto.preguntas ?? [])].filter((p) => !p.respuesta).sort((a, b) => a.fecha.localeCompare(b.fecha))
}

/** RN-239 — El mensaje a quien pregunto: corto y cordial, cabe en un SMS. */
export function textoRespuestaProyecto(proyecto: Proyecto, copropiedad: string): string {
  return `${copropiedad}: la administración respondió tu pregunta sobre «${proyecto.nombre}». Gracias por preguntar. Míralo en Idiky.`
}

/** Los proyectos de una copropiedad, primero los que estan en marcha. */
export function proyectosOrdenados(proyectos: Proyecto[], copropiedadId: string): Proyecto[] {
  const orden: Record<EstadoProyecto, number> = { en_curso: 0, planeado: 1, terminado: 2 }
  return proyectos
    .filter((p) => p.copropiedadId === copropiedadId)
    .sort((a, b) => {
      const porEstado = orden[estadoProyecto(a)] - orden[estadoProyecto(b)]
      if (porEstado !== 0) return porEstado
      const ua = ultimoAvance(a)?.fecha ?? a.creadoEn
      const ub = ultimoAvance(b)?.fecha ?? b.creadoEn
      return ub.localeCompare(ua)
    })
}

/**
 * RN-101 — **Cada avance se les cuenta a los propietarios**, por dos vias:
 * un comunicado en la cartelera y un mensaje al celular de cada propietario.
 * Este es el texto del mensaje. Corto, con el nombre del proyecto, el
 * porcentaje y a donde entrar: es lo que cabe en un SMS.
 */
export function textoAvanceProyecto(
  proyecto: Proyecto,
  avance: { porcentaje: number; titulo: string },
  copropiedad: string,
): string {
  return (
    `${copropiedad}: ${proyecto.nombre} va en ${avance.porcentaje} %. ${avance.titulo.trim()}. ` +
    'Mira el tablero del proyecto en Idiky.'
  )
}

/**
 * RN-102 — **El silencio de una obra también se reporta.**
 *
 * «Una alerta de reportar avance si han pasado dos semanas sin actualización»
 * (Mary, 2026-10-01). Un tablero que dice «40 %» desde hace un mes no informa:
 * el propietario no sabe si la obra sigue, se paró o se olvidó actualizarla.
 * Por eso la alerta es para el administrador, que es quien puede resolverla
 * con un avance —aunque sea «sigue igual, esperando el material».
 *
 * Desde cuándo se cuenta: en una obra **en marcha**, desde el último avance;
 * en una **planeada** cuya fecha de inicio ya pasó, desde esa fecha (debió
 * empezar y no ha dicho nada); una planeada sin fecha, o con fecha futura, no
 * debe nada todavía; una **terminada**, nunca.
 */
export const DIAS_SIN_AVANCE_ALERTA = 14

export function diasSinAvance(proyecto: Proyecto, hoy: FechaISO = hoyISO()): number | null {
  const estado = estadoProyecto(proyecto)
  if (estado === 'terminado') return null
  if (estado === 'en_curso') return diasEntre(ultimoAvance(proyecto)!.fecha, hoy)
  if (proyecto.fechaInicio && proyecto.fechaInicio <= hoy) return diasEntre(proyecto.fechaInicio, hoy)
  return null
}

/** Los proyectos que deben un avance, del más callado al menos. */
export function proyectosSinAvanceReciente(
  proyectos: Proyecto[],
  copropiedadId: string,
  hoy: FechaISO = hoyISO(),
): Array<{ proyecto: Proyecto; dias: number }> {
  return proyectos
    .filter((p) => p.copropiedadId === copropiedadId)
    .map((proyecto) => ({ proyecto, dias: diasSinAvance(proyecto, hoy) }))
    .filter((x): x is { proyecto: Proyecto; dias: number } => x.dias !== null && x.dias >= DIAS_SIN_AVANCE_ALERTA)
    .sort((a, b) => b.dias - a.dias)
}

/**
 * RN-103 — **La entrega la cierra quien recibe.**
 *
 * «En la vista del propietario o arrendatario, en paquetes, incluir el boton
 * Recibido» (Mary, 2026-10-01). Porteria registra a quien se lo entrego; eso
 * es la palabra de porteria. La confirmacion del residente desde su app es la
 * otra mitad: con las dos, la cadena de custodia (RN-52) cierra de punta a
 * punta, y «a mi nunca me llego» deja de ser una discusion.
 *
 * Puede confirmar **cualquier residente vigente de la unidad**, no solo a
 * quien porteria anoto: el paquete es de la unidad, y quien lo recogio puede
 * no ser quien tiene la app en la mano. Si porteria todavia no lo marco como
 * entregado, la confirmacion vale como entrega: el residente lo tiene.
 * Se confirma una sola vez.
 */
export function puedeConfirmarRecepcion(
  registro: Correspondencia,
  residencias: Residencia[],
  personaId: string,
): boolean {
  if (registro.confirmadoEn) return false
  return residencias.some(
    (r) => r.unidadId === registro.unidadId && r.personaId === personaId && residenciaVigente(r),
  )
}

/**
 * RN-104 — **La zona se reserva viendo como es.**
 *
 * «En reservas debe ser posible ver la foto o fotos de la zona que el
 * residente quiere reservar» (Mary, 2026-10-01). Hasta cinco fotos por zona:
 * bastan para un salon, una terraza o un gimnasio, y en el demo, que vive en
 * el navegador, cinco por zona no lo llenan (ADR-0009). Son configuracion, no
 * registro: el administrador las agrega y las quita desde la consola, y
 * quitar una no borra ninguna historia.
 */
export const MAXIMO_FOTOS_ZONA = 5

export function puedeAgregarFotoZona(zona: { fotos?: unknown[] }): boolean {
  return (zona.fotos?.length ?? 0) < MAXIMO_FOTOS_ZONA
}

/** Tope de las especificaciones: cabe una hoja, no un reglamento entero. */
export const MAXIMO_ESPECIFICACIONES = 1200

/**
 * RN-104 — Las especificaciones, como lista: un renglon por punto. Se escriben
 * en texto libre porque cada zona es distinta —el salon tiene cocineta, el
 * gimnasio tiene horario de aseo— y un formulario con campos fijos dejaria
 * fuera justo lo que importa.
 */
export function puntosDeEspecificaciones(zona: { especificaciones?: string }): string[] {
  return (zona.especificaciones ?? '')
    .split('\n')
    .map((linea) => linea.replace(/^[-•*]\s*/, '').trim())
    .filter((linea) => linea.length > 0)
}

// ---------------------------------------------------------------------------
// Zonas comunes: crearlas, cambiarlas y desactivarlas — CU-A-10 · RN-105 a RN-107
// ---------------------------------------------------------------------------

/** Lo que el administrador define de una zona: sus reglas de reserva. */
export interface DatosZona {
  nombre: string
  descripcion: string
  aforo: number
  requiereAprobacion: boolean
  horaInicio: Hora
  horaFin: Hora
  duracionBloqueHoras: number
  anticipacionMinimaHoras: number
  cupoMensualPorUnidad: number
  /** RN-109 — Cobro por uso y deposito, con su respaldo. */
  valorUso?: number
  deposito?: number
  respaldoCobro?: RespaldoCobroZona
  /** RN-110 — La multa del catalogo si no se cancela a tiempo. */
  multaNoCancelar?: MultaNoCancelar
  /** RN-111 — Exclusiva o compartida hasta el aforo. */
  modoUso?: ModoUsoZona
  /** RN-114 — Horario por dia de la semana. */
  horarioSemanal?: HorarioDia[]
  /** RN-128 — Hasta cuantas horas antes del turno se puede cancelar. */
  horasLimiteCancelacion?: number
}

/** Los turnos que se ofrecen: de una a doce horas. */
export const DURACIONES_TURNO = [1, 2, 3, 4, 6, 12]

/** Una descripcion es la linea bajo el nombre, no las especificaciones (RN-104). */
export const MAXIMO_DESCRIPCION_ZONA = 140

/** Una zona que no dice lo contrario esta activa (las que ya existian no se migran). */
export function zonaActiva(zona: ZonaComun): boolean {
  return zona.activa !== false
}

function horaEntera(hora: string): number | null {
  const coincide = /^(\d{2}):00$/.exec(hora)
  if (!coincide) return null
  const valor = Number(coincide[1])
  return valor >= 0 && valor <= 24 ? valor : null
}

/**
 * RN-105 — **Una zona se reserva por turnos que caben exactos en su horario.**
 *
 * «Terminemos de configurar zonas comunes» (Mary, 2026-10-01). Hasta hoy las
 * reglas de cada zona venian de los datos de ejemplo; desde CU-A-10 las
 * escribe el administrador, y por eso se validan: el nombre no se repite en la
 * copropiedad (dos «Salón social» confunden al que reserva), el horario va en
 * horas en punto y termina despues de empezar, el turno divide el horario sin
 * sobrar (un horario de 9 a 21 con turnos de 5 horas deja dos horas que nadie
 * puede reservar), y aforo y cupo son de al menos 1.
 *
 * Devuelve el motivo por el que no se puede guardar, o `null` si se puede.
 */
export function motivoZonaInvalida(
  datos: DatosZona,
  zonasDeLaCopropiedad: ZonaComun[],
  zonaId?: string,
  conceptosSancion: ConceptoSancion[] = [],
): string | null {
  const nombre = datos.nombre.trim()
  if (!nombre) return 'La zona necesita un nombre.'
  const repetida = zonasDeLaCopropiedad.some(
    (z) => z.id !== zonaId && z.nombre.trim().toLocaleLowerCase('es') === nombre.toLocaleLowerCase('es'),
  )
  if (repetida) return `Ya hay una zona que se llama «${nombre}».`
  if (datos.descripcion.trim().length > MAXIMO_DESCRIPCION_ZONA) {
    return `La descripción cabe en ${MAXIMO_DESCRIPCION_ZONA} caracteres; el detalle va en las especificaciones.`
  }
  const inicio = horaEntera(datos.horaInicio)
  const fin = horaEntera(datos.horaFin)
  if (inicio === null || fin === null) return 'El horario va en horas en punto.'
  if (fin <= inicio) return 'El horario tiene que terminar después de empezar.'
  if (!DURACIONES_TURNO.includes(datos.duracionBloqueHoras)) return 'Escoge la duración del turno.'
  if ((fin - inicio) % datos.duracionBloqueHoras !== 0) {
    return `Con turnos de ${datos.duracionBloqueHoras} horas, el horario de ${fin - inicio} horas deja un pedazo que nadie puede reservar.`
  }
  const motivoSemana = motivoHorarioSemanalInvalido(datos.horarioSemanal, datos.duracionBloqueHoras)
  if (motivoSemana) return motivoSemana
  if (!Number.isInteger(datos.aforo) || datos.aforo < 1) return 'El aforo es de al menos una persona.'
  if (!Number.isInteger(datos.cupoMensualPorUnidad) || datos.cupoMensualPorUnidad < 1) {
    return 'Cada unidad debe poder reservar al menos una vez al mes.'
  }
  if (!Number.isInteger(datos.anticipacionMinimaHoras) || datos.anticipacionMinimaHoras < 0) {
    return 'La anticipación va en horas, desde 0.'
  }
  const limite = datos.horasLimiteCancelacion ?? 0
  if (!Number.isInteger(limite) || limite < 0 || limite > MAXIMO_HORAS_LIMITE_CANCELACION) {
    return 'El límite para cancelar va en horas, de 0 a 720 (30 días).'
  }
  return motivoCobroZonaInvalido(datos, conceptosSancion)
}

/**
 * RN-106 — **Cambiar las reglas de una zona no toca las reservas ya hechas.**
 *
 * El nuevo horario, turno, aforo o cupo vale para las reservas que se hagan
 * desde ese momento. La que ya estaba se respeta tal como se pidio: el
 * residente reservo con las reglas que habia, y cambiarselas despues es
 * quitarle algo sin decirle. Si la administracion necesita la zona, la
 * desactiva, y eso si cancela con aviso (RN-107).
 *
 * No necesita funcion propia: la garantiza que editar una zona no recorra
 * `bd.reservas`. Queda escrita aqui para que nadie lo «arregle».
 */

/**
 * RN-107 — **Desactivar una zona cancela sus reservas futuras, y a cada quien
 * que reservo le llega un mensaje con la justificacion.**
 *
 * Decision de Mary (2026-10-01): «le debe llegar un mensaje al que reservó con
 * la justificación de la cancelación». Se cancelan las reservas activas
 * (solicitadas o confirmadas) de hoy en adelante; las pasadas quedan como
 * fueron. El motivo es obligatorio porque es lo que se le manda: «cancelada»
 * sin porque es la queja que sigue. El mensaje va a la persona que hizo la
 * reserva, no a toda la unidad, y el residente ademas lo ve en su app, junto a
 * la reserva. La zona no se borra: se reactiva cuando vuelva a estar lista, y
 * las reservas canceladas no reviven.
 */
export const MINIMO_MOTIVO_DESACTIVACION = 10

export function reservasQueCancelaDesactivar(
  zonaId: string,
  reservas: Reserva[],
  hoy: FechaISO = hoyISO(),
): Reserva[] {
  return reservas
    // RN-128 — Ni las ya cerradas ni las que ya empezaron: esas se cierran, no se cancelan.
    .filter((r) => r.zonaId === zonaId && reservaOcupaFranja(r) && !r.cierre && r.fecha >= hoy && !yaEmpezo(r))
    .sort((a, b) => `${a.fecha}${a.horaInicio}`.localeCompare(`${b.fecha}${b.horaInicio}`))
}

/** RN-107 — El texto del mensaje: que se cancelo, cuando era, por que, y que hacer. */
export function textoReservaCancelada(
  reserva: Reserva,
  zona: ZonaComun,
  motivo: string,
  copropiedad: string,
): string {
  const porque = motivo.trim().replace(/[.\s]+$/, '')
  return (
    `${copropiedad}: la administración canceló tu reserva de ${zona.nombre} del ` +
    `${fechaCorta(reserva.fecha)} de ${reserva.horaInicio} a ${reserva.horaFin}. ` +
    `Motivo: ${porque}. Puedes reservar otra zona en Idiky.`
  )
}

/**
 * RN-108 — **Una zona se puede cerrar por mantenimiento entre dos fechas.**
 *
 * «Me gusta lo de mantenimiento, es una opción para el administrador» (Mary,
 * 2026-10-01). La piscina en reparación o el salón en pintura no dejan de
 * existir: se cierran unos días. El cierre lleva fechas y motivo; mientras
 * dura, nadie reserva en esas fechas y la zona se sigue viendo, con el aviso
 * del cierre, para que el residente sepa cuándo vuelve. Al pasar la fecha
 * final vuelve sola, sin que nadie tenga que acordarse de reabrirla.
 *
 * Como en RN-107, las reservas activas que caen dentro del cierre se cancelan
 * y a quien reservó le llega el mensaje con la justificación. Dos cierres de
 * la misma zona no se cruzan; el cierre empieza hoy o después. La
 * administración lo puede levantar antes: desde ese día se reserva otra vez.
 * Nada se borra: el cierre levantado queda en la historia de la zona.
 */
export function cierreVigente(cierre: CierreZona, hoy: FechaISO = hoyISO()): boolean {
  if (cierre.levantadoEn) return false
  return cierre.hasta >= hoy
}

/** El cierre que cubre esa fecha, si hay uno. */
export function cierreEnFecha(zona: ZonaComun, fecha: FechaISO): CierreZona | undefined {
  return (zona.cierres ?? []).find(
    (c) => !c.levantadoEn && c.desde <= fecha && fecha <= c.hasta,
  )
}

/** Los cierres que todavía no terminan, del más próximo al más lejano. */
export function cierresPendientes(zona: ZonaComun, hoy: FechaISO = hoyISO()): CierreZona[] {
  return (zona.cierres ?? [])
    .filter((c) => cierreVigente(c, hoy))
    .sort((a, b) => a.desde.localeCompare(b.desde))
}

export const MINIMO_MOTIVO_CIERRE = MINIMO_MOTIVO_DESACTIVACION

/** RN-108 — Por qué no se puede registrar ese cierre, o `null` si se puede. */
export function motivoCierreInvalido(
  zona: ZonaComun,
  cierre: { desde: FechaISO; hasta: FechaISO; motivo: string },
  hoy: FechaISO = hoyISO(),
): string | null {
  if (!zonaActiva(zona)) return 'La zona está desactivada: no hay nada que cerrar.'
  if (!cierre.desde || !cierre.hasta) return 'Escoge desde y hasta cuándo se cierra.'
  if (cierre.desde < hoy) return 'El cierre empieza hoy o después.'
  if (cierre.hasta < cierre.desde) return 'La fecha final va después de la inicial.'
  if (cierre.motivo.trim().length < MINIMO_MOTIVO_CIERRE) {
    return 'Escribe el motivo: es lo que le llega a quien tenía reserva.'
  }
  const cruzado = cierresPendientes(zona, hoy).find(
    (c) => c.desde <= cierre.hasta && cierre.desde <= c.hasta,
  )
  if (cruzado) return `Ya hay un cierre del ${fechaCorta(cruzado.desde)} al ${fechaCorta(cruzado.hasta)}.`
  return null
}

/** RN-108 — Las reservas activas que caen dentro del cierre. */
export function reservasQueCancelaCierre(
  zonaId: string,
  reservas: Reserva[],
  desde: FechaISO,
  hasta: FechaISO,
): Reserva[] {
  return reservas
    .filter((r) => r.zonaId === zonaId && reservaOcupaFranja(r) && !r.cierre && !yaEmpezo(r) && r.fecha >= desde && r.fecha <= hasta)
    .sort((a, b) => `${a.fecha}${a.horaInicio}`.localeCompare(`${b.fecha}${b.horaInicio}`))
}

/** `2026-10-05` → `05/10/2026`: lo que cabe en un SMS y se lee igual en todos lados. */
export function fechaCorta(fecha: FechaISO): string {
  const [anio, mes, dia] = fecha.slice(0, 10).split('-')
  return `${dia}/${mes}/${anio}`
}

/** El motivo que viaja en el mensaje de un cierre: las fechas primero, después el porqué. */
export function motivoDeCierre(cierre: { desde: FechaISO; hasta: FechaISO; motivo: string }): string {
  const fechas =
    cierre.desde === cierre.hasta
      ? `el ${fechaCorta(cierre.desde)}`
      : `del ${fechaCorta(cierre.desde)} al ${fechaCorta(cierre.hasta)}`
  return `la zona estará cerrada por mantenimiento ${fechas}: ${cierre.motivo.trim()}`
}

/**
 * RN-109 — **Usar una zona puede costar, y el cobro necesita respaldo.**
 *
 * «Incluir la opción para que cuando el administrador esté parametrizando las
 * zonas comunes incluya el cobro por uso, el depósito si aplica y la multa por
 * no cancelar» (Mary, 2026-10-01). El **cobro por uso** es lo que vale reservar
 * (el salón, $80.000); el **depósito** es una garantía que se devuelve si la
 * zona queda bien. Los dos son opcionales: en 0, la zona es gratis o no pide
 * depósito.
 *
 * Como todo cobro que no es la cuota ordinaria (RN-45), el que tiene valor
 * necesita el documento que lo autoriza: el artículo del reglamento o del
 * manual, o el acta que lo aprobó; «otro» exige además el nombre del
 * documento (RN-38). Un cobro que no se puede explicar termina en una PQRS.
 *
 * **Si aplican o no lo escoge el administrador**, zona por zona: «Se cobra
 * por usarla» y «Pide depósito de garantía» (Mary: «hay copropiedades que
 * cobran el depósito… hay que dejar la opción para que el administrador
 * seleccione si aplica o no»). Marcada, pide el valor.
 *
 * Hoy el cobro y el depósito se **parametrizan y se informan**: el residente
 * los ve antes de reservar. Generar el cobro en el estado de cuenta y registrar
 * la devolución del depósito es lo que sigue.
 */
export function tieneCobroZona(zona: { valorUso?: number; deposito?: number }): boolean {
  return (zona.valorUso ?? 0) > 0 || (zona.deposito ?? 0) > 0
}

/**
 * RN-110 — **La multa por no cancelar sale del catálogo de multas.**
 *
 * La zona no inventa una multa: escoge un concepto **activo** del catálogo
 * (CU-A-22), que ya trae su valor y su respaldo (RN-37, RN-38), y fija hasta
 * cuántas horas antes de la reserva se puede cancelar sin multa. El residente
 * lo ve antes de reservar. La multa **no se cobra sola**: como toda multa, se
 * impone con el proceso sancionatorio, con descargos e impugnación, y la cuota
 * nace solo cuando queda firme (RN-39, RN-69).
 */
export function motivoCobroZonaInvalido(
  datos: Pick<DatosZona, 'valorUso' | 'deposito' | 'respaldoCobro' | 'multaNoCancelar'>,
  conceptosSancion: ConceptoSancion[],
): string | null {
  for (const [valor, nombre] of [
    [datos.valorUso, 'El cobro por uso'],
    [datos.deposito, 'El depósito'],
  ] as const) {
    if (valor !== undefined && (!Number.isInteger(valor) || valor < 0)) {
      return `${nombre} va en pesos, sin decimales, desde 0.`
    }
  }
  if (tieneCobroZona(datos)) {
    if (!datos.respaldoCobro || !respaldoCompleto(datos.respaldoCobro)) {
      return 'Un cobro necesita su respaldo: el artículo del reglamento o el acta que lo autoriza.'
    }
  }
  const multa = datos.multaNoCancelar
  if (multa) {
    const concepto = conceptosSancion.find((c) => c.id === multa.conceptoId)
    if (!concepto) return 'Escoge la multa del catálogo de multas.'
    if (!concepto.activo) return `«${concepto.nombre}» ya no está activa en el catálogo.`
    if (!Number.isInteger(multa.horasParaCancelar) || multa.horasParaCancelar < 1) {
      return 'El plazo para cancelar sin multa va en horas, desde 1.'
    }
  }
  return null
}

/**
 * RN-111 — **Una zona se usa de forma exclusiva o compartida.**
 *
 * «Si una familia reserva el gimnasio de 6 a 8, nadie más puede entrar a esa
 * hora» era el comportamiento de RN-09 para todas las zonas, y está bien para
 * el salón pero no para el gimnasio, que tiene aforo 8. Desde el 2026-10-01
 * (Mary: «arranca con 1 y 2») el administrador escoge en cada zona:
 *
 * - **Exclusiva** (el salón, la terraza): el turno es de una sola unidad. Es
 *   RN-09 tal como estaba, y es lo que vale cuando la zona no dice nada.
 * - **Compartida** (el gimnasio, el coworking): varias unidades reservan el
 *   mismo turno, cada una diciendo cuántas personas van, hasta llenar el aforo.
 *   Una unidad tiene una sola reserva por turno: si van más, se cancela y se
 *   vuelve a pedir con el número nuevo.
 *
 * El cupo mensual por unidad (uso justo) aplica igual en las dos.
 *
 * RN-113 — **Quien reserva dice cuántas personas van**, en las dos clases de
 * zona, contándose a sí mismo. En la compartida es lo que llena el turno; en la
 * exclusiva no puede pasar del aforo, y es el dato con el que portería deja
 * entrar a los invitados («el 402 tiene el salón con 30 personas»).
 */
export function zonaCompartida(zona: ZonaComun): boolean {
  return zona.modoUso === 'compartido'
}

/** Las personas que ya tienen el turno, sumando las reservas activas. */
export function personasEnFranja(
  reservas: Reserva[],
  zonaId: string,
  fecha: FechaISO,
  horaInicio: string,
): number {
  return reservas
    .filter(
      (r) => r.zonaId === zonaId && r.fecha === fecha && r.horaInicio === horaInicio && reservaOcupaFranja(r),
    )
    .reduce((total, r) => total + (r.personas ?? 1), 0)
}

/** RN-111 — Cuántos cupos le quedan al turno de una zona compartida. */
export function cuposLibres(zona: ZonaComun, reservas: Reserva[], fecha: FechaISO, horaInicio: string): number {
  return Math.max(0, zona.aforo - personasEnFranja(reservas, zona.id, fecha, horaInicio))
}

/** RN-09 / RN-111 — Por qué no se puede tomar ese turno, o `null` si se puede. */
export function motivoFranjaNoDisponible(
  zona: ZonaComun,
  reservas: Reserva[],
  fecha: FechaISO,
  horaInicio: string,
  unidadId: string,
  personas = 1,
): string | null {
  if (!Number.isInteger(personas) || personas < 1) return 'Di cuántas personas van, desde una.'
  if (!zonaCompartida(zona)) {
    if (franjaOcupada(reservas, zona.id, fecha, horaInicio)) return 'Esa franja ya esta reservada.'
    // RN-113 — En la exclusiva, lo declarado no pasa del aforo.
    if (personas > zona.aforo) return `El aforo de ${zona.nombre} es de ${zona.aforo} personas.`
    return null
  }
  const yaTiene = reservas.some(
    (r) =>
      r.zonaId === zona.id &&
      r.fecha === fecha &&
      r.horaInicio === horaInicio &&
      r.unidadId === unidadId &&
      reservaOcupaFranja(r),
  )
  if (yaTiene) return 'Tu unidad ya tiene ese turno. Si van más personas, cancela y vuelve a reservar.'
  const libres = cuposLibres(zona, reservas, fecha, horaInicio)
  if (libres === 0) return 'Ese turno ya está lleno.'
  if (personas > libres) return `En ese turno quedan ${libres} ${libres === 1 ? 'cupo' : 'cupos'}.`
  return null
}

/**
 * RN-112 — **Antes de cancelar fuera de plazo, el residente sabe que hay multa.**
 *
 * Si la zona tiene multa por no cancelar (RN-110) y faltan menos horas que el
 * plazo, la app lo advierte antes de confirmar, con el valor, el concepto y
 * su respaldo. Solo cuenta para la reserva **confirmada**: la que la
 * administración todavía no aprobó no le ha quitado el turno a nadie.
 *
 * Avisar no es multar: si cancela de todos modos, la reserva queda marcada
 * «fuera de plazo» y la administración decide si abre el proceso
 * sancionatorio, con descargos e impugnación (RN-39, RN-69).
 *
 * Devuelve las horas que faltan y el concepto, o `null` si cancelar no tiene
 * multa.
 */
export function multaAlCancelar(
  reserva: Reserva,
  zona: ZonaComun | undefined,
  conceptosSancion: ConceptoSancion[],
  ahora: Date = new Date(),
): { horasRestantes: number; concepto: ConceptoSancion; plazo: number } | null {
  if (!zona?.multaNoCancelar || reserva.estado !== 'confirmada') return null
  const concepto = conceptosSancion.find((c) => c.id === zona.multaNoCancelar!.conceptoId)
  if (!concepto) return null
  const inicio = inicioDeReserva(reserva)
  const horasRestantes = (inicio - ahora.getTime()) / 3_600_000
  const plazo = zona.multaNoCancelar.horasParaCancelar
  if (horasRestantes >= plazo) return null
  return { horasRestantes: Math.max(0, Math.floor(horasRestantes)), concepto, plazo }
}

/**
 * RN-114 — **Cada zona puede tener un horario distinto según el día.**
 *
 * El gimnasio cierra los domingos; el salón solo se alquila de viernes a
 * domingo; la cancha abre más tarde el sábado. Sin horario semanal, la zona
 * abre todos los días con su horario general, como antes. Con horario
 * semanal, abre solo los días marcados, cada uno con sus horas. El turno es el
 * mismo toda la semana y cada día tiene que dividirse en turnos exactos
 * (RN-105). Un día que no abre no ofrece franjas y no se puede reservar.
 */
export const NOMBRES_DIA = ['domingos', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábados']
export const DIAS_CORTOS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
/** De lunes a domingo, como se lee una semana en Colombia. */
export const ORDEN_SEMANA = [1, 2, 3, 4, 5, 6, 0]

export function diaDeLaSemana(fecha: FechaISO): number {
  return new Date(`${fecha}T12:00:00`).getDay()
}

/** El horario de esa fecha, o `null` si ese día la zona no abre. */
export function horarioDelDia(
  zona: Pick<ZonaComun, 'horaInicio' | 'horaFin' | 'horarioSemanal'>,
  fecha: FechaISO,
): { horaInicio: Hora; horaFin: Hora } | null {
  if (!zona.horarioSemanal) return { horaInicio: zona.horaInicio, horaFin: zona.horaFin }
  return zona.horarioSemanal.find((h) => h.dia === diaDeLaSemana(fecha)) ?? null
}

export function motivoHorarioSemanalInvalido(
  horario: HorarioDia[] | undefined,
  duracionBloqueHoras: number,
): string | null {
  if (!horario) return null
  if (horario.length === 0) return 'Marca al menos un día en que abre la zona.'
  for (const dia of horario) {
    const nombre = NOMBRES_DIA[dia.dia]
    const inicio = horaEntera(dia.horaInicio)
    const fin = horaEntera(dia.horaFin)
    if (inicio === null || fin === null) return `El horario de los ${nombre} va en horas en punto.`
    if (fin <= inicio) return `El horario de los ${nombre} tiene que terminar después de empezar.`
    if ((fin - inicio) % duracionBloqueHoras !== 0) {
      return `Los ${nombre}, con turnos de ${duracionBloqueHoras} horas, sobra un pedazo que nadie puede reservar.`
    }
  }
  return null
}

/** El horario en palabras: «Lun a Vie 05:00–21:00 · Sáb 08:00–14:00». */
export function textoHorarioSemanal(zona: Pick<ZonaComun, 'horaInicio' | 'horaFin' | 'horarioSemanal'>): string {
  if (!zona.horarioSemanal) return `Todos los días ${zona.horaInicio} a ${zona.horaFin}`
  const dias = ORDEN_SEMANA.map((d) => zona.horarioSemanal!.find((h) => h.dia === d)).filter(
    (h): h is HorarioDia => !!h,
  )
  // Se agrupan los días seguidos con el mismo horario.
  const grupos: Array<{ desde: number; hasta: number; horario: string }> = []
  for (const h of dias) {
    const horario = `${h.horaInicio} a ${h.horaFin}`
    const ultimo = grupos[grupos.length - 1]
    const posicion = ORDEN_SEMANA.indexOf(h.dia)
    if (ultimo && ultimo.horario === horario && ORDEN_SEMANA.indexOf(ultimo.hasta) === posicion - 1) {
      ultimo.hasta = h.dia
    } else {
      grupos.push({ desde: h.dia, hasta: h.dia, horario })
    }
  }
  return grupos
    .map((g) =>
      g.desde === g.hasta
        ? `${DIAS_CORTOS[g.desde]} ${g.horario}`
        : `${DIAS_CORTOS[g.desde]} a ${DIAS_CORTOS[g.hasta]} ${g.horario}`,
    )
    .join(' · ')
}

/**
 * RN-115 — **La administración puede cancelar una sola reserva, con motivo, y a
 * quien reservó le llega el mensaje.**
 *
 * Hasta hoy solo podía rechazar la que estaba por aprobar, o cerrar la zona
 * entera (RN-107, RN-108). Pero pasa que el salón se necesita para una reunión
 * del consejo, o que se reservó violando el reglamento. Se cancela la reserva
 * activa de hoy en adelante; el motivo es obligatorio y viaja en el mismo
 * mensaje de RN-107. No es una multa ni la genera.
 */
export function puedeCancelarLaAdministracion(reserva: Reserva, ahora: Date = new Date()): boolean {
  // RN-128 — Hasta que empiece el turno; después se cierra (RN-119).
  if (reserva.estado !== 'confirmada' || reserva.cierre) return false
  return ahora.getTime() < inicioDeReserva(reserva)
}

/**
 * RN-116 — **Portería ve las reservas de hoy.**
 *
 * «El vigilante no sabe que el 402 tiene el salón hoy de 1 a 5 con 30
 * invitados», y sin eso los invitados esperan en la puerta mientras alguien
 * llama al apartamento. En el turno aparecen las reservas **confirmadas** de
 * hoy, por hora: la zona, el horario, la unidad, quién reservó y cuántas
 * personas van (RN-113). Nada de costos, depósitos ni multas: como la
 * cartera, no son asunto de la portería (RN-52).
 */
export function reservasDeHoyParaPorteria(
  reservas: Reserva[],
  zonasDeLaCopropiedad: ZonaComun[],
  hoy: FechaISO = hoyISO(),
): Reserva[] {
  const zonas = new Set(zonasDeLaCopropiedad.map((z) => z.id))
  return reservas
    .filter((r) => zonas.has(r.zonaId) && r.fecha === hoy && r.estado === 'confirmada')
    .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio))
}

/**
 * RN-117 — **El cierre por mantenimiento se le puede avisar a toda la
 * copropiedad.**
 *
 * «Es importante que el administrador tenga la opción, si el área común se
 * cierra por mantenimiento, de seleccionar esta opción y que se genere un
 * mensaje masivo» (Mary, 2026-10-01). A quien tenía reserva le llega siempre
 * su cancelación (RN-108); con esta opción, además, todos se enteran antes de
 * intentar reservar. Va por las dos vías de siempre, como los avances de obra
 * (RN-101): un comunicado de mantenimiento en la cartelera y un mensaje a cada
 * persona con residencia vigente —propietarios, arrendatarios y autorizados—,
 * uno por persona aunque tenga varias unidades. Quien ya recibió la
 * cancelación de su reserva no recibe un segundo mensaje: ya lo sabe.
 */
export function textoCierreZona(
  zona: ZonaComun,
  cierre: { desde: FechaISO; hasta: FechaISO; motivo: string },
  copropiedad: string,
): string {
  const fechas =
    cierre.desde === cierre.hasta
      ? `el ${fechaCorta(cierre.desde)}`
      : `del ${fechaCorta(cierre.desde)} al ${fechaCorta(cierre.hasta)}`
  const porque = cierre.motivo.trim().replace(/[.\s]+$/, '')
  return `${copropiedad}: ${zona.nombre} estará cerrada por mantenimiento ${fechas}. Motivo: ${porque}. Más detalles en la cartelera de Idiky.`
}

// ---------------------------------------------------------------------------
// Calendario de ocupación — CU-A-29
// ---------------------------------------------------------------------------

/** El lunes de la semana de esa fecha: la semana se lee de lunes a domingo. */
export function lunesDeLaSemana(fecha: FechaISO): FechaISO {
  const dia = diaDeLaSemana(fecha)
  return sumarDias(fecha, dia === 0 ? -6 : 1 - dia)
}

/** Los turnos que existen en alguno de esos días, en orden (RN-114: cada día puede tener los suyos). */
export function franjasDeLaSemana(zona: ZonaComun, dias: FechaISO[]): Array<{ inicio: string; fin: string }> {
  const todas = new Map<string, { inicio: string; fin: string }>()
  for (const dia of dias) for (const f of franjasDeZona(zona, dia)) todas.set(`${f.inicio}-${f.fin}`, f)
  return [...todas.values()].sort((a, b) => a.inicio.localeCompare(b.inicio))
}

/**
 * Qué hay en una casilla del calendario. No es una regla nueva: junta las que
 * ya existen para que el administrador las vea de un vistazo —el horario del
 * día (RN-114), el cierre por mantenimiento (RN-108), la reserva exclusiva
 * (RN-09) o la ocupación del turno compartido (RN-111)—.
 */
export type CeldaCalendario =
  | { tipo: 'no_abre' }
  | { tipo: 'cerrada'; motivo: string }
  | { tipo: 'libre' }
  | { tipo: 'ocupada'; reservas: Reserva[]; personas: number }

export function celdaCalendario(
  zona: ZonaComun,
  reservas: Reserva[],
  fecha: FechaISO,
  horaInicio: string,
): CeldaCalendario {
  if (!franjasDeZona(zona, fecha).some((f) => f.inicio === horaInicio)) return { tipo: 'no_abre' }
  const cierre = cierreEnFecha(zona, fecha)
  if (cierre) return { tipo: 'cerrada', motivo: cierre.motivo }
  const delTurno = reservas.filter(
    (r) => r.zonaId === zona.id && r.fecha === fecha && r.horaInicio === horaInicio && reservaOcupaFranja(r),
  )
  if (delTurno.length === 0) return { tipo: 'libre' }
  return { tipo: 'ocupada', reservas: delTurno, personas: delTurno.reduce((t, r) => t + (r.personas ?? 1), 0) }
}

/**
 * La ocupación de la semana, en turnos: cuántos de los que abren tienen al
 * menos una reserva. En la zona compartida cuenta además las personas sobre
 * el cupo total, que es lo que dice si el gimnasio se queda corto.
 */
export function ocupacionDeLaSemana(
  zona: ZonaComun,
  reservas: Reserva[],
  dias: FechaISO[],
): { turnos: number; ocupados: number; personas: number; cupo: number } {
  let turnos = 0
  let ocupados = 0
  let personas = 0
  for (const dia of dias) {
    for (const f of franjasDeZona(zona, dia)) {
      const celda = celdaCalendario(zona, reservas, dia, f.inicio)
      if (celda.tipo === 'no_abre' || celda.tipo === 'cerrada') continue
      turnos += 1
      if (celda.tipo === 'ocupada') {
        ocupados += 1
        personas += celda.personas
      }
    }
  }
  return { turnos, ocupados, personas, cupo: turnos * zona.aforo }
}

// ---------------------------------------------------------------------------
// La plata de la reserva: cobro por uso, depósito y multa — RN-118 a RN-121
// ---------------------------------------------------------------------------

/**
 * RN-118 — **Lo que cuesta una reserva se fija al reservar.**
 *
 * El valor por uso y el depósito se copian de la zona a la reserva cuando se
 * crea, como el documento contable guarda su cuenta (RN-85): si la
 * administración sube el precio después, lo que el residente aceptó no cambia.
 */
export function valoresDeLaReserva(zona: ZonaComun): { valorUso?: number; deposito?: number; horasLimiteCancelacion?: number } {
  return {
    ...(zona.valorUso ? { valorUso: zona.valorUso } : {}),
    ...(zona.deposito ? { deposito: zona.deposito } : {}),
    // RN-128 — El límite para cancelar también se fija al reservar.
    ...(zona.horasLimiteCancelacion ? { horasLimiteCancelacion: zona.horasLimiteCancelacion } : {}),
  }
}

/**
 * RN-119 — **El cobro por uso se genera al cerrar la reserva, no al
 * confirmarla.**
 *
 * «Sigamos con el 8» (Mary, 2026-10-01). Después del turno, la administración
 * cierra la reserva: se usó, o no se presentó. En los dos casos se genera el
 * cobro por uso en el estado de cuenta de la unidad —el turno quedó apartado
 * y nadie más lo pudo usar—, como una cuota `uso_zona` con su justificación
 * y el documento que la autoriza (RN-45, RN-47), que vence a los diez días.
 *
 * Por qué al cerrar y no al confirmar: una reserva cancelada nunca deja un
 * cobro, y así no hace falta anular cuotas, que es tocar las reglas de cartera
 * que se comparten con la contable (RN-75 a RN-79). Se cierra una reserva
 * confirmada cuyo turno ya empezó, una sola vez.
 */
export const DIAS_PARA_PAGAR_USO = 10

export function puedeCerrarReserva(reserva: Reserva, ahora: Date = new Date()): boolean {
  if (reserva.estado !== 'confirmada' || reserva.cierre) return false
  return inicioDeReserva(reserva) <= ahora.getTime()
}

/** Por qué se cobra, en la línea del estado de cuenta (RN-47). */
export function justificacionCobroUso(reserva: Reserva, zona: ZonaComun, noSePresento: boolean): string {
  const respaldo = zona.respaldoCobro ? ` (${textoRespaldo(zona.respaldoCobro)})` : ''
  const cuando = `${fechaCorta(reserva.fecha)}, ${reserva.horaInicio} a ${reserva.horaFin}`
  return noSePresento
    ? `Reserva de ${zona.nombre} del ${cuando}: el turno quedó apartado y no se usó${respaldo}.`
    : `Uso de ${zona.nombre} el ${cuando}${respaldo}.`
}

/**
 * RN-120 — **El depósito se devuelve completo si la zona queda bien; si no, se
 * retiene una parte, con motivo.**
 *
 * La administración registra que lo recibió. Al cerrar la reserva anota cómo
 * quedó la zona —bien, o con novedades, que se describen, con una foto si la
 * hay— y decide: devolverlo completo o retener una parte que no pasa del
 * depósito. Retener exige que haya novedades y el motivo: es la plata del
 * residente, y sin prueba es la queja que sigue. Si no se presentó, la zona no
 * se usó y el depósito se devuelve completo.
 */
export function motivoCierreReservaInvalido(
  reserva: Reserva,
  cierre: {
    resultado: 'usada' | 'no_se_presento'
    estadoZona?: 'bien' | 'con_novedades'
    observaciones?: string
    retener?: number
    motivoRetencion?: string
  },
): string | null {
  if (!puedeCerrarReserva(reserva)) return 'Esa reserva no se puede cerrar: tiene que estar confirmada y su turno ya empezado.'
  if (cierre.resultado === 'no_se_presento') return null
  if (!cierre.estadoZona) return 'Di cómo quedó la zona.'
  if (cierre.estadoZona === 'con_novedades' && (cierre.observaciones ?? '').trim().length < 10) {
    return 'Describe las novedades: qué se dañó o qué faltó.'
  }
  const retener = cierre.retener ?? 0
  if (retener > 0) {
    if (!reserva.depositoRecibidoEn) return 'No se puede retener un depósito que no se recibió.'
    if (cierre.estadoZona !== 'con_novedades') return 'Solo se retiene si la zona quedó con novedades.'
    if (!Number.isInteger(retener) || retener > (reserva.deposito ?? 0)) {
      return 'Lo retenido va en pesos y no pasa del depósito.'
    }
    if ((cierre.motivoRetencion ?? '').trim().length < 10) return 'Escribe por qué se retiene: es lo que lee el residente.'
  }
  return null
}

/**
 * RN-121 — **Si no se presentó, o canceló fuera de plazo, la administración
 * puede abrir el proceso por la multa.**
 *
 * Con la multa que la zona tiene en el catálogo (RN-110), un solo proceso por
 * reserva y con los hechos ya escritos: qué zona, qué turno y qué pasó. La
 * administración decide si lo abre —no es automático—, y desde ahí es un
 * proceso sancionatorio como cualquiera: descargos, decisión, impugnación y
 * la cuota solo cuando queda firme (RN-39, RN-69).
 */
export function puedeAbrirProcesoPorReserva(reserva: Reserva, zona: ZonaComun | undefined): boolean {
  if (!zona?.multaNoCancelar || reserva.sancionId) return false
  return reserva.cierre?.resultado === 'no_se_presento' || !!reserva.canceladaFueraDePlazo
}

export function hechosDeLaReserva(reserva: Reserva, zona: ZonaComun): string {
  const cuando = `el ${fechaCorta(reserva.fecha)} de ${reserva.horaInicio} a ${reserva.horaFin}`
  // RN-124 — Si aceptó las condiciones al reservar, los hechos lo dicen.
  const acepto = reserva.condicionesAceptadas
    ? ` Al reservar aceptó las condiciones de la zona, incluida la multa, el ${fechaCorta(reserva.condicionesAceptadas.aceptadasEn.slice(0, 10))}.`
    : ''
  return (reserva.canceladaFueraDePlazo
    ? `La unidad canceló su reserva de ${zona.nombre} ${cuando} fuera del plazo de ${zona.multaNoCancelar?.horasParaCancelar ?? 0} horas que fija la zona.`
    : `La unidad reservó ${zona.nombre} ${cuando}, no se presentó y no canceló la reserva.`) + acepto
}

// ---------------------------------------------------------------------------
// Solicitudes, avisos, condiciones e invitados — RN-122 a RN-126
// ---------------------------------------------------------------------------


/** `80000` → `$80.000`, dentro de un texto que se guarda o se manda. */
function pesos(valor: number): string {
  return `$${valor.toLocaleString('es-CO')}`
}

/**
 * RN-122 — **La solicitud que nadie contesta vence en su turno** (CU-S-03).
 *
 * «Implementar del 1 al 5» (Mary, 2026-10-01). Una zona con aprobación deja
 * la reserva en `solicitada`, y así el turno queda apartado. Si la
 * administración no la aprueba ni la rechaza, al llegar la hora del turno la
 * solicitud **vence**: queda `vencida`, el turno se libera y al residente le
 * llega un mensaje. Antes de eso, el tablero del administrador avisa las
 * solicitudes a las que les faltan menos de 48 horas.
 *
 * El demo no tiene un servidor que corra a la hora exacta: el vencimiento se
 * aplica cada vez que se abre la app, que para una reserva ya pasada da lo
 * mismo.
 */
export const HORAS_ALERTA_SOLICITUD = 48

export function solicitudVencida(reserva: Reserva, ahora: Date = new Date()): boolean {
  return reserva.estado === 'solicitada' && inicioDeReserva(reserva) <= ahora.getTime()
}

/** Las solicitudes a las que les faltan menos de 48 horas, la más urgente primero. */
export function solicitudesPorVencer(
  reservas: Reserva[],
  zonasDeLaCopropiedad: ZonaComun[],
  ahora: Date = new Date(),
): Array<{ reserva: Reserva; horas: number }> {
  const zonas = new Set(zonasDeLaCopropiedad.map((z) => z.id))
  return reservas
    .filter((r) => zonas.has(r.zonaId) && r.estado === 'solicitada')
    .map((reserva) => ({ reserva, horas: (inicioDeReserva(reserva) - ahora.getTime()) / 3_600_000 }))
    .filter((x) => x.horas > 0 && x.horas <= HORAS_ALERTA_SOLICITUD)
    .map((x) => ({ reserva: x.reserva, horas: Math.floor(x.horas) }))
    .sort((a, b) => a.horas - b.horas)
}

export function textoReservaVencida(reserva: Reserva, zona: ZonaComun, copropiedad: string): string {
  return (
    `${copropiedad}: tu solicitud de ${zona.nombre} del ${fechaCorta(reserva.fecha)} de ` +
    `${reserva.horaInicio} a ${reserva.horaFin} venció sin respuesta de la administración. ` +
    'No tiene ningún cobro. Puedes volver a reservar en Idiky.'
  )
}

/**
 * RN-123 — **Al residente le llega la respuesta a su solicitud.**
 *
 * Aprobada o rechazada, con el motivo si se rechazó: es lo que promete CU-A-06
 * («el residente se entera»), por el mismo canal de los demás avisos (RN-64).
 */
export function textoReservaDecidida(
  reserva: Reserva,
  zona: ZonaComun,
  decision: 'confirmada' | 'rechazada',
  motivo: string | undefined,
  copropiedad: string,
): string {
  const cuando = `del ${fechaCorta(reserva.fecha)} de ${reserva.horaInicio} a ${reserva.horaFin}`
  if (decision === 'confirmada') {
    const deposito = reserva.deposito ? ` Recuerda entregar el depósito de ${pesos(reserva.deposito)} antes del turno.` : ''
    return `${copropiedad}: la administración aprobó tu reserva de ${zona.nombre} ${cuando}.${deposito}`
  }
  const porque = (motivo ?? '').trim().replace(/[.\s]+$/, '')
  return `${copropiedad}: la administración rechazó tu reserva de ${zona.nombre} ${cuando}.${porque ? ` Motivo: ${porque}.` : ''}`
}

/**
 * RN-124 — **Quien reserva acepta las condiciones, y queda constancia.**
 *
 * Si la zona cobra, pide depósito o tiene multa por no cancelar, antes de
 * confirmar el residente marca que las acepta. Se guarda **el texto tal como
 * lo leyó** y la hora: si mañana la zona cambia, la constancia sigue diciendo
 * lo que aceptó. Es lo que respalda el cobro (RN-119), la retención (RN-120) y
 * la multa (RN-121) si después se reclaman. Una zona sin nada de eso no pide
 * aceptar nada.
 */
export function condicionesDeLaZona(zona: ZonaComun, conceptosSancion: ConceptoSancion[]): string | null {
  const partes: string[] = []
  // Cada cosa con su respaldo: el cobro y el depósito, el de la zona; la multa, el de su concepto.
  const cobros: string[] = []
  if (zona.valorUso) cobros.push(`valor por reserva de ${pesos(zona.valorUso)}`)
  if (zona.deposito) cobros.push(`depósito de garantía de ${pesos(zona.deposito)}, que se devuelve si la zona queda como se entregó`)
  if (cobros.length) {
    const respaldo = zona.respaldoCobro ? ` (${textoRespaldo(zona.respaldoCobro)})` : ''
    partes.push(`${cobros.join('; ')}${respaldo}`)
  }
  const multa = zona.multaNoCancelar
  const concepto = multa ? conceptosSancion.find((c) => c.id === multa.conceptoId) : undefined
  if (multa && concepto) {
    partes.push(
      `multa de ${pesos(concepto.valor)} («${concepto.nombre}», ${textoRespaldo(concepto)}) si no cancelo con al menos ${multa.horasParaCancelar} horas de anticipación o no me presento`,
    )
  }
  if (partes.length === 0) return null
  // RN-128 — Si hay algo que aceptar, el límite para cancelar va con ello.
  partes.push(
    zona.horasLimiteCancelacion
      ? `solo puedo cancelar hasta ${zona.horasLimiteCancelacion} horas antes del turno`
      : 'solo puedo cancelar antes de que empiece el turno',
  )
  return `Acepto las condiciones de ${zona.nombre}: ${partes.join('; ')}.`
}

/**
 * RN-125 — **El día antes, un recordatorio.**
 *
 * A la reserva confirmada de hoy o de mañana que todavía no empieza le llega
 * un mensaje, una sola vez: qué zona, a qué hora y, si falta, que entregue el
 * depósito. Evita el «se me olvidó» que termina en «no se presentó» (RN-121).
 * Como el vencimiento (RN-122), se aplica al abrir la app.
 */
export function debeRecordarse(reserva: Reserva, ahora: Date = new Date()): boolean {
  if (reserva.estado !== 'confirmada' || reserva.cierre || reserva.recordatorioEnviadoEn) return false
  const faltan = inicioDeReserva(reserva) - ahora.getTime()
  const manana = new Date(ahora)
  manana.setDate(manana.getDate() + 1)
  const fechaManana = `${manana.getFullYear()}-${String(manana.getMonth() + 1).padStart(2, '0')}-${String(manana.getDate()).padStart(2, '0')}`
  return faltan > 0 && reserva.fecha <= fechaManana
}

export function textoRecordatorioReserva(reserva: Reserva, zona: ZonaComun, copropiedad: string, hoy: FechaISO = hoyISO()): string {
  const cuando = reserva.fecha === hoy ? 'hoy' : 'mañana'
  const deposito =
    reserva.deposito && !reserva.depositoRecibidoEn ? ` Recuerda entregar el depósito de ${pesos(reserva.deposito)} a la administración.` : ''
  const invitados = reserva.invitados?.length ? ` Portería tiene la lista de tus ${reserva.invitados.length} invitados.` : ''
  return `${copropiedad}: ${cuando} tienes ${zona.nombre} de ${reserva.horaInicio} a ${reserva.horaFin}.${deposito}${invitados} Si no vas a ir, cancela en Idiky.`
}

/**
 * RN-126 — **La lista de invitados la ve portería.**
 *
 * Quien reserva puede escribir los nombres de sus invitados, uno por renglón,
 * al reservar o después, hasta que empiece el turno. Caben tantos como
 * personas declaró menos él mismo (RN-113). Portería los ve en las reservas de
 * hoy (RN-116), para dejarlos entrar sin llamar al apartamento. Son nombres,
 * no documentos: portería pide el documento en la entrada como a cualquier
 * visitante.
 */
export const MAXIMO_LARGO_INVITADO = 80

export function limpiarInvitados(texto: string): string[] {
  return texto
    .split('\n')
    .map((linea) => linea.replace(/^[-•*\d.)\s]+/, '').trim())
    .filter((linea) => linea.length > 0)
}

export function motivoInvitadosInvalido(invitados: string[], personas: number): string | null {
  const maximo = Math.max(0, personas - 1)
  if (invitados.length > maximo) {
    return `Declaraste ${personas} ${personas === 1 ? 'persona' : 'personas'}: caben ${maximo} ${maximo === 1 ? 'invitado' : 'invitados'} además de ti.`
  }
  if (invitados.some((n) => n.length > MAXIMO_LARGO_INVITADO)) return 'Cada nombre cabe en 80 caracteres.'
  return null
}

export function puedeEditarInvitados(reserva: Reserva, ahora: Date = new Date()): boolean {
  return (reserva.estado === 'solicitada' || reserva.estado === 'confirmada') && inicioDeReserva(reserva) > ahora.getTime()
}

// ---------------------------------------------------------------------------
// Informe de uso de las zonas comunes — CU-A-30
// ---------------------------------------------------------------------------

/** Los días de un periodo, de `desde` a `hasta`, incluidos los dos. */
export function diasDelPeriodo(desde: FechaISO, hasta: FechaISO): FechaISO[] {
  const dias: FechaISO[] = []
  for (let dia = desde; dia <= hasta && dias.length < 400; dia = sumarDias(dia, 1)) dias.push(dia)
  return dias
}

/** Lo que dice el informe de una zona en un periodo. */
export interface FilaInformeZona {
  zona: ZonaComun
  /** Todas las reservas con fecha en el periodo, en cualquier estado. */
  solicitudes: number
  /** Las que quedaron tomadas: confirmadas, usadas o no. */
  tomadas: number
  usadas: number
  noSePresento: number
  canceladasPorResidente: number
  canceladasFueraDePlazo: number
  canceladasPorAdministracion: number
  rechazadas: number
  vencidas: number
  /** Personas declaradas en las tomadas (RN-113). */
  personas: number
  /** Turnos que abrieron en el periodo y cuántos tuvieron al menos una reserva. */
  turnos: number
  turnosOcupados: number
  /** Cobros por uso generados al cerrar (RN-119) y lo que ya se pagó de ellos. */
  cobrado: number
  recaudado: number
  depositoRetenido: number
  procesos: number
}

/**
 * CU-A-30 — **El informe de uso cuenta lo que ya está registrado; no inventa.**
 *
 * «Me gusta la idea del informe del uso de las zonas comunes» (Mary,
 * 2026-10-01). Toma las reservas con fecha dentro del periodo y cuenta así:
 * tomadas son las confirmadas (se hayan cerrado o no); usadas y «no se
 * presentó» salen del cierre (RN-119); las canceladas se separan por quién y
 * cuándo (el residente a tiempo, fuera de plazo —RN-112— o la administración,
 * RN-107, RN-108, RN-115); la ocupación son los turnos que abrieron con al
 * menos una reserva, con los días y cierres de cada zona (RN-114, RN-108); lo
 * cobrado son las cuotas de uso generadas y lo recaudado, lo que ya se pagó
 * de ellas (RN-75). No es una regla nueva: es la suma de las que ya existen.
 */
export function informeDeUsoDeZonas(
  zonas: ZonaComun[],
  reservas: Reserva[],
  cuotas: Cuota[],
  desde: FechaISO,
  hasta: FechaISO,
): FilaInformeZona[] {
  const dias = diasDelPeriodo(desde, hasta)
  return zonas.map((zona) => {
    const delPeriodo = reservas.filter((r) => r.zonaId === zona.id && r.fecha >= desde && r.fecha <= hasta)
    const tomadas = delPeriodo.filter((r) => r.estado === 'confirmada')
    const canceladas = delPeriodo.filter((r) => r.estado === 'cancelada')
    const ocupacion = ocupacionDeLaSemana(zona, reservas, dias)
    let cobrado = 0
    let recaudado = 0
    let depositoRetenido = 0
    for (const r of tomadas) {
      const cuota = r.cierre?.cuotaUsoId ? cuotas.find((c) => c.id === r.cierre!.cuotaUsoId) : undefined
      if (cuota) {
        cobrado += cuota.valor
        recaudado += cuota.valor - cuota.saldo
      }
      depositoRetenido += r.cierre?.depositoRetenido ?? 0
    }
    return {
      zona,
      solicitudes: delPeriodo.length,
      tomadas: tomadas.length,
      usadas: tomadas.filter((r) => r.cierre?.resultado === 'usada').length,
      noSePresento: tomadas.filter((r) => r.cierre?.resultado === 'no_se_presento').length,
      canceladasPorResidente: canceladas.filter((r) => !r.motivoCancelacion && !r.canceladaFueraDePlazo).length,
      canceladasFueraDePlazo: canceladas.filter((r) => r.canceladaFueraDePlazo).length,
      canceladasPorAdministracion: canceladas.filter((r) => !!r.motivoCancelacion).length,
      rechazadas: delPeriodo.filter((r) => r.estado === 'rechazada').length,
      vencidas: delPeriodo.filter((r) => r.estado === 'vencida').length,
      personas: tomadas.reduce((t, r) => t + (r.personas ?? 1), 0),
      turnos: ocupacion.turnos,
      turnosOcupados: ocupacion.ocupados,
      cobrado,
      recaudado,
      depositoRetenido,
      procesos: delPeriodo.filter((r) => r.sancionId).length,
    }
  })
}

/** Las unidades que más turnos tomaron en el periodo, de más a menos. */
export function unidadesQueMasReservan(
  reservas: Reserva[],
  zonas: ZonaComun[],
  desde: FechaISO,
  hasta: FechaISO,
  cuantas = 5,
): Array<{ unidadId: string; reservas: number; noSePresento: number }> {
  const ids = new Set(zonas.map((z) => z.id))
  const conteo = new Map<string, { reservas: number; noSePresento: number }>()
  for (const r of reservas) {
    if (!ids.has(r.zonaId) || r.fecha < desde || r.fecha > hasta || r.estado !== 'confirmada') continue
    const actual = conteo.get(r.unidadId) ?? { reservas: 0, noSePresento: 0 }
    actual.reservas += 1
    if (r.cierre?.resultado === 'no_se_presento') actual.noSePresento += 1
    conteo.set(r.unidadId, actual)
  }
  return [...conteo.entries()]
    .map(([unidadId, c]) => ({ unidadId, ...c }))
    .sort((a, b) => b.reservas - a.reservas)
    .slice(0, cuantas)
}

// ---------------------------------------------------------------------------
// Estado de cuenta — CU-R-18 · RN-127
// ---------------------------------------------------------------------------

/**
 * RN-127 — **El estado de cuenta cuenta lo que se cobró y lo que se aplicó, y
 * congela lo que afirma.**
 *
 * «Sí, por favor» (Mary, 2026-10-01, al escoger CU-R-18). Para un rango de
 * periodos —por defecto el año en curso— el estado de cuenta lista:
 *
 * - **Saldo anterior:** lo cobrado antes del rango menos lo aplicado antes.
 * - **Cargos:** cada cuota con periodo dentro del rango —ordinarias,
 *   extraordinarias, intereses, multas en firme, uso de zonas—, por su valor.
 * - **Abonos:** cada pago **aplicado** con fecha de aplicación dentro del
 *   rango, por su valor completo; si sobró, el saldo final queda a favor
 *   (RN-76). El abono que el propietario informó y la administración no ha
 *   aplicado **no cuenta** (RN-79), y el anulado tampoco (RN-78).
 * - **Saldo final** = saldo anterior + cargos − abonos, con el saldo corrido
 *   en cada renglón.
 *
 * Se emite como documento con consecutivo y código de verificación (RN-36,
 * ADR-0006) y **guarda lo que afirmó**: reimprimirlo en junio da el papel de
 * marzo, no uno nuevo con el mismo número. Sin movimientos ni saldo en el
 * rango no se emite: se avisa antes (CU-R-18, A1).
 */
export function estadoDeCuenta(
  cuotas: Cuota[],
  pagos: Pago[],
  desde: Periodo,
  hasta: Periodo,
): Omit<EstadoCuentaCongelado, 'solicitadoPor'> {
  const aplicados = pagos.filter((p) => p.estado === 'aplicado')
  const mesDePago = (p: Pago) => (p.fechaAplicacion ?? p.fecha).slice(0, 7)
  const saldoInicial =
    cuotas.filter((c) => c.periodo < desde).reduce((t, c) => t + c.valor, 0) -
    aplicados.filter((p) => mesDePago(p) < desde).reduce((t, p) => t + p.valor, 0)

  const renglones: Array<Omit<MovimientoCuenta, 'saldo'>> = [
    ...cuotas
      .filter((c) => c.periodo >= desde && c.periodo <= hasta)
      .map((c) => ({ fecha: `${c.periodo}-01`, tipo: 'cargo' as const, concepto: c.concepto, valor: c.valor })),
    ...aplicados
      .filter((p) => mesDePago(p) >= desde && mesDePago(p) <= hasta)
      .map((p) => ({
        fecha: (p.fechaAplicacion ?? p.fecha).slice(0, 10),
        tipo: 'abono' as const,
        concepto: p.recibo ? `Pago aplicado · recibo ${p.recibo}` : 'Pago aplicado',
        valor: p.valor,
      })),
  ].sort((a, b) => a.fecha.localeCompare(b.fecha) || (a.tipo === b.tipo ? 0 : a.tipo === 'cargo' ? -1 : 1))

  let saldo = saldoInicial
  const movimientos = renglones.map((r) => {
    saldo += r.tipo === 'cargo' ? r.valor : -r.valor
    return { ...r, saldo }
  })
  const totalCargos = renglones.filter((r) => r.tipo === 'cargo').reduce((t, r) => t + r.valor, 0)
  const totalAbonos = renglones.filter((r) => r.tipo === 'abono').reduce((t, r) => t + r.valor, 0)
  return { desde, hasta, saldoInicial, movimientos, totalCargos, totalAbonos, saldoFinal: saldo }
}

/** Por qué no se puede emitir con ese rango, o `null` si se puede. */
export function motivoEstadoCuentaInvalido(desde: Periodo, hasta: Periodo, estado: { saldoInicial: number; movimientos: unknown[] }): string | null {
  if (!/^\d{4}-\d{2}$/.test(desde) || !/^\d{4}-\d{2}$/.test(hasta)) return 'Escoge el mes inicial y el final.'
  if (desde > hasta) return 'El mes final va después del inicial.'
  if (estado.movimientos.length === 0 && estado.saldoInicial === 0) {
    return 'En ese rango no hay cobros, pagos ni saldo: no hay nada que certificar.'
  }
  return null
}

/**
 * RN-129 — **Solo se cierran a mano las reservas que mueven plata; las demás se
 * cierran solas.**
 *
 * «De acuerdo con el punto 4, las demás quedan cerradas» (Mary, 2026-10-02).
 * Cerrar una reserva (RN-119) sirve para cobrar el uso, devolver o retener el
 * depósito y, si no se presentó, abrir el proceso por la multa. Una reserva sin
 * cobro, sin depósito y en una zona sin multa no tiene nada de eso: pedirle al
 * administrador que la cierre llenaría «Por cerrar» con cientos de turnos del
 * gimnasio al mes. Por eso:
 *
 * - **«Por cerrar» muestra solo las que mueven plata:** con valor por uso o
 *   depósito (los que se fijaron al reservar, RN-118) o en una zona con multa
 *   por no cancelar (RN-110).
 * - **Las demás se cierran solas como usadas** cuando termina su turno, marcadas
 *   como cierre automático. El informe de uso (CU-A-30) las cuenta como usadas.
 *
 * Como el vencimiento y el recordatorio (RN-122, RN-125), se aplica al abrir la
 * app.
 */
export function reservaMueveDinero(reserva: Reserva, zona: Pick<ZonaComun, 'multaNoCancelar'> | undefined): boolean {
  return !!reserva.valorUso || !!reserva.deposito || !!zona?.multaNoCancelar
}

/** RN-129 — Una reserva que no mueve plata y cuyo turno ya terminó se cierra sola. */
export function debeCerrarseSola(reserva: Reserva, zona: Pick<ZonaComun, 'multaNoCancelar'> | undefined, ahora: Date = new Date()): boolean {
  if (reserva.estado !== 'confirmada' || reserva.cierre || reservaMueveDinero(reserva, zona)) return false
  return finDeReserva(reserva) <= ahora.getTime()
}

// ---------------------------------------------------------------------------
// Para competir — Mary, 2026-11-20 · CU-R-35…43, CU-A-31…36
// Reglas RN-450…RN-458 (antes PN-01…PN-09; renumeradas el 2026-12-01, T-55).
// ---------------------------------------------------------------------------

/** La fecha local (AAAA-MM-DD) de un instante ISO. */
export function fechaLocalDe(instante: string): FechaISO {
  const d = new Date(instante)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** RN-450 — Hasta qué fecha aplica el pronto pago de una cuota del periodo. */
export function fechaLimiteProntoPago(periodo: Periodo, diaLimite: number): FechaISO {
  return `${periodo}-${String(diaLimite).padStart(2, '0')}`
}

/**
 * RN-450 — **El descuento por pronto pago.** Solo la cuota **ordinaria**, solo si
 * se paga **completa** (sin abonos previos) y **hasta el día límite** de su mes.
 * Se calcula sobre el valor facturado y se redondea al peso. Si no aplica, 0.
 */
export function descuentoProntoPago(cuota: Cuota, config: ProntoPago | undefined, fecha: FechaISO): number {
  if (!config?.activo || cuota.tipo !== 'ordinaria') return 0
  if (cuota.saldo !== cuota.valor || cuota.saldo <= 0) return 0
  if (fecha > fechaLimiteProntoPago(cuota.periodo, config.diaLimite)) return 0
  return Math.round((cuota.valor * config.porcentaje) / 100)
}

/** RN-450 — Por qué no se puede guardar esta configuración, o `null`. */
export function motivoProntoPagoInvalido(porcentaje: number, diaLimite: number): string | null {
  if (!Number.isFinite(porcentaje) || porcentaje <= 0 || porcentaje > 30) {
    return 'El descuento va entre 0,1 % y 30 %.'
  }
  if (!Number.isInteger(diaLimite) || diaLimite < 1 || diaLimite > 28) {
    return 'El día límite va del 1 al 28, para que exista en todos los meses.'
  }
  return null
}

/** RN-451 — Día válido para el pago programado: del 1 al 28. */
export function motivoPagoProgramadoInvalido(dia: number): string | null {
  return Number.isInteger(dia) && dia >= 1 && dia <= 28
    ? null
    : 'Elige un día del 1 al 28, para que exista en todos los meses.'
}

/**
 * RN-451 — **Qué cuota paga hoy un pago programado**: la ordinaria del mes en
 * curso con saldo, si ya llegó el día y ese mes no se pagó. Solo la ordinaria:
 * lo demás (extraordinarias, sanciones) lo decide el propietario.
 */
export function cuotaQuePagaElProgramado(programado: PagoProgramado, cuotas: Cuota[], hoy: FechaISO): Cuota | undefined {
  if (!programado.activo) return undefined
  const periodo = hoy.slice(0, 7)
  if (programado.ultimoPeriodo === periodo) return undefined
  if (Number(hoy.slice(8, 10)) < programado.dia) return undefined
  return cuotas.find(
    (c) => c.unidadId === programado.unidadId && c.tipo === 'ordinaria' && c.periodo === periodo && c.saldo > 0,
  )
}

/** RN-452 — Total de gastos de un informe. */
export function totalGastos(informe: InformeMensual): number {
  return informe.gastos.reduce((suma, g) => suma + g.valor, 0)
}

/** RN-452 — Por qué no se puede publicar el informe, o `null`. */
export function motivoInformeInvalido(informe: { ingresos: number; gastos: RubroInforme[]; saldoFondo: number }): string | null {
  if (!Number.isFinite(informe.ingresos) || informe.ingresos < 0) return 'Escribe cuánto entró en el mes.'
  if (informe.gastos.length === 0) return 'Agrega al menos un gasto, con su rubro.'
  if (informe.gastos.some((g) => g.rubro.trim().length < 3 || !Number.isFinite(g.valor) || g.valor < 0)) {
    return 'Cada gasto lleva rubro y un valor en pesos.'
  }
  if (!Number.isFinite(informe.saldoFondo) || informe.saldoFondo < 0) return 'Escribe el saldo del fondo.'
  return null
}

/** RN-452 — Los informes vigentes (los no reemplazados), del más reciente al más viejo. */
export function informesVigentes(informes: InformeMensual[], copropiedadId: string): InformeMensual[] {
  return informes
    .filter((i) => i.copropiedadId === copropiedadId && !i.reemplazadoPor)
    .sort((a, b) => b.periodo.localeCompare(a.periodo))
}

export const TEXTO_CATEGORIA_DOCUMENTO: Record<CategoriaDocumentoEdificio, string> = {
  reglamento: 'Reglamento de propiedad horizontal',
  manual: 'Manual de convivencia',
  acta: 'Actas de asamblea',
  poliza: 'Pólizas y seguros',
  presupuesto: 'Presupuesto',
  otro: 'Otros documentos',
}

/** RN-453 — Tamaño máximo de un archivo en el demo (el navegador se llena, ADR-0009). */
export const MAXIMO_ARCHIVO_DOCUMENTO_KB = 400

/** RN-454 — Por qué no se puede crear la encuesta, o `null`. */
export function motivoEncuestaInvalida(encuesta: { pregunta: string; opciones: string[]; cierraEl: FechaISO }, hoy: FechaISO): string | null {
  if (encuesta.pregunta.trim().length < 8) return 'Escribe la pregunta completa.'
  const opciones = encuesta.opciones.map((o) => o.trim()).filter(Boolean)
  if (opciones.length < 2) return 'Pon al menos dos opciones.'
  if (opciones.length > 6) return 'Máximo seis opciones: más se vuelve difícil de responder.'
  if (new Set(opciones.map((o) => o.toLowerCase())).size !== opciones.length) return 'Hay opciones repetidas.'
  if (!encuesta.cierraEl || encuesta.cierraEl < hoy) return 'La fecha de cierre debe ser hoy o después.'
  return null
}

/** RN-454 — La encuesta recibe respuestas hasta su día de cierre, inclusive. */
export function encuestaAbierta(encuesta: Encuesta, hoy: FechaISO): boolean {
  return !encuesta.cerradaAntes && hoy <= encuesta.cierraEl
}

/** RN-454 — Lo que respondió la unidad, si ya respondió. */
export function respuestaDeUnidad(encuesta: Encuesta, unidadId: string) {
  return encuesta.respuestas.find((r) => r.unidadId === unidadId)
}

/** RN-454 — El conteo por opción, con su porcentaje sobre las respuestas. */
export function resultadosEncuesta(encuesta: Encuesta): Array<{ opcion: OpcionEncuesta; votos: number; porcentaje: number }> {
  const total = encuesta.respuestas.length
  return encuesta.opciones.map((opcion) => {
    const votos = encuesta.respuestas.filter((r) => r.opcionId === opcion.id).length
    return { opcion, votos, porcentaje: total === 0 ? 0 : Math.round((votos / total) * 100) }
  })
}

export const TEXTO_TIPO_EVENTO: Record<TipoEventoEdificio, string> = {
  mantenimiento: 'Mantenimiento',
  corte: 'Corte de servicio',
  reunion: 'Reunión',
  fumigacion: 'Fumigación',
  otro: 'Otro',
}

/** RN-456 — Por qué no se puede programar el evento, o `null`. */
export function motivoEventoInvalido(evento: { titulo: string; fecha: FechaISO; horaInicio?: string; horaFin?: string }, hoy: FechaISO): string | null {
  if (evento.titulo.trim().length < 4) return 'Escribe qué va a pasar.'
  if (!evento.fecha || evento.fecha < hoy) return 'La fecha debe ser hoy o después.'
  if (evento.horaInicio && evento.horaFin && evento.horaFin <= evento.horaInicio) {
    return 'La hora de fin debe ser después de la de inicio.'
  }
  return null
}

export const TEXTO_TIPO_AVISO: Record<TipoAviso, string> = {
  vendo: 'Vendo',
  regalo: 'Regalo',
  busco: 'Busco',
  servicio: 'Servicio',
}

/** RN-457 — Un aviso de clasificados dura 30 días. */
export const DIAS_VIGENCIA_AVISO = 30

/** RN-457 — El aviso se ve mientras no esté cerrado ni vencido. */
export function avisoVigente(aviso: AvisoClasificado, hoy: FechaISO): boolean {
  return !aviso.cierre && hoy <= aviso.venceEl
}

/** RN-457 — Por qué no se puede publicar el aviso, o `null`. */
export function motivoAvisoInvalido(aviso: { tipo: TipoAviso; titulo: string; descripcion: string; precio?: number }): string | null {
  if (aviso.titulo.trim().length < 4) return 'Ponle un título a tu aviso.'
  if (aviso.descripcion.trim().length < 10) return 'Cuenta un poco más en la descripción.'
  if (aviso.precio !== undefined && (!Number.isFinite(aviso.precio) || aviso.precio < 0)) return 'El precio va en pesos.'
  if (aviso.tipo === 'regalo' && aviso.precio) return 'Un regalo no lleva precio.'
  return null
}

export const TEXTO_TIPO_AYUDA: Record<TipoAyuda, string> = {
  salud: 'Una emergencia de salud',
  seguridad: 'Un problema de seguridad',
  otro: 'Otra cosa urgente',
}

/** RN-458 — Las alertas que portería no ha atendido, la más vieja primero. */
export function alertasPendientes(alertas: AlertaAyuda[], copropiedadId: string): AlertaAyuda[] {
  return alertas
    .filter((a) => a.copropiedadId === copropiedadId && !a.atendida)
    .sort((a, b) => a.creadaEn.localeCompare(b.creadaEn))
}

// ---------------------------------------------------------------------------
// Trasteos y obras en el apartamento — RN-459, RN-460 · CU-R-44, CU-R-45, CU-A-37
// ---------------------------------------------------------------------------

/** RN-459 — Las reglas de trasteo cuando el edificio no ha fijado las suyas. */
export const REGLAS_TRASTEO_POR_DEFECTO: ReglasTrasteo = {
  horaDesde: '08:00',
  horaHasta: '17:00',
  diasAnticipacion: 2,
  sabados: true,
}

/** Domingos y festivos no se trastea ni se hace obra (Ley 51 de 1983 para los festivos). */
export function esDiaDeDescanso(fecha: FechaISO): boolean {
  return diaDeLaSemana(fecha) === 0 || esFestivo(fecha)
}

/**
 * RN-459 — **Por qué no se puede pedir este trasteo**, o `null`. Con la
 * anticipación del edificio, nunca domingo ni festivo (sábado solo si el
 * edificio lo permite), dentro del horario y sin cruzarse con otro trasteo
 * pedido o aprobado ese día: hay un solo ascensor de carga.
 */
export function motivoTrasteoInvalido(
  trasteo: { fecha: FechaISO; horaInicio: string; horaFin: string; ascensorId?: string },
  reglas: ReglasTrasteo,
  otros: Trasteo[],
  hoy: FechaISO,
): string | null {
  if (!trasteo.fecha) return 'Elige la fecha del trasteo.'
  const minima = sumarDias(hoy, reglas.diasAnticipacion)
  if (trasteo.fecha < minima) return `Pídelo con ${reglas.diasAnticipacion} días de anticipación: desde el ${formatearFecha(minima)}.`
  if (esDiaDeDescanso(trasteo.fecha)) return 'Los domingos y festivos no se trastea.'
  if (diaDeLaSemana(trasteo.fecha) === 6 && !reglas.sabados) return 'En este edificio no se trastea los sábados.'
  if (!trasteo.horaInicio || !trasteo.horaFin || trasteo.horaFin <= trasteo.horaInicio) return 'La hora de fin debe ser después de la de inicio.'
  if (trasteo.horaInicio < reglas.horaDesde || trasteo.horaFin > reglas.horaHasta) {
    return `El horario de trasteos es de ${reglas.horaDesde} a ${reglas.horaHasta}.`
  }
  // Con ascensores habilitados, se elige uno y cada uno tiene su agenda.
  const habilitados = ascensoresHabilitados(reglas)
  if (habilitados.length > 0 && !habilitados.some((a) => a.id === trasteo.ascensorId)) {
    return 'Elige por cuál ascensor va el trasteo.'
  }
  const cruce = otros.find(
    (o) =>
      o.fecha === trasteo.fecha &&
      (habilitados.length === 0 || o.ascensorId === trasteo.ascensorId) &&
      (o.estado === 'solicitado' || o.estado === 'aprobado') &&
      o.horaInicio < trasteo.horaFin &&
      trasteo.horaInicio < o.horaFin,
  )
  if (cruce) {
    return habilitados.length > 0
      ? `Ese día ya hay un trasteo por ese ascensor de ${cruce.horaInicio} a ${cruce.horaFin}. Elige otro horario u otro ascensor.`
      : `Ese día ya hay un trasteo de ${cruce.horaInicio} a ${cruce.horaFin}. Elige otro horario.`
  }
  return null
}

/** RN-459 — Los ascensores habilitados para trasteos. */
export function ascensoresHabilitados(reglas: ReglasTrasteo): AscensorTrasteo[] {
  return (reglas.ascensores ?? []).filter((a) => a.habilitado)
}

/** RN-459 — Por qué no se pueden guardar las reglas de trasteo, o `null`. */
export function motivoReglasTrasteoInvalidas(reglas: ReglasTrasteo): string | null {
  if (!/^\d{2}:\d{2}$/.test(reglas.horaDesde) || !/^\d{2}:\d{2}$/.test(reglas.horaHasta) || reglas.horaHasta <= reglas.horaDesde) {
    return 'La hora de cierre de trasteos debe ser después de la de inicio.'
  }
  if (!Number.isInteger(reglas.diasAnticipacion) || reglas.diasAnticipacion < 0 || reglas.diasAnticipacion > 15) {
    return 'La anticipación va de 0 a 15 días.'
  }
  if (reglas.deposito !== undefined && (!Number.isFinite(reglas.deposito) || reglas.deposito < 0)) return 'El depósito va en pesos.'
  const nombres = (reglas.ascensores ?? []).map((a) => a.nombre.trim().toLowerCase())
  if (nombres.some((n) => n.length < 3)) return 'Cada ascensor lleva un nombre, por ejemplo «Ascensor de servicio Torre 1».'
  if (new Set(nombres).size !== nombres.length) return 'Hay dos ascensores con el mismo nombre.'
  return null
}

/** RN-460 — El horario de obras que se le recuerda a quien pide el permiso. */
export const HORARIO_OBRAS = 'Lunes a viernes de 8:00 a. m. a 5:00 p. m. y sábados de 9:00 a. m. a 1:00 p. m. Domingos y festivos no.'

/** RN-460 — Una obra dura como mucho 90 días por permiso. */
export const DIAS_MAXIMOS_OBRA = 90

/** RN-460 — Por qué no se puede pedir este permiso de obra, o `null`. */
export function motivoPermisoObraInvalido(
  permiso: { descripcion: string; desde: FechaISO; hasta: FechaISO; trabajadores: TrabajadorObra[] },
  hoy: FechaISO,
): string | null {
  if (permiso.descripcion.trim().length < 10) return 'Cuenta qué obra se va a hacer.'
  if (!permiso.desde || permiso.desde <= hoy) return 'La obra empieza desde mañana: la administración debe aprobarla antes.'
  if (!permiso.hasta || permiso.hasta < permiso.desde) return 'La fecha de fin debe ser igual o después del inicio.'
  if (permiso.hasta > sumarDias(permiso.desde, DIAS_MAXIMOS_OBRA)) return `Un permiso dura como mucho ${DIAS_MAXIMOS_OBRA} días. Si la obra sigue, se pide otro.`
  const trabajadores = permiso.trabajadores.filter((t) => t.nombre.trim() || t.documento.trim())
  if (trabajadores.length === 0) return 'Agrega al menos un trabajador: portería necesita saber quién entra.'
  if (trabajadores.length > 10) return 'Máximo 10 trabajadores por permiso.'
  if (trabajadores.some((t) => t.nombre.trim().length < 3 || t.documento.replace(/\D/g, '').length < 5)) {
    return 'Cada trabajador lleva su nombre y su número de documento.'
  }
  const documentos = trabajadores.map((t) => t.documento.replace(/\D/g, ''))
  if (new Set(documentos).size !== documentos.length) return 'Hay un documento repetido.'
  return null
}

/** RN-460 — La obra puede trabajar hoy: aprobada, dentro de sus fechas y no es día de descanso. */
export function obraTrabajaHoy(permiso: PermisoObra, hoy: FechaISO): boolean {
  return permiso.estado === 'aprobado' && permiso.desde <= hoy && hoy <= permiso.hasta && !esDiaDeDescanso(hoy)
}

export const TEXTO_ESTADO_PERMISO: Record<EstadoPermiso, string> = {
  solicitado: 'Por aprobar',
  aprobado: 'Aprobado',
  rechazado: 'No aprobado',
  cancelado: 'Cancelado',
}

// ---------------------------------------------------------------------------
// Depósito de trasteo — RN-462 · CU-R-44, CU-A-37
// ---------------------------------------------------------------------------

export type EstadoDeposito = 'por_recibir' | 'recibido' | 'devuelto' | 'retenido'

/** RN-462 — En qué va el depósito. */
export function estadoDeposito(deposito: DepositoTrasteo): EstadoDeposito {
  if (deposito.cierre) return deposito.cierre.resultado
  return deposito.recibido ? 'recibido' : 'por_recibir'
}

export const TEXTO_ESTADO_DEPOSITO: Record<EstadoDeposito, string> = {
  por_recibir: 'Depósito por entregar',
  recibido: 'Depósito recibido',
  devuelto: 'Depósito devuelto',
  retenido: 'Depósito retenido',
}

/**
 * RN-462 — Por qué no se puede cerrar el depósito así, o `null`. Se cierra solo
 * si se recibió y el trasteo ya se hizo. Retener exige el valor (hasta el total)
 * y el motivo: el residente tiene que poder entender qué se le cobró.
 */
export function motivoCierreDepositoInvalido(
  trasteo: Trasteo,
  cierre: { resultado: 'devuelto' | 'retenido'; valorRetenido?: number; motivo?: string },
): string | null {
  const deposito = trasteo.deposito
  if (!deposito) return 'Este trasteo no tiene depósito.'
  if (!deposito.recibido) return 'El depósito todavía no se ha recibido.'
  if (deposito.cierre) return 'Ese depósito ya se cerró.'
  if (!trasteo.realizado) return 'Primero se marca el trasteo como hecho.'
  if (cierre.resultado === 'retenido') {
    const valor = cierre.valorRetenido ?? 0
    if (!Number.isFinite(valor) || valor <= 0 || valor > deposito.valor) {
      return 'Lo retenido va desde $1 hasta el depósito completo.'
    }
    if ((cierre.motivo ?? '').trim().length < 10) return 'Explica qué daño se cubre con lo retenido.'
  }
  return null
}

/**
 * RN-459 — **Las reglas de trasteo que valen para este edificio.** Si el edificio
 * no tiene ascensores, no hay ascensores para trasteos aunque se hubieran
 * guardado antes: una sola agenda y nada que elegir.
 */
export function reglasTrasteoDe(copropiedad?: { tieneAscensores?: boolean; reglasTrasteo?: ReglasTrasteo }): ReglasTrasteo {
  const reglas = copropiedad?.reglasTrasteo ?? REGLAS_TRASTEO_POR_DEFECTO
  return copropiedad?.tieneAscensores === false ? { ...reglas, ascensores: [] } : reglas
}

// ---------------------------------------------------------------------------
// Certificado de pagos del año — RN-463 · CU-R-46
// ---------------------------------------------------------------------------

/**
 * RN-463 — **Los pagos que certifica el año**: los aplicados, por la fecha en que
 * se pagaron, del más viejo al más nuevo. Los anulados no cuentan y los abonos
 * por conciliar todavía no tienen recibo.
 */
export function pagosDelAnio(pagos: Pago[], unidadId: string, anio: number): Pago[] {
  return pagos
    .filter((p) => p.unidadId === unidadId && p.estado === 'aplicado' && p.recibo && fechaLocalDe(p.fecha).startsWith(`${anio}-`))
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
}

/** RN-463 — Los años con pagos de la unidad, el más reciente primero. */
export function aniosConPagos(pagos: Pago[], unidadId: string): number[] {
  const anios = new Set(
    pagos
      .filter((p) => p.unidadId === unidadId && p.estado === 'aplicado' && p.recibo)
      .map((p) => Number(fechaLocalDe(p.fecha).slice(0, 4))),
  )
  return [...anios].sort((a, b) => b - a)
}

/** RN-463 — Por qué no se puede emitir el certificado de ese año, o `null`. */
export function motivoCertificadoPagosInvalido(anio: number, pagosDelAnio: Pago[], hoy: FechaISO): string | null {
  if (!Number.isInteger(anio) || anio > Number(hoy.slice(0, 4))) return 'Elige un año que ya haya empezado.'
  if (pagosDelAnio.length === 0) return `En ${anio} no hay pagos aplicados de esta unidad.`
  return null
}

// ---------------------------------------------------------------------------
// Calificar la atención — RN-464 · CU-R-47, CU-A-38
// ---------------------------------------------------------------------------

/** RN-464 — Lo que dice cada puntaje, para que la escala se entienda sin pensar. */
export const TEXTO_PUNTAJE: Record<number, string> = {
  1: 'Muy mala',
  2: 'Mala',
  3: 'Regular',
  4: 'Buena',
  5: 'Excelente',
}

/**
 * RN-464 — Por qué no se puede calificar, o `null`. Se califica cuando la
 * administración la dio por resuelta o cerrada, una sola vez, de 1 a 5.
 */
export function motivoCalificacionInvalida(pqrs: Pqrs, puntaje: number, comentario?: string): string | null {
  if (pqrs.estado !== 'resuelta' && pqrs.estado !== 'cerrada') return 'Se califica cuando la administración la resuelve.'
  if (pqrs.calificacion) return 'Ya calificaste esta atención. ¡Gracias!'
  if (!Number.isInteger(puntaje) || puntaje < 1 || puntaje > 5) return 'Elige de 1 a 5 estrellas.'
  if ((comentario ?? '').length > 500) return 'Máximo 500 caracteres en el comentario.'
  return null
}

/**
 * RN-464 — **La satisfacción de la atención**: cuántas se calificaron, el
 * promedio y qué parte quedó satisfecha (4 o 5). Es lo que el administrador le
 * muestra al consejo.
 */
export function resumenCalificaciones(pqrs: Pqrs[]): { calificadas: number; promedio: number; satisfechos: number; porCalificar: number } {
  const calificadas = pqrs.filter((p) => p.calificacion)
  const total = calificadas.reduce((s, p) => s + (p.calificacion?.puntaje ?? 0), 0)
  return {
    calificadas: calificadas.length,
    promedio: calificadas.length ? Math.round((total / calificadas.length) * 10) / 10 : 0,
    satisfechos: calificadas.length
      ? Math.round((calificadas.filter((p) => (p.calificacion?.puntaje ?? 0) >= 4).length / calificadas.length) * 100)
      : 0,
    porCalificar: pqrs.filter((p) => (p.estado === 'resuelta' || p.estado === 'cerrada') && !p.calificacion).length,
  }
}

// ---------------------------------------------------------------------------
// Por dónde me avisan — RN-465 · CU-R-48
// ---------------------------------------------------------------------------

export const TEXTO_CANAL_AVISO: Record<CanalAviso, string> = {
  whatsapp: 'WhatsApp',
  sms: 'Mensaje de texto (SMS)',
  correo: 'Correo electrónico',
  app: 'Solo en la app',
}

export const TEXTO_TEMA_AVISO: Record<TemaAviso, { titulo: string; detalle: string }> = {
  pagos: { titulo: 'Pagos', detalle: 'El recordatorio antes de que venza la cuota y las gracias cuando pagas' },
  obras: { titulo: 'Obras del edificio', detalle: 'Cada avance de las obras y proyectos' },
  reservas: { titulo: 'Zonas comunes', detalle: 'El recordatorio de tu reserva y los cierres por mantenimiento' },
  asambleas: { titulo: 'Asambleas', detalle: 'Los recordatorios antes de la asamblea. La citación te llega siempre: es obligatoria' },
}

/**
 * RN-465 — **De qué tema es cada aviso.** Los que no tienen tema **no se pueden
 * apagar**: responden a algo que la persona pidió (un registro, una reserva, un
 * permiso, una pregunta) o le cuentan un cobro que se hizo a su nombre (el pago
 * programado). Esos le llegan siempre.
 */
export function temaDelAviso(motivo: MotivoMensaje): TemaAviso | null {
  switch (motivo) {
    case 'recordatorio_pago':
    case 'agradecimiento_pago':
      return 'pagos'
    case 'avance_proyecto':
      return 'obras'
    case 'recordatorio_reserva':
    case 'cierre_zona':
      return 'reservas'
    case 'recordatorio_asamblea':
      return 'asambleas'
    default:
      return null
  }
}

/**
 * RN-465 — **Por dónde sale un aviso y a qué dirección.** El canal que eligió la
 * persona (WhatsApp si no ha elegido). Si le falta el dato —correo sin correo,
 * WhatsApp o SMS sin celular— se usa el otro que sí tenga. Sin ninguno, `null`:
 * no hay a dónde mandarlo. «Solo en la app» queda en la app.
 */
export function canalDelAviso(persona: { email: string; telefono: string; preferenciasAvisos?: PreferenciasAvisos } | undefined): { canal: CanalAviso; destino: string } | null {
  if (!persona) return null
  const elegido = persona.preferenciasAvisos?.canal ?? 'whatsapp'
  const celular = persona.telefono?.trim()
  const correo = persona.email?.trim()
  if (elegido === 'app') return { canal: 'app', destino: 'En la app' }
  if (elegido === 'correo') {
    if (correo) return { canal: 'correo', destino: correo }
    return celular ? { canal: 'whatsapp', destino: celular } : null
  }
  if (celular) return { canal: elegido, destino: celular }
  return correo ? { canal: 'correo', destino: correo } : null
}

/** RN-465 — Si la persona quiere recibir este aviso. */
export function quiereElAviso(preferencias: PreferenciasAvisos | undefined, motivo: MotivoMensaje): boolean {
  const tema = temaDelAviso(motivo)
  return tema === null || preferencias?.temas?.[tema] !== false
}

// ---------------------------------------------------------------------------
// Objetos perdidos — RN-466 · CU-R-49
// ---------------------------------------------------------------------------

/** RN-466 — Días que un objeto espera a su dueño en portería antes de poder darse de baja. */
export const DIAS_OBJETO_EN_PORTERIA = 60

export type EstadoObjeto = 'en_porteria' | 'reclamado' | 'entregado' | 'dado_de_baja'

/** RN-466 — En qué va el objeto. */
export function estadoObjeto(objeto: ObjetoEncontrado): EstadoObjeto {
  if (objeto.entrega) return 'entregado'
  if (objeto.baja) return 'dado_de_baja'
  return objeto.reclamos.length > 0 ? 'reclamado' : 'en_porteria'
}

export const TEXTO_ESTADO_OBJETO: Record<EstadoObjeto, string> = {
  en_porteria: 'En portería',
  reclamado: 'Alguien dice que es suyo',
  entregado: 'Entregado a su dueño',
  dado_de_baja: 'Dado de baja',
}

/** RN-466 — Sigue esperando a su dueño: ni entregado ni dado de baja. */
export function objetoPendiente(objeto: ObjetoEncontrado): boolean {
  return !objeto.entrega && !objeto.baja
}

/** RN-466 — Por qué no se puede registrar el objeto, o `null`. */
export function motivoObjetoInvalido(objeto: { descripcion: string; lugar: string }): string | null {
  if (objeto.descripcion.trim().length < 4) return 'Describe el objeto: «llaves con llavero rojo», «chaqueta azul».'
  if (objeto.lugar.trim().length < 3) return 'Di dónde se encontró.'
  return null
}

/**
 * RN-466 — Por qué no se puede dar de baja, o `null`. Solo después del plazo, sin
 * reclamos pendientes, y con motivo (donado, desechado…).
 */
export function motivoBajaObjetoInvalida(objeto: ObjetoEncontrado, motivo: string, hoy: FechaISO): string | null {
  if (!objetoPendiente(objeto)) return 'Ese objeto ya se cerró.'
  if (objeto.reclamos.length > 0) return 'Alguien dijo que es suyo: primero hay que resolver ese reclamo.'
  const desde = sumarDias(fechaLocalDe(objeto.encontradoEn), DIAS_OBJETO_EN_PORTERIA)
  if (hoy < desde) return `Espera a su dueño hasta el ${formatearFecha(desde)}.`
  if (motivo.trim().length < 5) return 'Di qué se hizo con el objeto: donado, desechado…'
  return null
}

// ---------------------------------------------------------------------------
// Todas mis propiedades — RN-467 · CU-R-01 (A6)
// ---------------------------------------------------------------------------

/**
 * RN-467 — **Quién ve la plata de cada propiedad** en la vista de todas: el
 * propietario y el arrendatario. El familiar y el autorizado ven la unidad, no
 * lo que se debe (no es suyo ni les toca pagarlo).
 */
export function veLaCuentaDe(rol: Residencia['rol']): boolean {
  return rol === 'propietario' || rol === 'arrendatario'
}

// ---------------------------------------------------------------------------
// Acuerdos de pago — RN-468 · CU-A-39
// ---------------------------------------------------------------------------

/** RN-468 — Entre 2 y 24 cuotas mensuales: lo que el edificio fije dentro de ese rango. */
export const CUOTAS_ACUERDO = { minimo: 2, maximo: 24 }

/**
 * RN-468 — **El calendario de un acuerdo**: la deuda en `cuotas` mensuales
 * iguales desde la primera fecha; la última absorbe el redondeo, para que la
 * suma dé exacta.
 */
export function calendarioAcuerdo(deuda: number, cuotas: number, primera: FechaISO): Array<{ numero: number; fecha: FechaISO; valor: number }> {
  const base = Math.floor(deuda / cuotas)
  const [anio, mes, dia] = primera.split('-').map(Number)
  return Array.from({ length: cuotas }, (_, i) => {
    const fecha = new Date(anio, mes - 1 + i, Math.min(dia, 28))
    const iso = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`
    return { numero: i + 1, fecha: iso, valor: i === cuotas - 1 ? deuda - base * (cuotas - 1) : base }
  })
}

/** RN-468 — Por qué no se puede proponer este acuerdo, o `null`. */
export function motivoAcuerdoInvalido(
  propuesta: { cuotas: number; primera: FechaISO; deuda: number },
  config: { activo: boolean; cuotasMaximas: number } | undefined,
  hayOtro: boolean,
  hoy: FechaISO,
): string | null {
  if (!config?.activo) return 'En este edificio no se hacen acuerdos de pago desde la app. Habla con la administración.'
  if (propuesta.deuda <= 0) return 'No tienes cuotas vencidas: no hace falta un acuerdo.'
  if (hayOtro) return 'Ya tienes un acuerdo de pago en curso.'
  if (!Number.isInteger(propuesta.cuotas) || propuesta.cuotas < CUOTAS_ACUERDO.minimo || propuesta.cuotas > config.cuotasMaximas) {
    return `Elige entre ${CUOTAS_ACUERDO.minimo} y ${config.cuotasMaximas} cuotas.`
  }
  if (!propuesta.primera || propuesta.primera < hoy || propuesta.primera > sumarDias(hoy, 30)) {
    return 'La primera cuota va dentro de los próximos 30 días.'
  }
  return null
}

/** RN-468 — Por qué no se puede guardar la parametrización, o `null`. */
export function motivoConfigAcuerdosInvalida(cuotasMaximas: number): string | null {
  return Number.isInteger(cuotasMaximas) && cuotasMaximas >= CUOTAS_ACUERDO.minimo && cuotasMaximas <= CUOTAS_ACUERDO.maximo
    ? null
    : `El máximo de cuotas va de ${CUOTAS_ACUERDO.minimo} a ${CUOTAS_ACUERDO.maximo}.`
}

/**
 * RN-468 — **Cómo va el acuerdo**: lo que debía haberse pagado hasta hoy según
 * el calendario, lo que se ha pagado desde que se aprobó, y si va al día o se
 * cumplió. Se dice en positivo: «vas al día», «te falta ponerte al día con $X».
 */
export function avanceAcuerdo(acuerdo: AcuerdoPago, pagos: Pago[], hoy: FechaISO): { debido: number; pagado: number; alDia: boolean; cumplido: boolean } {
  const desde = acuerdo.decision?.en ?? acuerdo.creadoEn
  const pagado = pagos
    .filter((p) => p.unidadId === acuerdo.unidadId && p.estado === 'aplicado' && p.fecha >= desde)
    .reduce((s, p) => s + p.valor, 0)
  const debido = acuerdo.cuotas.filter((c) => c.fecha <= hoy).reduce((s, c) => s + c.valor, 0)
  return { debido, pagado, alDia: pagado >= debido, cumplido: pagado >= acuerdo.deudaAcordada }
}

/** RN-468 — Un acuerdo en curso: propuesto o aprobado. */
export function acuerdoEnCurso(acuerdo: AcuerdoPago): boolean {
  return acuerdo.estado === 'propuesto' || acuerdo.estado === 'aprobado'
}

/**
 * RN-469 — **Lo que decide sobre la unidad lo hacen el propietario y el
 * arrendatario**: responder encuestas, pedir permisos de obra, programar el
 * pago, proponer acuerdos, pedir el certificado de pagos, preguntar sobre las
 * obras. Al familiar y al autorizado **no se les muestra** (Mary, 2026-11-20:
 * «lo que no aplique al perfil no se debe visualizar»).
 */
export function decideEnLaUnidad(rol: Residencia['rol'] | undefined): boolean {
  return rol === 'propietario' || rol === 'arrendatario'
}

// ---------------------------------------------------------------------------
// Parqueaderos de visitantes — RN-470 · CU-R-05 (Mary, 2026-11-23)
// ---------------------------------------------------------------------------

/** RN-470 — En un parqueadero de visitantes la placa es obligatoria y válida. */
export function motivoParqueaderoInvalido(zona: { parqueaderoVisitantes?: boolean }, placa?: string): string | null {
  if (!zona.parqueaderoVisitantes) return null
  if (!placa?.trim()) return 'Escribe la placa del carro de tu visitante: portería la necesita.'
  // Carro o moto: vale cualquiera de los dos formatos.
  if (!motivoPlacaInvalida('carro', placa) || !motivoPlacaInvalida('moto', placa)) return null
  return 'La placa son tres letras y tres números (carro) o tres letras, dos números y una letra (moto).'
}

// ---------------------------------------------------------------------------
// PQRS por vencer — RN-471 · CU-S-05 (Mary, 2026-11-23)
// ---------------------------------------------------------------------------

/** RN-471 — Con cuántos días de anticipación se avisa que una PQRS va a vencer. */
export const DIAS_AVISO_PQRS = 3

/**
 * RN-471 — **Una PQRS por vencer**: abierta, todavía dentro del plazo (RN-13) y
 * con `DIAS_AVISO_PQRS` días o menos. Se avisa **antes**, no cuando ya venció.
 */
export function pqrsPorVencer(pqrs: Pqrs, hoy: FechaISO = hoyISO()): boolean {
  if (!pqrsAbierta(pqrs)) return false
  const dias = diasRestantesSla(pqrs, hoy)
  return dias >= 0 && dias <= DIAS_AVISO_PQRS
}

// ---------------------------------------------------------------------------
// Elecciones en la asamblea — RN-472 · CU-A-12, CU-R-21 (Mary, 2026-11-23)
// ---------------------------------------------------------------------------

/** RN-472 — Cada cargo, quién puede aspirar y de dónde sale la regla. */
export const CARGOS_ELECCION: Record<
  CargoEleccion,
  { nombre: string; quienes: string; fuente: string }
> = {
  consejo: {
    nombre: 'Consejo de administración',
    quienes: 'Se postulan los propietarios del edificio.',
    fuente: 'Ley 675 de 2001, art. 53',
  },
  comite_convivencia: {
    nombre: 'Comité de convivencia',
    quienes: 'Se postulan propietarios y arrendatarios.',
    fuente: 'Ley 675 de 2001, art. 58',
  },
  revisor_fiscal: {
    nombre: 'Revisor fiscal',
    quienes: 'Contador público con matrícula vigente que no viva ni tenga bienes en el edificio. Lo registra la administración.',
    fuente: 'Ley 675 de 2001, art. 56',
  },
}

/** RN-472 — Las postulaciones que siguen en pie para un punto. */
export function postulacionesVigentes(postulaciones: Postulacion[] | undefined, puntoId: string): Postulacion[] {
  return (postulaciones ?? []).filter((p) => p.puntoId === puntoId && !p.retiro)
}

/**
 * RN-472 — Si se puede recibir una postulación.
 *
 * - El punto es una elección y la asamblea no ha terminado.
 * - **Mientras no se prepare la votación**: después, las opciones ya están fijas.
 * - Consejo: propietario (art. 53). Comité: propietario o arrendatario (art. 58).
 * - Revisor fiscal: solo lo registra la administración, con matrícula (art. 56).
 * - Una persona, una postulación vigente por punto.
 */
export function motivoPostulacionInvalida(p: {
  asamblea: Pick<Asamblea, 'estado'>
  punto?: Pick<PuntoOrdenDelDia, 'eleccion'>
  hayVotacion: boolean
  esAdministracion: boolean
  rol?: RolResidencia
  yaPostulado: boolean
  nombre: string
  presentacion: string
  matricula?: string
}): string | null {
  if (!p.punto?.eleccion) return 'Ese punto no es una elección.'
  if (p.asamblea.estado === 'cerrada' || p.asamblea.estado === 'cancelada') return 'La asamblea ya terminó.'
  if (p.hayVotacion) return 'La votación de ese punto ya está preparada: las postulaciones se cerraron.'
  const cargo = p.punto.eleccion
  if (!p.esAdministracion) {
    if (cargo === 'revisor_fiscal') return 'Al revisor fiscal lo registra la administración: es un contador que no vive en el edificio.'
    if (cargo === 'consejo' && p.rol !== 'propietario') return 'Al consejo de administración se postulan los propietarios (Ley 675, art. 53).'
    if (cargo === 'comite_convivencia' && p.rol !== 'propietario' && p.rol !== 'arrendatario') {
      return 'Al comité de convivencia se postulan propietarios y arrendatarios.'
    }
    if (p.yaPostulado) return 'Ya tienes una postulación a este cargo.'
  }
  if (!p.nombre.trim()) return 'Escribe el nombre del candidato.'
  if (p.presentacion.trim().length < 10) return 'Cuéntales a los propietarios en una o dos frases por qué votar por esta postulación.'
  if (cargo === 'revisor_fiscal' && !(p.matricula ?? '').trim()) return 'Escribe la matrícula profesional del contador (art. 56).'
  return null
}

/**
 * RN-477 — Cargar a mano a quien ya está en un cargo (Mary, 2026-11-27): al empezar el contrato con
 * una copropiedad, el consejo, el comité y el revisor fiscal ya fueron elegidos antes de IDIKY. Pide lo
 * mismo que la elección: al consejo, un propietario (art. 53); al comité, propietario o arrendatario
 * (art. 58); al revisor fiscal, su matrícula (art. 56). Y que no esté ya en ese cargo.
 */
export function motivoCargoManualInvalido(p: {
  cargo: CargoEleccion
  nombre: string
  rol?: RolResidencia
  matricula?: string
  desde: string
  hoy: string
  yaEnElCargo: boolean
}): string | null {
  if (!p.nombre.trim()) return 'Escribe o elige a la persona.'
  if (p.cargo === 'consejo' && p.rol !== 'propietario') return 'Al consejo de administración van los propietarios (Ley 675, art. 53).'
  if (p.cargo === 'comite_convivencia' && p.rol !== 'propietario' && p.rol !== 'arrendatario') {
    return 'Al comité de convivencia van propietarios y arrendatarios.'
  }
  if (p.cargo === 'revisor_fiscal' && !(p.matricula ?? '').trim()) return 'Escribe la matrícula profesional del contador (art. 56).'
  if (!p.desde || p.desde > p.hoy) return 'Escribe desde cuándo está en el cargo: una fecha de hoy o de antes.'
  if (p.yaEnElCargo) return 'Esa persona ya está en ese cargo.'
  return null
}

/** RN-472 — Las opciones de la votación de una elección: cada postulación y el voto en blanco. */
export function opcionesDeEleccion(postulaciones: Postulacion[]): string[] {
  return [...postulaciones.map((p) => p.nombre), 'Voto en blanco']
}

// ---------------------------------------------------------------------------
// Antes de la asamblea — RN-473 · CU-A-12, CU-R-20 (Mary, 2026-11-23)
// ---------------------------------------------------------------------------

/**
 * RN-473 — Las preguntas antes de la asamblea se reciben **mientras está
 * convocada**: una vez instalada, se pregunta en la reunión. Las hace el
 * propietario (la asamblea es de propietarios, RN-30).
 */
export function motivoPreguntaAsambleaInvalida(
  asamblea: Pick<Asamblea, 'estado'>,
  rol: RolResidencia | undefined,
  texto: string,
): string | null {
  if (asamblea.estado !== 'convocada') return 'La asamblea ya empezó: haz tu pregunta en la reunión.'
  if (rol !== 'propietario') return 'Las preguntas antes de la asamblea las hacen los propietarios.'
  return motivoPreguntaInvalida(texto)
}

/** RN-473 — Las que la administración todavía no responde. */
export function preguntasAsambleaSinResponder(asamblea: Pick<Asamblea, 'estado' | 'preguntas'>): PreguntaAsamblea[] {
  if (asamblea.estado === 'cerrada' || asamblea.estado === 'cancelada') return []
  return (asamblea.preguntas ?? []).filter((p) => !p.respuesta)
}

/** RN-473 — El mensaje a quien preguntó, cuando le responden. */
export function textoRespuestaAsamblea(asamblea: Pick<Asamblea, 'titulo'>, copropiedad: string): string {
  return `${copropiedad}: la administración respondió tu pregunta para la «${asamblea.titulo}». Gracias por preguntar. Míralo en Idiky.`
}

// ---------------------------------------------------------------------------
// Entrada con QR a la asamblea presencial — RN-474 · CU-A-17, CU-R-21 (Mary, 2026-11-23)
// ---------------------------------------------------------------------------

const PREFIJO_ASISTENCIA = 'IDIKY|ASIS'

/**
 * RN-474 — El código que el propietario (o su apoderado) muestra en la entrada.
 * Lleva la asamblea, la unidad y la persona: **no da el voto**, solo dice quién
 * llega; el que vale lo verifica la administración al leerlo.
 */
export function codigoAsistencia(p: { asambleaId: string; unidadId: string; personaId: string }): string {
  return `${PREFIJO_ASISTENCIA}|${p.asambleaId}|${p.unidadId}|${p.personaId}`
}

/** RN-474 — Lee el código; si no es de asistencia, `null`. */
export function leerCodigoAsistencia(texto: string): { asambleaId: string; unidadId: string; personaId: string } | null {
  const partes = texto.trim().split('|')
  if (partes.length !== 5 || `${partes[0]}|${partes[1]}` !== PREFIJO_ASISTENCIA) return null
  const [, , asambleaId, unidadId, personaId] = partes
  if (!asambleaId || !unidadId || !personaId) return null
  return { asambleaId, unidadId, personaId }
}

// ---------------------------------------------------------------------------
// Calendario legal de la asamblea ordinaria — RN-475 · CU-A-12 (Mary, 2026-11-23)
// ---------------------------------------------------------------------------

export type EstadoPasoCalendario = 'hecho' | 'pendiente' | 'vencido' | 'informativo'

export interface PasoCalendarioOrdinaria {
  id: 'cierre' | 'documentos' | 'citacion' | 'reunion' | 'derecho_propio' | 'acta' | 'impugnacion'
  fecha: FechaISO
  titulo: string
  detalle: string
  fuente: string
  estado: EstadoPasoCalendario
}

function sumarMeses(fecha: FechaISO, meses: number): FechaISO {
  const d = new Date(`${fecha}T12:00:00`)
  d.setMonth(d.getMonth() + meses)
  return fechaLocalDe(d.toISOString())
}

/**
 * RN-475 — **El calendario de la asamblea ordinaria** y en qué va cada paso.
 *
 * La ordinaria se reúne dentro de los **tres meses siguientes** al cierre del
 * período presupuestal —con el año calendario, hasta el 31 de marzo— y se cita
 * con **15 días calendario** de antelación (Ley 675, art. 39). Si nadie la
 * convoca, se reúne **por derecho propio** el primer día hábil del cuarto mes,
 * a las 8:00 p. m. (art. 41). El acta queda a disposición en **20 días
 * hábiles** (art. 47) y las decisiones se impugnan dentro de **dos meses**
 * (art. 49). Se muestra la ordinaria que viene: pasado el 31 de marzo, la del
 * año siguiente. **Para el abogado:** el período presupuestal que no sea el año
 * calendario.
 */
export function calendarioOrdinaria(p: {
  hoy: FechaISO
  asambleas: Array<Pick<Asamblea, 'id' | 'tipo' | 'fechaHora' | 'estado'>>
  actas: Acta[]
  documentosEdificio: Array<{ asambleaId?: string; retiro?: unknown }>
}): { anio: number; asambleaId?: string; pasos: PasoCalendarioOrdinaria[] } {
  const anioHoy = Number(p.hoy.slice(0, 4))
  const anio = p.hoy <= `${anioHoy}-03-31` ? anioHoy : anioHoy + 1
  const limite = `${anio}-03-31`
  const ordinaria = p.asambleas.find(
    (a) => a.tipo === 'ordinaria' && a.estado !== 'cancelada' && a.fechaHora.slice(0, 10) >= `${anio}-01-01` && a.fechaHora.slice(0, 10) <= limite,
  )
  const fechaReunion = ordinaria?.fechaHora.slice(0, 10)
  const ultimaCitacion = sumarDias(limite, -15)
  const conDocumentos = !!ordinaria && p.documentosEdificio.some((d) => d.asambleaId === ordinaria.id && !d.retiro)
  const acta = ordinaria ? actaDeAsamblea(p.actas, ordinaria.id) : undefined
  const reunida = ordinaria?.estado === 'cerrada' || ordinaria?.estado === 'instalada'
  const estado = (hecho: boolean, fecha: FechaISO): EstadoPasoCalendario => (hecho ? 'hecho' : p.hoy > fecha ? 'vencido' : 'pendiente')
  // Primer día hábil de abril: el 1 si es hábil; si no, el siguiente hábil.
  const marzo31 = `${anio}-03-31`
  const derechoPropio = sumarDiasHabiles(marzo31, 1)
  const baseActa = fechaReunion ?? limite

  return {
    anio,
    asambleaId: ordinaria?.id,
    pasos: [
      {
        id: 'cierre',
        fecha: `${anio - 1}-12-31`,
        titulo: 'Cierra el período presupuestal',
        detalle: 'Desde aquí corren los tres meses para reunir la asamblea ordinaria.',
        fuente: 'Ley 675 de 2001, art. 39',
        estado: p.hoy > `${anio - 1}-12-31` ? 'hecho' : 'pendiente',
      },
      {
        id: 'documentos',
        fecha: ultimaCitacion,
        titulo: 'Estados financieros y presupuesto, para los propietarios',
        detalle: 'Publícalos en la asamblea, con la citación: los propietarios llegan habiéndolos leído.',
        fuente: 'Ley 675 de 2001, art. 38 (la asamblea los aprueba)',
        estado: estado(conDocumentos, ultimaCitacion),
      },
      {
        id: 'citacion',
        fecha: ultimaCitacion,
        titulo: 'Último día para citar',
        detalle: 'La ordinaria se cita con al menos 15 días calendario de antelación.',
        fuente: 'Ley 675 de 2001, art. 39',
        estado: estado(!!ordinaria, ultimaCitacion),
      },
      {
        id: 'reunion',
        fecha: fechaReunion ?? limite,
        titulo: fechaReunion ? 'La asamblea ordinaria' : 'Último día para reunirse',
        detalle: 'Dentro de los tres meses siguientes al cierre del período presupuestal.',
        fuente: 'Ley 675 de 2001, art. 39',
        estado: estado(reunida, limite),
      },
      {
        id: 'derecho_propio',
        fecha: derechoPropio,
        titulo: 'Si nadie la convoca: reunión por derecho propio',
        detalle: 'A las 8:00 p. m., en el edificio, sin citación. Mejor no llegar a esto.',
        fuente: 'Ley 675 de 2001, art. 41',
        estado: ordinaria ? 'hecho' : 'informativo',
      },
      {
        id: 'acta',
        fecha: sumarDiasHabiles(baseActa, 20),
        titulo: 'El acta, a disposición de los propietarios',
        detalle: 'Veinte días hábiles después de la reunión.',
        fuente: 'Ley 675 de 2001, art. 47',
        estado: estado(!!acta && actaCongelada(acta), sumarDiasHabiles(baseActa, 20)),
      },
      {
        id: 'impugnacion',
        fecha: sumarMeses(baseActa, 2),
        titulo: 'Vence el plazo para impugnar las decisiones',
        detalle: 'Dos meses después de la reunión. Hasta entonces, guarda los soportes.',
        fuente: 'Ley 675 de 2001, art. 49',
        estado: 'informativo',
      },
    ],
  }
}

// ---------------------------------------------------------------------------
// Recordatorios de la asamblea — RN-476 · CU-A-12, CU-R-20 (Mary, 2026-11-26)
// ---------------------------------------------------------------------------

/** RN-476 — Lo que trae el edificio si el administrador no lo cambia. */
export const RECORDATORIOS_ASAMBLEA_POR_DEFECTO = { activo: true, dias: [8, 1, 0] }

/** RN-476 — Los días entre los que el administrador escoge. */
export const DIAS_RECORDATORIO_ASAMBLEA = [15, 8, 3, 1, 0]

export function recordatoriosAsambleaDe(copropiedad?: { recordatoriosAsamblea?: { activo: boolean; dias: number[] } }): {
  activo: boolean
  dias: number[]
} {
  return copropiedad?.recordatoriosAsamblea ?? RECORDATORIOS_ASAMBLEA_POR_DEFECTO
}

/** RN-476 — Encendidos, con al menos un día y solo de los que se ofrecen. */
export function motivoRecordatoriosAsambleaInvalidos(activo: boolean, dias: number[]): string | null {
  if (!activo) return null
  if (dias.length === 0) return 'Escoge al menos un día para el recordatorio.'
  if (dias.some((d) => !DIAS_RECORDATORIO_ASAMBLEA.includes(d))) return 'Ese día no está entre los que se ofrecen.'
  return null
}

/**
 * RN-476 — **Qué recordatorio toca hoy.** Solo con la asamblea convocada. Si hay
 * varios días pendientes (por ejemplo, se citó tarde), sale **uno solo**, el más
 * cercano a la reunión, y los demás se dan por pasados: nadie recibe tres
 * mensajes el mismo día. Devuelve el día que se envía y todos los que se marcan.
 */
export function recordatorioAsambleaQueToca(
  asamblea: Pick<Asamblea, 'estado' | 'fechaHora' | 'recordatorios'>,
  config: { activo: boolean; dias: number[] },
  hoy: FechaISO = hoyISO(),
): { dias: number; marcar: number[] } | null {
  if (!config.activo || asamblea.estado !== 'convocada') return null
  const faltan = diasEntre(hoy, fechaLocalDe(asamblea.fechaHora))
  if (faltan < 0) return null
  const enviados = new Set((asamblea.recordatorios ?? []).map((r) => r.dias))
  const vencidos = config.dias.filter((d) => d >= faltan && !enviados.has(d)).sort((a, b) => a - b)
  if (vencidos.length === 0) return null
  return { dias: vencidos[0], marcar: vencidos }
}

/**
 * RN-476 — El recordatorio, en tono de invitación (no de cobro ni de regaño): la
 * fecha, dónde, y —si todavía no ha dado poder— que puede darlo desde la app.
 * El día de la reunión, en la presencial, le recuerda su código para entrar.
 */
export function textoRecordatorioAsamblea(p: {
  copropiedad: string
  nombre: string
  asamblea: Pick<Asamblea, 'titulo' | 'fechaHora' | 'modalidad' | 'lugar'>
  dias: number | 'manual'
  dioPoder: boolean
}): string {
  const cuando =
    p.dias === 0 ? 'es hoy' : p.dias === 1 ? 'es mañana' : p.dias === 'manual' ? 'se acerca' : `es en ${p.dias} días`
  const donde =
    p.asamblea.modalidad === 'virtual'
      ? 'El enlace para conectarte está en la app.'
      : p.asamblea.lugar
        ? `Es en ${p.asamblea.lugar}.`
        : ''
  const codigo =
    p.asamblea.modalidad !== 'virtual' && (p.dias === 0 || p.dias === 1)
      ? ' Lleva tu celular: en la app está tu código para entrar.'
      : ''
  const poder = !p.dioPoder && p.dias !== 0 ? ' Si no puedes ir, puedes dar tu poder desde la app en un minuto.' : ''
  return (
    `${p.copropiedad}: hola, ${p.nombre}. La ${p.asamblea.titulo.toLowerCase()} ${cuando} ` +
    `(${formatearFechaHora(p.asamblea.fechaHora)}). ${donde}${codigo}${poder} Tu voz cuenta.`
  ).replace(/\s+/g, ' ').trim()
}

// ---------------------------------------------------------------------------
// Los elegidos y los cargos del edificio — RN-477 · CU-A-18, CU-A-20 (Mary, 2026-11-26)
// ---------------------------------------------------------------------------

/** RN-477 — Puestos si el administrador no los cambia: consejo y comité, 3 (arts. 53 y 58); revisor fiscal, 1. */
export const PUESTOS_POR_DEFECTO: Record<CargoEleccion, number> = { consejo: 3, comite_convivencia: 3, revisor_fiscal: 1 }

export function puestosDe(punto: Pick<PuntoOrdenDelDia, 'eleccion' | 'puestos'>): number {
  if (!punto.eleccion) return 0
  if (punto.eleccion === 'revisor_fiscal') return 1
  return punto.puestos ?? PUESTOS_POR_DEFECTO[punto.eleccion]
}

/** RN-477 — Consejo y comité: un número impar de tres o más (arts. 53 y 58). El revisor fiscal es uno. */
export function motivoPuestosInvalidos(cargo: CargoEleccion, puestos: number): string | null {
  if (cargo === 'revisor_fiscal') return puestos === 1 ? null : 'El revisor fiscal es una persona.'
  if (!Number.isInteger(puestos) || puestos < 3 || puestos % 2 === 0) return 'Son tres o más puestos, en número impar (Ley 675, arts. 53 y 58).'
  return null
}

export interface Elegido {
  nombre: string
  personaId?: string
  unidadId?: string
  matricula?: string
  /** La opción de la tarjeta por la que salió (el candidato o la plancha). */
  opcion: string
  /** Coeficiente o unidades, según la base de la votación. */
  valor: number
}

/**
 * RN-477 — **Quiénes quedan elegidos.** Las opciones se ordenan de más a menos
 * votos (coeficiente o unidades, según la base de RN-211) y llenan los puestos;
 * el voto en blanco no elige a nadie. Una **plancha** que sale pone a sus
 * integrantes en su orden. Si en el último puesto hay **empate**, ese puesto no
 * se asigna: se define como diga el reglamento. **Para el abogado:** el cociente
 * electoral, si el reglamento lo pide.
 */
export function elegidosDeEleccion(p: {
  conteo: ConteoVotacion
  base: BaseDeVoto
  puestos: number
  postulaciones: Postulacion[]
}): { elegidos: Elegido[]; empate: boolean; vacantes: number } {
  const valor = (o: ConteoOpcion) => (p.base === 'unidad' ? o.unidades : o.coeficiente)
  const opciones = p.conteo.porOpcion
    .filter((o) => o.texto !== 'Voto en blanco' && valor(o) > 0)
    .sort((a, b) => valor(b) - valor(a))
  const elegidos: Elegido[] = []
  let empate = false
  let i = 0
  while (i < opciones.length && elegidos.length < p.puestos) {
    // Las que empatan con esta entran juntas o no entran.
    const grupo = opciones.filter((o) => valor(o) === valor(opciones[i]))
    const personas = grupo.flatMap((o) => {
      const postulacion = p.postulaciones.find((x) => x.nombre === o.texto)
      const nombres = postulacion?.integrantes ?? [o.texto]
      return nombres.map((nombre, j) => ({
        nombre,
        // El candidato de la plancha es el primero; los demás son nombres.
        ...(j === 0 && postulacion?.personaId ? { personaId: postulacion.personaId, unidadId: postulacion.unidadId } : {}),
        ...(j === 0 && postulacion?.matricula ? { matricula: postulacion.matricula } : {}),
        opcion: o.texto,
        valor: valor(o),
      }))
    })
    if (grupo.length > 1 && elegidos.length + personas.length > p.puestos) {
      empate = true
      break
    }
    elegidos.push(...personas.slice(0, p.puestos - elegidos.length))
    i += grupo.length
  }
  return { elegidos, empate, vacantes: p.puestos - elegidos.length }
}

/** RN-477 — Un cargo vigente: no ha terminado ni fue rechazado. */
export function cargoVigente(cargo: CargoElegido): boolean {
  return !cargo.fin && !cargo.declinacion
}

/** RN-477 — Los cargos vigentes de un edificio, por cargo. */
export function cargosVigentesDe(cargos: CargoElegido[] | undefined, copropiedadId: string): CargoElegido[] {
  return (cargos ?? []).filter((c) => c.copropiedadId === copropiedadId && cargoVigente(c))
}

/** RN-477 — El mensaje al elegido. */
export function textoEleccionCargo(p: { copropiedad: string; nombre: string; cargo: CargoEleccion }): string {
  return `${p.copropiedad}: ${p.nombre}, la asamblea te eligió para ${CARGOS_ELECCION[p.cargo].nombre.toLowerCase()}. Gracias por ofrecerte. Entra a Idiky para aceptar el cargo.`
}

// ---------------------------------------------------------------------------
// Votar en la asamblea — RN-479 · CU-R-21, CU-A-18 (Mary, 2026-11-27)
// ---------------------------------------------------------------------------

/**
 * RN-479 — **Solo vota la unidad que está en la asamblea**: la que registró su llegada (presencial,
 * con su código, o virtual) o está representada por quien llegó con poder. Así se vota desde el
 * celular en el salón sin que nadie vote desde la casa en una reunión presencial (Ley 675, art. 45:
 * deciden los presentes y representados).
 */
export function motivoNoVotaSinAsistencia(asistencias: Asistencia[], asambleaId: string, unidadId: string): string | null {
  if (asistenciaDeUnidad(asistencias, asambleaId, unidadId)) return null
  return 'Primero registra tu llegada a la asamblea: votan las unidades presentes o representadas.'
}

/** RN-479 — Las unidades que están en la asamblea y todavía no votan este punto. */
export function presentesSinVotar(asistencias: Asistencia[], asambleaId: string, votos: Voto[], votacionId: string): Asistencia[] {
  return asistencias.filter((a) => a.asambleaId === asambleaId && !yaVoto(votos, votacionId, a.unidadId))
}

// ---------------------------------------------------------------------------
// El plazo de los poderes — RN-309 (Daniel, 2026-11-03; confirmada por Mary, 2026-11-27)
// ---------------------------------------------------------------------------

/** RN-309 — Sin dato, los poderes se reciben hasta que se verifica el quórum. */
export const PLAZO_PODERES_POR_DEFECTO: PlazoPoderes = { tipo: 'hasta_quorum' }

/** RN-309 — El plazo en palabras, para quien da el poder y para la consola. */
export function textoPlazoPoderes(plazo: PlazoPoderes = PLAZO_PODERES_POR_DEFECTO): string {
  if (plazo.tipo === 'dia_anterior') return 'hasta el día anterior a la asamblea'
  if (plazo.tipo === 'dias_antes') return `hasta ${plazo.dias} ${plazo.dias === 1 ? 'día' : 'días'} antes de la asamblea`
  return 'hasta que se verifica el quórum, al instalar la asamblea'
}

/** RN-309 — Días antes: de 1 a 15 (más que eso es más que la antelación de la citación). */
export function motivoPlazoPoderesInvalido(plazo: PlazoPoderes): string | null {
  if (plazo.tipo !== 'dias_antes') return null
  if (!Number.isInteger(plazo.dias) || plazo.dias < 1 || plazo.dias > 15) return 'Escoge entre 1 y 15 días antes de la asamblea.'
  return null
}

/**
 * RN-309 — **Si todavía se puede dar o revocar un poder.** Nunca con la asamblea instalada (es la
 * ventana de la reunión): el poder que no se revocó antes queda para esa reunión. Antes de eso,
 * según el plazo del edificio.
 */
export function motivoFueraDePlazoPoder(
  asamblea: Pick<Asamblea, 'estado' | 'fechaHora'>,
  plazo: PlazoPoderes = PLAZO_PODERES_POR_DEFECTO,
  hoy: FechaISO = hoyISO(),
): string | null {
  const cerrado = `El plazo de los poderes para esta asamblea ya se cerró (${textoPlazoPoderes(plazo)}).`
  if (asamblea.estado !== 'convocada') return cerrado
  const dia = fechaLocalDe(asamblea.fechaHora)
  if (plazo.tipo === 'dia_anterior' && hoy >= dia) return cerrado
  if (plazo.tipo === 'dias_antes' && hoy > sumarDias(dia, -plazo.dias)) return cerrado
  return null
}

// ---------------------------------------------------------------------------
// Dar poder con un toque — RN-480 · CU-R-23, CU-A-21 (Mary, 2026-11-27)
// ---------------------------------------------------------------------------

/**
 * RN-480 — A quién se le ofrece dar el poder con un toque: **a quien se lo dio la vez pasada** y a
 * los adultos que viven en la unidad (familiar o acompañante, arrendatario), sin repetir y sin quien
 * lo otorga. La ley deja que el apoderado sea cualquier persona (RN-30); esto solo ahorra escribir.
 */
export function candidatosApoderado(p: {
  poderes: Poder[]
  residencias: Array<Pick<Residencia, 'personaId' | 'unidadId' | 'rol'> & { cierre?: unknown }>
  unidadId: string
  otorgadoPor: string
}): Array<{ personaId: string; motivo: 'la_vez_pasada' | 'vive_aqui' }> {
  const salida: Array<{ personaId: string; motivo: 'la_vez_pasada' | 'vive_aqui' }> = []
  const ultimo = [...p.poderes]
    .filter((x) => x.unidadId === p.unidadId && x.otorgadoPor === p.otorgadoPor && !x.permanente)
    .sort((a, b) => (b.registradoEn ?? '').localeCompare(a.registradoEn ?? ''))[0]
  if (ultimo && ultimo.apoderadoId !== p.otorgadoPor) salida.push({ personaId: ultimo.apoderadoId, motivo: 'la_vez_pasada' })
  for (const r of p.residencias) {
    if (r.unidadId !== p.unidadId || r.cierre || r.personaId === p.otorgadoPor) continue
    if (r.rol !== 'familiar' && r.rol !== 'arrendatario') continue
    if (!salida.some((s) => s.personaId === r.personaId)) salida.push({ personaId: r.personaId, motivo: 'vive_aqui' })
  }
  return salida.slice(0, 3)
}

/**
 * RN-480 — **Lo que ya está asegurado antes de la reunión**: las unidades que dieron poder (en curso,
 * no revocado). Con eso la administración sabe si el quórum está cerca o si hay que insistir.
 */
export function coeficienteConPoder(poderes: Poder[], asambleaId: string, unidades: Array<Pick<Unidad, 'id' | 'coeficiente'>>): { unidades: number; coeficiente: number } {
  const ids = new Set(poderes.filter((x) => x.asambleaId === asambleaId && poderEnCurso(x)).map((x) => x.unidadId))
  const coeficiente = unidades.filter((u) => ids.has(u.id)).reduce((s, u) => s + u.coeficiente, 0)
  return { unidades: ids.size, coeficiente: Number(coeficiente.toFixed(4)) }
}

// ---------------------------------------------------------------------------
// Las novedades del personal — RN-481 · CU-P-02 (Mary, 2026-11-27)
// ---------------------------------------------------------------------------

/** RN-481 — El área de cada cargo que registra novedades. */
export const AREA_DEL_CARGO: Partial<Record<string, AreaNovedad>> = {
  aseo: 'aseo',
  mantenimiento: 'mantenimiento',
  piscinero: 'piscina',
}

export const TEXTO_AREA_NOVEDAD: Record<AreaNovedad, string> = {
  aseo: 'Aseo',
  mantenimiento: 'Mantenimiento',
  piscina: 'Piscina',
}

/**
 * RN-481 — Lo que pide una novedad del personal: qué pasó (al menos una frase) y dónde. Solo
 * Mantenimiento la une a una PQRS, y la PQRS tiene que estar abierta.
 */
export function motivoNovedadInvalida(p: { area?: AreaNovedad; texto: string; lugar: string; pqrs?: Pick<Pqrs, 'estado'> | null; conPqrs: boolean }): string | null {
  if (!p.area) return 'Las novedades del personal las registran Aseo, Mantenimiento y el Piscinero.'
  if (p.texto.trim().length < 10) return 'Cuenta en una frase qué pasó o qué hiciste.'
  if (p.lugar.trim().length < 3) return 'Escribe dónde fue: torre, piso o zona.'
  if (p.conPqrs) {
    if (p.area !== 'mantenimiento') return 'Las PQRS de daños las atiende Mantenimiento.'
    if (!p.pqrs) return 'Esa PQRS no existe.'
    if (!pqrsAbierta(p.pqrs as Pqrs)) return 'Esa PQRS ya está resuelta o cerrada.'
  }
  return null
}

// ---------------------------------------------------------------------------
// El visitante con su app, su pase y su franja — RN-367, RN-371, RN-392 (BLOKY; adoptadas por Mary,
// 2026-11-27)
// ---------------------------------------------------------------------------

/** RN-392 — La franja va completa o no va, y la salida es después de la llegada. */
export function motivoFranjaInvalida(desde?: string, hasta?: string): string | null {
  if (!desde && !hasta) return null
  if (!desde || !hasta) return 'La franja de horas va completa: desde y hasta.'
  if (hasta <= desde) return 'La hora de salida es después de la de llegada.'
  return null
}

/**
 * RN-483 — El país del celular (Mary, 2026-11-27: decisión 14 de roles-de-alice.md). El propietario
 * que vive afuera o el visitante extranjero registran su número con el indicativo de su país; por
 * defecto, Colombia. Colombia pide 10 cifras que empiezan por 3; los demás, entre 6 y 12 cifras.
 */
export const PAISES_CELULAR: Array<{ codigo: string; nombre: string; indicativo: string }> = [
  { codigo: 'CO', nombre: 'Colombia', indicativo: '+57' },
  { codigo: 'US', nombre: 'Estados Unidos', indicativo: '+1' },
  { codigo: 'CA', nombre: 'Canadá', indicativo: '+1' },
  { codigo: 'ES', nombre: 'España', indicativo: '+34' },
  { codigo: 'MX', nombre: 'México', indicativo: '+52' },
  { codigo: 'PA', nombre: 'Panamá', indicativo: '+507' },
  { codigo: 'VE', nombre: 'Venezuela', indicativo: '+58' },
  { codigo: 'EC', nombre: 'Ecuador', indicativo: '+593' },
  { codigo: 'PE', nombre: 'Perú', indicativo: '+51' },
  { codigo: 'CL', nombre: 'Chile', indicativo: '+56' },
  { codigo: 'AR', nombre: 'Argentina', indicativo: '+54' },
  { codigo: 'BR', nombre: 'Brasil', indicativo: '+55' },
]

/** RN-483 — Si el celular no sirve para ese país. Vacío no se revisa aquí (lo revisa `faltaContacto`). */
export function motivoCelularInvalido(pais: string, numero: string): string | null {
  const cifras = numero.replace(/[\s.-]/g, '')
  if (!cifras) return null
  if (!/^\d+$/.test(cifras)) return 'El celular lleva solo números, sin el indicativo del país.'
  if (pais === 'CO') return /^3\d{9}$/.test(cifras) ? null : 'El celular de Colombia tiene 10 números y empieza por 3.'
  return cifras.length >= 6 && cifras.length <= 12 ? null : 'Revisa el celular: tiene entre 6 y 12 números.'
}

/** RN-483 — El celular como se guarda: con el indicativo del país adelante («+57 3001234567»). */
export function celularConPais(pais: string, numero: string): string {
  const cifras = numero.replace(/[\s.-]/g, '')
  if (!cifras) return ''
  const indicativo = PAISES_CELULAR.find((p) => p.codigo === pais)?.indicativo ?? '+57'
  return `${indicativo} ${cifras}`
}

/** RN-392 — Si a esta hora (HH:MM) está fuera de su franja. Sin franja, nunca. */
export function fueraDeFranja(visitante: Pick<Visitante, 'horaDesde' | 'horaHasta'>, hora: string): boolean {
  if (!visitante.horaDesde || !visitante.horaHasta) return false
  return hora < visitante.horaDesde || hora > visitante.horaHasta
}

/** RN-371 — El pase vence a los dos minutos. */
export const VIGENCIA_PASE_MS = 2 * 60 * 1000

/** Firma del demo: no es criptografía, es para que el pase no se pueda armar a mano (en el producto firma el middleware). */
function firmaDemo(texto: string): string {
  let h = 5381
  for (let i = 0; i < texto.length; i++) h = ((h << 5) + h + texto.charCodeAt(i)) >>> 0
  return h.toString(36).toUpperCase()
}

/**
 * RN-371 — **El pase de entrada es un QR que cambia**: lleva el visitante y el momento en que se pidió,
 * firmado; vence a los dos minutos. Lo pide la persona en su ALICE: no se reenvía ni sirve una foto
 * de después.
 */
export function codigoPase(visitanteId: string, emitidoMs: number): string {
  return `IDIKY|PASE|${visitanteId}|${emitidoMs}|${firmaDemo(`${visitanteId}|${emitidoMs}|demo`)}`
}

/**
 * RN-491 — **El pase sin app de la visita ocasional** (Mary, 2026-12-02; decisión 22; propuesta de Justo, caso E).
 * Quien invita le comparte un QR, como la entrada a un concierto. Igual que en BLOKY (RN-409 de Daniel; Mary
 * ajustó la maqueta el 2026-12-02): **no cambia, vale solo el día de la visita y sirve para una sola entrada**.
 * Si sale y vuelve, se le crea otra visita. En el producto lo firma el middleware; la firma del demo no es
 * criptografía.
 */
export function codigoPaseSinApp(visitanteId: string, dia: FechaISO): string {
  return `IDIKY|VISITA|${visitanteId}|${dia}|${firmaDemo(`${visitanteId}|${dia}|visita|demo`)}`
}

/** RN-491 — El día para el que se genera el pase: hoy, o el primer día de la visita si todavía no empieza. */
export function diaDelPaseSinApp(visitante: { vigenciaDesde: FechaISO }, hoy: FechaISO = hoyISO()): FechaISO {
  return visitante.vigenciaDesde > hoy ? visitante.vigenciaDesde : hoy
}

/**
 * RN-491 · RN-418 de BLOKY — **El pase sin app llega por WhatsApp** (Mary, 2026-12-04, con Daniel). Sin el
 * celular de la visita no hay pase sin app. La página del enlace pide el documento antes de mostrar el QR, y a
 * los 5 documentos equivocados se bloquea.
 */
export const INTENTOS_PASE_WEB = 5

/** RN-491 — El documento que escribe la visita es el de la invitación, sin puntos, espacios ni guiones. */
export function documentoCoincide(escrito: string, invitado: string): boolean {
  const limpio = (t: string) => t.replace(/[.\s-]/g, '').toUpperCase()
  return limpio(escrito).length > 0 && limpio(escrito) === limpio(invitado)
}

/** RN-491 — El celular, mostrado sin todos sus números. */
export function celularOculto(celular: string): string {
  const d = celular.replace(/\D/g, '')
  return d.length < 7 ? celular : `${d.slice(0, 3)} ••• ${d.slice(-4)}`
}

/** RN-491 — Desde la entrada número 10, la visita entra con su cuenta de ALICE. */
export const ENTRADAS_SIN_APP = 10

/**
 * RN-491 — Si ya no puede entrar sin app: con 9 entradas, la siguiente sería la 10. Como en BLOKY (RN-409), el
 * aviso le sale **a quien invita**, que ya no recibe el QR; la portería solo lo confirma si la persona llega.
 */
export function motivoPideApp(entradasPrevias: number, para: 'invita' | 'porteria' = 'porteria'): string | null {
  if (entradasPrevias < ENTRADAS_SIN_APP - 1) return null
  return para === 'invita'
    ? `Ya entró ${entradasPrevias} veces sin app: desde la entrada ${ENTRADAS_SIN_APP} entra con su app de IDIKY. Invítala con su celular para que se registre.`
    : `Ya entró ${entradasPrevias} veces sin app: desde la entrada ${ENTRADAS_SIN_APP} entra con su app de IDIKY. Pídele que se registre.`
}

/** RN-371, RN-491 — Lee un pase: el visitante si la firma cuadra y no ha vencido; si no, el motivo. */
export function leerPase(
  texto: string,
  ahoraMs: number,
  hoy: FechaISO = hoyISO(),
): { visitanteId: string; sinApp?: boolean } | { motivo: string } | null {
  const partes = texto.trim().split('|')
  if (partes.length === 5 && partes[0] === 'IDIKY' && partes[1] === 'VISITA') {
    const [, , visitanteId, dia, firma] = partes
    if (firmaDemo(`${visitanteId}|${dia}|visita|demo`) !== firma) return { motivo: 'Ese pase no es válido.' }
    if (dia < hoy) return { motivo: 'Ese pase era para otro día y ya venció: quien la invita debe crearle otra visita.' }
    if (dia > hoy) return { motivo: `Ese pase es para el ${dia}: todavía no vale.` }
    return { visitanteId, sinApp: true }
  }
  if (partes.length !== 5 || partes[0] !== 'IDIKY' || partes[1] !== 'PASE') return null
  const [, , visitanteId, emitido, firma] = partes
  if (firmaDemo(`${visitanteId}|${emitido}|demo`) !== firma) return { motivo: 'Ese pase no es válido.' }
  const edad = ahoraMs - Number(emitido)
  if (!(edad >= 0) || edad > VIGENCIA_PASE_MS) return { motivo: 'El pase venció: pídele que lo abra de nuevo en su app.' }
  return { visitanteId }
}

// ---------------------------------------------------------------------------
// Pantalla para proyectar la asamblea — RN-486 · CU-A-18 (Mary, 2026-12-01)
// ---------------------------------------------------------------------------

/**
 * RN-486 — **Qué votación se proyecta en el salón: la de lo último que pasó.** Si se acaba de abrir, esa
 * (cuántos han votado); si se acaba de cerrar, esa (su resultado), aunque haya otra abierta desde antes:
 * así el salón alcanza a ver cada resultado. Si todavía no se ha votado nada, ninguna. Mientras está
 * abierta se muestra cuántos han votado, **nunca cómo va cada opción**: el resultado se ve al cerrar,
 * igual que en la consola (CU-A-18, paso 4).
 */
export function puntoEnPantalla<T extends Pick<Votacion, 'asambleaId' | 'puntoId' | 'estado' | 'abiertaEn' | 'cerradaEn'>>(
  votaciones: T[],
  asambleaId: string,
): T | undefined {
  const cuando = (v: T) => (v.estado === 'cerrada' ? (v.cerradaEn ?? '') : (v.abiertaEn ?? ''))
  return votaciones
    .filter((v) => v.asambleaId === asambleaId && (v.estado === 'abierta' || v.estado === 'cerrada'))
    .sort((a, b) => cuando(b).localeCompare(cuando(a)))[0]
}

// ---------------------------------------------------------------------------
// Con arriendo vigente, manda el arrendatario — RN-490 (Mary, 2026-12-02; decisión 21)
// ---------------------------------------------------------------------------

/** RN-490 — Si la unidad tiene hoy un arrendatario vigente. */
export function unidadArrendada(residencias: Array<Pick<Residencia, 'unidadId' | 'rol' | 'desde' | 'hasta' | 'cierre'>>, unidadId?: string): boolean {
  if (!unidadId) return false
  return residencias.some((r) => r.unidadId === unidadId && r.rol === 'arrendatario' && residenciaVigente(r as Residencia))
}

/**
 * RN-490 — **Con arriendo vigente, los visitantes son del arrendatario.** El propietario no los crea ni los
 * ve mientras dure el arriendo; los crea, ve y retira el arrendatario (y su familia, RN-489). Al terminar el
 * arriendo, el propietario lo recupera. Sigue siendo el dueño: vota, ve su cartera y crea o termina el arriendo.
 */
export function propietarioCedeVisitantes(rol: RolResidencia | undefined, arrendada: boolean): boolean {
  return rol === 'propietario' && arrendada
}

export const TEXTO_VISITANTES_DEL_ARRENDATARIO =
  'Tu unidad está arrendada: mientras dure el arriendo, los visitantes los maneja quien vive ahí.'

// ---------------------------------------------------------------------------
// Los dúplex — RN-403 (Daniel, 2026-12-01) y RN-493 (Mary, 2026-12-02)
// ---------------------------------------------------------------------------

/** RN-403 — El piso de la entrada principal: el que le da el número (501 → 5). */
export function pisoDeUnidad(unidad: Pick<Unidad, 'numero'>): number {
  const numero = Number(String(unidad.numero).replace(/\D/g, ''))
  return Number.isFinite(numero) && numero >= 100 ? Math.floor(numero / 100) : 1
}

/** RN-403 — Todos los pisos que ocupa: el de la entrada y los demás. */
export function pisosDeUnidad(unidad: Pick<Unidad, 'numero' | 'otrosPisos'>): number[] {
  return [pisoDeUnidad(unidad), ...(unidad.otrosPisos ?? [])].sort((a, b) => a - b)
}

export function esDuplex(unidad: Pick<Unidad, 'otrosPisos'>): boolean {
  return (unidad.otrosPisos?.length ?? 0) > 0
}

/** RN-403 — Cómo se dice: «Dúplex · también piso 6» (y su otra entrada, si tiene). */
export function textoDuplex(unidad: Pick<Unidad, 'otrosPisos' | 'otraEntrada'>): string | null {
  if (!unidad.otrosPisos?.length) return null
  const pisos = unidad.otrosPisos.length === 1 ? `piso ${unidad.otrosPisos[0]}` : `pisos ${unidad.otrosPisos.join(' y ')}`
  return `Dúplex · también ${pisos}${unidad.otraEntrada ? ` · otra entrada por el piso ${unidad.otraEntrada}` : ''}`
}

/**
 * RN-403 — Los otros pisos de un dúplex: hasta tres, distintos del de la entrada, seguidos a él (hacia arriba o
 * hacia abajo), y que existan en la torre (entre 1 y el piso más alto). La otra entrada, si hay, es uno de ellos.
 */
export function motivoPisosDeUnidadInvalidos(p: { pisoEntrada: number; otrosPisos: number[]; otraEntrada?: number; pisoMaximo: number }): string | null {
  const otros = [...new Set(p.otrosPisos)].sort((a, b) => a - b)
  if (otros.length > 3) return 'Un dúplex ocupa hasta tres pisos más que el de su entrada.'
  if (otros.some((x) => x === p.pisoEntrada)) return 'El piso de la entrada ya es suyo: escoge los demás.'
  if (otros.some((x) => x < 1 || x > p.pisoMaximo)) return `Ese piso no existe en la torre (del 1 al ${p.pisoMaximo}).`
  const todos = [p.pisoEntrada, ...otros].sort((a, b) => a - b)
  if (todos.some((x, i) => i > 0 && x !== todos[i - 1] + 1)) return 'Los pisos de un dúplex van seguidos al de su entrada.'
  if (p.otraEntrada !== undefined && !otros.includes(p.otraEntrada)) return 'La otra entrada es uno de los otros pisos que ocupa.'
  return null
}

/**
 * RN-493 — **A quién le llega un comunicado** (Mary, 2026-12-02). Sin destino, a todo el edificio; a una torre, a
 * sus unidades; a un piso, a las que tienen su entrada en ese piso y, **si se dejó marcada la casilla** «Incluir los
 * dúplex que también ocupan este piso», también a los dúplex que lo ocupan (una inundación en el piso 6 afecta al
 * 501 que sube al 6). La casilla viene marcada: se desmarca si el aviso es solo de la entrada (una puerta, un pasillo).
 */
export function unidadRecibeComunicado(
  unidad: Pick<Unidad, 'torre' | 'numero' | 'otrosPisos'>,
  destino: DestinoComunicado | undefined,
): boolean {
  if (!destino) return true
  if (unidad.torre !== destino.torre) return false
  if (destino.alcance === 'torre') return true
  if (pisoDeUnidad(unidad) === destino.piso) return true
  return destino.incluirDuplex && (unidad.otrosPisos ?? []).includes(destino.piso)
}

/** RN-493 — Cómo se dice a quién va. */
export function textoDestino(destino: DestinoComunicado | undefined): string {
  if (!destino) return 'Todo el edificio'
  if (destino.alcance === 'torre') return destino.torre
  return `${destino.torre} · piso ${destino.piso}${destino.incluirDuplex ? ' (con sus dúplex)' : ' (solo los que entran por ese piso)'}`
}

