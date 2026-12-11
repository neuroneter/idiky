/**
 * Repositorio: unica puerta de acceso a los datos (ADR-0003).
 *
 * Todas las operaciones son asincronas desde el primer dia, aunque hoy el
 * adaptador local responda de inmediato. Asi, cuando exista el backend (fase 2)
 * basta con reemplazar el cuerpo de estas funciones por llamadas HTTP y ninguna
 * pantalla cambia.
 *
 * Ninguna pantalla puede importar `semilla.ts` ni `almacen.ts`.
 */

import type {
  Votacion,
  BaseDeVoto,
  Copropiedad,
  MotivoCierreVinculo,
  AccesoSoporte,
  AutorActuacion,
  BaseDatos,
  CategoriaComunicado,
  ConceptoSancion,
  Acta,
  Asamblea,
  Asistencia,
  EstadoAsamblea,
  FechaHoraISO,
  FormaAsistencia,
  MayoriaExigida,
  ModalidadAsamblea,
  Persona,
  InmobiliariaDeUnidad,
  TipoVehiculo,
  Vehiculo,
  EspecieMascota,
  Contacto,
  GrupoContacto,
  TurnoPorteria,
  IngresoVisitante,
  FormaIngreso,
  NovedadPorteria,
  Mascota,
  Poder,
  Unidad,
  TipoAsamblea,
  OrigenRespaldo,
  Reincidencia,
  PruebaSancion,
  PasoPrevioSancion,
  OrganoSancionador,
  PrimeraVezSancion,
  CategoriaRegistro,
  CondicionRegistro,
  TipoIdentificacion,
  RolResidencia,
  CategoriaPqrs,
  CierreZona,
  Comunicado,
  Correspondencia,
  Cuota,
  Documento,
  FechaISO,
  ZonaComun,
  Proyecto,
  AvanceProyecto,
  FinanciacionProyecto,
  PreguntaProyecto,
  MedioPago,
  MotivoMensaje,
  Imputacion,
  OrigenPago,
  Pago,
  Periodo,
  Pqrs,
  RegistroPersona,
  Reserva,
  Residencia,
  Sancion,
  TipoCorrespondencia,
  TipoPqrs,
  Visitante,
  Voto,
} from '../dominio/tipos'
import {
  ahoraISO,
  calcularFechaLimite,
  calcularSaldo,
  estadoRealCuota,
  hoyISO,
  imputarPago,
  fechaLocalDe,
  descuentoProntoPago,
  numeroRecibo,
  prorratearPorCoeficiente,
  exigeSoportes,
  exigeVigencia,
  puedeAutorizar,
  puedeImpugnar,
  puedePresentarDescargos,
  puedeQuedarEnFirme,
  puedeVotar,
  multaAplicable,
  motivoDecisionSinActa,
  procesoYaDecidido,
  faltaQuorumPorUnidades,
  datoPersonalEnTexto,
  faltaPasoPrevio,
  motivoPasoPrevioInvalido,
  puedeAgregarPrueba,
  recusacionPendiente,
  TIPOS_PRUEBA,
  motivoOrganoSancionadorInvalido,
  organoSancionador,
  actaCongelada,
  actaDeAsamblea,
  admiteAsistencia,
  convocatoriaCompleta,
  faltaEnActa,
  limiteVerificacionActa,
  MAXIMO_FOTOS_ZONA,
  MAXIMO_ESPECIFICACIONES,
  puedeAgregarFotoZona,
  motivoZonaInvalida,
  reservasQueCancelaDesactivar,
  textoReservaCancelada,
  zonaActiva,
  MINIMO_MOTIVO_DESACTIVACION,
  motivoCierreInvalido,
  motivoDeCierre,
  reservasQueCancelaCierre,
  validarReserva,
  fechaCorta,
  etiquetaUnidad,
  puedeRegistrar,
  puedeInhabilitar,
  motivoNoRegistraAdministracion,
  puedeVerSoportes,
  reservaOcupaFranja,
  sePuedeCancelar,
  estadoDeCuenta,
  motivoEstadoCuentaInvalido,
  franjasDeZona,
  multaAlCancelar,
  puedeCancelarLaAdministracion,
  textoCierreZona,
  valoresDeLaReserva,
  debeCerrarseSola,
  solicitudVencida,
  textoReservaVencida,
  textoReservaDecidida,
  condicionesDeLaZona,
  debeRecordarse,
  textoRecordatorioReserva,
  motivoInvitadosInvalido,
  puedeEditarInvitados,
  justificacionCobroUso,
  motivoCierreReservaInvalido,
  puedeAbrirProcesoPorReserva,
  hechosDeLaReserva,
  DIAS_PARA_PAGAR_USO,
  type DatosZona,
  puedeConfirmarRecepcion,
  admiteGrabacion,
  motivoAvanceInvalido,
  textoAvanceProyecto,
  textoRespuestaProyecto,
  motivoPreguntaInvalida,
  comisionVencida,
  motivoPlazoComisionInvalido,
  puedeGenerarActa,
  decisionAdmisibleEnLaSesion,
  poderDeUnidad,
  poderEnCursoDeUnidad,
  poderEsperandoValidacion,
  poderEsperandoAceptacion,
  poderEsperandoRecepcion,
  poderNoAceptado,
  tieneLaApp,
  residenciaVigente,
  definicionModalidad,
  formasDeAsistir,
  respaldoCompleto,
  respaldoDeCuotaCompleto,
  rolDeRegistro,
  esVisitaDeUnDia,
  condicionesPosibles,
  marcaResidente,
  motivoNoCitaSegunda,
  antelacionConvocatoria,
  motivoTopePoderes,
  motivoNoVotaPorMora,
  motivoNoCorrigeCoeficientes,
  periodoAGenerar,
  recordatorioQueToca,
  apoderadoPermanenteVigente,
  inmobiliariaVigente,
  motivoPlacaInvalida,
  normalizarPlaca,
  estadoRealVisitante,
  estaEnMora,
  diferenciaCoeficientes,
  canalesDeCitacion,
  fechaSegundaConvocatoria,
  HORA_SEGUNDA_CONVOCATORIA,
  motivoNoSeInstala,
  resumenAsistencia,
  votacionVigente,
  votacionesAbiertas,
  motivoNoAbreVotacion,
  faltaParaPrepararVotacion,
  debeAvisarseFinDeEstadia,
  saleConCodigo,
  admiteMenor,
  TIPOS_IDENTIFICACION,
  categoriaDeResidencia,
  condicionDeResidencia,
  condicionesParaCambiar,
  faltaContacto,
  requiereAprobacionPropietario,
  aprobacionPropietarioActiva,
  baseNoEconomicaEditable,
  faltaAlcanceMixto,
  esperaAlPropietario,
  soloUnDia,
  soportesCompletos,
  registroEnCurso,
  sumarDias,
  vecesSancionada,
  saldoAFavorDelPago,
  validarImputacion,
  vencimientoDelPeriodo,
  votacionRecibeVotos,
  yaVoto,
} from '../dominio/reglas'
import { redactar, textoAutorizacion, textoRechazo } from '../servicios/mensajeria'
import { finDePeriodo, formatearDinero, formatearFecha, formatearPeriodo } from '../utilidades/formato'
import { guardar, leer, sembrar, ocupacion } from './almacen'
import type {
  AcuerdoPago,
  ObjetoEncontrado,
  CanalAviso,
  TemaAviso,
  PermisoObra,
  ReglasTrasteo,
  TrabajadorObra,
  Trasteo,
  AlertaAyuda,
  AvisoClasificado,
  CategoriaDocumentoEdificio,
  DocumentoEdificio,
  Encuesta,
  EventoEdificio,
  InformeMensual,
  MedioProgramado,
  PagoProgramado,
  RubroInforme,
  TipoAviso,
  TipoAyuda,
  TipoEventoEdificio,
} from '../dominio/tipos'
import {
  reglasTrasteoDe,
  motivoParqueaderoInvalido,
  motivoDiaVencimientoInvalido,
  acuerdoEnCurso,
  calcularSaldoVencido,
  calendarioAcuerdo,
  motivoAcuerdoInvalido,
  motivoConfigAcuerdosInvalida,
  motivoObjetoInvalido,
  motivoBajaObjetoInvalida,
  objetoPendiente,
  canalDelAviso,
  quiereElAviso,
  motivoCalificacionInvalida,
  pagosDelAnio,
  motivoCertificadoPagosInvalido,
  motivoReglasTrasteoInvalidas,
  motivoCierreDepositoInvalido,
  motivoPermisoObraInvalido,
  motivoTrasteoInvalido,
  DIAS_VIGENCIA_AVISO,
  MAXIMO_ARCHIVO_DOCUMENTO_KB,
  cuotaQuePagaElProgramado,
  encuestaAbierta,
  motivoAvisoInvalido,
  motivoEncuestaInvalida,
  motivoEventoInvalido,
  motivoInformeInvalido,
  motivoPagoProgramadoInvalido,
  motivoProntoPagoInvalido,
  respuestaDeUnidad,
} from '../dominio/reglas'
import { motivoPisosDeUnidadInvalidos, pisoDeUnidad, pisosDeUnidad } from '../dominio/reglas'
import type { DestinoComunicado } from '../dominio/tipos'
import { motivoPideApp, motivoFranjaInvalida, obraTrabajaHoy, propietarioCedeVisitantes, TEXTO_VISITANTES_DEL_ARRENDATARIO, unidadArrendada } from '../dominio/reglas'
import { AREA_DEL_CARGO, motivoNovedadInvalida, TEXTO_AREA_NOVEDAD } from '../dominio/reglas'
import { motivoFueraDePlazoPoder, motivoNoVotaSinAsistencia, motivoPlazoPoderesInvalido } from '../dominio/reglas'
import type { PlazoPoderes, Soporte } from '../dominio/tipos'
import { cargosVigentesDe, motivoCargoManualInvalido } from '../dominio/reglas'
import { baseDeVoto, contarVotacion, elegidosDeEleccion, motivoPuestosInvalidos, puestosDe, textoEleccionCargo } from '../dominio/reglas'
import type { CargoElegido } from '../dominio/tipos'
import { leerCodigoAsistencia, motivoPostulacionInvalida, motivoRecordatoriosAsambleaInvalidos, poderVigente, recordatorioAsambleaQueToca, recordatoriosAsambleaDe, textoRecordatorioAsamblea, motivoPreguntaAsambleaInvalida, postulacionesVigentes, textoRespuestaAsamblea } from '../dominio/reglas'
import type { CargoEleccion, Postulacion, PreguntaAsamblea } from '../dominio/tipos'
import { entradasDeDocumento, paseSinAppUsado, responsablesDeRegistro, responsablesDeVisita, responsablesDelVinculo, unidadTienePropietario, visitanteTieneApp } from './selectores'

/** Resultado de una operacion: base de datos actualizada + lo que se creo. */
export interface Resultado<T> {
  bd: BaseDatos
  datos: T
}

/** Error de negocio: la operacion es invalida segun las reglas del dominio. */
export class ErrorDeNegocio extends Error {
  constructor(mensaje: string) {
    super(mensaje)
    this.name = 'ErrorDeNegocio'
  }
}

/** Latencia simulada para que la interfaz maneje estados de carga desde ya. */
const LATENCIA_MS = 120

function esperar(): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, LATENCIA_MS))
}

function persistir<T>(bd: BaseDatos, datos: T): Resultado<T> {
  guardar(bd)
  return { bd, datos }
}

/** Copia superficial de la base con las colecciones que se van a modificar. */
function clonar(bd: BaseDatos): BaseDatos {
  return JSON.parse(JSON.stringify(bd)) as BaseDatos
}

function nuevoId(prefijo: string): string {
  return `${prefijo}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`
}

// ---------------------------------------------------------------------------
// Carga
// ---------------------------------------------------------------------------

export async function cargar(): Promise<BaseDatos> {
  await esperar()
  const bd = leer()
  if (aplicarProcesosDelSistema(bd)) guardar(bd)
  return bd
}

/**
 * Los procesos que en la fase 2 correrá un servidor a su hora, y que el demo
 * aplica al abrir la app: vencer las solicitudes que nadie contestó (RN-122,
 * CU-S-03), recordar las reservas de hoy y de mañana (RN-125) y cerrar las que
 * no mueven plata cuando termina su turno (RN-129). Devuelve si
 * cambió algo, para guardar solo entonces.
 */
function aplicarProcesosDelSistema(bd: BaseDatos, ahora: Date = new Date()): boolean {
  let cambio = false
  const momento = ahora.toISOString()
  for (const reserva of bd.reservas) {
    const zona = bd.zonasComunes.find((z) => z.id === reserva.zonaId)
    if (!zona) continue
    const copropiedad = bd.copropiedades.find((c) => c.id === zona.copropiedadId)?.nombre ?? 'La copropiedad'
    // RN-129 — La que no mueve plata se cierra sola al terminar su turno, sin mensaje.
    if (debeCerrarseSola(reserva, zona, ahora)) {
      reserva.cierre = { resultado: 'usada', registradoEn: momento, registradoPor: 'Cierre automático', automatico: true }
      cambio = true
      continue
    }
    let texto: string | null = null
    let motivo: MotivoMensaje | null = null
    if (solicitudVencida(reserva, ahora)) {
      reserva.estado = 'vencida'
      reserva.vencidaEn = momento
      texto = textoReservaVencida(reserva, zona, copropiedad)
      motivo = 'reserva_vencida'
    } else if (debeRecordarse(reserva, ahora)) {
      reserva.recordatorioEnviadoEn = momento
      texto = textoRecordatorioReserva(reserva, zona, copropiedad)
      motivo = 'recordatorio_reserva'
    }
    if (!texto || !motivo) continue
    cambio = true
    avisarAPersona(bd, {
      copropiedadId: zona.copropiedadId,
      personaId: reserva.personaId,
      texto,
      motivo,
      reservaId: reserva.id,
      ahora: momento,
    })
  }
  if (avisarFinesDeEstadia(bd, momento)) cambio = true
  // RN-225 — La cuota ordinaria del mes, si el edificio la tiene automática.
  if (generarCuotasAutomaticas(bd, momento)) cambio = true
  // RN-226 — Los recordatorios de pago, después: así alcanzan a la cuota recién generada.
  if (enviarRecordatoriosDePago(bd, momento)) cambio = true
  // RN-476 — Los recordatorios de la asamblea, a los propietarios.
  if (enviarRecordatoriosDeAsamblea(bd, momento)) cambio = true
  // RN-227 — El poder de cada asamblea para quien tiene apoderado permanente.
  if (aplicarApoderadosPermanentes(bd)) cambio = true
  // RN-451 — Los pagos programados, después de generar la cuota del mes.
  if (cobrarPagosProgramados(bd, momento)) cambio = true
  return cambio
}

/**
 * Dos días antes de que termine una estadía temporal, se le avisa a quien
 * registró a la persona, para que la alargue si hace falta (Mary, 2026-10-02).
 * Una vez por fecha de salida: si la alargan, el aviso vuelve a tocar.
 */
function avisarFinesDeEstadia(bd: BaseDatos, momento: string): boolean {
  let cambio = false
  for (const residencia of bd.residencias) {
    if (!residencia.hasta || residencia.cierre || !residenciaVigente(residencia)) continue
    if (!debeAvisarseFinDeEstadia(residencia)) continue
    const registro = bd.registros.find((r) => r.id === residencia.registroId)
    const unidad = bd.unidades.find((u) => u.id === residencia.unidadId)
    const persona = bd.personas.find((p) => p.id === residencia.personaId)
    if (!registro || !unidad) continue
    residencia.avisoFinPara = residencia.hasta
    cambio = true
    avisarAPersona(bd, {
      copropiedadId: unidad.copropiedadId,
      personaId: registro.creadoPor,
      motivo: 'fin_de_estadia',
      texto:
        `Idiky: la estadía de ${persona?.nombres ?? 'tu residente temporal'} en ${etiquetaUnidad(unidad)} termina el ` +
        `${fechaCorta(residencia.hasta)}. Si se queda más tiempo, cámbiale la fecha de salida en la app.`,
      ahora: momento,
    })
  }
  return cambio
}

/** Devuelve el demo a su estado inicial. */
export async function reiniciar(): Promise<BaseDatos> {
  await esperar()
  const bd = sembrar()
  if (aplicarProcesosDelSistema(bd)) guardar(bd)
  return bd
}

// ---------------------------------------------------------------------------
// CU-R-04 / CU-R-30 / CU-A-04 / CU-A-27 — Pagos y recibos de caja
// ---------------------------------------------------------------------------

/** Cuotas de una unidad, para validar e imputar contra ellas. */
function cuotasDe(bd: BaseDatos, unidadId: string): Cuota[] {
  return bd.cuotas.filter((cuota) => cuota.unidadId === unidadId)
}

/**
 * Aplica el reparto sobre las cuotas: baja el saldo y ajusta el estado.
 * Con `signo` -1 revierte, que es lo que hace la anulacion (RN-78).
 */
function moverSaldos(bd: BaseDatos, imputaciones: Imputacion[], signo: 1 | -1): void {
  for (const linea of imputaciones) {
    const cuota = bd.cuotas.find((c) => c.id === linea.cuotaId)
    if (!cuota) continue
    // RN-450 — El descuento por pronto pago baja el saldo igual que lo pagado.
    const cubre = linea.valor + (linea.descuento ?? 0)
    cuota.saldo = Math.min(cuota.valor, Math.max(0, cuota.saldo - cubre * signo))
    cuota.estado = estadoRealCuota(cuota)
  }
}

/** Toma el siguiente numero de recibo de caja y avanza el consecutivo (RN-77). */
function emitirRecibo(bd: BaseDatos): string {
  const consecutivo = bd.consecutivos.recibo
  bd.consecutivos.recibo = consecutivo + 1
  return numeroRecibo(consecutivo)
}

export interface ParametrosPago {
  unidadId: string
  valor: number
  medio: MedioPago
  referencia?: string
  registradoPor: string
  /** Quien origina el pago. Por defecto lo registra la administracion. */
  origen?: OrigenPago
  /**
   * Reparto manual del abono entre cuotas. Si no viene, se imputa a la deuda
   * mas antigua primero (RN-06).
   */
  imputaciones?: Imputacion[]
  /** Lo que el propietario informa que esta pagando. */
  conceptoInformado?: string
}

/**
 * CU-R-30 — El propietario informa un abono que ya consigno.
 *
 * El pago nace `reportado`: queda a la espera de que la administracion lo
 * concilie. No toca la cartera hasta ese momento (RN-79), justamente porque
 * lo que el propietario informa todavia no esta verificado.
 */
export async function reportarAbono(
  bdActual: BaseDatos,
  parametros: {
    unidadId: string
    personaId: string
    valor: number
    medio: MedioPago
    referencia: string
    conceptoInformado: string
    cuotasInformadas: string[]
    reportadoPor: string
  },
): Promise<Resultado<Pago>> {
  await esperar()
  const bd = clonar(bdActual)

  if (parametros.valor <= 0) throw new ErrorDeNegocio('El valor del abono debe ser mayor que cero.')
  if (!parametros.referencia.trim()) {
    throw new ErrorDeNegocio('Indica el numero de consignacion o referencia del pago.')
  }
  if (!parametros.conceptoInformado.trim()) {
    throw new ErrorDeNegocio('Cuentanos a que corresponde tu abono.')
  }

  const pago: Pago = {
    id: nuevoId('pag'),
    unidadId: parametros.unidadId,
    valor: parametros.valor,
    medio: parametros.medio,
    referencia: parametros.referencia.trim(),
    fecha: ahoraISO(),
    estado: 'reportado',
    origen: 'residente',
    conceptoInformado: parametros.conceptoInformado.trim(),
    cuotasInformadas: parametros.cuotasInformadas,
    reportadoPor: parametros.personaId,
    imputaciones: [],
    saldoAFavor: 0,
    registradoPor: parametros.reportadoPor,
  }

  bd.pagos.unshift(pago)
  return persistir(bd, pago)
}

/**
 * CU-A-04 / CU-R-04 — Registra un pago que ya se recibio y lo aplica de una vez.
 *
 * Es el camino del pago en linea del residente y el del pago manual que la
 * administracion digita. Emite recibo de caja en el mismo acto (RN-77).
 */
export async function registrarPago(
  bdActual: BaseDatos,
  parametros: ParametrosPago,
): Promise<Resultado<Pago>> {
  await esperar()
  const bd = clonar(bdActual)
  const pago = registrarPagoEn(bd, parametros)
  return persistir(bd, pago)
}

/**
 * RN-450 — Marca el descuento por pronto pago en las líneas que lo ganan: la
 * ordinaria pagada completa, a tiempo, por el valor menos el descuento.
 */
function aplicarProntoPago(bd: BaseDatos, unidadId: string, imputaciones: Imputacion[], fecha: FechaISO): Imputacion[] {
  const unidad = bd.unidades.find((u) => u.id === unidadId)
  const config = bd.copropiedades.find((c) => c.id === unidad?.copropiedadId)?.prontoPago
  if (!config?.activo) return imputaciones
  return imputaciones.map((linea) => {
    const cuota = bd.cuotas.find((c) => c.id === linea.cuotaId)
    if (!cuota) return linea
    const descuento = descuentoProntoPago(cuota, config, fecha)
    return descuento > 0 && linea.valor === cuota.saldo - descuento ? { ...linea, descuento } : linea
  })
}

/** El cuerpo de `registrarPago`, sin esperar ni clonar: lo usa también el pago programado. */
function registrarPagoEn(bd: BaseDatos, parametros: ParametrosPago, opciones: { agradecer?: boolean } = {}): Pago {
  const cuotas = cuotasDe(bd, parametros.unidadId)
  const ahora = ahoraISO()
  const propuestas = parametros.imputaciones ?? imputarPago(cuotas, parametros.valor)
  const validacion = validarImputacion({ valor: parametros.valor, imputaciones: propuestas, cuotas })
  if (!validacion.valido) throw new ErrorDeNegocio(validacion.motivo!)
  const imputaciones = aplicarProntoPago(bd, parametros.unidadId, propuestas, fechaLocalDe(ahora))

  const pago: Pago = {
    id: nuevoId('pag'),
    unidadId: parametros.unidadId,
    valor: parametros.valor,
    medio: parametros.medio,
    referencia: parametros.referencia?.trim() || `REF${Date.now().toString().slice(-8)}`,
    fecha: ahora,
    estado: 'aplicado',
    origen: parametros.origen ?? 'administracion',
    conceptoInformado: parametros.conceptoInformado,
    recibo: emitirRecibo(bd),
    imputaciones: imputaciones.filter((linea) => linea.valor > 0),
    saldoAFavor: saldoAFavorDelPago(parametros.valor, imputaciones),
    fechaAplicacion: ahora,
    registradoPor: parametros.registradoPor,
  }

  moverSaldos(bd, pago.imputaciones, 1)
  bd.pagos.unshift(pago)
  if (opciones.agradecer !== false) agradecerPago(bd, pago)
  return pago
}

/**
 * CU-A-27 — La administracion concilia un abono informado por el propietario.
 *
 * Aqui es donde el pago entra a la cartera: se reparte entre cuotas y se le
 * asigna el numero de recibo de caja. Si no se indica reparto, se aplica la
 * imputacion por antiguedad (RN-06), que casi siempre es lo que corresponde.
 */
export async function aplicarPago(
  bdActual: BaseDatos,
  parametros: {
    pagoId: string
    imputaciones?: Imputacion[]
    aplicadoPor: string
  },
): Promise<Resultado<Pago>> {
  await esperar()
  const bd = clonar(bdActual)
  const pago = bd.pagos.find((p) => p.id === parametros.pagoId)
  if (!pago) throw new ErrorDeNegocio('El pago no existe.')
  if (pago.estado !== 'reportado') {
    throw new ErrorDeNegocio('Solo se pueden aplicar los abonos que estan reportados.')
  }

  const cuotas = cuotasDe(bd, pago.unidadId)
  const imputaciones = parametros.imputaciones ?? imputarPago(cuotas, pago.valor)
  const validacion = validarImputacion({ valor: pago.valor, imputaciones, cuotas })
  if (!validacion.valido) throw new ErrorDeNegocio(validacion.motivo!)

  // RN-450 — Cuenta la fecha en que el propietario pagó, no la de la conciliación.
  pago.imputaciones = aplicarProntoPago(bd, pago.unidadId, imputaciones, fechaLocalDe(pago.fecha)).filter(
    (linea) => linea.valor > 0,
  )
  pago.saldoAFavor = saldoAFavorDelPago(pago.valor, imputaciones)
  pago.estado = 'aplicado'
  pago.recibo = emitirRecibo(bd)
  pago.fechaAplicacion = ahoraISO()
  pago.registradoPor = parametros.aplicadoPor

  moverSaldos(bd, pago.imputaciones, 1)
  agradecerPago(bd, pago)
  return persistir(bd, pago)
}

/**
 * CU-A-27 — Anula un recibo de caja.
 *
 * RN-78: no se borra el registro, se marca anulado con su motivo y el saldo
 * vuelve a las cuotas. El numero de recibo queda quemado, no se reutiliza.
 */
export async function anularPago(
  bdActual: BaseDatos,
  parametros: { pagoId: string; motivo: string },
): Promise<Resultado<Pago>> {
  await esperar()
  const bd = clonar(bdActual)
  const pago = bd.pagos.find((p) => p.id === parametros.pagoId)
  if (!pago) throw new ErrorDeNegocio('El pago no existe.')
  if (!parametros.motivo.trim()) throw new ErrorDeNegocio('Escribe el motivo de la anulacion.')

  if (pago.estado === 'anulado') throw new ErrorDeNegocio('Ese recibo ya esta anulado.')
  if (pago.estado === 'aplicado') moverSaldos(bd, pago.imputaciones, -1)

  pago.estado = 'anulado'
  pago.motivoAnulacion = parametros.motivo.trim()
  pago.fechaAnulacion = ahoraISO()
  return persistir(bd, pago)
}

// ---------------------------------------------------------------------------
// CU-A-05 — Generacion de cuotas del periodo
// ---------------------------------------------------------------------------

export interface ParametrosGeneracion {
  copropiedadId: string
  periodo: Periodo
  tipo: 'ordinaria' | 'extraordinaria'
  concepto: string
  /** Para ordinarias: valor por punto de coeficiente. Para extraordinarias: valor total. */
  valor: number
  /** El acta que la aprobo: numero y fecha. Obligatoria en extraordinarias (RN-46). */
  referencia?: string
  /** Para que se aprobo, citando el acta. Obligatoria en extraordinarias (RN-47). */
  justificacion?: string
}

/** Previsualiza las cuotas que se generarian, sin escribir nada (CU-A-05 paso 3). */
export function previsualizarCuotas(
  bd: BaseDatos,
  parametros: ParametrosGeneracion,
): Array<{ unidadId: string; etiqueta: string; valor: number }> {
  return bd.unidades
    .filter((unidad) => unidad.copropiedadId === parametros.copropiedadId)
    .map((unidad) => ({
      unidadId: unidad.id,
      etiqueta: `${unidad.torre} · ${unidad.numero}`,
      valor:
        parametros.tipo === 'extraordinaria'
          ? prorratearPorCoeficiente(parametros.valor, unidad.coeficiente)
          : Math.round(unidad.coeficiente * parametros.valor),
    }))
}

export async function generarCuotas(
  bdActual: BaseDatos,
  parametros: ParametrosGeneracion,
): Promise<Resultado<Cuota[]>> {
  await esperar()
  const bd = clonar(bdActual)

  // RN-22: no se generan dos veces las cuotas ordinarias del mismo periodo.
  if (parametros.tipo === 'ordinaria') {
    const unidadesDeLaCopropiedad = new Set(
      bd.unidades.filter((u) => u.copropiedadId === parametros.copropiedadId).map((u) => u.id),
    )
    const yaExiste = bd.cuotas.some(
      (cuota) =>
        cuota.periodo === parametros.periodo &&
        cuota.tipo === 'ordinaria' &&
        unidadesDeLaCopropiedad.has(cuota.unidadId),
    )
    if (yaExiste) {
      throw new ErrorDeNegocio(
        `Las cuotas ordinarias del periodo ${parametros.periodo} ya fueron generadas.`,
      )
    }
  }

  // RN-46, RN-47: la extraordinaria no existe sin el acta que la aprobo ni sin
  // decir para que. Se comprueba aqui y no solo en el formulario, porque es la
  // condicion para que el cobro sea legitimo, no una comodidad de la pantalla.
  if (!respaldoDeCuotaCompleto(parametros)) {
    throw new ErrorDeNegocio(
      'Una cuota extraordinaria exige el acta que la aprobó y para qué se aprobó. Sin eso el cobro no se puede comprobar.',
    )
  }

  const nuevas = construirCuotas(bd, parametros)
  bd.cuotas.push(...nuevas)
  return persistir(bd, nuevas)
}

/** Las cuotas de un periodo, tal como las genera CU-A-05 (y RN-225, sola). */
function construirCuotas(bd: BaseDatos, parametros: ParametrosGeneracion): Cuota[] {
  const esExtraordinaria = parametros.tipo === 'extraordinaria'
  return previsualizarCuotas(bd, parametros).map((linea) => ({
    id: nuevoId('cuo'),
    unidadId: linea.unidadId,
    periodo: parametros.periodo,
    tipo: parametros.tipo,
    concepto: parametros.concepto,
    valor: linea.valor,
    // RN-75: nace debiendo todo su valor.
    saldo: linea.valor,
    // RN-23 (T-59): el día que fija el edificio; sin él, el 10.
    fechaVencimiento: vencimientoDelPeriodo(
      parametros.periodo,
      bd.copropiedades.find((c) => c.id === parametros.copropiedadId)?.diaVencimiento,
    ),
    estado: 'pendiente',
    // El respaldo viaja en **cada** cuota, no en un encabezado aparte: quien
    // reclama lo hace desde su estado de cuenta, mirando su linea (RN-47).
    ...(esExtraordinaria
      ? {
          origen: 'asamblea' as const,
          referencia: parametros.referencia!.trim(),
          justificacion: parametros.justificacion!.trim(),
        }
      : {}),
  }))
}

/** RN-22 — Si el periodo ya tiene sus ordinarias en esa copropiedad. */
function tieneOrdinaria(bd: BaseDatos, copropiedadId: string, periodo: string): boolean {
  const unidades = new Set(bd.unidades.filter((u) => u.copropiedadId === copropiedadId).map((u) => u.id))
  return bd.cuotas.some((c) => c.periodo === periodo && c.tipo === 'ordinaria' && unidades.has(c.unidadId))
}

/**
 * RN-225 — El proceso que genera sola la cuota ordinaria del mes. En la fase 2
 * lo corre un servidor a su hora; el demo lo aplica al abrir la app y al
 * guardar la configuración. Devuelve si generó algo.
 */
function generarCuotasAutomaticas(bd: BaseDatos, momento: string = ahoraISO()): boolean {
  let cambio = false
  for (const copropiedad of bd.copropiedades) {
    const config = copropiedad.cuotaAutomatica
    const periodo = periodoAGenerar(config, (p) => tieneOrdinaria(bd, copropiedad.id, p))
    if (!config || !periodo) continue
    const nuevas = construirCuotas(bd, {
      copropiedadId: copropiedad.id,
      periodo,
      tipo: 'ordinaria',
      concepto: config.concepto,
      valor: config.valorPorPunto,
    })
    bd.cuotas.push(...nuevas)
    config.generadas = [...(config.generadas ?? []), { periodo, en: momento, cuotas: nuevas.length }]
    cambio = true
  }
  return cambio
}

/**
 * RN-226 — Manda los recordatorios de pago que tocan hoy, a los propietarios de
 * cada unidad. El tono es de recordatorio, no de cobro. Devuelve si mandó algo.
 */
function enviarRecordatoriosDePago(bd: BaseDatos, momento: string = ahoraISO()): boolean {
  let cambio = false
  for (const cuota of bd.cuotas) {
    const unidad = bd.unidades.find((u) => u.id === cuota.unidadId)
    if (!unidad) continue
    const copropiedad = bd.copropiedades.find((c) => c.id === unidad.copropiedadId)
    if (!recordatorioQueToca(cuota, copropiedad?.recordatorioPago)) continue
    for (const persona of quienPagaLaUnidad(bd, unidad.id)) {
      avisarAPersona(bd, {
        copropiedadId: unidad.copropiedadId,
        personaId: persona.id,
        texto:
          `Idiky: hola, ${persona.nombres.split(' ')[0]}. Te recordamos que la ${cuota.concepto.toLowerCase()} de ` +
          `${formatearPeriodo(cuota.periodo).toLowerCase()} de ${etiquetaUnidad(unidad)} (${formatearDinero(cuota.saldo)}) ` +
          `vence el ${fechaCorta(cuota.fechaVencimiento)}. La puedes pagar en la app en un minuto. ¡Gracias!`,
        motivo: 'recordatorio_pago',
        cuotaId: cuota.id,
        ahora: momento,
      })
    }
    cuota.recordatorios = { ...(cuota.recordatorios ?? {}), antes: momento }
    cambio = true
  }
  return cambio
}

/** La inmobiliaria registrada de la residencia, si no está retirada ni rechazada. */
function inmobiliariaActiva(residencia: Residencia): InmobiliariaDeUnidad | undefined {
  const i = residencia.inmobiliaria
  return i && !i.retiradaEn && i.revision.estado !== 'rechazada' ? i : undefined
}

/**
 * RN-226, RN-228 — A quién le llegan los mensajes de pago: a la inmobiliaria
 * que paga la administración, si la hay y fue recibida; si no, a los
 * propietarios.
 */
function quienPagaLaUnidad(bd: BaseDatos, unidadId: string): Persona[] {
  const inmobiliarias = bd.residencias
    .filter((r) => r.unidadId === unidadId && r.rol === 'propietario' && !r.cierre && residenciaVigente(r))
    .map((r) => r.inmobiliaria)
    .filter((i): i is InmobiliariaDeUnidad => !!i && inmobiliariaVigente(i) && i.pagaAdministracion)
    .map((i) => bd.personas.find((p) => p.id === i.personaId))
    .filter((p): p is Persona => !!p)
  return inmobiliarias.length > 0 ? inmobiliarias : propietariosVigentes(bd, unidadId)
}

/** Los propietarios vigentes de una unidad, como personas. */
function propietariosVigentes(bd: BaseDatos, unidadId: string): Persona[] {
  return bd.residencias
    .filter((r) => r.unidadId === unidadId && r.rol === 'propietario' && !r.cierre && residenciaVigente(r))
    .map((r) => bd.personas.find((p) => p.id === r.personaId))
    .filter((p): p is Persona => !!p)
}

/**
 * RN-226 — Al aplicarse un pago, **las gracias** a los propietarios (Mary,
 * 2026-11-10: *«si está al día, agradecer por el pago»*). Si con el pago la
 * unidad quedó sin nada vencido, se lo dice. Solo si el edificio tiene los
 * mensajes de pago activos.
 */
function agradecerPago(bd: BaseDatos, pago: Pago): void {
  const unidad = bd.unidades.find((u) => u.id === pago.unidadId)
  const copropiedad = bd.copropiedades.find((c) => c.id === unidad?.copropiedadId)
  if (!unidad || !copropiedad?.recordatorioPago?.activo) return
  const alDia = !estaEnMora(cuotasDe(bd, unidad.id))
  const ahorro = pago.imputaciones.reduce((suma, l) => suma + (l.descuento ?? 0), 0)
  for (const persona of quienPagaLaUnidad(bd, unidad.id)) {
    avisarAPersona(bd, {
      copropiedadId: unidad.copropiedadId,
      personaId: persona.id,
      texto:
        `Idiky: ¡gracias, ${persona.nombres.split(' ')[0]}! Recibimos tu pago de ${formatearDinero(pago.valor)} ` +
        `para ${etiquetaUnidad(unidad)}.${ahorro > 0 ? ` Por pagar a tiempo te ahorraste ${formatearDinero(ahorro)}.` : ''}` +
        `${alDia ? ' Tu unidad está al día.' : ''} Tu recibo de caja ${pago.recibo} ya está en la app.`,
      motivo: 'agradecimiento_pago',
      pagoId: pago.id,
    })
  }
}

/** RN-226 — La administración enciende o apaga los mensajes de pago de su edificio. */
export async function configurarRecordatorioPago(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; activo: boolean; diasAntes: number },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('Los recordatorios de pago los configura la administración.')
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  if (!Number.isInteger(parametros.diasAntes) || parametros.diasAntes < 1 || parametros.diasAntes > 5) {
    throw new ErrorDeNegocio('El recordatorio se manda entre 1 y 5 días antes del vencimiento.')
  }
  copropiedad.recordatorioPago = { activo: parametros.activo, diasAntes: parametros.diasAntes }
  enviarRecordatoriosDePago(bd)
  return persistir(bd, copropiedad)
}

/**
 * RN-225 — El administrador configura (o apaga) la cuota ordinaria automática.
 * Al guardarla corre el proceso: si hoy ya pasó el día y el mes no tiene su
 * ordinaria, se genera de una vez.
 */
export async function configurarCuotaAutomatica(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    personaId: string
    activa: boolean
    concepto: string
    valorPorPunto: number
    dia: number
  },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('La cuota automática la configura la administración.')
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  if (parametros.activa) {
    if (parametros.concepto.trim().length < 4) throw new ErrorDeNegocio('Escribe el concepto de la cuota.')
    if (!(parametros.valorPorPunto > 0)) throw new ErrorDeNegocio('El valor por punto de coeficiente tiene que ser mayor que cero.')
    if (!Number.isInteger(parametros.dia) || parametros.dia < 1 || parametros.dia > 28) {
      throw new ErrorDeNegocio('El día del mes va de 1 a 28, para que exista en todos los meses.')
    }
  }
  copropiedad.cuotaAutomatica = {
    ...(copropiedad.cuotaAutomatica ?? {}),
    activa: parametros.activa,
    concepto: parametros.concepto.trim() || copropiedad.cuotaAutomatica?.concepto || 'Cuota de administración',
    valorPorPunto: parametros.valorPorPunto,
    dia: parametros.dia,
    configuradaPor: parametros.personaId,
    configuradaEn: ahoraISO(),
  }
  generarCuotasAutomaticas(bd)
  return persistir(bd, copropiedad)
}

// ---------------------------------------------------------------------------
// CU-R-05 / CU-R-06 / CU-A-06 — Reservas
// ---------------------------------------------------------------------------

export async function crearReserva(
  bdActual: BaseDatos,
  parametros: {
    zonaId: string
    unidadId: string
    personaId: string
    fecha: string
    horaInicio: string
    horaFin: string
    /** RN-111 — En una zona compartida, cuantas personas van. */
    personas?: number
    /** RN-124 — Marcó que acepta las condiciones de la zona. */
    aceptaCondiciones?: boolean
    /** RN-126 — Los nombres de sus invitados. */
    invitados?: string[]
    /** RN-470 — En un parqueadero de visitantes: la placa y a quién se espera. */
    placaVisitante?: string
    visitanteEsperado?: string
  },
): Promise<Resultado<Reserva>> {
  await esperar()
  const bd = clonar(bdActual)
  const zona = bd.zonasComunes.find((z) => z.id === parametros.zonaId)
  if (!zona) throw new ErrorDeNegocio('La zona comun no existe.')
  const franja = franjasDeZona(zona, parametros.fecha).find((f) => f.inicio === parametros.horaInicio)
  if (!franja) throw new ErrorDeNegocio('Ese turno no existe ese día en esta zona.')
  // Las reglas de la reserva se revisan otra vez aquí, con la misma función que
  // usa la pantalla: zona activa y abierta ese día (RN-107, RN-108, RN-114),
  // mora (RN-08), turno libre o con cupo (RN-09, RN-111, RN-113), anticipación
  // (RN-10) y cupo mensual. La pantalla avisa antes; esto es lo que no se salta
  // nadie, y lo que hereda un backend real (ADR-0003).
  const validacion = validarReserva({
    zona,
    fecha: parametros.fecha,
    horaInicio: parametros.horaInicio,
    unidadId: parametros.unidadId,
    cuotasDeLaUnidad: cuotasDe(bd, parametros.unidadId),
    reservas: bd.reservas,
    personas: parametros.personas ?? 1,
  })
  if (!validacion.valido) throw new ErrorDeNegocio(validacion.motivo ?? 'No se puede reservar ese turno.')
  // RN-124 — Si la zona tiene condiciones, se aceptan antes de reservar.
  const condiciones = condicionesDeLaZona(zona, bd.conceptosSancion)
  if (condiciones && !parametros.aceptaCondiciones) {
    throw new ErrorDeNegocio('Para reservar esta zona hay que aceptar sus condiciones.')
  }
  const invitados = parametros.invitados ?? []
  const motivoInvitados = motivoInvitadosInvalido(invitados, parametros.personas ?? 1)
  if (motivoInvitados) throw new ErrorDeNegocio(motivoInvitados)
  const motivoParqueadero = motivoParqueaderoInvalido(zona, parametros.placaVisitante)
  if (motivoParqueadero) throw new ErrorDeNegocio(motivoParqueadero)

  const reserva: Reserva = {
    id: nuevoId('rsv'),
    zonaId: parametros.zonaId,
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    fecha: parametros.fecha,
    horaInicio: parametros.horaInicio,
    // El fin sale del turno de la zona, no de lo que diga quien llama.
    horaFin: franja.fin,
    // Si la zona no requiere aprobacion, la reserva nace confirmada.
    estado: zona.requiereAprobacion ? 'solicitada' : 'confirmada',
    creadaEn: ahoraISO(),
    personas: parametros.personas ?? 1,
    // RN-118 — Lo que cuesta se fija al reservar.
    ...valoresDeLaReserva(zona),
    ...(condiciones ? { condicionesAceptadas: { aceptadasEn: ahoraISO(), texto: condiciones } } : {}),
    ...(invitados.length ? { invitados } : {}),
    ...(zona.parqueaderoVisitantes
      ? {
          placaVisitante: normalizarPlaca(parametros.placaVisitante ?? ''),
          visitanteEsperado: parametros.visitanteEsperado?.trim() || undefined,
        }
      : {}),
  }

  bd.reservas.push(reserva)
  return persistir(bd, reserva)
}

export async function cancelarReserva(
  bdActual: BaseDatos,
  reservaId: string,
): Promise<Resultado<Reserva>> {
  await esperar()
  const bd = clonar(bdActual)
  const reserva = bd.reservas.find((r) => r.id === reservaId)
  if (!reserva) throw new ErrorDeNegocio('La reserva no existe.')
  const zona = bd.zonasComunes.find((z) => z.id === reserva.zonaId)
  // RN-128 — Solo activa, sin cerrar y antes de su límite. Lo revisa el
  // repositorio, no solo el botón: así nadie esquiva el cobro ni el cierre.
  if (!sePuedeCancelar(reserva, zona)) {
    throw new ErrorDeNegocio(
      reserva.cierre || !reservaOcupaFranja(reserva)
        ? 'Esa reserva ya no se puede cancelar.'
        : 'Ya pasó el límite para cancelar esta reserva.',
    )
  }
  // RN-112 — Si cancela dentro del plazo con multa, queda anotado; no se multa aqui.
  const conceptos = zona ? conceptosDe(bd, zona.copropiedadId) : []
  if (multaAlCancelar(reserva, zona, conceptos)) reserva.canceladaFueraDePlazo = true
  reserva.estado = 'cancelada'
  reserva.canceladaEn = ahoraISO()
  return persistir(bd, reserva)
}

export async function decidirReserva(
  bdActual: BaseDatos,
  reservaId: string,
  decision: 'confirmada' | 'rechazada',
  motivoRechazo?: string,
): Promise<Resultado<Reserva>> {
  await esperar()
  const bd = clonar(bdActual)
  const reserva = bd.reservas.find((r) => r.id === reservaId)
  if (!reserva) throw new ErrorDeNegocio('La reserva no existe.')
  if (reserva.estado !== 'solicitada') {
    throw new ErrorDeNegocio('Solo se pueden decidir reservas en estado solicitada.')
  }
  reserva.estado = decision
  if (decision === 'rechazada') reserva.motivoRechazo = motivoRechazo || 'Sin motivo registrado'
  // RN-123 — Al residente le llega la respuesta.
  const zona = bd.zonasComunes.find((z) => z.id === reserva.zonaId)
  if (zona) {
    const copropiedad = bd.copropiedades.find((c) => c.id === zona.copropiedadId)?.nombre ?? 'La copropiedad'
    avisarAPersona(bd, {
      copropiedadId: zona.copropiedadId,
      personaId: reserva.personaId,
      texto: textoReservaDecidida(reserva, zona, decision, reserva.motivoRechazo, copropiedad),
      motivo: 'reserva_decidida',
      reservaId: reserva.id,
    })
  }
  return persistir(bd, reserva)
}

/** RN-126 — Quien reservó cambia la lista de invitados, hasta que empiece el turno. */
export async function editarInvitados(
  bdActual: BaseDatos,
  parametros: { reservaId: string; invitados: string[] },
): Promise<Resultado<Reserva>> {
  await esperar()
  const bd = clonar(bdActual)
  const reserva = bd.reservas.find((r) => r.id === parametros.reservaId)
  if (!reserva) throw new ErrorDeNegocio('La reserva no existe.')
  if (!puedeEditarInvitados(reserva)) throw new ErrorDeNegocio('La lista se cambia hasta que empiece el turno.')
  const motivo = motivoInvitadosInvalido(parametros.invitados, reserva.personas ?? 1)
  if (motivo) throw new ErrorDeNegocio(motivo)
  reserva.invitados = parametros.invitados.length ? parametros.invitados : undefined
  return persistir(bd, reserva)
}

// ---------------------------------------------------------------------------
// La plata de la reserva — RN-119 a RN-121
// ---------------------------------------------------------------------------

/** RN-120 — La administración recibió el depósito. */
export async function registrarDepositoRecibido(
  bdActual: BaseDatos,
  reservaId: string,
): Promise<Resultado<Reserva>> {
  await esperar()
  const bd = clonar(bdActual)
  const reserva = bd.reservas.find((r) => r.id === reservaId)
  if (!reserva) throw new ErrorDeNegocio('La reserva no existe.')
  if (!reserva.deposito) throw new ErrorDeNegocio('Esa reserva no pide depósito.')
  if (reserva.depositoRecibidoEn) throw new ErrorDeNegocio('El depósito ya estaba recibido.')
  if (reserva.estado !== 'confirmada') throw new ErrorDeNegocio('Solo se recibe el depósito de una reserva confirmada.')
  reserva.depositoRecibidoEn = ahoraISO()
  return persistir(bd, reserva)
}

/**
 * RN-119 a RN-121 — Cierra la reserva después del turno: genera el cobro por
 * uso, devuelve o retiene el depósito y, si se pide, abre el proceso.
 */
export async function cerrarReserva(
  bdActual: BaseDatos,
  parametros: {
    reservaId: string
    resultado: 'usada' | 'no_se_presento'
    estadoZona?: 'bien' | 'con_novedades'
    observaciones?: string
    foto?: string
    retener?: number
    motivoRetencion?: string
    registradoPor: string
    abrirProceso?: boolean
  },
): Promise<Resultado<{ reserva: Reserva; cuota?: Cuota; sancion?: Sancion }>> {
  await esperar()
  const bd = clonar(bdActual)
  const reserva = bd.reservas.find((r) => r.id === parametros.reservaId)
  if (!reserva) throw new ErrorDeNegocio('La reserva no existe.')
  const zona = bd.zonasComunes.find((z) => z.id === reserva.zonaId)
  if (!zona) throw new ErrorDeNegocio('La zona de esa reserva no existe.')
  const invalido = motivoCierreReservaInvalido(reserva, parametros)
  if (invalido) throw new ErrorDeNegocio(invalido)

  const ahora = ahoraISO()
  const noSePresento = parametros.resultado === 'no_se_presento'

  // RN-119 — El cobro por uso, en el estado de cuenta.
  let cuota: Cuota | undefined
  if (reserva.valorUso) {
    const hoy = hoyISO()
    const origen = zona.respaldoCobro?.origen
    cuota = {
      id: nuevoId('cuo'),
      unidadId: reserva.unidadId,
      periodo: hoy.slice(0, 7),
      tipo: 'uso_zona',
      concepto: `Uso de ${zona.nombre} · ${fechaCorta(reserva.fecha)}`,
      valor: reserva.valorUso,
      saldo: reserva.valorUso,
      fechaVencimiento: sumarDias(hoy, DIAS_PARA_PAGAR_USO),
      estado: 'pendiente',
      ...(origen === 'reglamento' || origen === 'asamblea' ? { origen } : {}),
      ...(zona.respaldoCobro ? { referencia: zona.respaldoCobro.referencia } : {}),
      justificacion: justificacionCobroUso(reserva, zona, noSePresento),
    }
    bd.cuotas.push(cuota)
  }

  // RN-120 — El depósito: completo si no se usó o quedó bien; si no, lo que se retiene.
  const recibido = reserva.depositoRecibidoEn ? (reserva.deposito ?? 0) : 0
  const retenido = noSePresento ? 0 : Math.min(parametros.retener ?? 0, recibido)
  reserva.cierre = {
    resultado: parametros.resultado,
    registradoEn: ahora,
    registradoPor: parametros.registradoPor,
    ...(noSePresento
      ? {}
      : {
          estadoZona: parametros.estadoZona,
          ...(parametros.observaciones?.trim() ? { observaciones: parametros.observaciones.trim() } : {}),
          ...(parametros.foto ? { foto: { imagen: parametros.foto, adjuntadoEn: ahora } } : {}),
        }),
    ...(cuota ? { cuotaUsoId: cuota.id } : {}),
    ...(recibido
      ? {
          depositoDevuelto: recibido - retenido,
          ...(retenido ? { depositoRetenido: retenido, motivoRetencion: parametros.motivoRetencion!.trim() } : {}),
        }
      : {}),
  }

  if (!parametros.abrirProceso) return persistir(bd, { reserva, cuota })

  // RN-121 — El proceso por la multa, con el mismo camino que cualquier sanción.
  const conProceso = await abrirProcesoPorReservaEn(bd, reserva.id, parametros.registradoPor)
  return persistir(conProceso.bd, {
    reserva: conProceso.bd.reservas.find((r) => r.id === reserva.id)!,
    cuota,
    sancion: conProceso.datos,
  })
}

/** RN-121 — Abre el proceso por la multa de una reserva (no se presentó o canceló fuera de plazo). */
export async function abrirProcesoPorReserva(
  bdActual: BaseDatos,
  parametros: { reservaId: string; impuestaPor: string },
): Promise<Resultado<Sancion>> {
  return abrirProcesoPorReservaEn(clonar(bdActual), parametros.reservaId, parametros.impuestaPor)
}

async function abrirProcesoPorReservaEn(
  bd: BaseDatos,
  reservaId: string,
  impuestaPor: string,
): Promise<Resultado<Sancion>> {
  const reserva = bd.reservas.find((r) => r.id === reservaId)
  if (!reserva) throw new ErrorDeNegocio('La reserva no existe.')
  const zona = bd.zonasComunes.find((z) => z.id === reserva.zonaId)
  if (!zona || !puedeAbrirProcesoPorReserva(reserva, zona)) {
    throw new ErrorDeNegocio('Esa reserva no tiene un proceso por abrir.')
  }
  const resultado = await imponerSancion(bd, {
    copropiedadId: zona.copropiedadId,
    unidadId: reserva.unidadId,
    conceptoId: zona.multaNoCancelar!.conceptoId,
    hechos: hechosDeLaReserva(reserva, zona),
    impuestaPor,
    // RN-498 — Los hechos son del día de la reserva.
    fechaHechos: reserva.fecha < hoyISO() ? reserva.fecha : hoyISO(),
  })
  const enLaNueva = resultado.bd.reservas.find((r) => r.id === reservaId)!
  enLaNueva.sancionId = resultado.datos.id
  return persistir(resultado.bd, resultado.datos)
}

// ---------------------------------------------------------------------------
// CU-R-07 / CU-R-08 / CU-A-07 — PQRS
// ---------------------------------------------------------------------------

export async function crearPqrs(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    unidadId: string
    personaId: string
    tipo: TipoPqrs
    categoria: CategoriaPqrs
    asunto: string
    descripcion: string
    /** CU-R-40 — Reportar un daño: la foto y dónde está. */
    foto?: string
    ubicacion?: string
  },
): Promise<Resultado<Pqrs>> {
  await esperar()
  const bd = clonar(bdActual)
  const hoy = hoyISO()
  const consecutivo = bd.consecutivos.pqrs

  const pqrs: Pqrs = {
    id: nuevoId('pqr'),
    // RN-12: radicado consecutivo por copropiedad.
    radicado: `PQRS-${hoy.slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`,
    copropiedadId: parametros.copropiedadId,
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    tipo: parametros.tipo,
    categoria: parametros.categoria,
    asunto: parametros.asunto,
    descripcion: parametros.descripcion,
    estado: 'abierta',
    fechaRadicacion: ahoraISO(),
    // RN-13: SLA de 15 dias calendario.
    fechaLimite: calcularFechaLimite(hoy),
    mensajes: [],
    foto: parametros.foto ? { imagen: parametros.foto, adjuntadoEn: ahoraISO() } : undefined,
    ubicacion: parametros.ubicacion?.trim() || undefined,
  }

  bd.pqrs.unshift(pqrs)
  bd.consecutivos.pqrs = consecutivo + 1
  return persistir(bd, pqrs)
}

export async function responderPqrs(
  bdActual: BaseDatos,
  parametros: {
    pqrsId: string
    autor: 'residente' | 'administracion'
    autorNombre: string
    texto: string
  },
): Promise<Resultado<Pqrs>> {
  await esperar()
  const bd = clonar(bdActual)
  const pqrs = bd.pqrs.find((p) => p.id === parametros.pqrsId)
  if (!pqrs) throw new ErrorDeNegocio('La PQRS no existe.')
  if (pqrs.estado === 'cerrada') throw new ErrorDeNegocio('La PQRS esta cerrada.')

  pqrs.mensajes.push({
    id: nuevoId('msg'),
    autor: parametros.autor,
    autorNombre: parametros.autorNombre,
    texto: parametros.texto,
    fecha: ahoraISO(),
  })

  // RN-24: la primera respuesta de la administracion pasa la PQRS a en_gestion.
  if (parametros.autor === 'administracion' && pqrs.estado === 'abierta') {
    pqrs.estado = 'en_gestion'
  }

  return persistir(bd, pqrs)
}

export async function cambiarEstadoPqrs(
  bdActual: BaseDatos,
  pqrsId: string,
  estado: Pqrs['estado'],
): Promise<Resultado<Pqrs>> {
  await esperar()
  const bd = clonar(bdActual)
  const pqrs = bd.pqrs.find((p) => p.id === pqrsId)
  if (!pqrs) throw new ErrorDeNegocio('La PQRS no existe.')
  pqrs.estado = estado
  return persistir(bd, pqrs)
}

// ---------------------------------------------------------------------------
// CU-R-09 / CU-A-08 — Comunicados
// ---------------------------------------------------------------------------

export async function publicarComunicado(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    titulo: string
    cuerpo: string
    categoria: CategoriaComunicado
    fijado: boolean
    vigenteHasta?: string
    autor: string
    /** RN-493 — A quién va; sin destino, a todo el edificio. */
    destino?: DestinoComunicado
  },
): Promise<Resultado<Comunicado>> {
  await esperar()
  const bd = clonar(bdActual)
  // RN-503 — Un comunicado lo ven todos: no lleva correos, celulares ni documentos de personas.
  const dato = datoPersonalEnTexto(`${parametros.titulo} ${parametros.cuerpo}`)
  if (dato) {
    throw new ErrorDeNegocio(
      `El comunicado lo ve todo el edificio: quita el ${dato === 'correo' ? 'correo' : dato === 'celular' ? 'celular' : 'número de documento'}. Lo de una persona se le dice solo a ella.`,
    )
  }
  if (parametros.destino) {
    const deLaTorre = bd.unidades.filter((u) => u.copropiedadId === parametros.copropiedadId && u.torre === parametros.destino!.torre)
    if (deLaTorre.length === 0) throw new ErrorDeNegocio('Escoge una torre del edificio.')
    if (parametros.destino.alcance === 'piso' && !deLaTorre.some((u) => pisosDeUnidad(u).includes((parametros.destino as { piso: number }).piso))) {
      throw new ErrorDeNegocio('En ese piso de la torre no hay unidades.')
    }
  }
  const comunicado: Comunicado = {
    id: nuevoId('com'),
    copropiedadId: parametros.copropiedadId,
    titulo: parametros.titulo,
    cuerpo: parametros.cuerpo,
    categoria: parametros.categoria,
    fijado: parametros.fijado,
    fechaPublicacion: ahoraISO(),
    vigenteHasta: parametros.vigenteHasta,
    autor: parametros.autor,
    leidoPor: [],
    ...(parametros.destino ? { destino: parametros.destino } : {}),
  }
  bd.comunicados.unshift(comunicado)
  return persistir(bd, comunicado)
}

/**
 * RN-403 — La administración dice qué otros pisos ocupa un dúplex y si tiene otra entrada. Es información: no
 * cambia coeficiente, cartera ni voto. Sin otros pisos, la unidad vuelve a ser de un solo piso.
 */
export async function configurarPisosDeUnidad(
  bdActual: BaseDatos,
  parametros: { unidadId: string; personaId: string; otrosPisos: number[]; otraEntrada?: number },
): Promise<Resultado<Unidad>> {
  await esperar()
  const bd = clonar(bdActual)
  const unidad = bd.unidades.find((u) => u.id === parametros.unidadId)
  if (!unidad) throw new ErrorDeNegocio('Esa unidad no existe.')
  if (!esAdministracion(bd, parametros.personaId, unidad.copropiedadId)) throw new ErrorDeNegocio('Los pisos de una unidad los dice la administración.')
  const pisoMaximo = Math.max(...bd.unidades.filter((u) => u.copropiedadId === unidad.copropiedadId && u.torre === unidad.torre).map(pisoDeUnidad))
  const otros = [...new Set(parametros.otrosPisos)].sort((a, b) => a - b)
  const motivo = motivoPisosDeUnidadInvalidos({ pisoEntrada: pisoDeUnidad(unidad), otrosPisos: otros, otraEntrada: parametros.otraEntrada, pisoMaximo })
  if (motivo) throw new ErrorDeNegocio(motivo)
  if (otros.length) unidad.otrosPisos = otros
  else delete unidad.otrosPisos
  if (otros.length && parametros.otraEntrada !== undefined) unidad.otraEntrada = parametros.otraEntrada
  else delete unidad.otraEntrada
  return persistir(bd, unidad)
}

/**
 * Cuanto del almacenamiento del demo va ocupado, para avisar antes de que se
 * llene (ADR-0009). Solo tiene sentido mientras los datos vivan en el
 * navegador: con backend, las fotos van a un archivo y esto desaparece.
 */
export function ocupacionDelDemo(bd: BaseDatos): { porcentaje: number; usadoKB: number; limiteKB: number } {
  const o = ocupacion(bd)
  return { porcentaje: o.porcentaje, usadoKB: Math.round(o.usado / 1024), limiteKB: Math.round(o.limite / 1024) }
}

// ---------------------------------------------------------------------------
// Proyectos — CU-A-28 · RN-100, RN-101
// ---------------------------------------------------------------------------

/** CU-A-28 — El administrador registra un proyecto. Nace planeado, sin avances. */
export async function crearProyecto(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    nombre: string
    descripcion: string
    responsable?: string
    fechaInicio?: FechaISO
    fechaFinPrevista?: FechaISO
    presupuesto?: number
    financiacion?: FinanciacionProyecto
    creadoPor: string
  },
): Promise<Resultado<Proyecto>> {
  await esperar()
  const bd = clonar(bdActual)
  if (parametros.nombre.trim().length < 3) throw new ErrorDeNegocio('Ponle nombre al proyecto.')
  if (parametros.descripcion.trim().length < 10) {
    throw new ErrorDeNegocio('Describe el proyecto: es lo primero que lee el propietario.')
  }
  if (
    parametros.fechaInicio &&
    parametros.fechaFinPrevista &&
    parametros.fechaFinPrevista < parametros.fechaInicio
  ) {
    throw new ErrorDeNegocio('La fecha prevista de fin no puede ser anterior al inicio.')
  }
  if (parametros.presupuesto !== undefined && parametros.presupuesto < 0) {
    throw new ErrorDeNegocio('El presupuesto no puede ser negativo.')
  }
  const proyecto: Proyecto = {
    id: nuevoId('pro'),
    copropiedadId: parametros.copropiedadId,
    nombre: parametros.nombre.trim(),
    descripcion: parametros.descripcion.trim(),
    responsable: parametros.responsable?.trim() || undefined,
    fechaInicio: parametros.fechaInicio || undefined,
    fechaFinPrevista: parametros.fechaFinPrevista || undefined,
    presupuesto: parametros.presupuesto,
    financiacion: parametros.financiacion
      ? { fuente: parametros.financiacion.fuente, detalle: parametros.financiacion.detalle?.trim() || undefined }
      : undefined,
    avances: [],
    preguntas: [],
    creadoPor: parametros.creadoPor,
    creadoEn: ahoraISO(),
  }
  bd.proyectos.unshift(proyecto)
  return persistir(bd, proyecto)
}

/**
 * CU-A-28 — Registrar un avance, y **contarlo** (RN-101).
 *
 * Tres cosas pasan de una vez, y por eso viven en una sola operacion: el
 * avance queda en el proyecto (RN-100: no se edita, se corrige con otro); se
 * publica un comunicado en la cartelera, enlazado al tablero; y sale un
 * mensaje al celular de cada propietario que lo tenga. Los que no tengan
 * celular no reciben mensaje, y se dice cuantos fueron.
 */
export async function registrarAvanceProyecto(
  bdActual: BaseDatos,
  parametros: {
    proyectoId: string
    porcentaje: number
    titulo: string
    detalle: string
    foto?: string
    /** RN-238 — Lo pagado acumulado de la obra, si se sabe. */
    pagado?: number
    registradoPor: string
  },
): Promise<Resultado<{ proyecto: Proyecto; avance: AvanceProyecto; avisados: number; sinCelular: number }>> {
  await esperar()
  const bd = clonar(bdActual)
  const proyecto = bd.proyectos.find((p) => p.id === parametros.proyectoId)
  if (!proyecto) throw new ErrorDeNegocio('Ese proyecto no existe.')
  const motivo = motivoAvanceInvalido(proyecto, parametros)
  if (motivo) throw new ErrorDeNegocio(motivo)

  const ahora = ahoraISO()
  const copropiedad = bd.copropiedades.find((c) => c.id === proyecto.copropiedadId)
  const nombreCopropiedad = copropiedad?.nombre ?? 'La copropiedad'

  // El comunicado: mismo canal que todo lo demas que dice la administracion.
  const comunicado: Comunicado = {
    id: nuevoId('com'),
    copropiedadId: proyecto.copropiedadId,
    titulo: `${proyecto.nombre}: ${parametros.porcentaje} %`,
    cuerpo: `${parametros.titulo.trim()}${parametros.detalle.trim() ? `. ${parametros.detalle.trim()}` : '.'}`,
    categoria: 'proyecto',
    fijado: false,
    fechaPublicacion: ahora,
    autor: 'Administración',
    leidoPor: [],
    proyectoId: proyecto.id,
  }
  bd.comunicados.unshift(comunicado)

  const avance: AvanceProyecto = {
    id: nuevoId('avn'),
    fecha: ahora,
    porcentaje: parametros.porcentaje,
    titulo: parametros.titulo.trim(),
    detalle: parametros.detalle.trim(),
    foto: parametros.foto ? { imagen: parametros.foto, adjuntadoEn: ahora } : undefined,
    registradoPor: parametros.registradoPor,
    comunicadoId: comunicado.id,
    pagado: parametros.pagado,
  }
  proyecto.avances.push(avance)

  // El mensaje, a cada propietario vigente con celular. Un propietario con
  // varias unidades recibe uno solo: se avisa a personas, no a unidades.
  const unidades = new Set(bd.unidades.filter((u) => u.copropiedadId === proyecto.copropiedadId).map((u) => u.id))
  const propietarios = new Set(
    bd.residencias
      .filter((r) => unidades.has(r.unidadId) && r.rol === 'propietario' && residenciaVigente(r))
      .map((r) => r.personaId),
  )
  const texto = textoAvanceProyecto(proyecto, avance, nombreCopropiedad)
  let avisados = 0
  let sinCelular = 0
  for (const personaId of propietarios) {
    const avisado = avisarAPersona(bd, {
      copropiedadId: proyecto.copropiedadId,
      personaId,
      texto,
      motivo: 'avance_proyecto',
      proyectoId: proyecto.id,
      ahora,
    })
    if (avisado) avisados += 1
    else sinCelular += 1
  }

  return persistir(bd, { proyecto, avance, avisados, sinCelular })
}

/**
 * CU-R-32 · RN-239 — Un propietario (o arrendatario) pregunta sobre la obra.
 * La pregunta queda en el proyecto; solo la ve quien la hizo hasta que la
 * administracion responda.
 */
export async function preguntarSobreProyecto(
  bdActual: BaseDatos,
  parametros: { proyectoId: string; personaId: string; unidadId: string; texto: string },
): Promise<Resultado<PreguntaProyecto>> {
  await esperar()
  const bd = clonar(bdActual)
  const proyecto = bd.proyectos.find((p) => p.id === parametros.proyectoId)
  if (!proyecto) throw new ErrorDeNegocio('Ese proyecto no existe.')
  if (!puedeManejarUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('Las preguntas sobre las obras las hacen el propietario o el arrendatario.')
  }
  const motivo = motivoPreguntaInvalida(parametros.texto)
  if (motivo) throw new ErrorDeNegocio(motivo)
  const pregunta: PreguntaProyecto = {
    id: nuevoId('prg'),
    personaId: parametros.personaId,
    unidadId: parametros.unidadId,
    texto: parametros.texto.trim(),
    fecha: ahoraISO(),
  }
  proyecto.preguntas = [...(proyecto.preguntas ?? []), pregunta]
  return persistir(bd, pregunta)
}

/**
 * CU-A-28 · RN-239 — La administracion responde. La respuesta queda a la vista
 * de todos los propietarios (sin el nombre de quien pregunto) y a quien
 * pregunto le llega un mensaje. No se edita: si hay algo que agregar, se
 * publica en el siguiente avance.
 */
export async function responderPreguntaProyecto(
  bdActual: BaseDatos,
  parametros: { proyectoId: string; preguntaId: string; personaId: string; texto: string },
): Promise<Resultado<PreguntaProyecto>> {
  await esperar()
  const bd = clonar(bdActual)
  const proyecto = bd.proyectos.find((p) => p.id === parametros.proyectoId)
  const pregunta = proyecto?.preguntas?.find((p) => p.id === parametros.preguntaId)
  if (!proyecto || !pregunta) throw new ErrorDeNegocio('Esa pregunta no existe.')
  if (pregunta.respuesta) throw new ErrorDeNegocio('Esa pregunta ya tiene respuesta.')
  const motivo = motivoPreguntaInvalida(parametros.texto, 'respuesta')
  if (motivo) throw new ErrorDeNegocio(motivo)
  const ahora = ahoraISO()
  pregunta.respuesta = { texto: parametros.texto.trim(), respondidoPor: parametros.personaId, fecha: ahora }
  const copropiedad = bd.copropiedades.find((c) => c.id === proyecto.copropiedadId)
  avisarAPersona(bd, {
    copropiedadId: proyecto.copropiedadId,
    personaId: pregunta.personaId,
    texto: textoRespuestaProyecto(proyecto, copropiedad?.nombre ?? 'La copropiedad'),
    motivo: 'respuesta_proyecto',
    proyectoId: proyecto.id,
    ahora,
  })
  return persistir(bd, pregunta)
}

export async function marcarComunicadoLeido(
  bdActual: BaseDatos,
  comunicadoId: string,
  personaId: string,
): Promise<Resultado<Comunicado | undefined>> {
  const bd = clonar(bdActual)
  const comunicado = bd.comunicados.find((c) => c.id === comunicadoId)
  if (comunicado && !comunicado.leidoPor.includes(personaId)) {
    comunicado.leidoPor.push(personaId)
  }
  return persistir(bd, comunicado)
}

// ---------------------------------------------------------------------------
// CU-R-11 / CU-A-09 — Correspondencia
// ---------------------------------------------------------------------------

export async function registrarCorrespondencia(
  bdActual: BaseDatos,
  parametros: {
    unidadId: string
    tipo: TipoCorrespondencia
    remitente: string
    observaciones: string
    /** Quien la recibe del mensajero: la porteria de turno (RN-52). */
    registradoPor: string
  },
): Promise<Resultado<Correspondencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro: Correspondencia = {
    id: nuevoId('cor'),
    unidadId: parametros.unidadId,
    tipo: parametros.tipo,
    remitente: parametros.remitente,
    observaciones: parametros.observaciones,
    fechaRecepcion: ahoraISO(),
    registradoPor: parametros.registradoPor,
    estado: 'en_porteria',
  }
  bd.correspondencia.unshift(registro)
  return persistir(bd, registro)
}

export async function entregarCorrespondencia(
  bdActual: BaseDatos,
  correspondenciaId: string,
  recibidoPor: string,
  /** RN-485 — La persona de la unidad que se lo lleva, si es de la unidad. */
  recibidoPorPersonaId?: string,
): Promise<Resultado<Correspondencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.correspondencia.find((c) => c.id === correspondenciaId)
  if (!registro) throw new ErrorDeNegocio('El registro no existe.')
  // RN-25: la correspondencia entregada no se edita.
  if (registro.estado === 'entregada') throw new ErrorDeNegocio('Ya fue entregada.')
  if (recibidoPorPersonaId) {
    // RN-485 — Solo alguien que hoy está en la unidad del envío.
    const deLaUnidad = bd.residencias.some((r) => r.unidadId === registro.unidadId && r.personaId === recibidoPorPersonaId && residenciaVigente(r))
    if (!deLaUnidad) throw new ErrorDeNegocio('Esa persona no está en la unidad del envío.')
    registro.recibidoPorPersonaId = recibidoPorPersonaId
  } else if (recibidoPor.trim().length < 3) {
    throw new ErrorDeNegocio('Escribe el nombre y el documento de quien se lo lleva.')
  }
  registro.estado = 'entregada'
  registro.recibidoPor = recibidoPor
  registro.fechaEntrega = ahoraISO()
  return persistir(bd, registro)
}

/**
 * CU-R-11 — El residente confirma que recibio el paquete (RN-103).
 *
 * Si porteria ya lo habia entregado, queda confirmado. Si no, la confirmacion
 * **es** la entrega: el residente lo tiene, y `recibidoPor` queda con su
 * nombre. La correspondencia entregada no se edita (RN-25); esto no la edita,
 * la cierra.
 */
export async function confirmarRecepcionCorrespondencia(
  bdActual: BaseDatos,
  parametros: {
    correspondenciaId: string
    personaId: string
    /** RN-419 — Llegó bien (lo de siempre) o con un problema, y entonces la nota es obligatoria. */
    recepcion?: 'bien' | 'con_problema'
    nota?: string
  },
): Promise<Resultado<Correspondencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.correspondencia.find((c) => c.id === parametros.correspondenciaId)
  if (!registro) throw new ErrorDeNegocio('El registro no existe.')
  if (registro.confirmadoEn) throw new ErrorDeNegocio('Ya confirmaste que lo recibiste.')
  if (!puedeConfirmarRecepcion(registro, bd.residencias, parametros.personaId)) {
    throw new ErrorDeNegocio('Solo un residente de esa unidad puede confirmar que lo recibio.')
  }
  const ahora = ahoraISO()
  const persona = bd.personas.find((p) => p.id === parametros.personaId)
  if (registro.estado !== 'entregada') {
    registro.estado = 'entregada'
    registro.recibidoPor = persona ? `${persona.nombres} ${persona.apellidos}` : 'El residente'
    registro.fechaEntrega = ahora
  }
  if (parametros.recepcion === 'con_problema' && (parametros.nota ?? '').trim().length < 5) {
    throw new ErrorDeNegocio('Cuenta qué encontraste: dañado, abierto o incompleto.')
  }
  registro.confirmadoPor = parametros.personaId
  registro.confirmadoEn = ahora
  registro.recepcion = parametros.recepcion ?? 'bien'
  if (registro.recepcion === 'con_problema') registro.notaRecepcion = parametros.nota!.trim()
  return persistir(bd, registro)
}

/** RN-419 — Si quedó en la unidad equivocada, solo la portería la cambia, mientras siga en la portería. */
export async function cambiarUnidadCorrespondencia(
  bdActual: BaseDatos,
  parametros: { correspondenciaId: string; unidadId: string; personaId: string },
): Promise<Resultado<Correspondencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.correspondencia.find((c) => c.id === parametros.correspondenciaId)
  if (!registro) throw new ErrorDeNegocio('El registro no existe.')
  if (registro.estado !== 'en_porteria') throw new ErrorDeNegocio('Ya se entregó: no se cambia la unidad.')
  const actual = bd.unidades.find((u) => u.id === registro.unidadId)
  const nueva = bd.unidades.find((u) => u.id === parametros.unidadId)
  if (!nueva || nueva.copropiedadId !== actual?.copropiedadId) throw new ErrorDeNegocio('Escoge una unidad del edificio.')
  if (nueva.id === registro.unidadId) throw new ErrorDeNegocio('Ya está en esa unidad.')
  registro.cambiosUnidad = [...(registro.cambiosUnidad ?? []), { de: registro.unidadId, a: nueva.id, por: parametros.personaId, en: ahoraISO() }]
  registro.unidadId = nueva.id
  return persistir(bd, registro)
}

/**
 * RN-420 — El paquete registrado que no aparece: la unidad y la portería dejan la novedad sobre ese mismo paquete
 * y cada una ve lo que escribió la otra. Si la portería dijo que apareció y sigue sin aparecer, se puede volver a abrir.
 */
export async function dejarNovedadCorrespondencia(
  bdActual: BaseDatos,
  parametros: { correspondenciaId: string; personaId: string; autor: 'unidad' | 'porteria'; texto: string },
): Promise<Resultado<Correspondencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.correspondencia.find((c) => c.id === parametros.correspondenciaId)
  if (!registro) throw new ErrorDeNegocio('El registro no existe.')
  if (registro.estado !== 'en_porteria') throw new ErrorDeNegocio('Ese paquete ya se entregó.')
  if (registro.novedadEstado === 'no_aparecio') {
    throw new ErrorDeNegocio('La portería ya dijo que no apareció: el paso siguiente es una PQRS a la administración.')
  }
  if (parametros.texto.trim().length < 5) throw new ErrorDeNegocio('Cuenta qué pasó.')
  registro.novedades = [...(registro.novedades ?? []), { autor: parametros.autor, personaId: parametros.personaId, texto: parametros.texto.trim(), fecha: ahoraISO() }]
  registro.novedadEstado = 'abierta'
  return persistir(bd, registro)
}

/** RN-420 — La portería cierra la novedad: apareció (sigue la entrega normal) o no apareció (sigue la PQRS). */
export async function cerrarNovedadCorrespondencia(
  bdActual: BaseDatos,
  parametros: { correspondenciaId: string; personaId: string; aparecio: boolean; texto?: string },
): Promise<Resultado<Correspondencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.correspondencia.find((c) => c.id === parametros.correspondenciaId)
  if (!registro) throw new ErrorDeNegocio('El registro no existe.')
  if (registro.novedadEstado !== 'abierta') throw new ErrorDeNegocio('No hay una novedad abierta.')
  registro.novedades = [
    ...(registro.novedades ?? []),
    { autor: 'porteria', personaId: parametros.personaId, texto: parametros.texto?.trim() || (parametros.aparecio ? 'Apareció.' : 'No apareció.'), fecha: ahoraISO() },
  ]
  registro.novedadEstado = parametros.aparecio ? 'aparecio' : 'no_aparecio'
  return persistir(bd, registro)
}

// ---------------------------------------------------------------------------
// Zonas comunes: sus fotos — CU-A-10 (parcial) · RN-104
// ---------------------------------------------------------------------------

export async function agregarFotoZona(
  bdActual: BaseDatos,
  parametros: { zonaId: string; imagen: string },
): Promise<Resultado<ZonaComun>> {
  await esperar()
  const bd = clonar(bdActual)
  const zona = bd.zonasComunes.find((z) => z.id === parametros.zonaId)
  if (!zona) throw new ErrorDeNegocio('Esa zona no existe.')
  if (!parametros.imagen) throw new ErrorDeNegocio('Falta la foto.')
  if (!puedeAgregarFotoZona(zona)) {
    throw new ErrorDeNegocio(`Una zona lleva hasta ${MAXIMO_FOTOS_ZONA} fotos. Quita una para agregar otra.`)
  }
  zona.fotos = [...(zona.fotos ?? []), { imagen: parametros.imagen, adjuntadoEn: ahoraISO() }]
  return persistir(bd, zona)
}

/** CU-A-10 (parcial) — Las especificaciones generales de la zona (RN-104). */
export async function editarEspecificacionesZona(
  bdActual: BaseDatos,
  parametros: { zonaId: string; especificaciones: string },
): Promise<Resultado<ZonaComun>> {
  await esperar()
  const bd = clonar(bdActual)
  const zona = bd.zonasComunes.find((z) => z.id === parametros.zonaId)
  if (!zona) throw new ErrorDeNegocio('Esa zona no existe.')
  const texto = parametros.especificaciones.trim()
  if (texto.length > MAXIMO_ESPECIFICACIONES) {
    throw new ErrorDeNegocio(`Las especificaciones caben en ${MAXIMO_ESPECIFICACIONES} caracteres: lo que el residente alcanza a leer antes de reservar.`)
  }
  zona.especificaciones = texto || undefined
  return persistir(bd, zona)
}

/** Las fotos son configuracion: quitar una no borra ninguna historia (RN-104). */
export async function quitarFotoZona(
  bdActual: BaseDatos,
  parametros: { zonaId: string; adjuntadoEn: string },
): Promise<Resultado<ZonaComun>> {
  await esperar()
  const bd = clonar(bdActual)
  const zona = bd.zonasComunes.find((z) => z.id === parametros.zonaId)
  if (!zona) throw new ErrorDeNegocio('Esa zona no existe.')
  const antes = zona.fotos?.length ?? 0
  zona.fotos = (zona.fotos ?? []).filter((f) => f.adjuntadoEn !== parametros.adjuntadoEn)
  if (zona.fotos.length === antes) throw new ErrorDeNegocio('Esa foto ya no está.')
  return persistir(bd, zona)
}

// ---------------------------------------------------------------------------
// Zonas comunes: crearlas, cambiarlas, desactivarlas — CU-A-10 · RN-105 a RN-107
// ---------------------------------------------------------------------------

/**
 * Lo que se guarda: sin espacios sobrantes, y sin cobro, depósito ni respaldo
 * cuando no aplican (RN-109). Las claves van siempre, aunque vacías, para que
 * editar una zona también pueda quitarle el cobro o la multa.
 */
function datosZonaLimpios(datos: DatosZona): DatosZona {
  const valorUso = datos.valorUso || undefined
  const deposito = datos.deposito || undefined
  const respaldo = datos.respaldoCobro
  return {
    ...datos,
    nombre: datos.nombre.trim(),
    descripcion: datos.descripcion.trim(),
    valorUso,
    deposito,
    respaldoCobro:
      (valorUso || deposito) && respaldo
        ? {
            origen: respaldo.origen,
            referencia: respaldo.referencia.trim(),
            ...(respaldo.origen === 'otro' ? { documento: respaldo.documento?.trim() } : {}),
          }
        : undefined,
    multaNoCancelar: datos.multaNoCancelar,
  }
}

function conceptosDe(bd: BaseDatos, copropiedadId: string) {
  return bd.conceptosSancion.filter((c) => c.copropiedadId === copropiedadId)
}

/** CU-A-10 — Una zona nueva, que nace activa y recibe reservas de una vez (RN-105). */
export async function crearZona(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; datos: DatosZona },
): Promise<Resultado<ZonaComun>> {
  await esperar()
  const bd = clonar(bdActual)
  const zonas = bd.zonasComunes.filter((z) => z.copropiedadId === parametros.copropiedadId)
  const motivo = motivoZonaInvalida(parametros.datos, zonas, undefined, conceptosDe(bd, parametros.copropiedadId))
  if (motivo) throw new ErrorDeNegocio(motivo)
  const zona: ZonaComun = {
    id: nuevoId('zon'),
    copropiedadId: parametros.copropiedadId,
    icono: 'zona',
    ...datosZonaLimpios(parametros.datos),
  }
  bd.zonasComunes.push(zona)
  return persistir(bd, zona)
}

/**
 * CU-A-10 — Cambia las reglas de una zona. RN-106: no recorre las reservas;
 * las ya hechas se respetan tal como se pidieron.
 */
export async function editarZona(
  bdActual: BaseDatos,
  parametros: { zonaId: string; datos: DatosZona },
): Promise<Resultado<ZonaComun>> {
  await esperar()
  const bd = clonar(bdActual)
  const zona = bd.zonasComunes.find((z) => z.id === parametros.zonaId)
  if (!zona) throw new ErrorDeNegocio('Esa zona no existe.')
  const zonas = bd.zonasComunes.filter((z) => z.copropiedadId === zona.copropiedadId)
  const motivo = motivoZonaInvalida(parametros.datos, zonas, zona.id, conceptosDe(bd, zona.copropiedadId))
  if (motivo) throw new ErrorDeNegocio(motivo)
  Object.assign(zona, datosZonaLimpios(parametros.datos))
  return persistir(bd, zona)
}

/**
 * RN-107 — Desactiva la zona: cancela sus reservas de hoy en adelante y a cada
 * persona que reservo le deja el mensaje con la justificacion. La zona no se
 * borra; su historia sigue.
 */
export async function desactivarZona(
  bdActual: BaseDatos,
  parametros: { zonaId: string; motivo: string },
): Promise<Resultado<{ zona: ZonaComun } & ResumenCancelacion>> {
  await esperar()
  const bd = clonar(bdActual)
  const zona = bd.zonasComunes.find((z) => z.id === parametros.zonaId)
  if (!zona) throw new ErrorDeNegocio('Esa zona no existe.')
  if (!zonaActiva(zona)) throw new ErrorDeNegocio('Esa zona ya está desactivada.')
  const motivo = parametros.motivo.trim()
  if (motivo.length < MINIMO_MOTIVO_DESACTIVACION) {
    throw new ErrorDeNegocio('Escribe el motivo: es lo que le llega a quien tenía reserva.')
  }

  const ahora = ahoraISO()
  const aviso = cancelarConAviso(bd, zona, reservasQueCancelaDesactivar(zona.id, bd.reservas), motivo, ahora)
  zona.activa = false
  zona.desactivadaEn = ahora
  zona.motivoDesactivacion = motivo
  return persistir(bd, { zona, ...aviso })
}

/** Lo que cuenta la consola despues de cancelar con aviso (RN-107, RN-108). */
export interface ResumenCancelacion {
  canceladas: number
  avisados: number
  sinCelular: number
}

/**
 * RN-107 / RN-108 — Cancela las reservas y le deja a cada persona que reservo
 * el mensaje con la justificacion. Un solo lugar, para que el cierre y la
 * desactivacion digan lo mismo de la misma manera.
 */
function cancelarConAviso(
  bd: BaseDatos,
  zona: ZonaComun,
  afectadas: Reserva[],
  motivo: string,
  ahora: string,
): ResumenCancelacion {
  const nombreCopropiedad =
    bd.copropiedades.find((c) => c.id === zona.copropiedadId)?.nombre ?? 'La copropiedad'
  let avisados = 0
  let sinCelular = 0
  for (const reserva of afectadas) {
    reserva.estado = 'cancelada'
    reserva.motivoCancelacion = motivo
    reserva.canceladaEn = ahora
    const avisado = avisarAPersona(bd, {
      copropiedadId: zona.copropiedadId,
      personaId: reserva.personaId,
      texto: textoReservaCancelada(reserva, zona, motivo, nombreCopropiedad),
      motivo: 'reserva_cancelada',
      reservaId: reserva.id,
      ahora,
    })
    if (avisado) avisados += 1
    else sinCelular += 1
  }
  return { canceladas: afectadas.length, avisados, sinCelular }
}

/** RN-115 — La administración cancela una reserva, con motivo y mensaje. */
export async function cancelarReservaPorAdministracion(
  bdActual: BaseDatos,
  parametros: { reservaId: string; motivo: string },
): Promise<Resultado<{ reserva: Reserva } & ResumenCancelacion>> {
  await esperar()
  const bd = clonar(bdActual)
  const reserva = bd.reservas.find((r) => r.id === parametros.reservaId)
  if (!reserva) throw new ErrorDeNegocio('La reserva no existe.')
  if (!puedeCancelarLaAdministracion(reserva)) {
    throw new ErrorDeNegocio('Solo se cancela una reserva confirmada de hoy en adelante.')
  }
  const motivo = parametros.motivo.trim()
  if (motivo.length < MINIMO_MOTIVO_DESACTIVACION) {
    throw new ErrorDeNegocio('Escribe el motivo: es lo que le llega a quien reservó.')
  }
  const zona = bd.zonasComunes.find((z) => z.id === reserva.zonaId)
  if (!zona) throw new ErrorDeNegocio('La zona de esa reserva no existe.')
  const aviso = cancelarConAviso(bd, zona, [reserva], motivo, ahoraISO())
  return persistir(bd, { reserva, ...aviso })
}

/**
 * RN-108 — Cierra la zona por mantenimiento entre dos fechas: cancela con
 * aviso las reservas que caen dentro y la zona vuelve sola al terminar.
 */
export async function cerrarZonaPorMantenimiento(
  bdActual: BaseDatos,
  parametros: {
    zonaId: string
    desde: string
    hasta: string
    motivo: string
    /** RN-117 — Avisar a toda la copropiedad: comunicado y mensaje a cada persona. */
    avisarATodos?: boolean
  },
): Promise<Resultado<{ zona: ZonaComun; masivo?: { avisados: number; sinCelular: number } } & ResumenCancelacion>> {
  await esperar()
  const bd = clonar(bdActual)
  const zona = bd.zonasComunes.find((z) => z.id === parametros.zonaId)
  if (!zona) throw new ErrorDeNegocio('Esa zona no existe.')
  const invalido = motivoCierreInvalido(zona, parametros)
  if (invalido) throw new ErrorDeNegocio(invalido)

  const ahora = ahoraISO()
  const cierre: CierreZona = {
    id: nuevoId('cie'),
    desde: parametros.desde,
    hasta: parametros.hasta,
    motivo: parametros.motivo.trim(),
    registradoEn: ahora,
  }
  zona.cierres = [...(zona.cierres ?? []), cierre]
  const afectadas = reservasQueCancelaCierre(zona.id, bd.reservas, cierre.desde, cierre.hasta)
  const aviso = cancelarConAviso(bd, zona, afectadas, motivoDeCierre(cierre), ahora)
  const masivo = parametros.avisarATodos
    ? avisarCierreATodos(bd, zona, cierre, new Set(afectadas.map((r) => r.personaId)), ahora)
    : undefined
  return persistir(bd, { zona, ...aviso, masivo })
}

/**
 * RN-117 — El aviso masivo del cierre: un comunicado de mantenimiento en la
 * cartelera y un mensaje a cada persona con residencia vigente, salvo a quien
 * ya se le aviso la cancelacion de su reserva.
 */
function avisarCierreATodos(
  bd: BaseDatos,
  zona: ZonaComun,
  cierre: CierreZona,
  yaAvisados: Set<string>,
  ahora: string,
): { avisados: number; sinCelular: number } {
  const nombreCopropiedad =
    bd.copropiedades.find((c) => c.id === zona.copropiedadId)?.nombre ?? 'La copropiedad'
  const texto = textoCierreZona(zona, cierre, nombreCopropiedad)
  const comunicado: Comunicado = {
    id: nuevoId('com'),
    copropiedadId: zona.copropiedadId,
    titulo: `${zona.nombre}: cerrada por mantenimiento`,
    cuerpo: texto.slice(texto.indexOf(':') + 2),
    categoria: 'mantenimiento',
    fijado: false,
    fechaPublicacion: ahora,
    vigenteHasta: cierre.hasta,
    autor: 'Administración',
    leidoPor: [],
  }
  bd.comunicados.unshift(comunicado)
  cierre.comunicadoId = comunicado.id

  const unidades = new Set(bd.unidades.filter((u) => u.copropiedadId === zona.copropiedadId).map((u) => u.id))
  const personas = new Set(
    bd.residencias.filter((r) => unidades.has(r.unidadId) && residenciaVigente(r)).map((r) => r.personaId),
  )
  let avisados = 0
  let sinCelular = 0
  for (const personaId of personas) {
    if (yaAvisados.has(personaId)) continue
    const avisado = avisarAPersona(bd, {
      copropiedadId: zona.copropiedadId,
      personaId,
      texto,
      motivo: 'cierre_zona',
      zonaId: zona.id,
      ahora,
    })
    if (avisado) avisados += 1
    else sinCelular += 1
  }
  return { avisados, sinCelular }
}

/**
 * RN-108 — Termina un cierre antes de tiempo: la zona se reserva otra vez desde
 * ya. El cierre no se borra; queda levantado, en la historia de la zona.
 */
export async function levantarCierreZona(
  bdActual: BaseDatos,
  parametros: { zonaId: string; cierreId: string },
): Promise<Resultado<ZonaComun>> {
  await esperar()
  const bd = clonar(bdActual)
  const zona = bd.zonasComunes.find((z) => z.id === parametros.zonaId)
  if (!zona) throw new ErrorDeNegocio('Esa zona no existe.')
  const cierre = zona.cierres?.find((c) => c.id === parametros.cierreId)
  if (!cierre || cierre.levantadoEn) throw new ErrorDeNegocio('Ese cierre ya no está vigente.')
  cierre.levantadoEn = ahoraISO()
  return persistir(bd, zona)
}

/** RN-107 — La zona vuelve a recibir reservas; las canceladas no reviven. */
export async function reactivarZona(
  bdActual: BaseDatos,
  zonaId: string,
): Promise<Resultado<ZonaComun>> {
  await esperar()
  const bd = clonar(bdActual)
  const zona = bd.zonasComunes.find((z) => z.id === zonaId)
  if (!zona) throw new ErrorDeNegocio('Esa zona no existe.')
  zona.activa = true
  delete zona.desactivadaEn
  delete zona.motivoDesactivacion
  return persistir(bd, zona)
}

// ---------------------------------------------------------------------------
// CU-R-10 — Visitantes
// ---------------------------------------------------------------------------

/** Codigo legible que el visitante presenta en porteria. */
function generarCodigoVisitante(): string {
  const alfabeto = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let codigo = ''
  for (let i = 0; i < 5; i += 1) {
    codigo += alfabeto[Math.floor(Math.random() * alfabeto.length)]
  }
  return `IDK-${codigo}`
}

export async function crearVisitante(
  bdActual: BaseDatos,
  parametros: {
    unidadId: string
    personaId: string
    nombre: string
    documento: string
    placa?: string
    vigenciaDesde: string
    vigenciaHasta: string
    recurrente: boolean
  },
): Promise<Resultado<Visitante>> {
  await esperar()
  const bd = clonar(bdActual)
  const visitante: Visitante = {
    id: nuevoId('vis'),
    ...parametros,
    codigo: generarCodigoVisitante(),
    estado: 'activo',
    creadoEn: ahoraISO(),
  }
  bd.visitantes.unshift(visitante)
  return persistir(bd, visitante)
}

export async function revocarVisitante(
  bdActual: BaseDatos,
  parametros: { visitanteId: string; personaId: string },
): Promise<Resultado<Visitante>> {
  await esperar()
  const bd = clonar(bdActual)
  const visitante = bd.visitantes.find((v) => v.id === parametros.visitanteId)
  if (!visitante) throw new ErrorDeNegocio('El visitante no existe.')
  // RN-65 — Revoca quien lo autorizó o, subiendo en la cadena, el propietario o
  // la administración (Mary, 2026-10-02).
  const unidad = bd.unidades.find((u) => u.id === visitante.unidadId)
  const rol = unidad && esAdministracion(bd, parametros.personaId, unidad.copropiedadId) ? 'admin' : 'residente'
  if (!puedeInhabilitar({ ...responsablesDeVisita(bd, visitante), personaId: parametros.personaId, rol })) {
    throw new ErrorDeNegocio('A esta visita la revoca quien la autorizó, el propietario o la administración.')
  }
  visitante.estado = 'revocado'
  return persistir(bd, visitante)
}

// ---------------------------------------------------------------------------
// CU-A-02 — Unidades y residentes
// ---------------------------------------------------------------------------

/**
 * Lo que deja quien sale de la unidad (RN-59, RN-61).
 *
 * - Sus registros **en curso** se anulan: solo él podía autorizarlos y ya no
 *   está. Vale para todos, y con el motivo del cambio de propietario si lo es.
 * - Si es **propietario**, sale con él su familia (Mary, 2026-10-02: al vender,
 *   la familia del dueño anterior no se queda); el arrendatario y las visitas
 *   que registró los hereda el siguiente propietario (RN-65).
 * - Si es **arrendatario**, salen con él su familia y los visitantes que
 *   registró: los temporales, los frecuentes y las visitas que aún no pasan
 *   (Mary, 2026-10-02). Los
 *   de un propietario, en cambio, los hereda el siguiente (RN-65).
 */
function cerrarLoQueDejo(bd: BaseDatos, residencia: Residencia, cerradoPor: string, motivo: MotivoCierreVinculo) {
  const ahora = ahoraISO()
  const ayer = sumarDias(hoyISO(), -1)
  for (const registro of bd.registros) {
    if (registro.unidadId === residencia.unidadId && registro.creadoPor === residencia.personaId && registroEnCurso(registro)) {
      registro.estado = 'anulado'
      registro.motivo =
        motivo === 'cambio_propietario'
          ? 'Cambio de propietario: quien hizo el registro ya no es propietario de la unidad.'
          : 'Quien hizo el registro ya no está en la unidad.'
      registro.decididoEn = ahora
      registro.decididoPor = cerradoPor
    }
  }
  // Las visitas que registró quien sale (el arrendatario, el familiar) se
  // revocan; las del propietario las hereda el siguiente (RN-65).
  const salen = new Set<string>(residencia.rol === 'propietario' ? [] : [residencia.personaId])
  if (residencia.rol === 'arrendatario' || residencia.rol === 'propietario') {
    const registrados = new Set(
      bd.registros.filter((r) => r.unidadId === residencia.unidadId && r.creadoPor === residencia.personaId).map((r) => r.id),
    )
    for (const vinculo of bd.residencias) {
      // Del propietario sale solo su familia (Mary, 2026-10-02); lo demás que
      // registró —el arrendatario, sus visitas— lo hereda el siguiente (RN-65).
      const saleConEl =
        residencia.rol === 'propietario' ? vinculo.rol === 'familiar' : vinculo.rol === 'autorizado' || vinculo.rol === 'familiar'
      if (saleConEl && vinculo.registroId && registrados.has(vinculo.registroId) && residenciaVigente(vinculo)) {
        vinculo.hasta = ayer
        vinculo.cierre = {
          motivo: 'otro',
          detalle: residencia.rol === 'propietario' ? 'Salió el propietario que lo registró.' : 'Salió el arrendatario que lo registró.',
          cerradoPor,
          cerradoEn: ahora,
        }
        salen.add(vinculo.personaId)
      }
    }
  }
  for (const visitante of bd.visitantes) {
    if (
      visitante.unidadId === residencia.unidadId &&
      salen.has(visitante.personaId) &&
      visitante.estado === 'activo' &&
      visitante.vigenciaHasta >= hoyISO()
    ) {
      visitante.estado = 'revocado'
    }
  }
}

/**
 * RN-68 — Cambiar la condición o la fecha de salida de un vínculo vigente, sin
 * repetir el trámite (Mary, 2026-10-02). Lo cambia el propio propietario, quien
 * responde por el vínculo (RN-65) o la administración. Si un arrendatario deja
 * a su visitante más de 7 días, el cambio espera al propietario (RN-60).
 */
export async function cambiarEstadia(
  bdActual: BaseDatos,
  parametros: { residenciaId: string; personaId: string; condicion: CondicionRegistro; hasta?: FechaISO },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const residencia = bd.residencias.find((r) => r.id === parametros.residenciaId)
  if (!residencia || !residenciaVigente(residencia) || residencia.cierre) throw new ErrorDeNegocio('Ese vínculo ya no está vigente.')
  const unidad = bd.unidades.find((u) => u.id === residencia.unidadId)
  const esAdmin = !!unidad && esAdministracion(bd, parametros.personaId, unidad.copropiedadId)
  const propio = residencia.personaId === parametros.personaId && residencia.rol === 'propietario'
  const { creadoPor, heredadoPor } = responsablesDelVinculo(bd, residencia)
  if (!propio && !puedeInhabilitar({ creadoPor, heredadoPor, personaId: parametros.personaId, rol: esAdmin ? 'admin' : 'residente' })) {
    throw new ErrorDeNegocio('Esto lo cambia quien registró a la persona, el propietario sobre sí mismo o la administración.')
  }
  if (!condicionesParaCambiar(residencia).includes(parametros.condicion)) {
    throw new ErrorDeNegocio(
      residencia.rol === 'autorizado'
        ? 'A un visitante temporal solo se le cambia la fecha de salida.'
        : 'Esa condición no aplica a esta persona.',
    )
  }
  const hasta = parametros.condicion === 'temporal' ? parametros.hasta : undefined
  if (parametros.condicion === 'temporal' && (!hasta || hasta < hoyISO())) {
    throw new ErrorDeNegocio('Escoge una fecha de salida de hoy en adelante.')
  }
  const antes = condicionDeResidencia(residencia)
  if (antes === parametros.condicion && residencia.hasta === hasta) throw new ErrorDeNegocio('No hay nada que cambiar.')

  // RN-60 — El arrendatario que deja a su visitante más de una semana necesita
  // al propietario, igual que al registrarlo.
  const rolDeQuienCambia = bd.residencias.find(
    (r) => r.unidadId === residencia.unidadId && r.personaId === parametros.personaId && residenciaVigente(r),
  )?.rol
  const ahora = ahoraISO()
  if (
    !esAdmin &&
    requiereAprobacionPropietario(
      rolDeQuienCambia,
      {
        categoria: categoriaDeResidencia(residencia),
        condicion: parametros.condicion,
        vigenciaDesde: residencia.desde,
        vigenciaHasta: hasta,
      },
      aprobacionPropietarioActiva(bd.copropiedades.find((c) => c.id === unidad?.copropiedadId)),
    )
  ) {
    residencia.cambioPendiente = { condicion: parametros.condicion, hasta, pedidoPor: parametros.personaId, pedidoEn: ahora }
    const persona = bd.personas.find((p) => p.id === residencia.personaId)
    for (const dueno of bd.residencias.filter(
      (r) => r.unidadId === residencia.unidadId && r.rol === 'propietario' && residenciaVigente(r),
    )) {
      avisarAPersona(bd, {
        copropiedadId: unidad?.copropiedadId ?? '',
        personaId: dueno.personaId,
        motivo: 'estadia_por_aprobar',
        texto:
          `Idiky: tu arrendatario quiere alargar la estadía de ${persona?.nombres ?? 'su visitante'} hasta el ` +
          `${fechaCorta(hasta ?? '')}. Por ser más de una semana, necesita tu aprobación en la app.`,
        ahora,
      })
    }
    return persistir(bd, residencia)
  }
  aplicarCambio(residencia, parametros.condicion, hasta, parametros.personaId, ahora)
  return persistir(bd, residencia)
}

function aplicarCambio(
  residencia: Residencia,
  condicion: CondicionRegistro,
  hasta: FechaISO | undefined,
  por: string,
  ahora: string,
  aprobadoPor?: string,
) {
  residencia.cambios = [
    ...(residencia.cambios ?? []),
    { condicionAntes: condicionDeResidencia(residencia), condicion, hastaAntes: residencia.hasta, hasta, por, aprobadoPor, en: ahora },
  ]
  residencia.reside = marcaResidente({ categoria: categoriaDeResidencia(residencia), condicion })
  residencia.hasta = hasta
  delete residencia.cambioPendiente
}

/** RN-60 — El propietario aprueba, o no, el cambio que pidió su arrendatario. */
export async function decidirCambioComoPropietario(
  bdActual: BaseDatos,
  parametros: { residenciaId: string; personaId: string; aprobar: boolean; motivo?: string },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const residencia = bd.residencias.find((r) => r.id === parametros.residenciaId)
  const pendiente = residencia?.cambioPendiente
  if (!residencia || !pendiente) throw new ErrorDeNegocio('No hay un cambio esperando aprobación.')
  const esPropietario = bd.residencias.some(
    (r) => r.unidadId === residencia.unidadId && r.personaId === parametros.personaId && r.rol === 'propietario' && residenciaVigente(r),
  )
  if (!esPropietario) throw new ErrorDeNegocio('El cambio lo aprueba un propietario de la unidad.')
  const ahora = ahoraISO()
  if (parametros.aprobar) {
    aplicarCambio(residencia, pendiente.condicion, pendiente.hasta, pendiente.pedidoPor, ahora, parametros.personaId)
  } else {
    const motivo = (parametros.motivo ?? '').trim()
    if (motivo.length < 5) throw new ErrorDeNegocio('Escribe por qué no lo apruebas: el arrendatario lo va a leer.')
    residencia.cambioNoAprobado = { hasta: pendiente.hasta, motivo, por: parametros.personaId, en: ahora }
    delete residencia.cambioPendiente
  }
  const unidad = bd.unidades.find((u) => u.id === residencia.unidadId)
  const persona = bd.personas.find((p) => p.id === residencia.personaId)
  avisarAPersona(bd, {
    copropiedadId: unidad?.copropiedadId ?? '',
    personaId: pendiente.pedidoPor,
    motivo: 'estadia_decidida',
    texto: parametros.aprobar
      ? `Idiky: el propietario aprobó que ${persona?.nombres ?? 'tu visitante'} se quede hasta el ${fechaCorta(pendiente.hasta ?? '')}.`
      : `Idiky: el propietario no aprobó alargar la estadía de ${persona?.nombres ?? 'tu visitante'}: ${(parametros.motivo ?? '').trim()}`,
    ahora,
  })
  return persistir(bd, residencia)
}

/** Cierra el vinculo de un residente sin borrar el historico (trazabilidad, O3). */
export async function desvincularResidente(
  bdActual: BaseDatos,
  parametros: {
    residenciaId: string
    personaId: string
    /** «Cambio de propietario» solo aplica a un propietario. */
    motivo?: MotivoCierreVinculo
    detalle?: string
  },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const residencia = bd.residencias.find((r) => r.id === parametros.residenciaId)
  if (!residencia) throw new ErrorDeNegocio('El vinculo no existe.')
  // RN-65 — Inhabilita quien registró, o la administración; nadie a sí mismo.
  // Se revisa aquí y no solo en la pantalla, igual que RN-60 al registrar.
  const unidad = bd.unidades.find((u) => u.id === residencia.unidadId)
  const rol = unidad && esAdministracion(bd, parametros.personaId, unidad.copropiedadId) ? 'admin' : 'residente'
  if (residencia.personaId === parametros.personaId) {
    throw new ErrorDeNegocio('Nadie se inhabilita a sí mismo: la unidad quedaría sin quien responda por ella.')
  }
  const { creadoPor, heredadoPor } = responsablesDelVinculo(bd, residencia)
  if (!puedeInhabilitar({ creadoPor, heredadoPor, personaId: parametros.personaId, rol })) {
    throw new ErrorDeNegocio('A esta persona la inhabilita quien la registró o la administración.')
  }
  const motivo = parametros.motivo ?? 'otro'
  if (motivo === 'cambio_propietario' && residencia.rol !== 'propietario') {
    throw new ErrorDeNegocio('El cambio de propietario solo aplica a un propietario.')
  }
  residencia.cierre = {
    motivo,
    detalle: parametros.detalle?.trim() || undefined,
    cerradoPor: parametros.personaId,
    cerradoEn: ahoraISO(),
  }
  // `hasta` es el último día vigente (RN-62): quien se inhabilita hoy deja de
  // estar hoy mismo, así que su último día fue ayer.
  residencia.hasta = sumarDias(hoyISO(), -1)
  delete residencia.cambioPendiente
  cerrarLoQueDejo(bd, residencia, parametros.personaId, motivo)
  return persistir(bd, residencia)
}

// ---------------------------------------------------------------------------
// CU-A-22 — El catalogo de multas
//
// **El administrador parametriza, no decide** (Mary, 2026-09-08): las multas las
// define la asamblea, o ya estan en el reglamento o el manual de convivencia.
// Estas operaciones trasladan al sistema lo que esos documentos dicen.
// ---------------------------------------------------------------------------

export async function crearConceptoSancion(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    nombre: string
    descripcion: string
    valor: number
    origen: OrigenRespaldo
    referencia: string
    documento?: string
    reincidencia?: Reincidencia
    /** RN-496 — La primera vez: multa, o solo llamado de atención. */
    primeraVez?: PrimeraVezSancion
  },
): Promise<Resultado<ConceptoSancion>> {
  await esperar()
  const bd = clonar(bdActual)

  // RN-38: sin respaldo comprobable el concepto no existe. Se valida aqui y no
  // solo en el formulario, porque el formulario es una comodidad y esto es la
  // condicion para que la multa se pueda cobrar.
  if (!respaldoCompleto(parametros)) {
    throw new ErrorDeNegocio(
      parametros.origen === 'otro'
        ? 'Di cuál es el documento y dónde lo dice: sin eso el respaldo no se puede comprobar.'
        : 'Falta la referencia: el artículo o la fecha del acta que autoriza esta multa.',
    )
  }
  if (parametros.valor <= 0) {
    throw new ErrorDeNegocio('El valor de la multa tiene que ser mayor que cero.')
  }

  // RN-72: agravar es sancionar mas duro, asi que el aumento necesita su propio
  // respaldo — el mismo examen que la multa base, y por la misma razon.
  const reincidencia = parametros.reincidencia
  if (reincidencia) {
    if (!respaldoCompleto(reincidencia)) {
      throw new ErrorDeNegocio(
        'Di dónde dice que la multa sube cuando la conducta se repite: sin eso el aumento no se puede comprobar.',
      )
    }
    if (reincidencia.valor <= parametros.valor) {
      throw new ErrorDeNegocio(
        'El valor por reincidencia tiene que ser mayor que el de la primera vez. Si no sube, no hay nada que parametrizar.',
      )
    }
  }

  const repetido = bd.conceptosSancion.some(
    (concepto) =>
      concepto.copropiedadId === parametros.copropiedadId &&
      concepto.activo &&
      concepto.nombre.trim().toLowerCase() === parametros.nombre.trim().toLowerCase(),
  )
  if (repetido) {
    throw new ErrorDeNegocio('Ya hay una multa activa con ese nombre.')
  }

  const concepto: ConceptoSancion = {
    id: nuevoId('cs'),
    ...parametros,
    nombre: parametros.nombre.trim(),
    descripcion: parametros.descripcion.trim(),
    referencia: parametros.referencia.trim(),
    documento: parametros.documento?.trim() || undefined,
    reincidencia: reincidencia
      ? {
          ...reincidencia,
          referencia: reincidencia.referencia.trim(),
          documento: reincidencia.documento?.trim() || undefined,
        }
      : undefined,
    ...(parametros.primeraVez === 'llamado_atencion' ? { primeraVez: 'llamado_atencion' as const } : { primeraVez: undefined }),
    activo: true,
    creadoEn: ahoraISO(),
  }
  bd.conceptosSancion.push(concepto)
  return persistir(bd, concepto)
}

/**
 * RN-40 — Un concepto no se borra: se desactiva.
 *
 * Las multas impuestas lo referencian, y una multa que apunta a un concepto que
 * ya no existe es una multa que nadie puede explicar. Reactivar tambien es
 * posible: un concepto se da de baja porque el documento cambio, y a veces el
 * cambio se revierte.
 */
export async function cambiarEstadoConceptoSancion(
  bdActual: BaseDatos,
  parametros: { conceptoId: string; activo: boolean },
): Promise<Resultado<ConceptoSancion>> {
  await esperar()
  const bd = clonar(bdActual)
  const concepto = bd.conceptosSancion.find((c) => c.id === parametros.conceptoId)
  if (!concepto) throw new ErrorDeNegocio('Ese concepto no existe.')

  concepto.activo = parametros.activo
  concepto.inactivoDesde = parametros.activo ? undefined : hoyISO()
  return persistir(bd, concepto)
}

// ---------------------------------------------------------------------------
// CU-A-23 / CU-R-29 — El proceso sancionatorio
//
// **Cada paso deja su actuacion.** No es un historial decorativo: si alguien
// discute la multa, lo que se revisa es si se le notifico, si tuvo plazo, si lo
// oyeron y si pudo impugnar. Por eso las actuaciones se escriben aqui y no en la
// pantalla — una pantalla que se olvide de anotar deja un expediente que no
// prueba nada.
// ---------------------------------------------------------------------------

function anotar(
  sancion: Sancion,
  autor: AutorActuacion,
  titulo: string,
  texto?: string,
  personaId?: string,
): void {
  sancion.actuaciones.push({
    id: nuevoId('act'),
    fecha: ahoraISO(),
    autor,
    personaId,
    titulo,
    texto,
  })
}

export async function imponerSancion(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    unidadId: string
    conceptoId: string
    hechos: string
    impuestaPor: string
    /** RN-498 — Cuándo ocurrieron los hechos. */
    fechaHechos: FechaISO
  },
): Promise<Resultado<Sancion>> {
  await esperar()
  const bd = clonar(bdActual)

  const concepto = bd.conceptosSancion.find((c) => c.id === parametros.conceptoId)
  if (!concepto) throw new ErrorDeNegocio('Esa multa no está en el catálogo.')
  // RN-38: solo se impone lo que el catalogo tiene vigente. Una multa inhabilitada
  // perdio su respaldo, y sancionar con ella seria sancionar sin norma.
  if (!concepto.activo) {
    throw new ErrorDeNegocio('Esa multa está inhabilitada: ya no se puede imponer.')
  }
  if (parametros.hechos.trim().length < 20) {
    throw new ErrorDeNegocio(
      'Describe los hechos: qué pasó, cuándo y dónde. Es lo que se le notifica y lo que puede controvertir.',
    )
  }

  // RN-498: los hechos tienen fecha, no futura, y lo ya decidido no se vuelve a abrir.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(parametros.fechaHechos ?? '') || parametros.fechaHechos > hoyISO()) {
    throw new ErrorDeNegocio('Escribe la fecha en que ocurrieron los hechos.')
  }
  const decidido = procesoYaDecidido(bd.sanciones, parametros)
  if (decidido) {
    throw new ErrorDeNegocio(
      `Esos hechos ya se decidieron en el proceso ${decidido.radicado} (${decidido.estado === 'archivada' ? 'archivado' : 'en firme'}): no se vuelven a abrir. Si hay hechos nuevos, ábrelo con su fecha.`,
    )
  }

  // RN-72: la reincidencia se cuenta sobre sanciones **en firme**, y solo agrava
  // si el catalogo la tiene parametrizada. Sin documento que lo diga, la multa
  // no sube por muchas veces que se repita la conducta.
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  const vecesPrevias = vecesSancionada(
    bd.sanciones,
    parametros.unidadId,
    concepto.id,
    copropiedad?.mesesReincidencia ?? 12,
  )
  const aplicable = multaAplicable(concepto, vecesPrevias)

  const consecutivo = bd.consecutivos.sancion + 1
  bd.consecutivos.sancion = consecutivo

  const sancion: Sancion = {
    id: nuevoId('san'),
    copropiedadId: parametros.copropiedadId,
    unidadId: parametros.unidadId,
    conceptoId: concepto.id,
    // Se copian, como el coeficiente (RN-37): si manana el catalogo cambia, este
    // expediente sigue diciendo por que y por cuanto se sanciono.
    concepto: concepto.nombre,
    valor: aplicable.valor,
    respaldo: aplicable.respaldo,
    ...(aplicable.reincidencia ? { reincidencia: true } : {}),
    ...(aplicable.llamadoAtencion ? { llamadoAtencion: true as const } : {}),
    hechos: parametros.hechos.trim(),
    fechaHechos: parametros.fechaHechos,
    pruebas: [],
    estado: 'notificada',
    radicado: `SAN-${new Date().getFullYear()}-${String(consecutivo).padStart(4, '0')}`,
    impuestaPor: parametros.impuestaPor,
    fechaImposicion: ahoraISO(),
    // El plazo se COPIA del parametro. Si el reglamento cambia manana, este
    // expediente conserva el termino que se le notifico (RN-69).
    limiteDescargos: sumarDias(hoyISO(), copropiedad?.diasDescargos ?? 10),
    actuaciones: [],
  }
  anotar(
    sancion,
    'administracion',
    'Se notificó la apertura del proceso',
    aplicable.llamadoAtencion
      ? `Se le comunicaron los hechos, la norma (${aplicable.respaldo}) y el plazo para presentar descargos. Es la primera vez: según el reglamento, solo hay llamado de atención, sin multa.`
      : aplicable.reincidencia
      ? `Se le comunicaron los hechos y el plazo para presentar descargos. Es la vez ${vecesPrevias + 1} que se sanciona esta conducta en la unidad dentro del término de reincidencia, así que aplica el valor agravado que fija ${aplicable.respaldo}.`
      : `Se le comunicaron los hechos, la norma que los sanciona (${aplicable.respaldo}) y el plazo para presentar descargos.`,
    parametros.impuestaPor,
  )
  bd.sanciones.unshift(sancion)
  return persistir(bd, sancion)
}

/**
 * RN-495 — La administración dice qué órgano decide las sanciones en su edificio y qué se lo autoriza. Lo
 * normal es el consejo (con el artículo del reglamento o el acta que le dio la facultad); si no, la asamblea.
 */
export async function configurarOrganoSancionador(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; organo: OrganoSancionador['organo']; respaldo: string },
): Promise<Resultado<OrganoSancionador>> {
  await esperar()
  const bd = clonar(bdActual)
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Ese edificio no existe.')
  const motivo = motivoOrganoSancionadorInvalido(parametros)
  if (motivo) throw new ErrorDeNegocio(motivo)
  const config: OrganoSancionador = {
    organo: parametros.organo,
    respaldo: parametros.respaldo.trim(),
    cambiadoPor: parametros.personaId,
    cambiadoEn: ahoraISO(),
  }
  copropiedad.decideSanciones = config
  return persistir(bd, config)
}

/**
 * RN-497 — Se agrega una prueba al expediente y **se le traslada al propietario**: la ve en ALICE y, si su plazo
 * ya iba a vencer, se le da de nuevo el término de descargos para pronunciarse sobre ella. Nada de mostrar
 * pruebas nuevas el día de la decisión.
 */
export async function agregarPruebaSancion(
  bdActual: BaseDatos,
  parametros: {
    sancionId: string
    personaId: string
    tipo: PruebaSancion['tipo']
    descripcion: string
    archivo?: PruebaSancion['archivo']
  },
): Promise<Resultado<Sancion>> {
  await esperar()
  const bd = clonar(bdActual)
  const sancion = bd.sanciones.find((s) => s.id === parametros.sancionId)
  if (!sancion) throw new ErrorDeNegocio('Ese proceso no existe.')
  if (!puedeAgregarPrueba(sancion)) throw new ErrorDeNegocio('El proceso ya se decidió: no se agregan pruebas.')
  if (parametros.descripcion.trim().length < 10) {
    throw new ErrorDeNegocio('Describe la prueba: qué muestra, de cuándo es y de dónde sale.')
  }
  if (parametros.archivo && parametros.archivo.datos.length * 0.75 > MAXIMO_ARCHIVO_DOCUMENTO_KB * 1024) {
    throw new ErrorDeNegocio(`En el demo el archivo puede pesar hasta ${MAXIMO_ARCHIVO_DOCUMENTO_KB} KB.`)
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === sancion.copropiedadId)
  sancion.pruebas = [
    ...(sancion.pruebas ?? []),
    {
      id: nuevoId('pru'),
      tipo: parametros.tipo,
      descripcion: parametros.descripcion.trim(),
      ...(parametros.archivo ? { archivo: parametros.archivo } : {}),
      agregadaEn: ahoraISO(),
      agregadaPor: parametros.personaId,
    },
  ]
  // El propietario tiene, por lo menos, el término de descargos completo para pronunciarse sobre la prueba.
  const nuevoLimite = sumarDias(hoyISO(), copropiedad?.diasDescargos ?? 10)
  if (nuevoLimite > sancion.limiteDescargos) sancion.limiteDescargos = nuevoLimite
  sancion.estado = 'notificada'
  anotar(
    sancion,
    'administracion',
    'Se agregó una prueba y se le trasladó',
    `${TIPOS_PRUEBA[parametros.tipo]}: ${parametros.descripcion.trim()}. Puede pronunciarse hasta el ${sancion.limiteDescargos}.`,
    parametros.personaId,
  )
  return persistir(bd, sancion)
}

/**
 * RN-499 — El propietario pide que quien lleva el caso no siga, porque es testigo, afectado o parte. Mientras no
 * se decida, el proceso no se resuelve.
 */
export async function recusarSancion(
  bdActual: BaseDatos,
  parametros: { sancionId: string; personaId: string; texto: string },
): Promise<Resultado<Sancion>> {
  await esperar()
  const bd = clonar(bdActual)
  const sancion = bd.sanciones.find((s) => s.id === parametros.sancionId)
  if (!sancion) throw new ErrorDeNegocio('Ese proceso no existe.')
  if (!puedeAgregarPrueba(sancion)) throw new ErrorDeNegocio('El proceso ya se decidió.')
  if (recusacionPendiente(sancion)) throw new ErrorDeNegocio('Ya hay una solicitud sin decidir.')
  if (parametros.texto.trim().length < 15) {
    throw new ErrorDeNegocio('Explica por qué esa persona no debe seguir con el caso.')
  }
  sancion.recusacion = { texto: parametros.texto.trim(), personaId: parametros.personaId, fecha: ahoraISO() }
  anotar(sancion, 'copropietario', 'Pidió que quien lleva el caso no siga', parametros.texto.trim(), parametros.personaId)
  return persistir(bd, sancion)
}

/** RN-499 — El órgano que decide las sanciones resuelve la recusación, con su acta. */
export async function resolverRecusacion(
  bdActual: BaseDatos,
  parametros: { sancionId: string; personaId: string; acepta: boolean; motivo: string; acta: string; quienLleva?: string },
): Promise<Resultado<Sancion>> {
  await esperar()
  const bd = clonar(bdActual)
  const sancion = bd.sanciones.find((s) => s.id === parametros.sancionId)
  if (!sancion) throw new ErrorDeNegocio('Ese proceso no existe.')
  if (!recusacionPendiente(sancion)) throw new ErrorDeNegocio('No hay una solicitud por decidir.')
  const copropiedad = bd.copropiedades.find((c) => c.id === sancion.copropiedadId)
  const organo = organoSancionador(copropiedad)
  const sinActa = motivoDecisionSinActa(parametros.acta, organo.organo)
  if (sinActa) throw new ErrorDeNegocio(sinActa)
  if (parametros.motivo.trim().length < 10) throw new ErrorDeNegocio('Escribe por qué se acepta o se niega.')
  if (parametros.acepta && (parametros.quienLleva ?? '').trim().length < 3) {
    throw new ErrorDeNegocio('Di quién lleva el caso desde ahora.')
  }
  sancion.recusacion!.decision = {
    acepta: parametros.acepta,
    motivo: parametros.motivo.trim(),
    acta: parametros.acta.trim(),
    fecha: ahoraISO(),
    ...(parametros.acepta ? { quienLleva: parametros.quienLleva!.trim() } : {}),
  }
  anotar(
    sancion,
    'administracion',
    parametros.acepta ? 'Se aceptó la solicitud: el caso lo lleva otra persona' : 'Se negó la solicitud',
    `${parametros.acepta ? `Desde ahora lo lleva ${parametros.quienLleva!.trim()}. ` : ''}${parametros.motivo.trim()} (${parametros.acta.trim()})`,
    parametros.personaId,
  )
  return persistir(bd, sancion)
}

/** RN-500 — El edificio dice qué paso piden su reglamento o su manual antes de decidir, y qué artículo lo pide. */
export async function configurarPasoPrevioSancion(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; paso: PasoPrevioSancion; respaldo: string },
): Promise<Resultado<{ paso: PasoPrevioSancion; respaldo: string }>> {
  await esperar()
  const bd = clonar(bdActual)
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Ese edificio no existe.')
  const motivo = motivoPasoPrevioInvalido(parametros)
  if (motivo) throw new ErrorDeNegocio(motivo)
  copropiedad.pasoPrevioSancion = { paso: parametros.paso, respaldo: parametros.paso === 'ninguno' ? '' : parametros.respaldo.trim() }
  return persistir(bd, copropiedad.pasoPrevioSancion)
}

/**
 * RN-500 — Se registra el paso previo (comité de convivencia o conciliación) con su acta. **Si hubo acuerdo, el
 * proceso se archiva**: el conflicto se resolvió sin sancionar. Si no, sigue para que el órgano decida.
 */
export async function registrarPasoPrevioSancion(
  bdActual: BaseDatos,
  parametros: { sancionId: string; personaId: string; acta: string; acuerdo: boolean; texto: string },
): Promise<Resultado<Sancion>> {
  await esperar()
  const bd = clonar(bdActual)
  const sancion = bd.sanciones.find((s) => s.id === parametros.sancionId)
  if (!sancion) throw new ErrorDeNegocio('Ese proceso no existe.')
  if (!puedeAgregarPrueba(sancion)) throw new ErrorDeNegocio('El proceso ya se decidió.')
  const copropiedad = bd.copropiedades.find((c) => c.id === sancion.copropiedadId)
  const config = copropiedad?.pasoPrevioSancion
  if (!config || config.paso === 'ninguno') throw new ErrorDeNegocio('El reglamento de este edificio no pide un paso previo.')
  if (sancion.pasoPrevio) throw new ErrorDeNegocio('El paso previo ya se registró.')
  if (parametros.acta.trim().length < 3) throw new ErrorDeNegocio('Escribe el acta de la reunión.')
  if (parametros.texto.trim().length < 10) throw new ErrorDeNegocio('Cuenta qué se habló y en qué quedaron.')
  sancion.pasoPrevio = { paso: config.paso, acta: parametros.acta.trim(), acuerdo: parametros.acuerdo, texto: parametros.texto.trim(), fecha: ahoraISO() }
  const nombre = config.paso === 'comite_convivencia' ? 'el comité de convivencia' : 'la conciliación'
  if (parametros.acuerdo) {
    sancion.estado = 'archivada'
    sancion.motivo = `Hubo acuerdo en ${nombre}. ${parametros.texto.trim()}`
    anotar(sancion, 'administracion', `Hubo acuerdo en ${nombre}: se archivó`, `${parametros.texto.trim()} (${parametros.acta.trim()})`, parametros.personaId)
  } else {
    anotar(sancion, 'administracion', `Se hizo ${nombre}, sin acuerdo`, `${parametros.texto.trim()} (${parametros.acta.trim()})`, parametros.personaId)
  }
  return persistir(bd, sancion)
}

/** RN-69 — El copropietario es oido. Es el nucleo del debido proceso. */
export async function presentarDescargos(
  bdActual: BaseDatos,
  parametros: { sancionId: string; personaId: string; texto: string },
): Promise<Resultado<Sancion>> {
  await esperar()
  const bd = clonar(bdActual)
  const sancion = bd.sanciones.find((s) => s.id === parametros.sancionId)
  if (!sancion) throw new ErrorDeNegocio('Ese proceso no existe.')
  if (!puedePresentarDescargos(sancion)) {
    throw new ErrorDeNegocio('El plazo para presentar descargos ya pasó.')
  }
  if (parametros.texto.trim().length < 10) {
    throw new ErrorDeNegocio('Escribe tus descargos: es lo que la administración va a estudiar.')
  }

  sancion.estado = 'en_estudio'
  anotar(sancion, 'copropietario', 'Presentó descargos', parametros.texto.trim(), parametros.personaId)
  return persistir(bd, sancion)
}

/**
 * La administracion decide: sanciona o archiva.
 *
 * **Archivar no es borrar** (RN-61): el expediente queda con su motivo. Un
 * proceso que se archiva sin dejar rastro es un proceso que despues nadie puede
 * revisar — ni para bien ni para mal.
 */
export async function resolverSancion(
  bdActual: BaseDatos,
  parametros: {
    sancionId: string
    personaId: string
    sanciona: boolean
    motivo: string
    /** RN-495 — El acta del consejo o de la asamblea en que se tomó la decisión. */
    acta: string
  },
): Promise<Resultado<Sancion>> {
  await esperar()
  const bd = clonar(bdActual)
  const sancion = bd.sanciones.find((s) => s.id === parametros.sancionId)
  if (!sancion) throw new ErrorDeNegocio('Ese proceso no existe.')
  if (sancion.estado !== 'notificada' && sancion.estado !== 'en_estudio') {
    throw new ErrorDeNegocio('Ese proceso ya no está para resolver.')
  }
  if (parametros.motivo.trim().length < 10) {
    throw new ErrorDeNegocio(
      'Escribe la motivación: sin ella la decisión no se puede controvertir.',
    )
  }

  const copropiedad = bd.copropiedades.find((c) => c.id === sancion.copropiedadId)
  // RN-495 — Decide el consejo o la asamblea; la administración registra la decisión con su acta.
  const organo = organoSancionador(copropiedad)
  const sinActa = motivoDecisionSinActa(parametros.acta, organo.organo)
  if (sinActa) throw new ErrorDeNegocio(sinActa)
  // RN-500 — Si el reglamento o el manual piden un paso previo, se hace antes de decidir.
  const falta = faltaPasoPrevio(copropiedad?.pasoPrevioSancion, sancion)
  if (falta) throw new ErrorDeNegocio(falta)
  // RN-499 — Con una recusación sin decidir, no se resuelve el proceso.
  if (recusacionPendiente(sancion)) {
    throw new ErrorDeNegocio('El propietario pidió que quien lleva el caso no siga: primero hay que decidir esa solicitud.')
  }
  const quien = organo.organo === 'consejo' ? 'el consejo de administración' : 'la asamblea de propietarios'
  sancion.decision = { organo: organo.organo, acta: parametros.acta.trim() }
  sancion.motivo = parametros.motivo.trim()

  if (!parametros.sanciona) {
    sancion.estado = 'archivada'
    anotar(sancion, 'administracion', 'Se archivó el proceso', `Lo decidió ${quien} (${sancion.decision.acta}). ${sancion.motivo}`, parametros.personaId)
    return persistir(bd, sancion)
  }

  sancion.estado = 'resuelta'
  sancion.limiteImpugnacion = sumarDias(hoyISO(), copropiedad?.diasImpugnacion ?? 5)
  anotar(
    sancion,
    'administracion',
    sancion.llamadoAtencion ? 'Se decidió el llamado de atención' : 'Se decidió sancionar',
    `Lo decidió ${quien} (${sancion.decision.acta}). ${sancion.motivo} Puede impugnar hasta el ${sancion.limiteImpugnacion}.`,
    parametros.personaId,
  )
  return persistir(bd, sancion)
}

export async function impugnarSancion(
  bdActual: BaseDatos,
  parametros: { sancionId: string; personaId: string; texto: string },
): Promise<Resultado<Sancion>> {
  await esperar()
  const bd = clonar(bdActual)
  const sancion = bd.sanciones.find((s) => s.id === parametros.sancionId)
  if (!sancion) throw new ErrorDeNegocio('Ese proceso no existe.')
  if (!puedeImpugnar(sancion)) {
    throw new ErrorDeNegocio('El plazo para impugnar ya pasó.')
  }
  if (parametros.texto.trim().length < 10) {
    throw new ErrorDeNegocio('Escribe por qué impugnas la decisión.')
  }

  sancion.estado = 'impugnada'
  anotar(sancion, 'copropietario', 'Impugnó la decisión', parametros.texto.trim(), parametros.personaId)
  return persistir(bd, sancion)
}

/**
 * RN-39 — La sancion queda en firme y **ahi nace la cuota**.
 *
 * Es el unico sitio del sistema donde una multa se convierte en plata que se
 * cobra, y esta detras de todo el proceso a proposito.
 */
export async function darFirmezaSancion(
  bdActual: BaseDatos,
  parametros: { sancionId: string; personaId: string; motivo?: string },
): Promise<Resultado<Sancion>> {
  await esperar()
  const bd = clonar(bdActual)
  const sancion = bd.sanciones.find((s) => s.id === parametros.sancionId)
  if (!sancion) throw new ErrorDeNegocio('Ese proceso no existe.')
  if (!puedeQuedarEnFirme(sancion)) {
    throw new ErrorDeNegocio(
      'Todavía no puede quedar en firme: el copropietario está dentro del plazo para impugnar.',
    )
  }

  if (sancion.estado === 'impugnada') {
    anotar(
      sancion,
      'administracion',
      'Se resolvió la impugnación',
      parametros.motivo ?? 'Se mantiene la sanción.',
      parametros.personaId,
    )
  } else {
    anotar(
      sancion,
      'administracion',
      'Quedó en firme',
      'Venció el plazo para impugnar sin que se presentara recurso.',
      parametros.personaId,
    )
  }

  // RN-496 — El llamado de atención queda en firme (cuenta para la reincidencia), pero no es plata.
  if (sancion.llamadoAtencion) {
    sancion.estado = 'firme'
    anotar(sancion, 'administracion', 'Quedó en firme el llamado de atención', 'No genera cobro. Si la conducta se repite, aplica la multa.', parametros.personaId)
    return persistir(bd, sancion)
  }

  const cuota: Cuota = {
    id: nuevoId('cuo'),
    unidadId: sancion.unidadId,
    periodo: hoyISO().slice(0, 7),
    tipo: 'sancion',
    concepto: `${sancion.concepto} · ${sancion.radicado}`,
    valor: sancion.valor,
    // Nace sin abonos: el saldo es el valor completo (RN-75).
    saldo: sancion.valor,
    fechaVencimiento: sumarDias(hoyISO(), 30),
    estado: 'pendiente',
  }
  bd.cuotas.push(cuota)

  sancion.estado = 'firme'
  sancion.cuotaId = cuota.id
  anotar(
    sancion,
    'administracion',
    'Se cargó a la cartera de la unidad',
    `Cuota de ${formatearDinero(cuota.valor)} con vencimiento el ${formatearFecha(cuota.fechaVencimiento)}. Cuenta como cualquier otra: vencida, es mora.`,
    parametros.personaId,
  )
  return persistir(bd, sancion)
}

// ---------------------------------------------------------------------------
// CU-A-12 / CU-A-17 — Convocar e instalar la asamblea
// ---------------------------------------------------------------------------

/**
 * CU-A-12 — Convocar. **La modalidad decide que se exige** (ADR-0007).
 *
 * Una asamblea virtual sin enlace no dice donde es, y una presencial sin lugar
 * tampoco. Es el mismo examen que el respaldo de un cobro (RN-45): lo que se
 * pide depende de que clase de cosa se esta creando.
 */
export async function convocarAsamblea(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    tipo: TipoAsamblea
    titulo: string
    fechaHora: FechaHoraISO
    modalidad: ModalidadAsamblea
    /** 2 = segunda convocatoria, que sesiona sin minimo de coeficiente (RN-28). */
    numeroConvocatoria?: 1 | 2
    lugar?: string
    enlaceTransmision?: string
    citacion: string
    ordenDelDia: Array<{
      titulo: string
      descripcion: string
      seVota: boolean
      mayoria?: MayoriaExigida
      /** RN-211 — Si es decisión económica, definido al citar. */
      contenidoEconomico?: boolean
      /** RN-472 — Si el punto es una elección y de qué cargo. */
      eleccion?: CargoEleccion
      /** RN-477 — Cuántos puestos se eligen. */
      puestos?: number
    }>
    /** Quien convoca: firma la citacion (RN-219). */
    convocadaPor?: string
  },
): Promise<Resultado<Asamblea>> {
  await esperar()
  const bd = clonar(bdActual)
  // RN-477 — Los puestos de cada elección, como manda la ley.
  for (const punto of parametros.ordenDelDia) {
    if (!punto.seVota || !punto.eleccion) continue
    const motivoPuestos = motivoPuestosInvalidos(punto.eleccion, puestosDe(punto))
    if (motivoPuestos) throw new ErrorDeNegocio(`${punto.titulo || 'La elección'}: ${motivoPuestos}`)
  }

  // RN-33 — La ordinaria, con 15 dias calendario; la extraordinaria solo avisa.
  const antelacion = antelacionConvocatoria(parametros)
  if (antelacion.bloquea) throw new ErrorDeNegocio(antelacion.bloquea)

  if (!convocatoriaCompleta(parametros)) {
    const definicion = definicionModalidad(parametros.modalidad)
    throw new ErrorDeNegocio(
      definicion.exigeLugar && !parametros.lugar?.trim()
        ? 'Falta el lugar: una asamblea presencial tiene que decir dónde es.'
        : 'Falta el enlace de la reunión: es donde se van a encontrar (ADR-0007).',
    )
  }
  if (parametros.ordenDelDia.length === 0) {
    throw new ErrorDeNegocio('Una convocatoria sin orden del día no convoca a nada.')
  }

  const asamblea: Asamblea = {
    id: nuevoId('asa'),
    copropiedadId: parametros.copropiedadId,
    tipo: parametros.tipo,
    titulo: parametros.titulo.trim(),
    fechaHora: parametros.fechaHora,
    modalidad: parametros.modalidad,
    numeroConvocatoria: parametros.numeroConvocatoria ?? 1,
    lugar: parametros.lugar?.trim() || undefined,
    enlaceTransmision: parametros.enlaceTransmision?.trim() || undefined,
    citacion: parametros.citacion.trim(),
    ordenDelDia: parametros.ordenDelDia.map((punto, i) => ({
      id: nuevoId('pto'),
      orden: i + 1,
      titulo: punto.titulo.trim(),
      descripcion: punto.descripcion.trim(),
      seVota: punto.seVota,
      ...(punto.mayoria ? { mayoria: punto.mayoria } : {}),
      ...(punto.seVota && punto.contenidoEconomico !== undefined ? { contenidoEconomico: punto.contenidoEconomico } : {}),
      // RN-472 — Una elección no es económica: se cuenta según el edificio.
      ...(punto.seVota && punto.eleccion ? { eleccion: punto.eleccion, contenidoEconomico: false, puestos: puestosDe(punto) } : {}),
    })),
    estado: 'convocada',
  }
  bd.asambleas.push(asamblea)
  emitirCitacionEn(bd, asamblea, parametros.convocadaPor, { publicarEnCartelera: true })
  // RN-227 — Los apoderados permanentes ya quedan con su poder para esta asamblea.
  aplicarApoderadosPermanentes(bd)
  return persistir(bd, asamblea)
}

/**
 * RN-219 — Emite la citacion: el documento con su consecutivo y su codigo
 * (RN-36, ADR-0006), la constancia de envio a **cada propietario** por sus
 * canales y, si se pide, el aviso fijado en la cartelera. El envio es simulado:
 * el demo no manda correos (fase 1).
 */
function emitirCitacionEn(
  bd: BaseDatos,
  asamblea: Asamblea,
  emitidoPor: string | undefined,
  opciones: { publicarEnCartelera: boolean },
): Documento {
  const hoy = hoyISO()
  const consecutivo = bd.consecutivos.citacion ?? 1
  const documento: Documento = {
    id: nuevoId('doc'),
    tipo: 'citacion',
    numero: `CIT-${hoy.slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`,
    codigoVerificacion: nuevoCodigoVerificacion(),
    copropiedadId: asamblea.copropiedadId,
    unidadId: '',
    asambleaId: asamblea.id,
    emitidoEn: hoy,
    ...(emitidoPor ? { emitidoPor } : {}),
    estado: 'vigente',
  }
  bd.documentos.push(documento)
  bd.consecutivos.citacion = consecutivo + 1
  asamblea.citacionDocumentoId = documento.id

  const ahora = ahoraISO()
  const unidades = bd.unidades.filter((u) => u.copropiedadId === asamblea.copropiedadId)
  asamblea.envioCitacion = unidades.flatMap((unidad) =>
    bd.residencias
      .filter((r) => r.unidadId === unidad.id && r.rol === 'propietario' && !r.cierre && residenciaVigente(r))
      .map((r) => {
        const persona = bd.personas.find((p) => p.id === r.personaId)
        return {
          unidadId: unidad.id,
          personaId: r.personaId,
          canales: canalesDeCitacion(persona ?? { email: '' }),
          enviadoEn: ahora,
        }
      })
      // RN-228 — Si la inmobiliaria asiste a las asambleas, también le llega la citación.
      .concat(
        bd.residencias
          .filter((r) => r.unidadId === unidad.id && r.rol === 'propietario' && !r.cierre && residenciaVigente(r))
          .flatMap((r) => (r.inmobiliaria && inmobiliariaVigente(r.inmobiliaria) && r.inmobiliaria.asisteAsambleas ? [r.inmobiliaria.personaId] : []))
          .map((personaId) => ({
            unidadId: unidad.id,
            personaId,
            canales: canalesDeCitacion(bd.personas.find((p) => p.id === personaId) ?? { email: '' }),
            enviadoEn: ahora,
          })),
      ),
  )

  if (opciones.publicarEnCartelera) {
    const cuando = formatearFecha(asamblea.fechaHora.slice(0, 10))
    bd.comunicados.unshift({
      id: nuevoId('com'),
      copropiedadId: asamblea.copropiedadId,
      titulo: `Convocatoria: ${asamblea.titulo}`,
      cuerpo:
        `Se convoca a los propietarios a la ${asamblea.titulo.toLowerCase()} el ${cuando} a las ` +
        `${asamblea.fechaHora.slice(11, 16)}${asamblea.lugar ? `, en ${asamblea.lugar}` : ''}. ` +
        `La citación, con el orden del día, está en Asambleas (${documento.numero}).`,
      categoria: 'asamblea',
      fijado: true,
      fechaPublicacion: ahora,
      vigenteHasta: asamblea.fechaHora.slice(0, 10),
      autor: 'Administración',
      leidoPor: [],
    })
  }
  return documento
}

/**
 * CU-A-12 — Emitir la citacion de una asamblea convocada que todavia no la
 * tiene (las de la semilla, o las convocadas antes de que existiera).
 */
export async function emitirCitacion(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; personaId: string },
): Promise<Resultado<Documento>> {
  await esperar()
  const bd = clonar(bdActual)
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  if (!esAdministracion(bd, parametros.personaId, asamblea.copropiedadId)) {
    throw new ErrorDeNegocio('La citación la emite la administración.')
  }
  if (asamblea.estado !== 'convocada') throw new ErrorDeNegocio('Solo se cita una asamblea convocada.')
  if (asamblea.citacionDocumentoId) throw new ErrorDeNegocio('Esa asamblea ya tiene su citación.')
  const documento = emitirCitacionEn(bd, asamblea, parametros.personaId, { publicarEnCartelera: true })
  return persistir(bd, documento)
}

/** RN-219 — La administracion entrego en mano la citacion impresa. */
export async function marcarCitacionEntregada(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; personaId: string; unidadId: string; destinatarioId: string },
): Promise<Resultado<Asamblea>> {
  await esperar()
  const bd = clonar(bdActual)
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  if (!esAdministracion(bd, parametros.personaId, asamblea.copropiedadId)) {
    throw new ErrorDeNegocio('La entrega la registra la administración.')
  }
  const envio = asamblea.envioCitacion?.find(
    (e) => e.unidadId === parametros.unidadId && e.personaId === parametros.destinatarioId,
  )
  if (!envio || !envio.canales.includes('impresa')) throw new ErrorDeNegocio('Esa citación no va impresa.')
  if (envio.impresaEntregadaEn) throw new ErrorDeNegocio('Esa citación ya se entregó.')
  envio.impresaEntregadaEn = ahoraISO()
  return persistir(bd, asamblea)
}

/**
 * CU-A-17 — Instalar, cerrar o cancelar. **Nunca borrar** (RN-61).
 *
 * Instalar es lo que abre la sala: desde ahi se marca asistencia y se pueden
 * abrir votaciones. Cerrar no deshace nada — la asamblea cerrada conserva su
 * asistencia y sus votos, que es de lo que sale el acta.
 */
/**
 * RN-99 — Enlazar la grabacion de la sesion, para que el acta la cite.
 *
 * Se guarda como se guarda el enlace de la transmision: es una direccion en
 * la herramienta de un tercero, no un archivo de Idiky (ADR-0007).
 */
export async function registrarGrabacionAsamblea(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; enlace: string },
): Promise<Resultado<Asamblea>> {
  await esperar()
  const bd = clonar(bdActual)
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  if (!admiteGrabacion(asamblea)) {
    throw new ErrorDeNegocio('La grabación se enlaza cuando la sesión ya empezó y hubo transmisión.')
  }
  const enlace = parametros.enlace.trim()
  if (!/^https?:\/\//i.test(enlace)) {
    throw new ErrorDeNegocio('El enlace de la grabación tiene que empezar por http:// o https://.')
  }
  asamblea.enlaceGrabacion = enlace
  return persistir(bd, asamblea)
}

export async function cambiarEstadoAsamblea(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; estado: EstadoAsamblea },
): Promise<Resultado<Asamblea>> {
  await esperar()
  const bd = clonar(bdActual)
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')

  const permitido: Record<EstadoAsamblea, EstadoAsamblea[]> = {
    convocada: ['instalada', 'cancelada'],
    instalada: ['cerrada'],
    cerrada: [],
    cancelada: [],
    // RN-216 — Se llega aquí solo citando la segunda convocatoria.
    sin_quorum: [],
  }
  if (!permitido[asamblea.estado].includes(parametros.estado)) {
    throw new ErrorDeNegocio(
      `Una asamblea ${asamblea.estado} no puede pasar a ${parametros.estado}.`,
    )
  }
  // RN-215 — Se instala con quórum, medido con la asistencia de este momento, y
  // queda guardado: lo que pase después no lo deshace.
  if (parametros.estado === 'instalada') {
    const copropiedad = bd.copropiedades.find((c) => c.id === asamblea.copropiedadId)
    const resumen = resumenAsistencia(bd.asistencias, asamblea.id)
    const motivo = motivoNoSeInstala(asamblea, resumen, copropiedad?.quorumMinimo ?? 50)
    if (motivo) throw new ErrorDeNegocio(motivo)
    asamblea.quorumAlInstalar = { unidades: resumen.unidades, coeficiente: Number(resumen.coeficiente.toFixed(4)), en: ahoraISO() }
  }
  // RN-214 — No se cierra con votaciones abiertas: el acta quedaría a medias.
  if (parametros.estado === 'cerrada' && votacionesAbiertas(bd.votaciones, asamblea.id).length > 0) {
    throw new ErrorDeNegocio('Hay votaciones abiertas: ciérralas (o anúlalas) antes de cerrar la asamblea.')
  }

  asamblea.estado = parametros.estado
  return persistir(bd, asamblea)
}

// ---------------------------------------------------------------------------
// CU-A-18 — Preparar, abrir, cerrar y anular una votación
//
// Solo la administración. Las cuatro dejan constancia de quién y cuándo, y
// ninguna borra: una votación mal hecha se anula con motivo y se repite (RN-34).
// ---------------------------------------------------------------------------

function votacionDeLaAdministracion(bd: BaseDatos, votacionId: string, personaId: string) {
  const votacion = bd.votaciones.find((v) => v.id === votacionId)
  if (!votacion) throw new ErrorDeNegocio('Esa votación no existe.')
  const asamblea = bd.asambleas.find((a) => a.id === votacion.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  if (!esAdministracion(bd, personaId, asamblea.copropiedadId)) {
    throw new ErrorDeNegocio('Las votaciones las maneja la administración.')
  }
  return { votacion, asamblea }
}

/** RN-213 — Prepara la votación de un punto: pregunta, opciones y si es económica. */
export async function prepararVotacion(
  bdActual: BaseDatos,
  parametros: {
    asambleaId: string
    puntoId: string
    personaId: string
    pregunta: string
    opciones: string[]
    contenidoEconomico: boolean | undefined
    /** RN-505 — En un mixto, a qué toca la decisión no económica. */
    alcanceMixto?: 'vivienda' | 'comercial'
  },
): Promise<Resultado<Votacion>> {
  await esperar()
  const bd = clonar(bdActual)
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  if (!esAdministracion(bd, parametros.personaId, asamblea.copropiedadId)) {
    throw new ErrorDeNegocio('Las votaciones las maneja la administración.')
  }
  if (asamblea.estado === 'cerrada' || asamblea.estado === 'cancelada') {
    throw new ErrorDeNegocio('La asamblea ya terminó: no se preparan votaciones.')
  }
  const punto = asamblea.ordenDelDia.find((p) => p.id === parametros.puntoId)
  const falta = faltaParaPrepararVotacion({
    pregunta: parametros.pregunta,
    opciones: parametros.opciones,
    contenidoEconomico: parametros.contenidoEconomico,
    punto,
    votacionVigenteDelPunto: !!votacionVigente(bd.votaciones, parametros.puntoId),
  })
  if (falta) throw new ErrorDeNegocio(falta)
  const copropiedadMixta = bd.copropiedades.find((c) => c.id === asamblea.copropiedadId)
  const sinAlcance = faltaAlcanceMixto(copropiedadMixta, parametros)
  if (sinAlcance) throw new ErrorDeNegocio(sinAlcance)
  const votacion: Votacion = {
    id: nuevoId('vta'),
    asambleaId: asamblea.id,
    puntoId: parametros.puntoId,
    pregunta: parametros.pregunta.trim(),
    contenidoEconomico: parametros.contenidoEconomico!,
    ...(copropiedadMixta?.tipo === 'mixto' && parametros.contenidoEconomico === false && parametros.alcanceMixto ? { alcanceMixto: parametros.alcanceMixto } : {}),
    opciones: parametros.opciones
      .map((texto) => texto.trim())
      .filter(Boolean)
      .map((texto, i) => ({ id: `op-${i + 1}`, texto })),
    estado: 'preparada',
    preparadaPor: parametros.personaId,
    preparadaEn: ahoraISO(),
  }
  bd.votaciones.push(votacion)
  return persistir(bd, votacion)
}

/** RN-212 — Abre la votación: asamblea instalada, con quórum y decisión admisible. */
export async function abrirVotacion(
  bdActual: BaseDatos,
  parametros: { votacionId: string; personaId: string },
): Promise<Resultado<Votacion>> {
  await esperar()
  const bd = clonar(bdActual)
  const { votacion, asamblea } = votacionDeLaAdministracion(bd, parametros.votacionId, parametros.personaId)
  const punto = asamblea.ordenDelDia.find((p) => p.id === votacion.puntoId) ?? {}
  const motivo = motivoNoAbreVotacion({ asamblea, votacion, punto })
  if (motivo) throw new ErrorDeNegocio(motivo)
  // RN-504 — Una decisión no económica en vivienda exige quórum por unidades (C-738 de 2002).
  const copropiedad = bd.copropiedades.find((c) => c.id === asamblea.copropiedadId)
  if (votacion.contenidoEconomico === false && baseDeVoto(copropiedad, votacion) === 'unidad') {
    const unidadesEdificio = bd.unidades.filter((u) => u.copropiedadId === asamblea.copropiedadId).length
    const falta = faltaQuorumPorUnidades(asamblea, resumenAsistencia(bd.asistencias, asamblea.id), unidadesEdificio)
    if (falta) throw new ErrorDeNegocio(falta)
  }
  votacion.estado = 'abierta'
  votacion.abiertaEn = ahoraISO()
  return persistir(bd, votacion)
}

/** Cierra la votación: el resultado queda fijo (RN-34). */
export async function cerrarVotacion(
  bdActual: BaseDatos,
  parametros: { votacionId: string; personaId: string },
): Promise<Resultado<Votacion>> {
  await esperar()
  const bd = clonar(bdActual)
  const { votacion } = votacionDeLaAdministracion(bd, parametros.votacionId, parametros.personaId)
  if (votacion.estado !== 'abierta') throw new ErrorDeNegocio('Solo se cierra una votación abierta.')
  votacion.estado = 'cerrada'
  votacion.cerradaEn = ahoraISO()
  // RN-477 — Si es una elección, quedan registrados los elegidos.
  registrarElegidos(bd, votacion)
  return persistir(bd, votacion)
}

/**
 * RN-216 — **No hubo quórum: se cita la segunda convocatoria** (Ley 675, art. 41).
 *
 * La primera queda «sin quórum» —no se cancela: sí se reunió gente, y el acta de
 * la segunda la cita—; la segunda nace con el mismo orden del día, el tercer día
 * hábil siguiente a las 8:00 p. m. (o lo que diga el reglamento), y sesiona con
 * cualquier número plural de propietarios. Se publica en la cartelera.
 */
export async function citarSegundaConvocatoria(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; personaId: string; fechaHora?: FechaHoraISO },
): Promise<Resultado<Asamblea>> {
  await esperar()
  const bd = clonar(bdActual)
  const primera = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!primera) throw new ErrorDeNegocio('Esa asamblea no existe.')
  if (!esAdministracion(bd, parametros.personaId, primera.copropiedadId)) {
    throw new ErrorDeNegocio('La segunda convocatoria la cita la administración.')
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === primera.copropiedadId)
  const motivo = motivoNoCitaSegunda(primera, resumenAsistencia(bd.asistencias, primera.id), copropiedad?.quorumMinimo ?? 50)
  if (motivo) throw new ErrorDeNegocio(motivo)
  const fechaHora =
    parametros.fechaHora ?? `${fechaSegundaConvocatoria(primera.fechaHora)}T${HORA_SEGUNDA_CONVOCATORIA}:00`
  if (fechaHora.slice(0, 10) <= primera.fechaHora.slice(0, 10)) {
    throw new ErrorDeNegocio('La segunda convocatoria es posterior a la primera.')
  }
  const segunda: Asamblea = {
    ...primera,
    id: nuevoId('asa'),
    titulo: `${primera.titulo} — segunda convocatoria`,
    fechaHora,
    numeroConvocatoria: 2,
    estado: 'convocada',
    citacion: `Segunda convocatoria por falta de quórum de: ${primera.citacion} (Ley 675 de 2001, art. 41)`,
    ordenDelDia: primera.ordenDelDia.map((punto) => ({ ...punto, id: nuevoId('pun') })),
    quorumAlInstalar: undefined,
    enlaceGrabacion: undefined,
    segundaConvocatoriaId: undefined,
    primeraConvocatoriaId: primera.id,
    citacionDocumentoId: undefined,
    envioCitacion: undefined,
  }
  bd.asambleas.push(segunda)
  // RN-219 — La segunda lleva su propia citación; el aviso de la cartelera es el de abajo.
  emitirCitacionEn(bd, segunda, parametros.personaId, { publicarEnCartelera: false })
  // RN-227 — La segunda es otra asamblea (RN-31): el apoderado permanente recibe su poder nuevo.
  aplicarApoderadosPermanentes(bd)
  primera.estado = 'sin_quorum'
  primera.segundaConvocatoriaId = segunda.id
  const cuando = formatearFecha(fechaHora.slice(0, 10))
  bd.comunicados.unshift({
    id: nuevoId('com'),
    copropiedadId: primera.copropiedadId,
    titulo: `Segunda convocatoria: ${primera.titulo}`,
    cuerpo:
      `La asamblea de hoy no reunió el quórum. Conforme al artículo 41 de la Ley 675 de 2001, queda ` +
      `citada para el ${cuando} a las ${fechaHora.slice(11, 16)}${primera.lugar ? `, en ${primera.lugar}` : ''}, ` +
      `con el mismo orden del día. Esa reunión sesiona y decide con cualquier número plural de propietarios. ` +
      `Los poderes de la primera no valen para la segunda: quien no asista debe otorgar uno nuevo.`,
    categoria: 'asamblea',
    fijado: true,
    fechaPublicacion: ahoraISO(),
    vigenteHasta: fechaHora.slice(0, 10),
    autor: 'Administración',
    leidoPor: [],
  })
  return persistir(bd, segunda)
}

/**
 * RN-34 — Anula una votación con motivo. Queda en el historial con sus votos; el
 * punto queda libre para preparar una nueva.
 */
export async function anularVotacion(
  bdActual: BaseDatos,
  parametros: { votacionId: string; personaId: string; motivo: string },
): Promise<Resultado<Votacion>> {
  await esperar()
  const bd = clonar(bdActual)
  const { votacion } = votacionDeLaAdministracion(bd, parametros.votacionId, parametros.personaId)
  if (votacion.estado === 'anulada') throw new ErrorDeNegocio('Esa votación ya está anulada.')
  const motivo = parametros.motivo.trim()
  if (motivo.length < 10) throw new ErrorDeNegocio('Escribe el motivo de la anulación: queda en el acta.')
  votacion.estado = 'anulada'
  votacion.anulacion = { motivo, por: parametros.personaId, en: ahoraISO() }
  // RN-477 — Los cargos que salieron de esta votación terminan con ella.
  for (const cargo of bd.cargosElegidos ?? []) {
    if (cargo.votacionId === votacion.id && !cargo.fin) cargo.fin = { en: ahoraISO(), motivo: `Se anuló la votación: ${motivo}` }
  }
  return persistir(bd, votacion)
}

// ---------------------------------------------------------------------------
// CU-A-20 — El acta · Ley 675 de 2001, articulo 47
//
// **Casi todo el contenido que exige la ley ya esta registrado.** El articulo 47
// pide que el acta indique si la reunion fue ordinaria o extraordinaria, la forma
// de la convocatoria, el orden del dia, el nombre y la calidad de los
// asistentes con su unidad y su coeficiente, y los votos emitidos en cada caso.
// Idiky tiene las cinco cosas, asi que el acta **no las copia: las lee**.
//
// Lo unico que se guarda aqui es lo que el sistema no puede saber —quien
// presidio, quien fue secretario, que se dijo y quien la reviso— mas el estado,
// que es lo unico que una persona podria cambiar despues.
// ---------------------------------------------------------------------------

export async function generarActa(
  bdActual: BaseDatos,
  parametros: { asambleaId: string },
): Promise<Resultado<Acta>> {
  await esperar()
  const bd = clonar(bdActual)

  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  if (!puedeGenerarActa(asamblea)) {
    throw new ErrorDeNegocio(
      'El acta se levanta de una asamblea cerrada: antes de cerrar no hay de qué dar fe.',
    )
  }
  if (actaDeAsamblea(bd.actas, asamblea.id)) {
    throw new ErrorDeNegocio('Esa asamblea ya tiene acta. Para corregirla se emite una aclaratoria.')
  }

  const acta: Acta = {
    id: nuevoId('act'),
    asambleaId: asamblea.id,
    desarrollo: '',
    estado: 'borrador',
    // Vacia a proposito: la comision es opcional y **la designa la asamblea**,
    // no la app (RN-93). Nace sin ella y el administrador la registra si la hubo.
    verificadores: [],
    verificaciones: [],
    // Se copia al generarla, como los plazos del debido proceso (RN-69): si
    // manana cambia el reglamento, esta acta conserva el termino que tuvo.
    limiteVerificacion: limiteVerificacionActa(asamblea.fechaHora),
    creadaEn: ahoraISO(),
  }
  bd.actas.push(acta)
  return persistir(bd, acta)
}

/** RN-35 — Se edita **mientras es borrador**. Aprobada, no. */
export async function editarActa(
  bdActual: BaseDatos,
  parametros: {
    actaId: string
    presidenteId?: string
    secretarioId?: string
    desarrollo?: string
  },
): Promise<Resultado<Acta>> {
  await esperar()
  const bd = clonar(bdActual)
  const acta = bd.actas.find((a) => a.id === parametros.actaId)
  if (!acta) throw new ErrorDeNegocio('Esa acta no existe.')
  // La comprobacion vive aqui y no en un boton escondido (T-16): que un acta
  // aprobada no se edite es lo unico que la hace valer como prueba.
  if (actaCongelada(acta)) {
    throw new ErrorDeNegocio(
      'Un acta aprobada no se edita. Para corregirla se emite un acta aclaratoria.',
    )
  }

  // Se compara antes de asignar: **guardar sin cambiar nada no es editar**, y
  // si contara como edicion, un clic distraido en «Guardar borrador» tumbaria
  // las revisiones ya hechas (RN-93).
  const cambio =
    (parametros.presidenteId !== undefined && parametros.presidenteId !== acta.presidenteId) ||
    (parametros.secretarioId !== undefined && parametros.secretarioId !== acta.secretarioId) ||
    (parametros.desarrollo !== undefined && parametros.desarrollo !== acta.desarrollo)

  if (parametros.presidenteId !== undefined) acta.presidenteId = parametros.presidenteId
  if (parametros.secretarioId !== undefined) acta.secretarioId = parametros.secretarioId
  if (parametros.desarrollo !== undefined) acta.desarrollo = parametros.desarrollo
  if (cambio) acta.editadaEn = ahoraISO()
  return persistir(bd, acta)
}

/**
 * CU-A-20 — Registrar **quien revisa el acta**, si alguien la revisa (RN-93),
 * y **hasta cuando** (RN-95).
 *
 * Designar no es editar: cambiar quien revisa no cambia el texto revisado, asi
 * que **no tumba las revisiones ya hechas**. Quitar a alguien de la comision
 * tampoco borra lo que dejo escrito — su observacion sigue en el acta, que es
 * de lo que se trata (RN-61).
 *
 * El plazo lo fija el administrador, pero **dentro del termino legal**: la
 * comprobacion vive aqui y no solo en el `max` del campo de fecha (T-16).
 */
export async function designarComisionActa(
  bdActual: BaseDatos,
  parametros: { actaId: string; verificadores: string[]; limiteComision?: FechaISO },
): Promise<Resultado<Acta>> {
  await esperar()
  const bd = clonar(bdActual)
  const acta = bd.actas.find((a) => a.id === parametros.actaId)
  if (!acta) throw new ErrorDeNegocio('Esa acta no existe.')
  if (actaCongelada(acta)) {
    throw new ErrorDeNegocio('Esa acta ya está aprobada: la comisión ya cumplió su función.')
  }
  // Solo se valida el plazo que **cambia**: uno ya registrado que quedo en el
  // pasado no impide seguir marcando gente — impide, por diseno, que revisen.
  if (parametros.limiteComision !== undefined && parametros.limiteComision !== acta.limiteComision) {
    const motivo = motivoPlazoComisionInvalido(acta, parametros.limiteComision)
    if (motivo) throw new ErrorDeNegocio(motivo)
    acta.limiteComision = parametros.limiteComision
  }

  const asistieron = new Set(
    bd.asistencias.filter((a) => a.asambleaId === acta.asambleaId).map((a) => a.personaId),
  )
  for (const personaId of parametros.verificadores) {
    if (!asistieron.has(personaId)) {
      throw new ErrorDeNegocio('La comisión la integran quienes asistieron a la asamblea.')
    }
  }

  acta.verificadores = [...new Set(parametros.verificadores)]
  return persistir(bd, acta)
}

/**
 * CU-A-20 — Un miembro de la comision deja constancia de que reviso (RN-93).
 *
 * Se **reemplaza** la revision anterior de esa misma persona en vez de
 * acumularlas: lo que interesa es si esta conforme con el texto de hoy, y una
 * lista de revisiones sucesivas del mismo nombre no dice mas, dice menos.
 */
export async function verificarActa(
  bdActual: BaseDatos,
  parametros: { actaId: string; personaId: string; observacion?: string },
): Promise<Resultado<Acta>> {
  await esperar()
  const bd = clonar(bdActual)
  const acta = bd.actas.find((a) => a.id === parametros.actaId)
  if (!acta) throw new ErrorDeNegocio('Esa acta no existe.')
  if (actaCongelada(acta)) throw new ErrorDeNegocio('Esa acta ya estaba aprobada.')
  if (!acta.verificadores.includes(parametros.personaId)) {
    throw new ErrorDeNegocio('Esa persona no integra la comisión verificadora de esta acta.')
  }
  // RN-95 — Un plazo maximo que admite revisiones despues no es maximo. La
  // revision tardia no se registra; el acta dice quien no reviso a tiempo.
  if (comisionVencida(acta)) {
    throw new ErrorDeNegocio(
      `El plazo de la comisión venció el ${formatearFecha(acta.limiteComision!)}: el acta ya no espera esa revisión.`,
    )
  }

  acta.verificaciones = [
    ...acta.verificaciones.filter((v) => v.personaId !== parametros.personaId),
    {
      personaId: parametros.personaId,
      verificadaEn: ahoraISO(),
      observacion: parametros.observacion?.trim() || undefined,
    },
  ]
  return persistir(bd, acta)
}

/**
 * CU-A-20 — Aprobar el acta: se numera, se congela y queda a disposicion.
 *
 * Art. 47: la firman el presidente y el secretario, y el administrador debe
 * ponerla a disposicion de los residentes. Aqui «a disposicion» es literal —
 * desde ese momento el copropietario la ve desde su app.
 */
export async function aprobarActa(
  bdActual: BaseDatos,
  parametros: { actaId: string },
): Promise<Resultado<Acta>> {
  await esperar()
  const bd = clonar(bdActual)
  const acta = bd.actas.find((a) => a.id === parametros.actaId)
  if (!acta) throw new ErrorDeNegocio('Esa acta no existe.')
  if (actaCongelada(acta)) throw new ErrorDeNegocio('Esa acta ya estaba aprobada.')

  const falta = faltaEnActa(acta)
  if (falta.length > 0) {
    throw new ErrorDeNegocio(`Antes de aprobar falta ${falta.join(', ')}.`)
  }

  const asamblea = bd.asambleas.find((a) => a.id === acta.asambleaId)
  const consecutivo = bd.consecutivos.acta
  const hoy = hoyISO()
  const documento: Documento = {
    id: nuevoId('doc'),
    tipo: 'acta',
    numero: `ACTA-${hoy.slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`,
    codigoVerificacion: nuevoCodigoVerificacion(),
    copropiedadId: asamblea?.copropiedadId ?? '',
    // El acta es de la asamblea, no de una unidad: no hay `unidadId` que poner.
    unidadId: '',
    asambleaId: acta.asambleaId,
    emitidoEn: hoy,
    estado: 'vigente',
  }
  bd.documentos.push(documento)
  bd.consecutivos.acta = consecutivo + 1

  acta.estado = 'aprobada'
  acta.documentoId = documento.id
  acta.aprobadaEn = ahoraISO()
  return persistir(bd, acta)
}

/**
 * CU-A-20 A2 — Corregir un acta aprobada: **con otra acta, no encima**.
 *
 * La original no se toca. Es la misma idea que la sancion archivada o el poder
 * revocado (RN-61): lo que ya produjo efectos se explica, no se borra.
 */
export async function crearActaAclaratoria(
  bdActual: BaseDatos,
  parametros: { actaId: string },
): Promise<Resultado<Acta>> {
  await esperar()
  const bd = clonar(bdActual)
  const original = bd.actas.find((a) => a.id === parametros.actaId)
  if (!original) throw new ErrorDeNegocio('Esa acta no existe.')
  if (!actaCongelada(original)) {
    throw new ErrorDeNegocio('Esa acta todavía es borrador: se corrige editándola.')
  }

  const acta: Acta = {
    id: nuevoId('act'),
    asambleaId: original.asambleaId,
    presidenteId: original.presidenteId,
    secretarioId: original.secretarioId,
    desarrollo: '',
    estado: 'borrador',
    // La aclaratoria **hereda la comision** de la original: si aquella asamblea
    // designo quien revisa sus actas, tambien revisa la que las corrige — que
    // es donde mas falta hace. Las verificaciones no se heredan: son de un texto.
    verificadores: [...original.verificadores],
    verificaciones: [],
    limiteVerificacion: original.limiteVerificacion,
    aclaraActaId: original.id,
    creadaEn: ahoraISO(),
  }
  bd.actas.push(acta)
  return persistir(bd, acta)
}

// ---------------------------------------------------------------------------
// ADR-0007 — Asistencia a la asamblea
//
// Es la constante de las tres modalidades: en el salon se marca en la puerta, en
// la virtual al entrar por el enlace, y en la mixta por los dos lados sumando al
// mismo total. **La lista de asistentes de Zoom no reemplaza esto**: no conoce
// unidades ni coeficientes, y el quorum se mide en coeficientes (RN-28).
// ---------------------------------------------------------------------------

/**
 * Lo que las dos puertas del poder tienen que comprobar igual.
 *
 * Vive aparte para que **no se separen con el tiempo**: si manana cambia quien
 * puede otorgar, o la regla de una unidad un representante, tiene que cambiar en
 * los dos caminos a la vez o uno se vuelve el hueco por donde se cuela lo que el
 * otro impide.
 *
 * Devuelve tambien **el usuario temporal de asamblea**, creado o reutilizado:
 * es la parte que ninguna de las dos puertas puede hacer distinto (RN-61).
 */
function prepararPoder(
  bd: BaseDatos,
  parametros: {
    asambleaId: string
    unidadId: string
    nombresApoderado: string
    apellidosApoderado: string
    documentoApoderado: string
    telefonoApoderado?: string
    /** Si viene, ese es el propietario que tiene que estar otorgando. */
    exigirPropietario?: string
  },
): { asamblea: Asamblea; unidad: Unidad; apoderado: Persona; otorgadoPor: string } {
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  // RN-31 — El poder vale para una sola asamblea: en una que terminó no hay poder nuevo.
  if (asamblea.estado === 'cerrada' || asamblea.estado === 'cancelada') {
    throw new ErrorDeNegocio('Esa asamblea ya terminó: no admite poderes nuevos.')
  }
  // RN-309 — Dentro del plazo que fijó el edificio (Mary, 2026-11-27).
  const fueraDePlazo = motivoFueraDePlazoPoder(asamblea, bd.copropiedades.find((c) => c.id === asamblea.copropiedadId)?.plazoPoderes)
  if (fueraDePlazo) throw new ErrorDeNegocio(fueraDePlazo)

  const unidad = bd.unidades.find((u) => u.id === parametros.unidadId)
  if (!unidad) throw new ErrorDeNegocio('Esa unidad no existe.')

  // **Quien otorga es el propietario** (RN-51): el arrendatario no puede ceder
  // un voto que no tiene.
  const propietario = bd.residencias.find(
    (r) =>
      r.unidadId === unidad.id &&
      r.rol === 'propietario' &&
      residenciaVigente(r) &&
      (!parametros.exigirPropietario || r.personaId === parametros.exigirPropietario),
  )
  if (!propietario) {
    throw new ErrorDeNegocio(
      parametros.exigirPropietario
        ? 'Solo el propietario de la unidad puede otorgar un poder sobre ella.'
        : 'Esa unidad no tiene un propietario registrado que pueda dar poder.',
    )
  }

  const documento = parametros.documentoApoderado.trim()
  if (documento.length < 5) throw new ErrorDeNegocio('Falta el documento del apoderado.')
  if (parametros.nombresApoderado.trim().length < 2) {
    throw new ErrorDeNegocio('Falta el nombre del apoderado.')
  }

  const dueno = bd.personas.find((p) => p.id === propietario.personaId)
  if (dueno && dueno.documento === documento) {
    throw new ErrorDeNegocio('No hace falta un poder para votar por su propia unidad.')
  }

  // Una unidad, un representante (RN-28, RN-29). Cuenta tambien el que esta
  // **por validar** (RN-96): dos en cola serian dos representantes en potencia.
  const enCurso = poderEnCursoDeUnidad(bd.poderes, parametros.asambleaId, parametros.unidadId)
  if (enCurso) {
    throw new ErrorDeNegocio(
      poderEsperandoValidacion(enCurso)
        ? 'Esa unidad ya envió un poder que la administración todavía no ha validado. Hay que retirarlo antes de dar otro.'
        : 'Esa unidad ya tiene un poder vigente en esta asamblea. Hay que revocarlo antes de dar otro.',
    )
  }

  // **El usuario temporal de asamblea.** Reutilizado por documento (RN-61):
  // un documento es una persona, no una fila por formulario.
  const existente = bd.personas.find((p) => p.documento === documento)
  // `Persona` exige correo y telefono, y de un apoderado externo puede no
  // haberlos. Se guardan vacios en vez de inventarlos: un correo falso es peor
  // que un correo ausente el dia que haya que escribirle.
  const apoderado: Persona = existente ?? {
    id: nuevoId('per'),
    nombres: parametros.nombresApoderado.trim(),
    apellidos: parametros.apellidosApoderado.trim(),
    documento,
    email: '',
    telefono: parametros.telefonoApoderado?.trim() ?? '',
  }
  // RN-220 — El tope del reglamento, si el edificio lo configuró.
  if (existente) {
    const copropiedad = bd.copropiedades.find((c) => c.id === asamblea.copropiedadId)
    const tope = motivoTopePoderes(bd.poderes, asamblea.id, existente.id, copropiedad?.topePoderes, propietario.personaId)
    if (tope) throw new ErrorDeNegocio(tope)
  }
  if (!existente) bd.personas.push(apoderado)

  return { asamblea, unidad, apoderado, otorgadoPor: propietario.personaId }
}

/**
 * CU-A-19 — El administrador registra un poder y crea a quien lo ejerce (RN-30).
 *
 * **El poder se otorga fuera de la aplicacion** (Mary, 2026-09-10): ante notario
 * o de puno y letra. Idiky no puede exigirle al mundo que use Idiky, asi que lo
 * que hace es recibirlo — el administrador lo valida, adjunta el papel y da de
 * alta a quien lo ejerce.
 *
 * **Tres cosas pasan de una vez, y por eso viven en una sola operacion:**
 *
 * 1. Se crea el **usuario temporal de asamblea** si el apoderado no existe
 *    (Mary, 2026-09-10). Si su documento ya esta, **se reutiliza la persona**:
 *    la misma regla del registro de personas (RN-61), y por lo mismo — un
 *    documento es una persona, no una fila por formulario.
 *
 *    «Temporal» no es un campo ni un estado: es que **su unica vinculacion con
 *    la copropiedad es este poder**, y el poder muere con la asamblea. Lo que
 *    caduca por construccion no hay que acordarse de apagarlo.
 * 2. Se guarda **el papel**, fotografiado (ADR-0009). Un voto impugnado sin el
 *    poder que lo respalda se cae.
 * 3. Queda validado. **Registrarlo es validarlo**: quien adjunta el papel es
 *    quien lo tuvo en la mano, y no hay nadie mas en el flujo.
 *
 * Lo que esta operacion **no** comprueba, y hay que decir por que: **el tope**
 * de unidades que un apoderado puede acumular. **La Ley 675 no lo fija** —
 * revisado el 2026-09-10—; lo puede fijar el reglamento, y este no lo ha hecho.
 * En vez de inventar un numero, la pantalla **pone el acumulado delante** de
 * quien registra (RN-30).
 */
export async function registrarPoder(
  bdActual: BaseDatos,
  parametros: {
    asambleaId: string
    unidadId: string
    nombresApoderado: string
    apellidosApoderado: string
    documentoApoderado: string
    /** Para avisarle que quedo registrado. Un externo puede no tenerlo. */
    telefonoApoderado?: string
    imagen: string
    registradoPor: string
  },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)

  // La decision de Mary (2026-09-10): por esta puerta, el poder va con su papel.
  // Se comprueba **antes** que lo demas porque es lo que la distingue: sin foto
  // no hay nada que registrar.
  if (!parametros.imagen) {
    throw new ErrorDeNegocio('Falta la foto del poder firmado: sin ella el poder no se registra.')
  }

  const { unidad, apoderado, otorgadoPor } = prepararPoder(bd, parametros)

  const poder: Poder = {
    id: nuevoId('pod'),
    asambleaId: parametros.asambleaId,
    unidadId: unidad.id,
    otorgadoPor,
    apoderadoId: apoderado.id,
    origen: 'papel',
    soporte: { imagen: parametros.imagen, adjuntadoEn: ahoraISO() },
    registradoPor: parametros.registradoPor,
    registradoEn: ahoraISO(),
  }
  bd.poderes.push(poder)
  return persistir(bd, poder)
}

/**
 * CU-R-23 — El propietario otorga un poder **desde su app** (RN-30).
 *
 * Mary, 2026-09-10: *«me gusta la opción de que el propietario lo haga en la
 * app»*. Es la otra puerta al mismo sitio, y lo que cambia es **que la
 * respalda**: aqui no hay papel firmado, hay **una sesion autenticada**. El
 * propietario esta cediendo un voto que es suyo, y eso es lo que le da validez
 * — la misma logica por la que registrar el papel *es* validarlo cuando lo hace
 * quien lo tuvo en la mano.
 *
 * **Idiky emite el documento** con su consecutivo y su codigo de verificacion
 * (RN-36, ADR-0006), para que el apoderado tenga algo que mostrar. Lo que **no**
 * hace es fingir una descarga: el PDF lo genera el servidor y el servidor no
 * existe todavia (ADR-0008). Igual que el paz y salvo.
 *
 * **Lo que sigue abierto es juridico, no tecnico:** si la ley exige documento
 * escrito y firmado, esta puerta no basta por si sola (§3 bis). Por eso la de
 * papel no se quita.
 */
export async function otorgarPoder(
  bdActual: BaseDatos,
  parametros: {
    asambleaId: string
    unidadId: string
    otorgadoPor: string
    nombresApoderado: string
    apellidosApoderado: string
    documentoApoderado: string
    telefonoApoderado?: string
  },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)

  const { asamblea, unidad, apoderado } = prepararPoder(bd, {
    ...parametros,
    // Aqui si importa **quien** lo otorga: tiene que ser el propietario que esta
    // en la sesion, no cualquier propietario de la unidad.
    exigirPropietario: parametros.otorgadoPor,
  })

  // El documento del poder, con su consecutivo y su codigo (RN-36, ADR-0006).
  const consecutivo = bd.consecutivos.poder
  const hoy = hoyISO()
  const documento: Documento = {
    id: nuevoId('doc'),
    tipo: 'poder',
    numero: `POD-${hoy.slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`,
    codigoVerificacion: nuevoCodigoVerificacion(),
    copropiedadId: asamblea.copropiedadId,
    unidadId: unidad.id,
    asambleaId: asamblea.id,
    emitidoEn: hoy,
    estado: 'vigente',
  }
  bd.documentos.push(documento)
  bd.consecutivos.poder = consecutivo + 1

  const poder: Poder = {
    id: nuevoId('pod'),
    asambleaId: parametros.asambleaId,
    unidadId: unidad.id,
    otorgadoPor: parametros.otorgadoPor,
    apoderadoId: apoderado.id,
    origen: 'app',
    documentoId: documento.id,
    registradoPor: parametros.otorgadoPor,
    registradoEn: ahoraISO(),
    // RN-217 — Lo acepta el apoderado solo si tiene la app; si no, no hay donde.
    ...(tieneLaApp(bd.residencias, apoderado.id) ? { aceptacion: { estado: 'esperando' as const } } : {}),
    // RN-218 — Siempre lo recibe la administracion.
    recepcion: { estado: 'esperando' },
  }
  bd.poderes.push(poder)
  return persistir(bd, poder)
}

/** RN-217 y RN-218 — Lo comun a aceptar, no aceptar y recibir. */
function poderPorDecidir(bd: BaseDatos, poderId: string): Poder {
  const poder = bd.poderes.find((p) => p.id === poderId)
  if (!poder) throw new ErrorDeNegocio('Ese poder no existe.')
  if (poder.revocadoEn) throw new ErrorDeNegocio('El propietario retiró ese poder.')
  if (poderNoAceptado(poder)) throw new ErrorDeNegocio('El apoderado no aceptó ese poder.')
  const asamblea = bd.asambleas.find((a) => a.id === poder.asambleaId)
  if (!asamblea || asamblea.estado === 'cerrada' || asamblea.estado === 'cancelada' || asamblea.estado === 'sin_quorum') {
    throw new ErrorDeNegocio('Esa asamblea ya terminó: el poder no se puede usar.')
  }
  return poder
}

/**
 * RN-217 — El apoderado **acepta** en su app el poder que le dieron (T-46).
 * Solo él: aceptar es comprometerse a ir a votar por otro.
 */
export async function aceptarPoder(
  bdActual: BaseDatos,
  parametros: { poderId: string; personaId: string },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)
  const poder = poderPorDecidir(bd, parametros.poderId)
  if (poder.apoderadoId !== parametros.personaId) {
    throw new ErrorDeNegocio('Solo la persona a quien se le dio el poder puede aceptarlo.')
  }
  if (!poderEsperandoAceptacion(poder)) throw new ErrorDeNegocio('Ese poder no está esperando tu respuesta.')
  poder.aceptacion = { estado: 'aceptado', decididoEn: ahoraISO() }
  return persistir(bd, poder)
}

/**
 * RN-217 — El apoderado **no acepta**. El poder no se borra (RN-61): queda
 * «no aceptado», el propietario lo ve y puede darle poder a otra persona.
 */
export async function noAceptarPoder(
  bdActual: BaseDatos,
  parametros: { poderId: string; personaId: string; motivo?: string },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)
  const poder = poderPorDecidir(bd, parametros.poderId)
  if (poder.apoderadoId !== parametros.personaId) {
    throw new ErrorDeNegocio('Solo la persona a quien se le dio el poder puede responderlo.')
  }
  if (!poderEsperandoAceptacion(poder)) throw new ErrorDeNegocio('Ese poder no está esperando tu respuesta.')
  const motivo = parametros.motivo?.trim()
  poder.aceptacion = { estado: 'no_aceptado', decididoEn: ahoraISO(), ...(motivo ? { motivo } : {}) }
  if (poder.documentoId) {
    const documento = bd.documentos.find((d) => d.id === poder.documentoId)
    if (documento) documento.estado = 'anulado'
  }
  return persistir(bd, poder)
}

/**
 * RN-218 — La administracion **da por recibido** el poder dado desde la app.
 * Puede hacerlo antes o despues de que el apoderado acepte: el poder
 * representa cuando estan los dos pasos.
 */
export async function recibirPoder(
  bdActual: BaseDatos,
  parametros: { poderId: string; recibidoPor: string },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)
  const poder = poderPorDecidir(bd, parametros.poderId)
  if (!poderEsperandoRecepcion(poder)) throw new ErrorDeNegocio('Ese poder no está esperando recibirse.')
  poder.recepcion = { estado: 'recibido', recibidoPor: parametros.recibidoPor, recibidoEn: ahoraISO() }
  return persistir(bd, poder)
}

/**
 * CU-R-31 — El propietario **envia la foto del poder firmado** desde su app.
 *
 * La tercera puerta (Mary, 2026-09-17: que lo envie *«adjuntando una foto del
 * documento»*). Se parece a las otras dos y se distingue de ambas en un punto:
 * **quien vio el papel**. Por eso nace `esperando`: lo que hace valido un poder
 * en papel es que la administracion lo vea, y aqui todavia no lo vio (RN-96).
 * Mientras tanto la unidad **no esta representada** y vota su propietario.
 *
 * Solo el propietario de la sesion puede enviarlo (RN-51), como en CU-R-23, y
 * sin foto no hay nada que enviar, como en CU-A-19. Foto, no PDF: es lo que
 * el telefono ya sabe hacer y no bloquea nada (ADR-0009).
 */
export async function enviarPoderEnPapel(
  bdActual: BaseDatos,
  parametros: {
    asambleaId: string
    unidadId: string
    otorgadoPor: string
    nombresApoderado: string
    apellidosApoderado: string
    documentoApoderado: string
    telefonoApoderado?: string
    imagen: string
  },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)

  if (!parametros.imagen) {
    throw new ErrorDeNegocio('Falta la foto del poder firmado: sin ella no hay nada que enviar.')
  }

  const { unidad, apoderado } = prepararPoder(bd, {
    ...parametros,
    exigirPropietario: parametros.otorgadoPor,
  })

  const poder: Poder = {
    id: nuevoId('pod'),
    asambleaId: parametros.asambleaId,
    unidadId: unidad.id,
    otorgadoPor: parametros.otorgadoPor,
    apoderadoId: apoderado.id,
    origen: 'papel',
    soporte: { imagen: parametros.imagen, adjuntadoEn: ahoraISO() },
    registradoPor: parametros.otorgadoPor,
    registradoEn: ahoraISO(),
    validacion: { estado: 'esperando' },
  }
  bd.poderes.push(poder)
  return persistir(bd, poder)
}

/**
 * CU-A-19 — La administracion **valida** el poder que llego en foto (RN-96).
 *
 * Es el momento en que el poder empieza a representar. Se vuelve a comprobar
 * que la unidad no tenga otro vigente: entre el envio y la validacion pudo
 * llegar uno en papel por la puerta de siempre.
 */
export async function validarPoder(
  bdActual: BaseDatos,
  parametros: { poderId: string; decididoPor: string },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)
  const poder = bd.poderes.find((p) => p.id === parametros.poderId)
  if (!poder) throw new ErrorDeNegocio('Ese poder no existe.')
  if (!poderEsperandoValidacion(poder)) {
    throw new ErrorDeNegocio('Ese poder no está esperando validación.')
  }
  if (poder.revocadoEn) throw new ErrorDeNegocio('El propietario retiró ese poder.')

  const asamblea = bd.asambleas.find((a) => a.id === poder.asambleaId)
  if (!asamblea || asamblea.estado === 'cerrada' || asamblea.estado === 'cancelada') {
    throw new ErrorDeNegocio('Esa asamblea ya terminó: no admite poderes nuevos.')
  }
  const otro = poderDeUnidad(bd.poderes, poder.asambleaId, poder.unidadId)
  if (otro && otro.id !== poder.id) {
    throw new ErrorDeNegocio(
      'Esa unidad ya tiene otro poder vigente en esta asamblea. Hay que revocarlo antes de validar este.',
    )
  }

  poder.validacion = {
    estado: 'validado',
    decididoPor: parametros.decididoPor,
    decididoEn: ahoraISO(),
  }
  return persistir(bd, poder)
}

/**
 * CU-A-19 — La administracion **rechaza** el poder que llego en foto (RN-96).
 *
 * **Con motivo, siempre**: el propietario tiene que saber que corregir para
 * volver a enviarlo —la foto no se lee, falta la firma, no es su unidad— y el
 * expediente tiene que decir por que no valio. No se borra (RN-61).
 */
export async function rechazarPoder(
  bdActual: BaseDatos,
  parametros: { poderId: string; decididoPor: string; motivo: string },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)
  const poder = bd.poderes.find((p) => p.id === parametros.poderId)
  if (!poder) throw new ErrorDeNegocio('Ese poder no existe.')
  if (!poderEsperandoValidacion(poder)) {
    throw new ErrorDeNegocio('Ese poder no está esperando validación.')
  }
  const motivo = parametros.motivo.trim()
  if (motivo.length < 5) {
    throw new ErrorDeNegocio('Un poder no se rechaza sin decir por qué: escribe el motivo.')
  }

  poder.validacion = {
    estado: 'rechazado',
    decididoPor: parametros.decididoPor,
    decididoEn: ahoraISO(),
    motivo,
  }
  return persistir(bd, poder)
}

// ---------------------------------------------------------------------------
// RN-227 — El apoderado permanente del propietario
// ---------------------------------------------------------------------------

/** La residencia de propietario vigente de esa persona en esa unidad. */
function residenciaDePropietario(bd: BaseDatos, unidadId: string, personaId: string): Residencia {
  const residencia = bd.residencias.find(
    (r) => r.unidadId === unidadId && r.personaId === personaId && r.rol === 'propietario' && !r.cierre && residenciaVigente(r),
  )
  if (!residencia) throw new ErrorDeNegocio('Solo el propietario de la unidad puede tener un apoderado permanente.')
  return residencia
}

/**
 * RN-227 — Crea, a quien tiene apoderado permanente vigente, el poder de cada
 * asamblea convocada o instalada que todavía no lo tenga. No toca las asambleas
 * en que el propietario prefirió ir él, ni pasa el tope del edificio (RN-220).
 * Devuelve si creó alguno.
 */
/**
 * RN-227, RN-228 — Quién representa siempre a esta unidad en las asambleas: la
 * inmobiliaria, si el propietario marcó que asiste; si no, su apoderado
 * permanente. Con sus «esta vez voy yo».
 */
function representanteEnAsambleas(residencia: Residencia): { apoderadoId: string; excepciones?: string[]; porInmobiliaria: boolean } | undefined {
  const inmobiliaria = residencia.inmobiliaria
  if (inmobiliaria && inmobiliariaVigente(inmobiliaria) && inmobiliaria.asisteAsambleas) {
    return { apoderadoId: inmobiliaria.personaId, excepciones: inmobiliaria.excepciones, porInmobiliaria: true }
  }
  const permanente = residencia.apoderadoPermanente
  if (permanente && apoderadoPermanenteVigente(permanente)) {
    return { apoderadoId: permanente.apoderadoId, excepciones: permanente.excepciones, porInmobiliaria: false }
  }
  return undefined
}

function aplicarApoderadosPermanentes(bd: BaseDatos): boolean {
  let cambio = false
  for (const residencia of bd.residencias) {
    const permanente = representanteEnAsambleas(residencia)
    if (!permanente || residencia.cierre || !residenciaVigente(residencia)) continue
    const unidad = bd.unidades.find((u) => u.id === residencia.unidadId)
    if (!unidad) continue
    const copropiedad = bd.copropiedades.find((c) => c.id === unidad.copropiedadId)
    for (const asamblea of bd.asambleas) {
      if (asamblea.copropiedadId !== unidad.copropiedadId) continue
      if (asamblea.estado !== 'convocada' && asamblea.estado !== 'instalada') continue
      if (permanente!.excepciones?.includes(asamblea.id)) continue
      if (poderEnCursoDeUnidad(bd.poderes, asamblea.id, unidad.id)) continue
      if (motivoTopePoderes(bd.poderes, asamblea.id, permanente!.apoderadoId, copropiedad?.topePoderes, residencia.personaId)) continue
      const hoy = hoyISO()
      const consecutivo = bd.consecutivos.poder
      const documento: Documento = {
        id: nuevoId('doc'),
        tipo: 'poder',
        numero: `POD-${hoy.slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`,
        codigoVerificacion: nuevoCodigoVerificacion(),
        copropiedadId: asamblea.copropiedadId,
        unidadId: unidad.id,
        asambleaId: asamblea.id,
        emitidoEn: hoy,
        estado: 'vigente',
      }
      bd.documentos.push(documento)
      bd.consecutivos.poder = consecutivo + 1
      bd.poderes.push({
        id: nuevoId('pod'),
        asambleaId: asamblea.id,
        unidadId: unidad.id,
        otorgadoPor: residencia.personaId,
        apoderadoId: permanente!.apoderadoId,
        origen: 'app',
        documentoId: documento.id,
        registradoPor: residencia.personaId,
        registradoEn: ahoraISO(),
        permanente: true,
        ...(permanente.porInmobiliaria ? { porInmobiliaria: true } : {}),
      })
      cambio = true
    }
  }
  return cambio
}

/**
 * RN-227 — El propietario deja su apoderado permanente. Lo acepta el apoderado
 * si tiene la app (RN-217) y lo recibe la administración (RN-218), una vez.
 */
export async function registrarApoderadoPermanente(
  bdActual: BaseDatos,
  parametros: {
    unidadId: string
    personaId: string
    nombresApoderado: string
    apellidosApoderado: string
    documentoApoderado: string
    telefonoApoderado?: string
  },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const residencia = residenciaDePropietario(bd, parametros.unidadId, parametros.personaId)
  if (residencia.apoderadoPermanente && !residencia.apoderadoPermanente.retiradoEn) {
    throw new ErrorDeNegocio('Ya tienes un apoderado permanente. Retíralo antes de dejar otro.')
  }
  if (inmobiliariaActiva(residencia)?.asisteAsambleas) {
    throw new ErrorDeNegocio('Tu inmobiliaria es la que asiste a las asambleas. Si quieres otro apoderado, cambia esa opción primero.')
  }
  const documento = parametros.documentoApoderado.trim()
  if (documento.length < 5) throw new ErrorDeNegocio('Falta el documento del apoderado.')
  if (parametros.nombresApoderado.trim().length < 2) throw new ErrorDeNegocio('Falta el nombre del apoderado.')
  const dueno = bd.personas.find((p) => p.id === parametros.personaId)
  if (dueno?.documento === documento) throw new ErrorDeNegocio('No hace falta un poder para votar por tu propia unidad.')
  const existente = bd.personas.find((p) => p.documento === documento)
  const apoderado: Persona = existente ?? {
    id: nuevoId('per'),
    nombres: parametros.nombresApoderado.trim(),
    apellidos: parametros.apellidosApoderado.trim(),
    documento,
    email: '',
    telefono: parametros.telefonoApoderado?.trim() ?? '',
  }
  if (!existente) bd.personas.push(apoderado)
  residencia.apoderadoPermanente = {
    apoderadoId: apoderado.id,
    registradoEn: ahoraISO(),
    ...(tieneLaApp(bd.residencias, apoderado.id) ? { aceptacion: { estado: 'esperando' as const } } : {}),
    recepcion: { estado: 'esperando' },
  }
  return persistir(bd, residencia)
}

function permanentePorDecidir(bd: BaseDatos, residenciaId: string): { residencia: Residencia; permanente: NonNullable<Residencia['apoderadoPermanente']> } {
  const residencia = bd.residencias.find((r) => r.id === residenciaId)
  const permanente = residencia?.apoderadoPermanente
  if (!residencia || !permanente || permanente.retiradoEn) throw new ErrorDeNegocio('Ese apoderado permanente no está vigente.')
  return { residencia, permanente }
}

/** RN-227 — El apoderado acepta, una vez, representar siempre a esa unidad. */
export async function aceptarApoderadoPermanente(
  bdActual: BaseDatos,
  parametros: { residenciaId: string; personaId: string; acepta: boolean; motivo?: string },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const { residencia, permanente } = permanentePorDecidir(bd, parametros.residenciaId)
  if (permanente.apoderadoId !== parametros.personaId) {
    throw new ErrorDeNegocio('Solo la persona a quien se le dio el poder puede responderlo.')
  }
  if (permanente.aceptacion?.estado !== 'esperando') throw new ErrorDeNegocio('Ese poder no está esperando tu respuesta.')
  const motivo = parametros.motivo?.trim()
  permanente.aceptacion = parametros.acepta
    ? { estado: 'aceptado', decididoEn: ahoraISO() }
    : { estado: 'no_aceptado', decididoEn: ahoraISO(), ...(motivo ? { motivo } : {}) }
  aplicarApoderadosPermanentes(bd)
  return persistir(bd, residencia)
}

/** RN-227 — La administración lo da por recibido, una vez. */
export async function recibirApoderadoPermanente(
  bdActual: BaseDatos,
  parametros: { residenciaId: string; recibidoPor: string },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const { residencia, permanente } = permanentePorDecidir(bd, parametros.residenciaId)
  if (permanente.recepcion?.estado !== 'esperando') throw new ErrorDeNegocio('Ese poder no está esperando recibirse.')
  permanente.recepcion = { estado: 'recibido', recibidoPor: parametros.recibidoPor, recibidoEn: ahoraISO() }
  aplicarApoderadosPermanentes(bd)
  return persistir(bd, residencia)
}

/**
 * RN-227 — «Esta vez voy yo»: el propietario quita el poder que creó su
 * apoderado permanente para una asamblea. Se revoca (RN-61) y esa asamblea no
 * se lo vuelve a crear.
 */
export async function noUsarApoderadoEnAsamblea(
  bdActual: BaseDatos,
  parametros: { poderId: string; personaId: string },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)
  const poder = bd.poderes.find((p) => p.id === parametros.poderId)
  if (!poder || !poder.permanente) throw new ErrorDeNegocio('Ese poder no es del apoderado permanente.')
  const residencia = residenciaDePropietario(bd, poder.unidadId, parametros.personaId)
  const origen = poder.porInmobiliaria ? residencia.inmobiliaria : residencia.apoderadoPermanente
  if (!origen) throw new ErrorDeNegocio('Esa unidad no tiene apoderado permanente.')
  origen.excepciones = [...(origen.excepciones ?? []), poder.asambleaId]
  poder.revocadoEn = ahoraISO()
  const documento = bd.documentos.find((d) => d.id === poder.documentoId)
  if (documento) documento.estado = 'anulado'
  return persistir(bd, poder)
}

/**
 * RN-227 — El propietario retira su apoderado permanente. Los poderes que creó
 * para asambleas que no han terminado se revocan con él; los de asambleas
 * cerradas quedan como fueron (RN-61).
 */
export async function retirarApoderadoPermanente(
  bdActual: BaseDatos,
  parametros: { unidadId: string; personaId: string },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const residencia = residenciaDePropietario(bd, parametros.unidadId, parametros.personaId)
  const permanente = residencia.apoderadoPermanente
  if (!permanente || permanente.retiradoEn) throw new ErrorDeNegocio('No tienes un apoderado permanente.')
  const ahora = ahoraISO()
  permanente.retiradoEn = ahora
  for (const poder of bd.poderes) {
    if (!poder.permanente || poder.unidadId !== residencia.unidadId || poder.revocadoEn) continue
    const asamblea = bd.asambleas.find((a) => a.id === poder.asambleaId)
    if (asamblea?.estado !== 'convocada' && asamblea?.estado !== 'instalada') continue
    poder.revocadoEn = ahora
    const documento = bd.documentos.find((d) => d.id === poder.documentoId)
    if (documento) documento.estado = 'anulado'
  }
  return persistir(bd, residencia)
}

// ---------------------------------------------------------------------------
// RN-228 — La inmobiliaria de la unidad
// ---------------------------------------------------------------------------

/**
 * RN-228 — El propietario marca que tiene el apartamento por inmobiliaria, con
 * qué hace ella y **el soporte** (contrato o poder). Queda esperando a que la
 * administración lo revise.
 */
export async function registrarInmobiliaria(
  bdActual: BaseDatos,
  parametros: {
    unidadId: string
    personaId: string
    nombre: string
    nit: string
    telefono: string
    email?: string
    asisteAsambleas: boolean
    pagaAdministracion: boolean
    imagen: string
  },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const residencia = residenciaDePropietario(bd, parametros.unidadId, parametros.personaId)
  if (inmobiliariaActiva(residencia)) {
    throw new ErrorDeNegocio('Ya tienes una inmobiliaria registrada. Retírala antes de registrar otra.')
  }
  if (parametros.nombre.trim().length < 3) throw new ErrorDeNegocio('Escribe el nombre de la inmobiliaria.')
  const nit = parametros.nit.trim()
  if (nit.length < 5) throw new ErrorDeNegocio('Falta el NIT de la inmobiliaria.')
  if (parametros.telefono.trim().length < 7) throw new ErrorDeNegocio('Falta el celular de la inmobiliaria: es por donde le llegan los avisos.')
  if (!parametros.imagen) {
    throw new ErrorDeNegocio('Falta el soporte: la foto del contrato con la inmobiliaria o del poder. Sin él no se puede registrar.')
  }
  if (parametros.asisteAsambleas && residencia.apoderadoPermanente && !residencia.apoderadoPermanente.retiradoEn) {
    throw new ErrorDeNegocio('Ya tienes un apoderado permanente. Si la inmobiliaria va a asistir a las asambleas, retíralo primero.')
  }
  const existente = bd.personas.find((p) => p.documento === nit)
  const persona: Persona = existente ?? {
    id: nuevoId('per'),
    nombres: parametros.nombre.trim(),
    apellidos: '',
    documento: nit,
    email: parametros.email?.trim() ?? '',
    telefono: parametros.telefono.trim(),
  }
  if (!existente) bd.personas.push(persona)
  const ahora = ahoraISO()
  residencia.inmobiliaria = {
    personaId: persona.id,
    asisteAsambleas: parametros.asisteAsambleas,
    pagaAdministracion: parametros.pagaAdministracion,
    soporte: { imagen: parametros.imagen, adjuntadoEn: ahora },
    registradaEn: ahora,
    revision: { estado: 'esperando' },
  }
  return persistir(bd, residencia)
}

/** RN-228 — La administración revisa el soporte: la recibe, o la rechaza con motivo. */
export async function revisarInmobiliaria(
  bdActual: BaseDatos,
  parametros: { residenciaId: string; personaId: string; recibe: boolean; motivo?: string },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const residencia = bd.residencias.find((r) => r.id === parametros.residenciaId)
  const inmobiliaria = residencia?.inmobiliaria
  if (!residencia || !inmobiliaria || inmobiliaria.retiradaEn) throw new ErrorDeNegocio('Esa inmobiliaria no está registrada.')
  const unidad = bd.unidades.find((u) => u.id === residencia.unidadId)
  if (!unidad || !esAdministracion(bd, parametros.personaId, unidad.copropiedadId)) {
    throw new ErrorDeNegocio('El soporte de la inmobiliaria lo revisa la administración.')
  }
  if (inmobiliaria.revision.estado !== 'esperando') throw new ErrorDeNegocio('Esa inmobiliaria ya fue revisada.')
  const motivo = parametros.motivo?.trim() ?? ''
  if (!parametros.recibe && motivo.length < 5) {
    throw new ErrorDeNegocio('Escribe por qué no se recibe: es lo que el propietario va a corregir.')
  }
  inmobiliaria.revision = parametros.recibe
    ? { estado: 'recibida', por: parametros.personaId, en: ahoraISO() }
    : { estado: 'rechazada', por: parametros.personaId, en: ahoraISO(), motivo }
  if (parametros.recibe) aplicarApoderadosPermanentes(bd)
  return persistir(bd, residencia)
}

/**
 * RN-228 — El propietario retira su inmobiliaria. Si asistía a las asambleas,
 * sus poderes de las asambleas abiertas se revocan; los de las cerradas quedan.
 */
export async function retirarInmobiliaria(
  bdActual: BaseDatos,
  parametros: { unidadId: string; personaId: string },
): Promise<Resultado<Residencia>> {
  await esperar()
  const bd = clonar(bdActual)
  const residencia = residenciaDePropietario(bd, parametros.unidadId, parametros.personaId)
  const inmobiliaria = residencia.inmobiliaria
  if (!inmobiliaria || inmobiliaria.retiradaEn) throw new ErrorDeNegocio('No tienes una inmobiliaria registrada.')
  const ahora = ahoraISO()
  inmobiliaria.retiradaEn = ahora
  for (const poder of bd.poderes) {
    if (!poder.porInmobiliaria || poder.unidadId !== residencia.unidadId || poder.revocadoEn) continue
    const asamblea = bd.asambleas.find((a) => a.id === poder.asambleaId)
    if (asamblea?.estado !== 'convocada' && asamblea?.estado !== 'instalada') continue
    poder.revocadoEn = ahora
    const documento = bd.documentos.find((d) => d.id === poder.documentoId)
    if (documento) documento.estado = 'anulado'
  }
  return persistir(bd, residencia)
}

// ---------------------------------------------------------------------------
// CU-R-15 — Vehículos y mascotas de la unidad (RN-230, RN-231)
// ---------------------------------------------------------------------------

/**
 * Quién registra vehículos y mascotas: quien maneja la unidad, el propietario o
 * el arrendatario (como el administrador de la unidad de BLOKY, RN-321).
 */
function puedeManejarUnidad(bd: BaseDatos, unidadId: string, personaId: string): boolean {
  return bd.residencias.some(
    (r) => r.unidadId === unidadId && r.personaId === personaId && (r.rol === 'propietario' || r.rol === 'arrendatario') && !r.cierre && residenciaVigente(r),
  )
}

/** RN-230 — Registra un vehículo. La placa se normaliza y no se repite en la copropiedad. */
export async function registrarVehiculo(
  bdActual: BaseDatos,
  parametros: { unidadId: string; personaId: string; tipo: TipoVehiculo; placa?: string; marca?: string; color?: string; parqueadero?: string },
): Promise<Resultado<Vehiculo>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!puedeManejarUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('Los vehículos de la unidad los registra el propietario o el arrendatario.')
  }
  const invalida = motivoPlacaInvalida(parametros.tipo, parametros.placa)
  if (invalida) throw new ErrorDeNegocio(invalida)
  const unidad = bd.unidades.find((u) => u.id === parametros.unidadId)
  if (!unidad) throw new ErrorDeNegocio('Esa unidad no existe.')
  const placa = parametros.tipo === 'bicicleta' ? undefined : normalizarPlaca(parametros.placa ?? '')
  if (placa) {
    const repetida = (bd.vehiculos ?? []).find((v) => {
      const deEsta = bd.unidades.find((u) => u.id === v.unidadId)?.copropiedadId === unidad.copropiedadId
      return deEsta && !v.bajaEn && v.placa === placa
    })
    if (repetida) {
      const otra = bd.unidades.find((u) => u.id === repetida.unidadId)
      throw new ErrorDeNegocio(`La placa ${placa} ya está registrada${otra ? ` en ${etiquetaUnidad(otra)}` : ''}. Si cambió de unidad, primero se da de baja allá.`)
    }
  }
  if (parametros.parqueadero && !unidad.parqueaderos.includes(parametros.parqueadero)) {
    throw new ErrorDeNegocio('Ese parqueadero no es de esta unidad.')
  }
  const vehiculo: Vehiculo = {
    id: nuevoId('veh'),
    unidadId: unidad.id,
    tipo: parametros.tipo,
    ...(placa ? { placa } : {}),
    ...(parametros.marca?.trim() ? { marca: parametros.marca.trim() } : {}),
    ...(parametros.color?.trim() ? { color: parametros.color.trim() } : {}),
    ...(parametros.parqueadero ? { parqueadero: parametros.parqueadero } : {}),
    registradoPor: parametros.personaId,
    registradoEn: ahoraISO(),
  }
  bd.vehiculos = [...(bd.vehiculos ?? []), vehiculo]
  return persistir(bd, vehiculo)
}

/** RN-231 — Registra una mascota: perfil sin usuario. */
export async function registrarMascota(
  bdActual: BaseDatos,
  parametros: { unidadId: string; personaId: string; nombre: string; especie: EspecieMascota; raza?: string; foto?: string },
): Promise<Resultado<Mascota>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!puedeManejarUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('Las mascotas de la unidad las registra el propietario o el arrendatario.')
  }
  if (parametros.nombre.trim().length < 2) throw new ErrorDeNegocio('Escribe el nombre de la mascota.')
  const mascota: Mascota = {
    id: nuevoId('mas'),
    unidadId: parametros.unidadId,
    nombre: parametros.nombre.trim(),
    especie: parametros.especie,
    ...(parametros.raza?.trim() ? { raza: parametros.raza.trim() } : {}),
    ...(parametros.foto ? { foto: parametros.foto } : {}),
    registradoPor: parametros.personaId,
    registradoEn: ahoraISO(),
  }
  bd.mascotas = [...(bd.mascotas ?? []), mascota]
  return persistir(bd, mascota)
}

/** RN-61 — Un vehículo o una mascota no se borra: se da de baja, con fecha. */
export async function darDeBajaVehiculoOMascota(
  bdActual: BaseDatos,
  parametros: { tipo: 'vehiculo' | 'mascota'; id: string; personaId: string },
): Promise<Resultado<Vehiculo | Mascota>> {
  await esperar()
  const bd = clonar(bdActual)
  const lista: Array<Vehiculo | Mascota> = parametros.tipo === 'vehiculo' ? bd.vehiculos ?? [] : bd.mascotas ?? []
  const item = lista.find((x) => x.id === parametros.id)
  if (!item || item.bajaEn) throw new ErrorDeNegocio('Ese registro no está vigente.')
  if (!puedeManejarUnidad(bd, item.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('Lo da de baja el propietario o el arrendatario de la unidad.')
  }
  item.bajaEn = ahoraISO()
  return persistir(bd, item)
}

// ---------------------------------------------------------------------------
// CU-R-17 — El directorio de teléfonos útiles (RN-232, RN-233)
// ---------------------------------------------------------------------------

/** RN-232 — La administración agrega un contacto, o cambia uno que ya está. */
export async function guardarContacto(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    personaId: string
    id?: string
    grupo: GrupoContacto
    nombre: string
    descripcion?: string
    telefono: string
  },
): Promise<Resultado<Contacto>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('El directorio lo arma la administración.')
  }
  if (parametros.nombre.trim().length < 2) throw new ErrorDeNegocio('Escribe el nombre del contacto.')
  const telefono = parametros.telefono.trim()
  if (telefono.replace(/\D/g, '').length < 3) throw new ErrorDeNegocio('Escribe el teléfono.')
  bd.contactos = bd.contactos ?? []
  const existente = parametros.id ? bd.contactos.find((c) => c.id === parametros.id && c.copropiedadId === parametros.copropiedadId) : undefined
  if (parametros.id && !existente) throw new ErrorDeNegocio('Ese contacto no existe.')
  const contacto: Contacto = existente ?? { id: nuevoId('con'), copropiedadId: parametros.copropiedadId, grupo: parametros.grupo, nombre: '', telefono: '' }
  contacto.grupo = parametros.grupo
  contacto.nombre = parametros.nombre.trim()
  contacto.telefono = telefono
  if (parametros.descripcion?.trim()) contacto.descripcion = parametros.descripcion.trim()
  else delete contacto.descripcion
  if (!existente) bd.contactos.push(contacto)
  return persistir(bd, contacto)
}

/** RN-61 — Un contacto no se borra: se desactiva, o se vuelve a activar. */
export async function cambiarActivoContacto(
  bdActual: BaseDatos,
  parametros: { contactoId: string; personaId: string; activo: boolean },
): Promise<Resultado<Contacto>> {
  await esperar()
  const bd = clonar(bdActual)
  const contacto = (bd.contactos ?? []).find((c) => c.id === parametros.contactoId)
  if (!contacto) throw new ErrorDeNegocio('Ese contacto no existe.')
  if (!esAdministracion(bd, parametros.personaId, contacto.copropiedadId)) {
    throw new ErrorDeNegocio('El directorio lo arma la administración.')
  }
  if (parametros.activo) delete contacto.desactivadoEn
  else contacto.desactivadoEn = ahoraISO()
  return persistir(bd, contacto)
}

/** RN-233 — La administración marca quiénes son del consejo: ellos ven a los proveedores. */
export async function configurarConsejo(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; miembros: string[] },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('El consejo lo marca la administración.')
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  copropiedad.consejo = [...new Set(parametros.miembros)]
  return persistir(bd, copropiedad)
}

// ---------------------------------------------------------------------------
// CU-P-01, CU-P-02 — Portería: turno, ingresos, novedades y minuta (RN-234 a RN-237)
// ---------------------------------------------------------------------------

/** Quién atiende la portería: el perfil de portería, o la administración de respaldo. */
function atiendePorteria(bd: BaseDatos, personaId: string, copropiedadId: string): boolean {
  return (
    bd.perfilesDemo.some((p) => p.rol === 'porteria' && p.personaId === personaId && p.copropiedadId === copropiedadId) ||
    esAdministracion(bd, personaId, copropiedadId)
  )
}

/** RN-234 — El turno abierto de la copropiedad, si hay uno. */
function turnoAbiertoDe(bd: BaseDatos, copropiedadId: string): TurnoPorteria | undefined {
  return (bd.turnos ?? []).find((t) => t.copropiedadId === copropiedadId && !t.cerradoEn)
}

function exigirTurnoAbierto(bd: BaseDatos, copropiedadId: string, personaId: string): TurnoPorteria {
  if (!atiendePorteria(bd, personaId, copropiedadId)) throw new ErrorDeNegocio('Esto lo registra la portería.')
  const turno = turnoAbiertoDe(bd, copropiedadId)
  if (!turno) throw new ErrorDeNegocio('Primero abre tu turno: todo lo que registres queda en su minuta.')
  return turno
}

/** RN-234 — El portero abre su turno. Uno abierto a la vez. */
export async function abrirTurno(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string },
): Promise<Resultado<TurnoPorteria>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!atiendePorteria(bd, parametros.personaId, parametros.copropiedadId)) throw new ErrorDeNegocio('El turno lo abre la portería.')
  const abierto = turnoAbiertoDe(bd, parametros.copropiedadId)
  if (abierto) {
    const quien = bd.personas.find((p) => p.id === abierto.personaId)
    throw new ErrorDeNegocio(`Ya hay un turno abierto${quien ? `, de ${quien.nombres}` : ''}. Hay que cerrarlo antes de abrir otro.`)
  }
  const turno: TurnoPorteria = { id: nuevoId('tur'), copropiedadId: parametros.copropiedadId, personaId: parametros.personaId, abiertoEn: ahoraISO() }
  bd.turnos = [...(bd.turnos ?? []), turno]
  return persistir(bd, turno)
}

/** RN-234 — Cierra el turno, con lo que deja escrito para quien sigue. */
export async function cerrarTurno(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; entrega?: string },
): Promise<Resultado<TurnoPorteria>> {
  await esperar()
  const bd = clonar(bdActual)
  const turno = exigirTurnoAbierto(bd, parametros.copropiedadId, parametros.personaId)
  turno.cerradoEn = ahoraISO()
  if (parametros.entrega?.trim()) turno.entrega = parametros.entrega.trim()
  return persistir(bd, turno)
}

/** RN-235 — Entra un visitante con su código válido: peatonal o vehicular, con placa. */
export async function registrarEntrada(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    personaId: string
    visitanteId: string
    forma: FormaIngreso
    placa?: string
    /** RN-491 — Entra con el pase sin app que le compartieron: sirve para una sola entrada. */
    conPaseSinApp?: boolean
  },
): Promise<Resultado<IngresoVisitante>> {
  await esperar()
  const bd = clonar(bdActual)
  const turno = exigirTurnoAbierto(bd, parametros.copropiedadId, parametros.personaId)
  const visitante = bd.visitantes.find((v) => v.id === parametros.visitanteId)
  if (!visitante) throw new ErrorDeNegocio('Ese visitante no existe.')
  if (estadoRealVisitante(visitante, hoyISO()) !== 'activo') {
    throw new ErrorDeNegocio('El código no está vigente: no se puede registrar la entrada.')
  }
  const adentro = (bd.ingresos ?? []).find((i) => i.visitanteId === visitante.id && !i.salidaEn)
  if (adentro) throw new ErrorDeNegocio(`${visitante.nombre} ya está adentro: marca su salida antes de una nueva entrada.`)
  // RN-491 — Sin app, hasta la entrada 9; desde la 10, con su cuenta de ALICE.
  if (!visitanteTieneApp(bd, visitante)) {
    const motivo = motivoPideApp(entradasDeDocumento(bd, parametros.copropiedadId, visitante.documento))
    if (motivo) throw new ErrorDeNegocio(motivo)
  }
  if (parametros.conPaseSinApp && paseSinAppUsado(bd, visitante.id)) {
    throw new ErrorDeNegocio('Ese pase ya se usó: sirve para una sola entrada. Si vuelve, quien la invita le crea otra visita.')
  }
  const placa = parametros.forma === 'vehicular' ? normalizarPlaca(parametros.placa ?? visitante.placa ?? '') : undefined
  if (parametros.forma === 'vehicular' && (!placa || placa.length < 5)) {
    throw new ErrorDeNegocio('Si entra en vehículo, escribe la placa.')
  }
  const ingreso: IngresoVisitante = {
    id: nuevoId('ing'),
    copropiedadId: parametros.copropiedadId,
    turnoId: turno.id,
    visitanteId: visitante.id,
    unidadId: visitante.unidadId,
    nombre: visitante.nombre,
    documento: visitante.documento,
    forma: parametros.forma,
    ...(placa ? { placa } : {}),
    entradaEn: ahoraISO(),
    registradoPor: parametros.personaId,
    ...(parametros.conPaseSinApp ? { paseSinApp: true as const } : {}),
  }
  bd.ingresos = [...(bd.ingresos ?? []), ingreso]
  return persistir(bd, ingreso)
}

/**
 * RN-484 — Entra un trabajador de una obra (Mary, 2026-12-01). La portería ya veía quiénes pueden entrar
 * (RN-460); ahora deja en la minuta a qué hora entró y salió cada uno. Solo si la obra trabaja hoy y la
 * persona está en la lista del permiso; con el turno abierto, a nombre de quien está en él (RN-235).
 */
export async function registrarEntradaTrabajador(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; permisoObraId: string; documento: string },
): Promise<Resultado<IngresoVisitante>> {
  await esperar()
  const bd = clonar(bdActual)
  const turno = exigirTurnoAbierto(bd, parametros.copropiedadId, parametros.personaId)
  const obra = (bd.permisosObra ?? []).find((o) => o.id === parametros.permisoObraId && o.copropiedadId === parametros.copropiedadId)
  if (!obra || !obraTrabajaHoy(obra, hoyISO())) throw new ErrorDeNegocio('Esa obra no tiene permiso para trabajar hoy.')
  const trabajador = obra.trabajadores.find((t) => t.documento === parametros.documento)
  if (!trabajador) throw new ErrorDeNegocio('Esa persona no está en la lista de trabajadores de la obra.')
  const adentro = (bd.ingresos ?? []).find((i) => i.permisoObraId === obra.id && i.documento === trabajador.documento && !i.salidaEn)
  if (adentro) throw new ErrorDeNegocio(`${trabajador.nombre} ya está adentro: marca su salida antes de una nueva entrada.`)
  const ingreso: IngresoVisitante = {
    id: nuevoId('ing'),
    copropiedadId: parametros.copropiedadId,
    turnoId: turno.id,
    permisoObraId: obra.id,
    unidadId: obra.unidadId,
    nombre: trabajador.nombre,
    documento: trabajador.documento,
    forma: 'peatonal',
    entradaEn: ahoraISO(),
    registradoPor: parametros.personaId,
  }
  bd.ingresos = [...(bd.ingresos ?? []), ingreso]
  return persistir(bd, ingreso)
}

/** RN-235 — Sale el visitante. */
export async function registrarSalida(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; ingresoId: string },
): Promise<Resultado<IngresoVisitante>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirTurnoAbierto(bd, parametros.copropiedadId, parametros.personaId)
  const ingreso = (bd.ingresos ?? []).find((i) => i.id === parametros.ingresoId)
  if (!ingreso) throw new ErrorDeNegocio('Esa entrada no existe.')
  if (ingreso.salidaEn) throw new ErrorDeNegocio('Esa salida ya se registró.')
  ingreso.salidaEn = ahoraISO()
  return persistir(bd, ingreso)
}

/** RN-236 — El portero escribe una novedad en su turno. */
export async function registrarNovedad(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; texto: string },
): Promise<Resultado<NovedadPorteria>> {
  await esperar()
  const bd = clonar(bdActual)
  const turno = exigirTurnoAbierto(bd, parametros.copropiedadId, parametros.personaId)
  const texto = parametros.texto.trim()
  if (texto.length < 5) throw new ErrorDeNegocio('Escribe qué pasó.')
  const novedad: NovedadPorteria = {
    id: nuevoId('nov'),
    copropiedadId: parametros.copropiedadId,
    turnoId: turno.id,
    texto,
    registradaEn: ahoraISO(),
    registradaPor: parametros.personaId,
  }
  bd.novedades = [...(bd.novedades ?? []), novedad]
  return persistir(bd, novedad)
}

/** RN-61 — Un poder no se borra: se revoca, y queda en el expediente. */
export async function revocarPoder(
  bdActual: BaseDatos,
  parametros: { poderId: string },
): Promise<Resultado<Poder>> {
  await esperar()
  const bd = clonar(bdActual)
  const poder = bd.poderes.find((p) => p.id === parametros.poderId)
  if (!poder) throw new ErrorDeNegocio('Ese poder no existe.')
  if (poder.revocadoEn) throw new ErrorDeNegocio('Ese poder ya estaba revocado.')
  // RN-309 — Tampoco se revoca fuera de plazo: si no se revocó antes, queda para esa reunión.
  const asambleaDelPoder = bd.asambleas.find((a) => a.id === poder.asambleaId)
  if (asambleaDelPoder) {
    const fuera = motivoFueraDePlazoPoder(asambleaDelPoder, bd.copropiedades.find((c) => c.id === asambleaDelPoder.copropiedadId)?.plazoPoderes)
    if (fuera) throw new ErrorDeNegocio(`${fuera} El poder queda para esta reunión.`)
  }

  poder.revocadoEn = ahoraISO()
  // Si Idiky emitio el documento, se anula con el: un poder revocado cuyo papel
  // sigue diciendo «vigente» es exactamente lo que alguien presentaria.
  if (poder.documentoId) {
    const documento = bd.documentos.find((d) => d.id === poder.documentoId)
    if (documento) documento.estado = 'anulado'
  }
  return persistir(bd, poder)
}

export async function marcarAsistencia(
  bdActual: BaseDatos,
  parametros: {
    asambleaId: string
    unidadId: string
    personaId: string
    forma: FormaAsistencia
    /** Cuando la unidad viene representada (RN-30). */
    poderId?: string
  },
): Promise<Resultado<Asistencia>> {
  await esperar()
  const bd = clonar(bdActual)

  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  if (!admiteAsistencia(asamblea)) {
    throw new ErrorDeNegocio(
      'La asistencia se registra el día de la asamblea, antes o después de instalarla.',
    )
  }
  // La forma tiene que caber en la modalidad: no se «asiste presencialmente» a
  // una asamblea que se hace solo por Meet (ADR-0007).
  if (!formasDeAsistir(asamblea.modalidad).includes(parametros.forma)) {
    throw new ErrorDeNegocio('Esa forma de asistir no corresponde a la modalidad de la asamblea.')
  }

  const unidad = bd.unidades.find((u) => u.id === parametros.unidadId)
  if (!unidad) throw new ErrorDeNegocio('Esa unidad no existe.')

  // **Asiste la unidad, no la persona** (RN-27): dos copropietarios del mismo
  // apartamento no suman dos veces. Si vuelve a marcar, se corrige la forma en
  // vez de duplicar — cambiar de la sala al salon es normal en una mixta.
  const previa = bd.asistencias.find(
    (a) => a.asambleaId === parametros.asambleaId && a.unidadId === parametros.unidadId,
  )
  if (previa) {
    previa.forma = parametros.forma
    previa.personaId = parametros.personaId
    previa.poderId = parametros.poderId
    return persistir(bd, previa)
  }

  const asistencia: Asistencia = {
    id: nuevoId('asi'),
    asambleaId: parametros.asambleaId,
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    forma: parametros.forma,
    ...(parametros.poderId ? { poderId: parametros.poderId } : {}),
    // Copiado al marcar, como el voto (RN-37).
    coeficiente: unidad.coeficiente,
    registradaEn: ahoraISO(),
  }
  bd.asistencias.push(asistencia)
  return persistir(bd, asistencia)
}

// ---------------------------------------------------------------------------
// CU-R-27 / CU-R-28 — Registrar una persona en la unidad
//
// Cuatro operaciones porque son cuatro momentos, y entre uno y otro pasa tiempo
// real: se registra hoy, la persona adjunta esta noche, se autoriza manana.
// ---------------------------------------------------------------------------

/**
 * Le avisa a la persona por mensaje de texto (RN-64).
 *
 * Vive aqui, en el repositorio, y no en la pantalla: **el aviso es parte de
 * autorizar**, no algo que la interfaz recuerde hacer despues. Si dependiera de
 * que cada pantalla lo llame, la primera que se olvide deja a alguien esperando
 * un mensaje que nunca sale.
 *
 * Sin celular no hay mensaje, y eso no es un error: la persona se entera por
 * quien la registro. La pantalla lo dice para que nadie se quede esperando.
 */
function avisar(
  bd: BaseDatos,
  registro: RegistroPersona,
  motivo: MotivoMensaje,
  visitante?: Visitante,
): void {
  const copropiedad = bd.copropiedades.find((c) => c.id === registro.copropiedadId)
  const unidad = bd.unidades.find((u) => u.id === registro.unidadId)
  const datos = {
    registro,
    copropiedad: copropiedad?.nombre ?? 'la copropiedad',
    unidad: unidad ? `${unidad.torre}, ${unidad.tipo} ${unidad.numero}` : 'tu unidad',
    visitante,
  }
  const mensaje = redactar({
    id: nuevoId('msj'),
    copropiedadId: registro.copropiedadId,
    destino: registro.telefono,
    texto: motivo === 'registro_autorizado' ? textoAutorizacion(datos) : textoRechazo(datos),
    motivo,
    registroId: registro.id,
    ahora: ahoraISO(),
  })
  if (mensaje) bd.mensajes.unshift(mensaje)
}

/**
 * Deja escrito el mensaje para una persona, a su celular (RN-64). Un solo lugar
 * para los avisos de reservas, cierres de zonas y avances de obra: así todos
 * se guardan igual. Devuelve `false` si la persona no tiene celular: sin destino
 * no hay mensaje, y quien llama decide cómo contarlo.
 */
function avisarAPersona(
  bd: BaseDatos,
  aviso: {
    copropiedadId: string
    personaId: string
    texto: string
    motivo: MotivoMensaje
    reservaId?: string
    zonaId?: string
    proyectoId?: string
    registroId?: string
    cuotaId?: string
    pagoId?: string
    ahora?: string
  },
): boolean {
  const persona = bd.personas.find((p) => p.id === aviso.personaId)
  // RN-465 — Lo que la persona apagó no se le manda; respetar eso también es avisar bien.
  if (persona && !quiereElAviso(persona.preferenciasAvisos, aviso.motivo)) return true
  const salida = canalDelAviso(persona)
  const mensaje = redactar({
    id: nuevoId('msj'),
    copropiedadId: aviso.copropiedadId,
    destino: salida?.destino ?? '',
    texto: aviso.texto,
    motivo: aviso.motivo,
    reservaId: aviso.reservaId,
    zonaId: aviso.zonaId,
    proyectoId: aviso.proyectoId,
    registroId: aviso.registroId,
    ahora: aviso.ahora ?? ahoraISO(),
  })
  if (!mensaje) return false
  mensaje.personaId = aviso.personaId
  mensaje.canal = salida?.canal
  if (aviso.cuotaId) mensaje.cuotaId = aviso.cuotaId
  if (aviso.pagoId) mensaje.pagoId = aviso.pagoId
  bd.mensajes.unshift(mensaje)
  // RN-502 — Si pidió que le avisen también a su apoderado, se le manda la misma copia.
  const apoderado = persona?.preferenciasAvisos?.apoderado
  if (apoderado && (apoderado.celular || apoderado.correo)) {
    bd.mensajes.unshift({
      ...mensaje,
      id: nuevoId('msj'),
      destino: apoderado.celular || apoderado.correo!,
      canal: apoderado.celular ? 'whatsapp' : 'correo',
      texto: `Para ${apoderado.nombre}, apoderado de ${persona ? `${persona.nombres} ${persona.apellidos}` : 'la persona'}: ${mensaje.texto}`,
    })
  }
  return true
}

/**
 * Si la persona es la administración de esa copropiedad. En el demo lo dice su
 * perfil; en BLOKY vendrá de las asignaciones de BOB (RN-161).
 */
function esAdministracion(bd: BaseDatos, personaId: string, copropiedadId: string): boolean {
  return bd.perfilesDemo.some((p) => p.rol === 'admin' && p.personaId === personaId && p.copropiedadId === copropiedadId)
}

/** Si la persona de ese documento ya tiene un vínculo vigente con la unidad (RN-61). */
function yaVinculadaALaUnidad(bd: BaseDatos, documento: string, unidadId: string): boolean {
  const persona = bd.personas.find((p) => p.documento === documento)
  return !!persona && bd.residencias.some((r) => r.unidadId === unidadId && r.personaId === persona.id && residenciaVigente(r))
}

/**
 * Codigo con el que la persona registrada abre su registro para adjuntar.
 *
 * Mismo alfabeto sin ambiguedades que los documentos formales: se dicta por
 * telefono o por WhatsApp, y una O que se lee como cero manda a la persona a
 * llamar a quien la registro.
 */
function nuevoCodigoRegistro(): string {
  const alfabeto = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let codigo = 'REG-'
  for (let i = 0; i < 5; i += 1) {
    codigo += alfabeto[Math.floor(Math.random() * alfabeto.length)]
  }
  return codigo
}

export async function crearRegistroPersona(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    unidadId: string
    creadoPor: string
    categoria: CategoriaRegistro
    /** Residente, no residente o temporal (RN-62, RN-68). */
    condicion: CondicionRegistro
    /** Solo la visita de un día: si quien registra le pide las fotos (RN-57). */
    pedirFotos?: boolean
    /** Solo el visitante frecuente: los días de la semana en que viene. Ya no se ofrece (RN-392). */
    dias?: number[]
    /** RN-392 — La franja de horas opcional del visitante o del residente recurrente. */
    horaDesde?: string
    horaHasta?: string
    menorDeEdad?: boolean
    tipoIdentificacion?: TipoIdentificacion
    nombres: string
    apellidos: string
    documento: string
    email: string
    telefono: string
    vigenciaDesde?: string
    vigenciaHasta?: string
    placa?: string
    /** La marca «No obligatorio», si quien crea es el administrador (RN-97). */
    soportesNoObligatorios?: boolean
  },
): Promise<Resultado<RegistroPersona>> {
  await esperar()
  const bd = clonar(bdActual)

  // RN-60 — Quién registra a quién. Se revisa aquí y no solo en la pantalla: el
  // arrendatario que llame a esta función directamente tampoco registra a un
  // residente. La administración registra lo que su consola ofrece (RN-63).
  let rolEnLaUnidad: RolResidencia | undefined
  if (esAdministracion(bd, parametros.creadoPor, parametros.copropiedadId)) {
    // RN-63 — La administración solo registra al primer propietario.
    const motivo = motivoNoRegistraAdministracion(
      parametros.categoria,
      unidadTienePropietario(bd, parametros.unidadId),
    )
    if (motivo) throw new ErrorDeNegocio(motivo)
  } else {
    const suVinculo = bd.residencias.find(
      (r) => r.unidadId === parametros.unidadId && r.personaId === parametros.creadoPor && residenciaVigente(r),
    )
    rolEnLaUnidad = suVinculo?.rol
    const esMenor = !!bd.registros.find((r) => r.id === suVinculo?.registroId)?.menorDeEdad
    if (!puedeRegistrar(rolEnLaUnidad, parametros.categoria, esMenor, parametros.condicion, suVinculo?.reside !== false)) {
      throw new ErrorDeNegocio('Tu papel en esta unidad no te permite registrar a esa clase de persona.')
    }
    // RN-490 — Con arriendo vigente, los visitantes son del arrendatario.
    if (parametros.categoria === 'visitante' && propietarioCedeVisitantes(rolEnLaUnidad, unidadArrendada(bd.residencias, parametros.unidadId))) {
      throw new ErrorDeNegocio(TEXTO_VISITANTES_DEL_ARRENDATARIO)
    }
  }

  // RN-60 — Sin celular ni correo no hay a dónde mandarle el código de entrada.
  // Menores de edad (2026-10-02): solo familia o visitas, y con tarjeta de
  // identidad o registro civil solo si son menores.
  if (parametros.menorDeEdad && !admiteMenor(parametros.categoria)) {
    throw new ErrorDeNegocio('El propietario y el arrendatario son mayores de edad.')
  }
  if (parametros.tipoIdentificacion && TIPOS_IDENTIFICACION[parametros.tipoIdentificacion].soloMenores && !parametros.menorDeEdad) {
    throw new ErrorDeNegocio('La tarjeta de identidad y el registro civil son documentos de menores de edad.')
  }
  // RN-392 — Por días y, si se quiere, por horas: la franja va completa.
  const franja = motivoFranjaInvalida(parametros.horaDesde, parametros.horaHasta)
  if (franja) throw new ErrorDeNegocio(franja)
  if (faltaContacto(parametros.categoria, parametros.telefono, parametros.email, parametros.menorDeEdad, parametros.condicion)) {
    throw new ErrorDeNegocio('Escribe el celular: es a donde le llega el código para entrar a la app.')
  }

  // RN-68 — El visitante no es residente: quien vive ahí no es una visita.
  if (!condicionesPosibles(parametros.categoria).includes(parametros.condicion)) {
    throw new ErrorDeNegocio(
      {
        visitante: 'Un visitante es de un día o temporal; no puede ser residente. Quien viene ciertos días es familiar o acompañante, residente recurrente.',
        propietario: 'El propietario es residente o no residente: no existe un propietario temporal.',
        arrendatario: 'El arrendatario es residente o temporal: arrienda para vivir ahí.',
        familiar: 'El familiar o acompañante es residente, no residente, temporal o residente recurrente.',
        inmobiliaria: 'La inmobiliaria no vive en la unidad.',
        empleado: 'El empleado del hogar es residente recurrente.',
        operador: 'El operador no vive en la unidad.',
      }[parametros.categoria],
    )
  }

  // RN-62: la vigencia no es opcional donde la condición la exige. Se valida aqui
  // y no solo en el formulario: el formulario es una comodidad, la regla es esto.
  if (exigeVigencia(parametros) && !parametros.vigenciaHasta) {
    throw new ErrorDeNegocio('Un registro temporal o una visita necesita fecha de salida.')
  }

  // RN-62: la visita es de un solo dia. Se valida aqui y no solo en el
  // formulario, porque el formulario es una comodidad y esto es la regla.
  if (soloUnDia(parametros) && parametros.vigenciaDesde !== parametros.vigenciaHasta) {
    throw new ErrorDeNegocio(
      'Una visita de un día se autoriza por un día. Para varios días, escoge «temporal».',
    )
  }

  // RN-61 — Quien ya está vinculado a la unidad no se registra otra vez: dos
  // vínculos vigentes de la misma persona son dos verdades sobre quién es ahí.
  // La visita no crea vínculo, así que no cuenta.
  if (!saleConCodigo(parametros) && yaVinculadaALaUnidad(bd, parametros.documento, parametros.unidadId)) {
    throw new ErrorDeNegocio('Esa persona ya está vinculada a esta unidad. Si cambia su papel, inhabilítala primero.')
  }

  // Solo se bloquean los registros EN CURSO, no los cerrados, y eso es
  // deliberado: **rehabilitar a alguien es volver a registrarlo**, no deshacer la
  // inhabilitacion (RN-61). Si sus fotos ya se eliminaron por plazo, el tramite
  // se las vuelve a pedir — que es justo lo que debe pasar (Mary, 2026-09-07).
  //
  // Dos registros en curso para el mismo documento en la misma unidad, en cambio,
  // son la forma de que despues nadie sepa cual autorizo.
  const enCurso = bd.registros.find(
    (registro) =>
      registro.unidadId === parametros.unidadId &&
      registro.documento === parametros.documento &&
      (registro.estado === 'esperando_soportes' || registro.estado === 'esperando_autorizacion'),
  )
  if (enCurso) {
    throw new ErrorDeNegocio('Ya hay un registro en curso para ese documento en esta unidad.')
  }

  const ahora = ahoraISO()
  const { soportesNoObligatorios, pedirFotos, ...datos } = parametros
  const registro: RegistroPersona = {
    id: nuevoId('reg'),
    ...datos,
    ...(pedirFotos && esVisitaDeUnDia(parametros) ? { pedirFotos: true } : {}),
    ...(parametros.condicion !== 'frecuente' ? { dias: undefined } : {}),
    codigo: nuevoCodigoRegistro(),
    estado: 'esperando_soportes',
    creadoEn: ahora,
  }
  bd.registros.unshift(registro)

  // RN-60 — La estadía de más de una semana que registra un arrendatario la
  // aprueba el propietario. Se le avisa a cada uno.
  if (
    requiereAprobacionPropietario(
      rolEnLaUnidad,
      registro,
      aprobacionPropietarioActiva(bd.copropiedades.find((c) => c.id === registro.copropiedadId)),
    )
  ) {
    registro.aprobacionPropietario = {}
    const unidad = bd.unidades.find((u) => u.id === registro.unidadId)
    for (const dueno of bd.residencias.filter(
      (r) => r.unidadId === registro.unidadId && r.rol === 'propietario' && residenciaVigente(r),
    )) {
      avisarAPersona(bd, {
        copropiedadId: registro.copropiedadId,
        personaId: dueno.personaId,
        motivo: 'estadia_por_aprobar',
        registroId: registro.id,
        texto:
          `Idiky: tu arrendatario registró a ${registro.nombres} ${registro.apellidos} en ` +
          `${unidad ? etiquetaUnidad(unidad) : 'tu unidad'} del ${fechaCorta(registro.vigenciaDesde ?? '')} ` +
          `al ${fechaCorta(registro.vigenciaHasta ?? '')}. Por ser más de una semana, necesita tu aprobación en la app.`,
        ahora,
      })
    }
  }

  // RN-97: con la marca, no hay soportes que esperar. Queda quien la puso.
  if (soportesNoObligatorios && exigeSoportes(registro)) {
    registro.soportesNoObligatorios = { marcadoPor: registro.creadoPor, marcadoEn: ahora }
    registro.estado = 'esperando_autorizacion'
  }

  // RN-57: a la visita de un día no se le piden soportes, asi que su registro no espera
  // nada de nadie — se resuelve aqui mismo y sale con su codigo.
  //
  // **Sigue siendo un registro**, y esa es la parte que importa: aunque el
  // tramite sea de un toque, queda escrito quien dejo entrar a quien y cuando.
  // Aliviar el requisito no es renunciar al rastro.
  if (!exigeSoportes(registro)) {
    const visitante = crearVisitanteDeRegistro(bd, registro)
    registro.visitanteId = visitante.id
    registro.estado = 'autorizado'
    registro.decididoEn = ahora
    registro.decididoPor = registro.creadoPor
    avisar(bd, registro, 'registro_autorizado', visitante)
  }

  return persistir(bd, registro)
}

/**
 * RN-367 — La persona del directorio que es el visitante: la misma si ya existe con ese documento;
 * si no, nace con nombre, documento y celular, y con ellos entra a ALICE una sola vez.
 */
function personaDelVisitante(bd: BaseDatos, registro: RegistroPersona): string {
  const existente = bd.personas.find((p) => p.documento && p.documento === registro.documento)
  if (existente) return existente.id
  const persona: Persona = {
    id: nuevoId('per'),
    nombres: registro.nombres,
    apellidos: registro.apellidos,
    documento: registro.documento,
    email: registro.email ?? '',
    telefono: registro.telefono ?? '',
  }
  bd.personas.push(persona)
  return persona.id
}

/** El visitante que sale de un registro. Comparte forma con el que se autoriza. */
function crearVisitanteDeRegistro(bd: BaseDatos, registro: RegistroPersona): Visitante {
  const visitante: Visitante = {
    id: nuevoId('vis'),
    unidadId: registro.unidadId,
    personaId: registro.creadoPor,
    nombre: `${registro.nombres} ${registro.apellidos}`,
    documento: registro.documento,
    placa: registro.placa,
    vigenciaDesde: registro.vigenciaDesde ?? hoyISO(),
    // RN-492 — El empleado sin fecha de fin (el interno): su pase vale mientras siga vinculado.
    vigenciaHasta: registro.vigenciaHasta ?? (registro.categoria === 'empleado' ? sumarDias(hoyISO(), 3650) : hoyISO()),
    codigo: generarCodigoVisitante(),
    // RN-392 — Por días y, si se quiere, por horas (ya no por días de la semana).
    recurrente: registro.condicion === 'frecuente',
    ...(registro.horaDesde && registro.horaHasta ? { horaDesde: registro.horaDesde, horaHasta: registro.horaHasta } : {}),
    // RN-367 — El visitante entra con su ALICE: su persona en el directorio.
    personaVisitanteId: personaDelVisitante(bd, registro),
    estado: 'activo',
    creadoEn: ahoraISO(),
    registroId: registro.id,
  }
  bd.visitantes.unshift(visitante)
  return visitante
}

/**
 * RN-97 — El administrador pone o quita la marca «No obligatorio».
 *
 * Ponerla mueve el registro a la autorizacion —ya no espera nada de la
 * persona—; quitarla lo devuelve a esperar las fotos si todavia no las trajo.
 * Solo mientras el registro esta en curso: decidido, ya no hay nada que eximir.
 */
export async function marcarSoportesNoObligatorios(
  bdActual: BaseDatos,
  parametros: { registroId: string; marcadoPor: string; marcar: boolean },
): Promise<Resultado<RegistroPersona>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.registros.find((r) => r.id === parametros.registroId)
  if (!registro) throw new ErrorDeNegocio('Ese registro no existe.')
  if (!exigeSoportes(registro)) {
    throw new ErrorDeNegocio('A un visitante no se le piden soportes: no hay nada que eximir.')
  }
  if (!registroEnCurso(registro)) {
    throw new ErrorDeNegocio('Ese registro ya está decidido: la marca solo se pone mientras está en curso.')
  }

  if (parametros.marcar) {
    registro.soportesNoObligatorios = { marcadoPor: parametros.marcadoPor, marcadoEn: ahoraISO() }
    if (registro.estado === 'esperando_soportes') registro.estado = 'esperando_autorizacion'
  } else {
    delete registro.soportesNoObligatorios
    if (registro.estado === 'esperando_autorizacion' && !soportesCompletos(registro)) {
      registro.estado = 'esperando_soportes'
    }
  }
  return persistir(bd, registro)
}

/**
 * RN-58 — Los soportes los adjunta la persona registrada, no quien la registro.
 *
 * Es la razon de ser del rodeo: una foto del documento que sube un tercero no
 * prueba nada sobre quien la subio. Que la traiga la propia persona, desde su
 * telefono, es lo que convierte el tramite en un soporte.
 */
export async function adjuntarSoportes(
  bdActual: BaseDatos,
  parametros: {
    registroId: string
    fotoDocumento: string
    fotoPersona: string
    /** Version de la politica que la persona acepto (RN-66). */
    consentimiento: string
  },
): Promise<Resultado<RegistroPersona>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.registros.find((r) => r.id === parametros.registroId)
  if (!registro) throw new ErrorDeNegocio('Ese registro no existe.')
  if (registro.estado !== 'esperando_soportes') {
    throw new ErrorDeNegocio('Ese registro ya no está esperando soportes.')
  }

  // RN-66: sin autorizacion no se guarda la foto de una cedula. Se valida aqui y
  // no solo en la casilla del formulario, porque la casilla es de la pantalla y
  // esto es la condicion para poder tratar el dato.
  if (!parametros.consentimiento) {
    throw new ErrorDeNegocio('Falta la autorización de tratamiento de datos.')
  }

  const ahora = ahoraISO()
  registro.consentimiento = { version: parametros.consentimiento, aceptadoEn: ahora }
  registro.fotoDocumento = { imagen: parametros.fotoDocumento, adjuntadoEn: ahora }
  registro.fotoPersona = { imagen: parametros.fotoPersona, adjuntadoEn: ahora }
  registro.soportesEn = ahora
  registro.estado = 'esperando_autorizacion'
  return persistir(bd, registro)
}

/**
 * RN-59 — La autorizacion es lo que crea el vinculo o el visitante.
 *
 * Hasta aqui no existia nada: habia una solicitud con unas fotos. Este es el
 * acto que la convierte en alguien que puede entrar, y por eso deja constancia
 * de quien lo hizo y cuando.
 */
export async function autorizarRegistro(
  bdActual: BaseDatos,
  parametros: { registroId: string; personaId: string },
): Promise<Resultado<RegistroPersona>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.registros.find((r) => r.id === parametros.registroId)
  if (!registro) throw new ErrorDeNegocio('Ese registro no existe.')
  if (esperaAlPropietario(registro)) {
    throw new ErrorDeNegocio('Falta que el propietario apruebe esta estadía de más de una semana.')
  }
  if (!puedeAutorizar(registro, parametros.personaId)) {
    throw new ErrorDeNegocio('Solo quien creó el registro puede autorizarlo.')
  }
  // RN-57, salvo la marca del administrador (RN-97).
  if (!soportesCompletos(registro)) {
    throw new ErrorDeNegocio('Faltan los soportes: no se puede autorizar sin las dos fotos.')
  }

  // La persona puede existir ya, y se reutiliza **por documento** — que es lo
  // unico que no cambia.
  //
  // Es lo que sostiene RN-61: «el residente puede pasarse a vivir a otro edificio
  // que opere Idiky, por eso lo de inhabilitar nada mas» (Mary, 2026-09-07).
  // Inhabilitar cierra el vinculo con **esta** unidad; la persona sigue
  // existiendo y llega a la siguiente con su historia. Por eso la busqueda no se
  // limita a la copropiedad: quien se muda de un conjunto a otro es la misma
  // persona, no una nueva.
  let persona = bd.personas.find((p) => p.documento === registro.documento)
  if (!persona) {
    persona = {
      id: nuevoId('per'),
      nombres: registro.nombres,
      apellidos: registro.apellidos,
      documento: registro.documento,
      email: registro.email,
      telefono: registro.telefono,
    }
    bd.personas.push(persona)
  }

  if (saleConCodigo(registro)) {
    registro.visitanteId = crearVisitanteDeRegistro(bd, registro).id
  } else {
    // RN-61 — Entre crear y autorizar pudo vincularse por otro registro.
    if (yaVinculadaALaUnidad(bd, registro.documento, registro.unidadId)) {
      throw new ErrorDeNegocio('Esa persona ya está vinculada a esta unidad: cierra este registro.')
    }
    const residencia: Residencia = {
      id: nuevoId('res'),
      personaId: persona.id,
      unidadId: registro.unidadId,
      // El visitante temporal queda como `autorizado`: duerme ahí, pero no
      // registra a nadie (RN-60).
      rol: rolDeRegistro(registro) ?? 'autorizado',
      desde: registro.vigenciaDesde ?? hoyISO(),
      // RN-492 — El empleado del hogar puede tener fecha de fin, o no (el interno).
      hasta: registro.condicion === 'temporal' || registro.categoria === 'empleado' ? registro.vigenciaHasta : undefined,
      principal: false,
      // RN-68 — La marca de residente sale de la condición escogida al registrar.
      reside: marcaResidente(registro),
      registroId: registro.id,
    }
    bd.residencias.push(residencia)
    registro.residenciaId = residencia.id
    // RN-492 — Y su pase para entrar, con sus fechas y su horario: lo ve en su app (RN-371).
    if (registro.categoria === 'empleado') registro.visitanteId = crearVisitanteDeRegistro(bd, registro).id
  }

  registro.estado = 'autorizado'
  registro.decididoEn = ahoraISO()
  registro.decididoPor = parametros.personaId
  avisar(bd, registro, 'registro_autorizado', bd.visitantes.find((v) => v.id === registro.visitanteId))
  return persistir(bd, registro)
}

/**
 * Rechazar o retirar un registro. **Nunca se borra** (Mary, 2026-09-07: «no se
 * borran, se inhabilitan»): un registro rechazado es justamente el que hay que
 * poder consultar despues.
 */
export async function cerrarRegistro(
  bdActual: BaseDatos,
  parametros: { registroId: string; personaId: string; motivo: string; anular?: boolean },
): Promise<Resultado<RegistroPersona>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.registros.find((r) => r.id === parametros.registroId)
  if (!registro) throw new ErrorDeNegocio('Ese registro no existe.')
  if (registro.creadoPor !== parametros.personaId) {
    throw new ErrorDeNegocio('Solo quien creó el registro puede cerrarlo.')
  }
  if (registro.estado === 'autorizado') {
    throw new ErrorDeNegocio('Ese registro ya fue autorizado: inhabilita a la persona.')
  }
  registro.estado = parametros.anular ? 'anulado' : 'rechazado'
  registro.motivo = parametros.motivo
  registro.decididoEn = ahoraISO()
  registro.decididoPor = parametros.personaId
  // Un registro que se anula antes de que la persona haga nada no le interesa a
  // nadie mas; uno que se rechaza despues de que adjunto, si: estuvo esperando.
  if (!parametros.anular) avisar(bd, registro, 'registro_rechazado')
  return persistir(bd, registro)
}

/**
 * RN-211 — En un edificio **mixto**, la administración escoge cómo se votan las
 * decisiones que no son económicas, según su reglamento. En el residencial (un
 * voto por unidad) y en el comercial (por coeficiente) no se escoge: lo fija la
 * Corte (C-522 de 2002).
 */
export async function configurarVotoNoEconomico(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; base: BaseDeVoto },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('Esta opción la cambia la administración del edificio.')
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  if (!baseNoEconomicaEditable(copropiedad)) {
    throw new ErrorDeNegocio(
      copropiedad.tipo === 'residencial'
        ? 'En un conjunto de vivienda las decisiones no económicas se votan una unidad, un voto: lo fija la Corte Constitucional (C-522 de 2002).'
        : copropiedad.tipo === 'mixto'
          ? 'En un edificio mixto no se escoge una forma para todo: la distinción se hace al preparar cada votación (Corte Constitucional, C-522 de 2002).'
          : 'En un edificio comercial se vota por coeficiente (Ley 675, art. 37).',
    )
  }
  copropiedad.votoNoEconomicoMixto = parametros.base
  return persistir(bd, copropiedad)
}

/**
 * RN-222 — La administración **corrige** coeficientes mal cargados. No es
 * cambiarlos: el motivo es obligatorio, la suma tiene que quedar en 100 %
 * (RN-19), no se hace con una asamblea instalada y queda el historial.
 */
export async function corregirCoeficientes(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    personaId: string
    cambios: Array<{ unidadId: string; coeficiente: number }>
    motivo: string
  },
): Promise<Resultado<Unidad[]>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('Los coeficientes los corrige la administración.')
  }
  const bloqueo = motivoNoCorrigeCoeficientes(bd.asambleas, parametros.copropiedadId)
  if (bloqueo) throw new ErrorDeNegocio(bloqueo)
  const motivo = parametros.motivo.trim()
  if (motivo.length < 10) {
    throw new ErrorDeNegocio('Explica el error que se corrige: queda en el historial de la unidad.')
  }
  const unidades = bd.unidades.filter((u) => u.copropiedadId === parametros.copropiedadId)
  const reales = parametros.cambios.filter((c) => {
    const unidad = unidades.find((u) => u.id === c.unidadId)
    if (!unidad) throw new ErrorDeNegocio('Esa unidad no es de esta copropiedad.')
    if (!(c.coeficiente > 0)) throw new ErrorDeNegocio(`El coeficiente de ${etiquetaUnidad(unidad)} tiene que ser mayor que cero.`)
    return unidad.coeficiente !== c.coeficiente
  })
  if (reales.length === 0) throw new ErrorDeNegocio('No cambiaste ningún coeficiente.')
  const nuevos = unidades.map((u) => reales.find((c) => c.unidadId === u.id)?.coeficiente ?? u.coeficiente)
  const diferencia = diferenciaCoeficientes(nuevos)
  if (diferencia !== 0) {
    throw new ErrorDeNegocio(
      `Los coeficientes tienen que sumar 100 %. Así ${diferencia > 0 ? 'sobra' : 'falta'} ${Math.abs(diferencia)} %.`,
    )
  }
  const en = ahoraISO()
  const corregidas = reales.map((c) => {
    const unidad = unidades.find((u) => u.id === c.unidadId)!
    unidad.correccionesCoeficiente = [
      ...(unidad.correccionesCoeficiente ?? []),
      { antes: unidad.coeficiente, despues: c.coeficiente, motivo, por: parametros.personaId, en },
    ]
    unidad.coeficiente = c.coeficiente
    return unidad
  })
  return persistir(bd, corregidas)
}

/**
 * RN-42 — La administración marca si su edificio cobra interés de mora. Queda
 * quién y cuándo: es un cambio que afecta a todos los propietarios.
 */
export async function configurarInteresMora(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; cobra: boolean },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('Esta opción la cambia la administración del edificio.')
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  copropiedad.cobraInteresMora = parametros.cobra
  copropiedad.cambioInteresMora = { por: parametros.personaId, en: ahoraISO() }
  return persistir(bd, copropiedad)
}

/**
 * RN-221 — La administración indica si su reglamento no deja votar a las
 * unidades en mora. Por defecto votan (Ley 675, art. 37).
 */
export async function configurarVotoMorosos(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; morososNoVotan: boolean },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('Esta opción la cambia la administración del edificio.')
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  copropiedad.morososNoVotan = parametros.morososNoVotan
  return persistir(bd, copropiedad)
}

/**
 * RN-220 — La administración fija, según su reglamento, cuántos poderes puede
 * llevar una persona en una asamblea. `null` = sin tope (la ley no fija uno).
 * Lo ya otorgado no se toca: el tope vale para los poderes nuevos.
 */
export async function configurarTopePoderes(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; tope: number | null },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('Esta opción la cambia la administración del edificio.')
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  if (parametros.tope === null) {
    delete copropiedad.topePoderes
  } else {
    if (!Number.isInteger(parametros.tope) || parametros.tope < 1 || parametros.tope > 50) {
      throw new ErrorDeNegocio('El tope es un número entero entre 1 y 50.')
    }
    copropiedad.topePoderes = parametros.tope
  }
  return persistir(bd, copropiedad)
}

/**
 * RN-210 — La administración decide si en su edificio el propietario aprueba
 * las estadías largas que registra el arrendatario. Lo ya pedido no cambia:
 * apagar la opción no aprueba lo que estaba esperando.
 */
export async function configurarAprobacionPropietario(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; activa: boolean },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('Esta opción la cambia la administración del edificio.')
  }
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  copropiedad.aprobacionPropietario = parametros.activa
  return persistir(bd, copropiedad)
}

/**
 * RN-60 — El propietario aprueba, o no, la estadía de más de una semana que
 * registró su arrendatario. Aprobada, el arrendatario autoriza como siempre
 * (RN-59); no aprobada, el registro queda rechazado con el motivo.
 */
export async function decidirEstadiaComoPropietario(
  bdActual: BaseDatos,
  parametros: { registroId: string; personaId: string; aprobar: boolean; motivo?: string },
): Promise<Resultado<RegistroPersona>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.registros.find((r) => r.id === parametros.registroId)
  if (!registro) throw new ErrorDeNegocio('Ese registro no existe.')
  if (!esperaAlPropietario(registro)) throw new ErrorDeNegocio('Ese registro no espera la aprobación del propietario.')
  const esPropietario = bd.residencias.some(
    (r) => r.unidadId === registro.unidadId && r.personaId === parametros.personaId && r.rol === 'propietario' && residenciaVigente(r),
  )
  if (!esPropietario) throw new ErrorDeNegocio('La estadía la aprueba un propietario de la unidad.')
  const ahora = ahoraISO()
  if (parametros.aprobar) {
    registro.aprobacionPropietario = { aprobadoPor: parametros.personaId, aprobadoEn: ahora }
  } else {
    const motivo = (parametros.motivo ?? '').trim()
    if (motivo.length < 5) throw new ErrorDeNegocio('Escribe por qué no la apruebas: el arrendatario lo va a leer.')
    registro.estado = 'rechazado'
    registro.motivo = `El propietario no aprobó la estadía: ${motivo}`
    registro.decididoEn = ahora
    registro.decididoPor = parametros.personaId
  }
  return persistir(bd, registro)
}

/**
 * Deja constancia de que alguien miro los soportes de un registro (RN-67).
 *
 * Se llama al **abrirlos**, no al entrar a la pantalla: entrar no es mirar, y una
 * constancia que se dispara por navegar no dice nada de nadie.
 */
export async function registrarAccesoSoportes(
  bdActual: BaseDatos,
  parametros: { registroId: string; personaId: string },
): Promise<Resultado<AccesoSoporte>> {
  await esperar()
  const bd = clonar(bdActual)
  const registro = bd.registros.find((r) => r.id === parametros.registroId)
  if (!registro) throw new ErrorDeNegocio('Ese registro no existe.')
  // RN-67 — Ve los soportes quien creó el registro, el propietario por encima (RN-65) o la administración.
  const rol = esAdministracion(bd, parametros.personaId, registro.copropiedadId) ? 'admin' : 'residente'
  const { heredadoPor } = responsablesDeRegistro(bd, registro)
  if (!puedeVerSoportes({ creadoPor: registro.creadoPor, heredadoPor, personaId: parametros.personaId, rol })) {
    throw new ErrorDeNegocio('Los soportes los ven quien creó el registro, el propietario o la administración.')
  }

  const acceso: AccesoSoporte = {
    id: nuevoId('acc'),
    registroId: parametros.registroId,
    personaId: parametros.personaId,
    vistoEn: ahoraISO(),
  }
  bd.accesosSoportes.unshift(acceso)
  return persistir(bd, acceso)
}

/** Busca un registro por documento y codigo: es como la persona lo abre (RN-58). */
export function registroPorCodigo(
  bd: BaseDatos,
  documento: string,
  codigo: string,
): RegistroPersona | undefined {
  const limpio = (valor: string) => valor.replace(/[\s.,-]/g, '').toUpperCase()
  return bd.registros.find(
    (registro) =>
      limpio(registro.documento) === limpio(documento) &&
      limpio(registro.codigo) === limpio(codigo),
  )
}

// ---------------------------------------------------------------------------
// CU-R-13 — Votar un punto del orden del dia
// ---------------------------------------------------------------------------

/**
 * Codigo de verificacion de un documento formal (RN-36, ADR-0006).
 *
 * Sin las letras que se confunden al dictarlo por telefono o al copiarlo de un
 * papel: la I con el 1, la O con el 0. Un codigo que se transcribe mal es un
 * documento que no se puede verificar.
 */
function nuevoCodigoVerificacion(): string {
  const alfabeto = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let codigo = ''
  for (let i = 0; i < 8; i += 1) {
    codigo += alfabeto[Math.floor(Math.random() * alfabeto.length)]
    if (i === 3) codigo += '-'
  }
  return codigo
}

export async function emitirVoto(
  bdActual: BaseDatos,
  parametros: {
    votacionId: string
    unidadId: string
    personaId: string
    opcionId: string
  },
): Promise<Resultado<Voto>> {
  await esperar()
  const bd = clonar(bdActual)

  const votacion = bd.votaciones.find((v) => v.id === parametros.votacionId)
  if (!votacion) throw new ErrorDeNegocio('La votacion no existe.')
  // RN-34: una votacion cerrada no recibe votos ni se reabre.
  if (!votacionRecibeVotos(votacion)) {
    throw new ErrorDeNegocio('La votacion no esta abierta.')
  }

  // RN-94 — Antes de mirar quien vota, **si esta sesion puede decidir esto**.
  // Va primero porque no depende de quien sea: si la decision no cabe en esta
  // reunion, no cabe para nadie, y recoger votos que nacen nulos es peor que no
  // recogerlos (art. 46, paragrafo).
  const asambleaDeLaVotacion = bd.asambleas.find((a) => a.id === votacion.asambleaId)
  const puntoVotado = asambleaDeLaVotacion?.ordenDelDia.find((p) => p.id === votacion.puntoId)
  if (asambleaDeLaVotacion && puntoVotado) {
    const admisible = decisionAdmisibleEnLaSesion(asambleaDeLaVotacion, puntoVotado)
    if (!admisible.admisible) throw new ErrorDeNegocio(admisible.motivo!)
  }

  const unidad = bd.unidades.find((u) => u.id === parametros.unidadId)
  if (!unidad) throw new ErrorDeNegocio('La unidad no existe.')

  // RN-221 — Si el reglamento lo dice, la unidad en mora no vota (ni por apoderado).
  const mora = motivoNoVotaPorMora(
    bd.copropiedades.find((c) => c.id === unidad.copropiedadId),
    bd.cuotas.filter((c) => c.unidadId === unidad.id),
  )
  if (mora) throw new ErrorDeNegocio(mora)

  // RN-479 — Vota la unidad que está en la asamblea (Mary, 2026-11-27).
  const sinAsistencia = motivoNoVotaSinAsistencia(bd.asistencias, votacion.asambleaId, unidad.id)
  if (sinAsistencia) throw new ErrorDeNegocio(sinAsistencia)

  // **Quien puede votar por esta unidad: el propietario, o su apoderado.** Si hay
  // poder, vota solo el apoderado: quien lo otorgó ya no vota esa unidad (RN-32).
  //
  // Las dos comprobaciones van juntas porque son una sola pregunta, y separarlas
  // fue lo que rompio el flujo del apoderado la primera vez: un apoderado **no
  // tiene residencia**, asi que el examen de RN-51 lo rechazaba antes de llegar
  // al del poder. La comprobacion vive aqui y no solo en la pantalla: esconder
  // el boton no es una regla (T-16).
  const asambleaDelPunto = bd.asambleas.find((a) =>
    a.ordenDelDia.some((punto) => punto.id === votacion.puntoId),
  )
  const poder = asambleaDelPunto
    ? poderDeUnidad(bd.poderes, asambleaDelPunto.id, unidad.id)
    : undefined

  if (poder) {
    // RN-30: si la unidad esta representada, **el voto es del apoderado**. Que
    // el propietario pudiera votar igual serian dos personas con derecho al
    // mismo voto y ganaria quien llegue primero — que es justo lo que un poder
    // resuelve. Si cambio de opinion, revoca y vota el.
    if (poder.apoderadoId !== parametros.personaId) {
      throw new ErrorDeNegocio(
        'Esta unidad está representada por un apoderado en esta asamblea. Revoca el poder si quieres votar tú.',
      )
    }
  } else {
    // RN-51: sin poder de por medio, vota el propietario.
    const residencia = bd.residencias.find(
      (r) => r.unidadId === unidad.id && r.personaId === parametros.personaId && residenciaVigente(r),
    )
    if (!puedeVotar(residencia?.rol)) {
      throw new ErrorDeNegocio('Solo el propietario de la unidad puede votar.')
    }
  }

  // RN-29: un voto por unidad y por votacion.
  if (yaVoto(bd.votos, votacion.id, unidad.id)) {
    throw new ErrorDeNegocio('Esta unidad ya voto este punto.')
  }


  if (!votacion.opciones.some((opcion) => opcion.id === parametros.opcionId)) {
    throw new ErrorDeNegocio('La opcion elegida no pertenece a esta votacion.')
  }

  const voto: Voto = {
    id: nuevoId('vot'),
    votacionId: votacion.id,
    unidadId: unidad.id,
    opcionId: parametros.opcionId,
    emitidoPor: parametros.personaId,
    // RN-37: el coeficiente se copia. Si manana cambia, esta votacion no.
    coeficiente: unidad.coeficiente,
    fecha: ahoraISO(),
  }
  bd.votos.push(voto)
  return persistir(bd, voto)
}

// ---------------------------------------------------------------------------
// CU-R-12 — Paz y salvo
// ---------------------------------------------------------------------------

/**
 * Emite el certificado de paz y salvo de una unidad.
 *
 * Lo que si esta resuelto es **cuando se puede emitir** (RN-26: saldo cero) y su
 * **consecutivo unico** (RN-36). Lo que falta es el PDF: generarlo es la decision
 * de ADR-0006, que sigue pendiente. Por eso el certificado se guarda y se muestra
 * en pantalla, y la descarga es lo unico que queda en deuda.
 */
/**
 * CU-R-18 — Emite el estado de cuenta de la unidad para un rango de periodos
 * (RN-127): lo calcula, lo congela en el documento y le da su consecutivo y su
 * código (RN-36, ADR-0006). Se imprime desde la app, como el paz y salvo.
 */
export async function emitirEstadoCuenta(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; unidadId: string; desde: string; hasta: string; solicitadoPor: string },
): Promise<Resultado<Documento>> {
  await esperar()
  const bd = clonar(bdActual)
  const unidad = bd.unidades.find((u) => u.id === parametros.unidadId)
  if (!unidad) throw new ErrorDeNegocio('La unidad no existe.')
  const estado = estadoDeCuenta(
    cuotasDe(bd, unidad.id),
    bd.pagos.filter((p) => p.unidadId === unidad.id),
    parametros.desde,
    parametros.hasta,
  )
  const invalido = motivoEstadoCuentaInvalido(parametros.desde, parametros.hasta, estado)
  if (invalido) throw new ErrorDeNegocio(invalido)

  const hoy = hoyISO()
  const consecutivo = bd.consecutivos.estadoCuenta ?? 1
  const documento: Documento = {
    id: nuevoId('doc'),
    tipo: 'estado_cuenta',
    numero: `EC-${hoy.slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`,
    codigoVerificacion: nuevoCodigoVerificacion(),
    copropiedadId: parametros.copropiedadId,
    unidadId: unidad.id,
    emitidoEn: hoy,
    estadoCuenta: { ...estado, solicitadoPor: parametros.solicitadoPor },
    estado: 'vigente',
  }
  bd.documentos.push(documento)
  bd.consecutivos.estadoCuenta = consecutivo + 1
  return persistir(bd, documento)
}

export async function emitirPazYSalvo(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    unidadId: string
    emitidoPor?: string
    /** RN-478 — Lo prepara el Auxiliar Administrativo: queda por aprobar, sin número. */
    preparadoPor?: string
  },
): Promise<Resultado<Documento>> {
  await esperar()
  const bd = clonar(bdActual)

  const unidad = bd.unidades.find((u) => u.id === parametros.unidadId)
  if (!unidad) throw new ErrorDeNegocio('La unidad no existe.')

  // RN-26: solo se emite con saldo cero. La comprobacion vive aqui, no en el boton.
  const saldo = calcularSaldo(bd.cuotas.filter((cuota) => cuota.unidadId === unidad.id))
  if (saldo > 0) {
    throw new ErrorDeNegocio('La unidad tiene saldo pendiente: no se puede emitir el paz y salvo.')
  }

  const consecutivo = bd.consecutivos.pazYSalvo
  const hoy = hoyISO()

  // Hasta cuando certifica. El documento no dice «vale 30 dias»: dice hasta que
  // dia la unidad esta al dia, y ese dia es el fin del ultimo periodo facturado
  // (modelo de paz y salvo aportado por Mary, 2026-08-28).
  const periodos = bd.cuotas
    .filter((cuota) => cuota.unidadId === unidad.id)
    .map((cuota) => cuota.periodo)
    .sort()
  const ultimoPeriodo = periodos[periodos.length - 1] ?? hoy.slice(0, 7)

  const documento: Documento = {
    id: nuevoId('doc'),
    tipo: 'paz_y_salvo',
    // RN-36: consecutivo unico por tipo, mas el codigo que lo hace verificable.
    numero: `PS-${hoy.slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`,
    codigoVerificacion: nuevoCodigoVerificacion(),
    copropiedadId: parametros.copropiedadId,
    unidadId: unidad.id,
    emitidoEn: hoy,
    cubiertoHasta: finDePeriodo(ultimoPeriodo),
    ...(parametros.emitidoPor ? { emitidoPor: parametros.emitidoPor } : {}),
    estado: 'vigente',
  }
  if (parametros.preparadoPor) {
    // RN-478 — Sin número hasta que lo apruebe el administrador: el consecutivo no deja huecos.
    documento.numero = 'Por aprobar'
    documento.estado = 'por_aprobar'
    documento.preparacion = { por: parametros.preparadoPor, en: ahoraISO() }
    bd.documentos.push(documento)
    return persistir(bd, documento)
  }
  bd.documentos.push(documento)
  bd.consecutivos.pazYSalvo = consecutivo + 1
  return persistir(bd, documento)
}

/**
 * CU-A-13 — Anula un documento emitido. No se borra (ADR-0006 §5, O3): queda
 * con su motivo, y quien lo reciba en papel puede confirmar con la
 * administración que ya no vale.
 */
export async function anularDocumento(
  bdActual: BaseDatos,
  parametros: { documentoId: string; motivo: string; anuladoPor: string },
): Promise<Resultado<Documento>> {
  await esperar()
  const bd = clonar(bdActual)
  const documento = bd.documentos.find((d) => d.id === parametros.documentoId)
  if (!documento) throw new ErrorDeNegocio('Ese documento no existe.')
  if (documento.estado === 'anulado') throw new ErrorDeNegocio('Ese documento ya estaba anulado.')
  const motivo = parametros.motivo.trim()
  if (motivo.length < 10) throw new ErrorDeNegocio('Escribe por qué se anula: es lo que se responde si alguien presenta el papel.')
  documento.estado = 'anulado'
  documento.anuladoEn = ahoraISO()
  documento.anuladoPor = parametros.anuladoPor
  documento.motivoAnulacion = motivo
  return persistir(bd, documento)
}

// ---------------------------------------------------------------------------
// Para competir — Mary, 2026-11-20 · CU-R-35…43, CU-A-31…36 · RN-450…RN-458 (antes PN-01…PN-09)
// ---------------------------------------------------------------------------

/** Quien vive o es dueño de la unidad, con vínculo vigente (cualquier rol). */
function esDeLaUnidad(bd: BaseDatos, unidadId: string, personaId: string): boolean {
  return bd.residencias.some((r) => r.unidadId === unidadId && r.personaId === personaId && !r.cierre && residenciaVigente(r))
}

function copropiedadDeUnidad(bd: BaseDatos, unidadId: string): string {
  const unidad = bd.unidades.find((u) => u.id === unidadId)
  if (!unidad) throw new ErrorDeNegocio('Esa unidad no existe.')
  return unidad.copropiedadId
}

function exigirAdministracion(bd: BaseDatos, personaId: string, copropiedadId: string, que: string): void {
  if (!esAdministracion(bd, personaId, copropiedadId)) throw new ErrorDeNegocio(`${que} lo hace la administración.`)
}

/** CU-A-31 · RN-450 — La administración configura el descuento por pronto pago. */
export async function configurarProntoPago(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; activo: boolean; porcentaje: number; diaLimite: number },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Configurar el pronto pago')
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  if (parametros.activo) {
    const motivo = motivoProntoPagoInvalido(parametros.porcentaje, parametros.diaLimite)
    if (motivo) throw new ErrorDeNegocio(motivo)
  }
  copropiedad.prontoPago = {
    activo: parametros.activo,
    porcentaje: parametros.porcentaje,
    diaLimite: parametros.diaLimite,
    cambiadoPor: parametros.personaId,
    cambiadoEn: ahoraISO(),
  }
  return persistir(bd, copropiedad)
}

/**
 * CU-R-36 · RN-451 — El propietario programa el pago de la ordinaria de cada mes.
 * Uno por unidad: el nuevo reemplaza al anterior. Si el día de este mes ya
 * pasó (o es hoy), empieza el mes siguiente: nadie quiere un cobro sorpresa.
 */
export async function programarPago(
  bdActual: BaseDatos,
  parametros: { unidadId: string; personaId: string; medio: MedioProgramado; dia: number },
): Promise<Resultado<PagoProgramado>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!puedeManejarUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('El pago programado lo deja el propietario o el arrendatario.')
  }
  const motivo = motivoPagoProgramadoInvalido(parametros.dia)
  if (motivo) throw new ErrorDeNegocio(motivo)
  const ahora = ahoraISO()
  for (const anterior of bd.pagosProgramados) {
    if (anterior.unidadId === parametros.unidadId && anterior.activo) {
      anterior.activo = false
      anterior.desactivadoEn = ahora
    }
  }
  const hoy = hoyISO()
  const programado: PagoProgramado = {
    id: nuevoId('ppr'),
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    medio: parametros.medio,
    dia: parametros.dia,
    activo: true,
    creadoEn: ahora,
    ultimoPeriodo: Number(hoy.slice(8, 10)) >= parametros.dia ? hoy.slice(0, 7) : undefined,
  }
  bd.pagosProgramados.push(programado)
  return persistir(bd, programado)
}

/** CU-R-36 — Se apaga, no se borra. */
export async function cancelarPagoProgramado(
  bdActual: BaseDatos,
  parametros: { programadoId: string; personaId: string },
): Promise<Resultado<PagoProgramado>> {
  await esperar()
  const bd = clonar(bdActual)
  const programado = bd.pagosProgramados.find((p) => p.id === parametros.programadoId)
  if (!programado) throw new ErrorDeNegocio('Ese pago programado no existe.')
  if (!puedeManejarUnidad(bd, programado.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('El pago programado lo cambia el propietario o el arrendatario.')
  }
  programado.activo = false
  programado.desactivadoEn = ahoraISO()
  return persistir(bd, programado)
}

const TEXTO_MEDIO_PROGRAMADO: Record<MedioProgramado, string> = { pse: 'débito PSE', tarjeta: 'tarjeta' }

/**
 * RN-451 — El proceso del sistema: el día programado se paga la ordinaria del
 * mes (con el pronto pago si aplica) y se le cuenta al propietario. Simulado:
 * no hay pasarela (fase 4); con backend lo hace el servidor (T-53).
 */
function cobrarPagosProgramados(bd: BaseDatos, momento: string): boolean {
  let cambio = false
  const hoy = fechaLocalDe(momento)
  for (const programado of bd.pagosProgramados ?? []) {
    const cuota = cuotaQuePagaElProgramado(programado, bd.cuotas, hoy)
    if (!cuota) continue
    const unidad = bd.unidades.find((u) => u.id === programado.unidadId)
    const copropiedad = bd.copropiedades.find((c) => c.id === unidad?.copropiedadId)
    if (!unidad || !copropiedad) continue
    const descuento = descuentoProntoPago(cuota, copropiedad.prontoPago, hoy)
    const valor = cuota.saldo - descuento
    const pago = registrarPagoEn(
      bd,
      {
        unidadId: unidad.id,
        valor,
        medio: programado.medio,
        origen: 'residente',
        imputaciones: [{ cuotaId: cuota.id, valor }],
        registradoPor: 'Pago programado',
        conceptoInformado: `Pago programado de ${formatearPeriodo(cuota.periodo)}`,
      },
      { agradecer: false },
    )
    programado.ultimoPeriodo = cuota.periodo
    cambio = true
    const persona = bd.personas.find((p) => p.id === programado.personaId)
    avisarAPersona(bd, {
      copropiedadId: copropiedad.id,
      personaId: programado.personaId,
      motivo: 'pago_programado',
      pagoId: pago.id,
      cuotaId: cuota.id,
      ahora: momento,
      texto:
        `Idiky: ¡listo, ${persona?.nombres.split(' ')[0] ?? 'gracias'}! Pagamos la cuota de ${formatearPeriodo(cuota.periodo)} de ` +
        `${etiquetaUnidad(unidad)} con tu ${TEXTO_MEDIO_PROGRAMADO[programado.medio]} programado: ${formatearDinero(valor)}.` +
        `${descuento > 0 ? ` Te ahorraste ${formatearDinero(descuento)} por pronto pago.` : ''} Tu recibo ${pago.recibo} está en la app.`,
    })
  }
  return cambio
}

/**
 * CU-A-32 · RN-452 — La administración publica las cuentas claras del mes. Si ya
 * había un informe del periodo, el nuevo lo reemplaza y el viejo queda
 * guardado. Sale un comunicado en la cartelera.
 */
export async function publicarInformeMensual(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    personaId: string
    periodo: Periodo
    ingresos: number
    gastos: RubroInforme[]
    saldoFondo: number
    nota?: string
  },
): Promise<Resultado<InformeMensual>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Publicar las cuentas del mes')
  const motivo = motivoInformeInvalido(parametros)
  if (motivo) throw new ErrorDeNegocio(motivo)
  if (!/^\d{4}-\d{2}$/.test(parametros.periodo)) throw new ErrorDeNegocio('Elige el mes del informe.')
  const ahora = ahoraISO()
  const informe: InformeMensual = {
    id: nuevoId('inf'),
    copropiedadId: parametros.copropiedadId,
    periodo: parametros.periodo,
    ingresos: parametros.ingresos,
    gastos: parametros.gastos.map((g) => ({ rubro: g.rubro.trim(), valor: g.valor })),
    saldoFondo: parametros.saldoFondo,
    nota: parametros.nota?.trim() || undefined,
    publicadoPor: parametros.personaId,
    publicadoEn: ahora,
  }
  const anterior = bd.informesMensuales.find(
    (i) => i.copropiedadId === parametros.copropiedadId && i.periodo === parametros.periodo && !i.reemplazadoPor,
  )
  if (anterior) anterior.reemplazadoPor = informe.id
  bd.informesMensuales.push(informe)
  bd.comunicados.unshift({
    id: nuevoId('com'),
    copropiedadId: parametros.copropiedadId,
    titulo: `Cuentas claras de ${formatearPeriodo(parametros.periodo)}${anterior ? ' (corregidas)' : ''}`,
    cuerpo: `Ya puedes ver en la app cuánto entró, en qué se gastó y cuánto hay en el fondo en ${formatearPeriodo(parametros.periodo)}.`,
    categoria: 'general',
    fijado: false,
    fechaPublicacion: ahora,
    autor: 'Administración',
    leidoPor: [],
  })
  return persistir(bd, informe)
}

/** CU-A-33 · RN-453 — Publicar un documento del edificio. */
export async function publicarDocumentoEdificio(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    personaId: string
    titulo: string
    categoria: CategoriaDocumentoEdificio
    descripcion?: string
    fecha: FechaISO
    archivo?: { nombre: string; tipo: string; datos: string }
    /** RN-473 — Si es un documento para una asamblea. */
    asambleaId?: string
  },
): Promise<Resultado<DocumentoEdificio>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Publicar documentos')
  if (parametros.titulo.trim().length < 4) throw new ErrorDeNegocio('Ponle un título al documento.')
  if (!parametros.fecha) throw new ErrorDeNegocio('Escribe la fecha del documento.')
  if (parametros.asambleaId) {
    const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId && a.copropiedadId === parametros.copropiedadId)
    if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
    if (asamblea.estado === 'cerrada' || asamblea.estado === 'cancelada') throw new ErrorDeNegocio('La asamblea ya terminó.')
  }
  if (parametros.archivo && parametros.archivo.datos.length * 0.75 > MAXIMO_ARCHIVO_DOCUMENTO_KB * 1024) {
    throw new ErrorDeNegocio(`En el demo el archivo puede pesar hasta ${MAXIMO_ARCHIVO_DOCUMENTO_KB} KB.`)
  }
  const documento: DocumentoEdificio = {
    id: nuevoId('ded'),
    copropiedadId: parametros.copropiedadId,
    titulo: parametros.titulo.trim(),
    categoria: parametros.categoria,
    descripcion: parametros.descripcion?.trim() || undefined,
    fecha: parametros.fecha,
    archivo: parametros.archivo,
    ...(parametros.asambleaId ? { asambleaId: parametros.asambleaId } : {}),
    publicadoPor: parametros.personaId,
    publicadoEn: ahoraISO(),
  }
  bd.documentosEdificio.unshift(documento)
  return persistir(bd, documento)
}

/** CU-A-33 · RN-453 — Se retira con motivo (por ejemplo, lo reemplazó uno nuevo); no se borra. */
export async function retirarDocumentoEdificio(
  bdActual: BaseDatos,
  parametros: { documentoId: string; personaId: string; motivo: string },
): Promise<Resultado<DocumentoEdificio>> {
  await esperar()
  const bd = clonar(bdActual)
  const documento = bd.documentosEdificio.find((d) => d.id === parametros.documentoId)
  if (!documento) throw new ErrorDeNegocio('Ese documento no existe.')
  exigirAdministracion(bd, parametros.personaId, documento.copropiedadId, 'Retirar documentos')
  if (documento.retiro) throw new ErrorDeNegocio('Ese documento ya está retirado.')
  if (parametros.motivo.trim().length < 5) throw new ErrorDeNegocio('Escribe por qué se retira.')
  documento.retiro = { por: parametros.personaId, en: ahoraISO(), motivo: parametros.motivo.trim() }
  return persistir(bd, documento)
}

/** CU-A-34 · RN-454 — Crear una encuesta rápida. */
export async function crearEncuesta(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; pregunta: string; descripcion?: string; opciones: string[]; cierraEl: FechaISO },
): Promise<Resultado<Encuesta>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Crear encuestas')
  const motivo = motivoEncuestaInvalida(parametros, hoyISO())
  if (motivo) throw new ErrorDeNegocio(motivo)
  const encuesta: Encuesta = {
    id: nuevoId('enc'),
    copropiedadId: parametros.copropiedadId,
    pregunta: parametros.pregunta.trim(),
    descripcion: parametros.descripcion?.trim() || undefined,
    opciones: parametros.opciones
      .map((o) => o.trim())
      .filter(Boolean)
      .map((texto, i) => ({ id: `op-${i + 1}`, texto })),
    cierraEl: parametros.cierraEl,
    creadaPor: parametros.personaId,
    creadaEn: ahoraISO(),
    respuestas: [],
  }
  bd.encuestas.unshift(encuesta)
  return persistir(bd, encuesta)
}

/** CU-R-39 · RN-454 — Responder: una vez por unidad, mientras esté abierta. */
export async function responderEncuesta(
  bdActual: BaseDatos,
  parametros: { encuestaId: string; unidadId: string; personaId: string; opcionId: string },
): Promise<Resultado<Encuesta>> {
  await esperar()
  const bd = clonar(bdActual)
  const encuesta = bd.encuestas.find((e) => e.id === parametros.encuestaId)
  if (!encuesta) throw new ErrorDeNegocio('Esa encuesta no existe.')
  if (!puedeManejarUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('Responde el propietario o el arrendatario de la unidad.')
  }
  if (!encuestaAbierta(encuesta, hoyISO())) throw new ErrorDeNegocio('Esta encuesta ya cerró.')
  if (respuestaDeUnidad(encuesta, parametros.unidadId)) throw new ErrorDeNegocio('Tu unidad ya respondió esta encuesta.')
  if (!encuesta.opciones.some((o) => o.id === parametros.opcionId)) throw new ErrorDeNegocio('Elige una de las opciones.')
  encuesta.respuestas.push({
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    opcionId: parametros.opcionId,
    fecha: ahoraISO(),
  })
  return persistir(bd, encuesta)
}

/** CU-A-34 — Cerrarla antes de su fecha. */
export async function cerrarEncuesta(
  bdActual: BaseDatos,
  parametros: { encuestaId: string; personaId: string },
): Promise<Resultado<Encuesta>> {
  await esperar()
  const bd = clonar(bdActual)
  const encuesta = bd.encuestas.find((e) => e.id === parametros.encuestaId)
  if (!encuesta) throw new ErrorDeNegocio('Esa encuesta no existe.')
  exigirAdministracion(bd, parametros.personaId, encuesta.copropiedadId, 'Cerrar encuestas')
  if (!encuestaAbierta(encuesta, hoyISO())) throw new ErrorDeNegocio('Esa encuesta ya está cerrada.')
  encuesta.cerradaAntes = { por: parametros.personaId, en: ahoraISO() }
  return persistir(bd, encuesta)
}

/** CU-A-35 · RN-456 — Programar algo en el calendario del edificio. */
export async function programarEventoEdificio(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    personaId: string
    titulo: string
    tipo: TipoEventoEdificio
    fecha: FechaISO
    horaInicio?: string
    horaFin?: string
    detalle?: string
  },
): Promise<Resultado<EventoEdificio>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Programar el calendario')
  const motivo = motivoEventoInvalido(parametros, hoyISO())
  if (motivo) throw new ErrorDeNegocio(motivo)
  const evento: EventoEdificio = {
    id: nuevoId('evt'),
    copropiedadId: parametros.copropiedadId,
    titulo: parametros.titulo.trim(),
    tipo: parametros.tipo,
    fecha: parametros.fecha,
    horaInicio: parametros.horaInicio || undefined,
    horaFin: parametros.horaFin || undefined,
    detalle: parametros.detalle?.trim() || undefined,
    creadoPor: parametros.personaId,
    creadoEn: ahoraISO(),
  }
  bd.eventosEdificio.push(evento)
  return persistir(bd, evento)
}

/** CU-A-35 — Se cancela con motivo, y sigue viéndose tachado. */
export async function cancelarEventoEdificio(
  bdActual: BaseDatos,
  parametros: { eventoId: string; personaId: string; motivo: string },
): Promise<Resultado<EventoEdificio>> {
  await esperar()
  const bd = clonar(bdActual)
  const evento = bd.eventosEdificio.find((e) => e.id === parametros.eventoId)
  if (!evento) throw new ErrorDeNegocio('Ese evento no existe.')
  exigirAdministracion(bd, parametros.personaId, evento.copropiedadId, 'Cancelar eventos')
  if (evento.cancelacion) throw new ErrorDeNegocio('Ese evento ya está cancelado.')
  if (parametros.motivo.trim().length < 5) throw new ErrorDeNegocio('Cuenta por qué se cancela.')
  evento.cancelacion = { por: parametros.personaId, en: ahoraISO(), motivo: parametros.motivo.trim() }
  return persistir(bd, evento)
}

/** CU-R-42 · RN-457 — Publicar un aviso de clasificados. */
export async function publicarAviso(
  bdActual: BaseDatos,
  parametros: {
    unidadId: string
    personaId: string
    tipo: TipoAviso
    titulo: string
    descripcion: string
    precio?: number
    foto?: string
    mostrarCelular: boolean
  },
): Promise<Resultado<AvisoClasificado>> {
  await esperar()
  const bd = clonar(bdActual)
  const copropiedadId = copropiedadDeUnidad(bd, parametros.unidadId)
  if (!esDeLaUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('Los avisos los publican quienes viven o son dueños en el edificio.')
  }
  const motivo = motivoAvisoInvalido(parametros)
  if (motivo) throw new ErrorDeNegocio(motivo)
  const ahora = ahoraISO()
  const aviso: AvisoClasificado = {
    id: nuevoId('avi'),
    copropiedadId,
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    tipo: parametros.tipo,
    titulo: parametros.titulo.trim(),
    descripcion: parametros.descripcion.trim(),
    precio: parametros.precio || undefined,
    foto: parametros.foto ? { imagen: parametros.foto, adjuntadoEn: ahora } : undefined,
    mostrarCelular: parametros.mostrarCelular,
    publicadoEn: ahora,
    venceEl: sumarDias(hoyISO(), DIAS_VIGENCIA_AVISO),
  }
  bd.clasificados.unshift(aviso)
  return persistir(bd, aviso)
}

/**
 * CU-R-42 — Cerrar un aviso: quien lo publicó («ya lo vendí» o «lo retiro») o
 * la administración, con motivo, si no cumple el manual de convivencia.
 */
export async function cerrarAviso(
  bdActual: BaseDatos,
  parametros: { avisoId: string; personaId: string; motivo: 'resuelto' | 'retirado' | 'retirado_admin'; detalle?: string },
): Promise<Resultado<AvisoClasificado>> {
  await esperar()
  const bd = clonar(bdActual)
  const aviso = bd.clasificados.find((a) => a.id === parametros.avisoId)
  if (!aviso) throw new ErrorDeNegocio('Ese aviso no existe.')
  if (aviso.cierre) throw new ErrorDeNegocio('Ese aviso ya está cerrado.')
  if (parametros.motivo === 'retirado_admin') {
    exigirAdministracion(bd, parametros.personaId, aviso.copropiedadId, 'Retirar avisos de otros')
    if ((parametros.detalle ?? '').trim().length < 10) throw new ErrorDeNegocio('Explica con respeto por qué se retira.')
  } else if (aviso.personaId !== parametros.personaId) {
    throw new ErrorDeNegocio('Solo quien publicó el aviso lo puede cerrar.')
  }
  aviso.cierre = { motivo: parametros.motivo, por: parametros.personaId, en: ahoraISO(), detalle: parametros.detalle?.trim() || undefined }
  return persistir(bd, aviso)
}

/** CU-R-43 · RN-458 — Pedir ayuda a portería. */
export async function pedirAyuda(
  bdActual: BaseDatos,
  parametros: { unidadId: string; personaId: string; tipo: TipoAyuda; detalle?: string },
): Promise<Resultado<AlertaAyuda>> {
  await esperar()
  const bd = clonar(bdActual)
  const copropiedadId = copropiedadDeUnidad(bd, parametros.unidadId)
  if (!esDeLaUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('La ayuda la pide quien vive o es dueño de la unidad.')
  }
  const abierta = bd.alertasAyuda.find((a) => a.unidadId === parametros.unidadId && !a.atendida)
  if (abierta) throw new ErrorDeNegocio('Portería ya tiene tu pedido de ayuda. Si es grave, llama al 123.')
  const alerta: AlertaAyuda = {
    id: nuevoId('ayu'),
    copropiedadId,
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    tipo: parametros.tipo,
    detalle: parametros.detalle?.trim() || undefined,
    creadaEn: ahoraISO(),
  }
  bd.alertasAyuda.unshift(alerta)
  return persistir(bd, alerta)
}

/** CU-R-43 — Portería la ve («voy en camino») o la da por atendida, con una nota. */
export async function atenderAyuda(
  bdActual: BaseDatos,
  parametros: { alertaId: string; personaId: string; paso: 'vista' | 'atendida'; nota?: string },
): Promise<Resultado<AlertaAyuda>> {
  await esperar()
  const bd = clonar(bdActual)
  const alerta = bd.alertasAyuda.find((a) => a.id === parametros.alertaId)
  if (!alerta) throw new ErrorDeNegocio('Esa alerta no existe.')
  if (!atiendePorteria(bd, parametros.personaId, alerta.copropiedadId)) {
    throw new ErrorDeNegocio('Las alertas las atiende portería o la administración.')
  }
  if (alerta.atendida) throw new ErrorDeNegocio('Esa alerta ya fue atendida.')
  const ahora = ahoraISO()
  if (!alerta.vista) alerta.vista = { por: parametros.personaId, en: ahora }
  if (parametros.paso === 'atendida') {
    alerta.atendida = { por: parametros.personaId, en: ahora, nota: parametros.nota?.trim() || undefined }
  }
  return persistir(bd, alerta)
}

// ---------------------------------------------------------------------------
// Trasteos y obras en el apartamento — Mary, 2026-11-20 · CU-R-44, CU-R-45, CU-A-37 · RN-459, RN-460
// ---------------------------------------------------------------------------

function avisarDecisionPermiso(bd: BaseDatos, permiso: Trasteo | PermisoObra, que: string): void {
  const unidad = bd.unidades.find((u) => u.id === permiso.unidadId)
  const aprobado = permiso.estado === 'aprobado'
  avisarAPersona(bd, {
    copropiedadId: permiso.copropiedadId,
    personaId: permiso.personaId,
    motivo: 'permiso_decidido',
    texto: aprobado
      ? `Idiky: la administración aprobó ${que} de ${unidad ? etiquetaUnidad(unidad) : 'tu unidad'}. Portería ya lo tiene.`
      : `Idiky: la administración no pudo aprobar ${que}${permiso.decision?.motivo ? `: ${permiso.decision.motivo}` : ''}. Puedes pedirlo de nuevo en la app.`,
  })
}

/** CU-R-44 · RN-459 — Pedir permiso para un trasteo. */
export async function solicitarTrasteo(
  bdActual: BaseDatos,
  parametros: {
    unidadId: string
    personaId: string
    sentido: 'llegada' | 'salida'
    fecha: FechaISO
    horaInicio: string
    horaFin: string
    ascensorId?: string
    empresa?: string
    placa?: string
    observaciones?: string
  },
): Promise<Resultado<Trasteo>> {
  await esperar()
  const bd = clonar(bdActual)
  const copropiedadId = copropiedadDeUnidad(bd, parametros.unidadId)
  if (!esDeLaUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('El trasteo lo pide quien vive o es dueño de la unidad.')
  }
  const reglas = reglasTrasteoDe(bd.copropiedades.find((c) => c.id === copropiedadId))
  const motivo = motivoTrasteoInvalido(
    parametros,
    reglas,
    bd.trasteos.filter((t) => t.copropiedadId === copropiedadId),
    hoyISO(),
  )
  if (motivo) throw new ErrorDeNegocio(motivo)
  const trasteo: Trasteo = {
    id: nuevoId('tra'),
    copropiedadId,
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    sentido: parametros.sentido,
    fecha: parametros.fecha,
    horaInicio: parametros.horaInicio,
    horaFin: parametros.horaFin,
    ascensorId: parametros.ascensorId || undefined,
    empresa: parametros.empresa?.trim() || undefined,
    placa: parametros.placa ? normalizarPlaca(parametros.placa) || undefined : undefined,
    observaciones: parametros.observaciones?.trim() || undefined,
    estado: 'solicitado',
    creadoEn: ahoraISO(),
    // RN-462 — El depósito que pide hoy el edificio queda fijo en el trasteo.
    deposito: reglas.deposito ? { valor: reglas.deposito } : undefined,
  }
  bd.trasteos.push(trasteo)
  return persistir(bd, trasteo)
}

/** CU-R-45 · RN-460 — Pedir permiso para una obra en el apartamento. */
export async function solicitarPermisoObra(
  bdActual: BaseDatos,
  parametros: {
    unidadId: string
    personaId: string
    descripcion: string
    desde: FechaISO
    hasta: FechaISO
    contratista?: string
    trabajadores: TrabajadorObra[]
  },
): Promise<Resultado<PermisoObra>> {
  await esperar()
  const bd = clonar(bdActual)
  const copropiedadId = copropiedadDeUnidad(bd, parametros.unidadId)
  if (!puedeManejarUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('El permiso de obra lo pide el propietario o el arrendatario.')
  }
  const motivo = motivoPermisoObraInvalido(parametros, hoyISO())
  if (motivo) throw new ErrorDeNegocio(motivo)
  const permiso: PermisoObra = {
    id: nuevoId('obr'),
    copropiedadId,
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    descripcion: parametros.descripcion.trim(),
    desde: parametros.desde,
    hasta: parametros.hasta,
    contratista: parametros.contratista?.trim() || undefined,
    trabajadores: parametros.trabajadores
      .filter((t) => t.nombre.trim() || t.documento.trim())
      .map((t) => ({ nombre: t.nombre.trim(), documento: t.documento.replace(/\D/g, '') })),
    estado: 'solicitado',
    creadoEn: ahoraISO(),
  }
  bd.permisosObra.push(permiso)
  return persistir(bd, permiso)
}

/**
 * CU-A-37 — La administración aprueba o no un trasteo o una obra. Si no, dice
 * por qué. A quien lo pidió le llega un mensaje.
 */
export async function decidirPermiso(
  bdActual: BaseDatos,
  parametros: { tipo: 'trasteo' | 'obra'; id: string; personaId: string; aprobar: boolean; motivo?: string },
): Promise<Resultado<Trasteo | PermisoObra>> {
  await esperar()
  const bd = clonar(bdActual)
  const permiso =
    parametros.tipo === 'trasteo'
      ? bd.trasteos.find((t) => t.id === parametros.id)
      : bd.permisosObra.find((p) => p.id === parametros.id)
  if (!permiso) throw new ErrorDeNegocio('Esa solicitud no existe.')
  exigirAdministracion(bd, parametros.personaId, permiso.copropiedadId, 'Aprobar trasteos y obras')
  if (permiso.estado !== 'solicitado') throw new ErrorDeNegocio('Esa solicitud ya fue decidida.')
  if (!parametros.aprobar && (parametros.motivo ?? '').trim().length < 10) {
    throw new ErrorDeNegocio('Explica con amabilidad por qué no se aprueba, para que lo pueda pedir de nuevo.')
  }
  permiso.estado = parametros.aprobar ? 'aprobado' : 'rechazado'
  permiso.decision = { por: parametros.personaId, en: ahoraISO(), motivo: parametros.motivo?.trim() || undefined }
  avisarDecisionPermiso(
    bd,
    permiso,
    parametros.tipo === 'trasteo' ? `el trasteo del ${fechaCorta((permiso as Trasteo).fecha)}` : 'el permiso de obra',
  )
  return persistir(bd, permiso)
}

/** CU-R-44, CU-R-45 — Quien lo pidió (o la administración) lo cancela; queda guardado. */
export async function cancelarPermiso(
  bdActual: BaseDatos,
  parametros: { tipo: 'trasteo' | 'obra'; id: string; personaId: string },
): Promise<Resultado<Trasteo | PermisoObra>> {
  await esperar()
  const bd = clonar(bdActual)
  const permiso =
    parametros.tipo === 'trasteo'
      ? bd.trasteos.find((t) => t.id === parametros.id)
      : bd.permisosObra.find((p) => p.id === parametros.id)
  if (!permiso) throw new ErrorDeNegocio('Esa solicitud no existe.')
  if (permiso.personaId !== parametros.personaId && !esAdministracion(bd, parametros.personaId, permiso.copropiedadId)) {
    throw new ErrorDeNegocio('La cancela quien la pidió o la administración.')
  }
  if (permiso.estado === 'cancelado' || permiso.estado === 'rechazado') throw new ErrorDeNegocio('Esa solicitud ya está cerrada.')
  permiso.estado = 'cancelado'
  permiso.cancelacion = { por: parametros.personaId, en: ahoraISO() }
  return persistir(bd, permiso)
}

/** CU-P-01 · RN-459 — Portería marca que el trasteo de hoy se hizo. */
export async function marcarTrasteoRealizado(
  bdActual: BaseDatos,
  parametros: { trasteoId: string; personaId: string },
): Promise<Resultado<Trasteo>> {
  await esperar()
  const bd = clonar(bdActual)
  const trasteo = bd.trasteos.find((t) => t.id === parametros.trasteoId)
  if (!trasteo) throw new ErrorDeNegocio('Ese trasteo no existe.')
  if (!atiendePorteria(bd, parametros.personaId, trasteo.copropiedadId)) throw new ErrorDeNegocio('Lo marca portería.')
  if (trasteo.estado !== 'aprobado') throw new ErrorDeNegocio('Solo se marcan los trasteos aprobados.')
  if (trasteo.realizado) throw new ErrorDeNegocio('Ese trasteo ya está marcado.')
  trasteo.realizado = { por: parametros.personaId, en: ahoraISO() }
  return persistir(bd, trasteo)
}

/**
 * CU-A-37 · RN-459 — La administración parametriza los trasteos: horario,
 * anticipación, sábados, depósito y los ascensores habilitados. Lo ya
 * aprobado no cambia.
 */
export async function configurarReglasTrasteo(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; reglas: ReglasTrasteo },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Parametrizar los trasteos')
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  const motivo = motivoReglasTrasteoInvalidas(parametros.reglas)
  if (motivo) throw new ErrorDeNegocio(motivo)
  copropiedad.reglasTrasteo = {
    horaDesde: parametros.reglas.horaDesde,
    horaHasta: parametros.reglas.horaHasta,
    diasAnticipacion: parametros.reglas.diasAnticipacion,
    sabados: parametros.reglas.sabados,
    deposito: parametros.reglas.deposito || undefined,
    // Sin ascensores en el edificio, no se guardan ascensores para trasteos.
    ascensores: (copropiedad.tieneAscensores === false ? [] : parametros.reglas.ascensores ?? []).map((a) => ({
      id: a.id || nuevoId('asc'),
      nombre: a.nombre.trim(),
      habilitado: a.habilitado,
    })),
    cambiadoPor: parametros.personaId,
    cambiadoEn: ahoraISO(),
  }
  return persistir(bd, copropiedad)
}

/** CU-A-37 · RN-462 — La administración o portería registra que recibió el depósito. */
export async function recibirDepositoTrasteo(
  bdActual: BaseDatos,
  parametros: { trasteoId: string; personaId: string },
): Promise<Resultado<Trasteo>> {
  await esperar()
  const bd = clonar(bdActual)
  const trasteo = bd.trasteos.find((t) => t.id === parametros.trasteoId)
  if (!trasteo?.deposito) throw new ErrorDeNegocio('Este trasteo no tiene depósito.')
  if (!atiendePorteria(bd, parametros.personaId, trasteo.copropiedadId)) {
    throw new ErrorDeNegocio('El depósito lo recibe la administración o portería.')
  }
  if (trasteo.estado === 'rechazado' || trasteo.estado === 'cancelado') throw new ErrorDeNegocio('Ese trasteo no sigue en pie.')
  if (trasteo.deposito.recibido) throw new ErrorDeNegocio('Ese depósito ya se recibió.')
  trasteo.deposito.recibido = { por: parametros.personaId, en: ahoraISO() }
  return persistir(bd, trasteo)
}

/**
 * CU-A-37 · RN-462 — Cerrar el depósito después del trasteo: devolverlo completo
 * (administración o portería) o retener una parte o todo por daños (solo la
 * administración, con el valor y el motivo). A quien lo pidió le llega un mensaje.
 */
export async function cerrarDepositoTrasteo(
  bdActual: BaseDatos,
  parametros: { trasteoId: string; personaId: string; resultado: 'devuelto' | 'retenido'; valorRetenido?: number; motivo?: string },
): Promise<Resultado<Trasteo>> {
  await esperar()
  const bd = clonar(bdActual)
  const trasteo = bd.trasteos.find((t) => t.id === parametros.trasteoId)
  if (!trasteo) throw new ErrorDeNegocio('Ese trasteo no existe.')
  if (parametros.resultado === 'retenido') {
    exigirAdministracion(bd, parametros.personaId, trasteo.copropiedadId, 'Retener un depósito')
  } else if (!atiendePorteria(bd, parametros.personaId, trasteo.copropiedadId)) {
    throw new ErrorDeNegocio('El depósito lo devuelve la administración o portería.')
  }
  const motivo = motivoCierreDepositoInvalido(trasteo, parametros)
  if (motivo) throw new ErrorDeNegocio(motivo)
  const deposito = trasteo.deposito!
  deposito.cierre = {
    resultado: parametros.resultado,
    valorRetenido: parametros.resultado === 'retenido' ? parametros.valorRetenido : undefined,
    motivo: parametros.motivo?.trim() || undefined,
    por: parametros.personaId,
    en: ahoraISO(),
  }
  const unidad = bd.unidades.find((u) => u.id === trasteo.unidadId)
  const devuelto = deposito.valor - (deposito.cierre.valorRetenido ?? 0)
  avisarAPersona(bd, {
    copropiedadId: trasteo.copropiedadId,
    personaId: trasteo.personaId,
    motivo: 'permiso_decidido',
    texto:
      parametros.resultado === 'devuelto'
        ? `Idiky: te devolvimos el depósito del trasteo de ${unidad ? etiquetaUnidad(unidad) : 'tu unidad'} (${formatearDinero(deposito.valor)}). ¡Gracias por cuidar el edificio!`
        : `Idiky: del depósito del trasteo se retuvieron ${formatearDinero(deposito.cierre.valorRetenido ?? 0)} por ${deposito.cierre.motivo}. ` +
          `${devuelto > 0 ? `Te devolvemos ${formatearDinero(devuelto)}. ` : ''}Si tienes dudas, escríbenos por la app.`,
  })
  return persistir(bd, trasteo)
}

/**
 * CU-R-46 · RN-463 — El certificado de pagos de un año, para la declaración de
 * renta o para quien lo pida. Lo emite el propietario (o el arrendatario) desde
 * su app, o la administración. Queda numerado y con código de verificación, y
 * lo que certifica se congela al emitirlo.
 */
export async function emitirCertificadoPagos(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    unidadId: string
    anio: number
    personaId: string
    /** RN-478 — Lo prepara el Auxiliar Administrativo: queda por aprobar, sin número. */
    porAprobar?: boolean
  },
): Promise<Resultado<Documento>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!puedeManejarUnidad(bd, parametros.unidadId, parametros.personaId) && !esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('El certificado lo pide el propietario, el arrendatario o la administración.')
  }
  const pagos = pagosDelAnio(bd.pagos, parametros.unidadId, parametros.anio)
  const hoy = hoyISO()
  const motivo = motivoCertificadoPagosInvalido(parametros.anio, pagos, hoy)
  if (motivo) throw new ErrorDeNegocio(motivo)
  const filas = pagos.map((p) => ({
    fecha: fechaLocalDe(p.fecha),
    recibo: p.recibo ?? '',
    valor: p.valor,
    descuento: p.imputaciones.reduce((s, l) => s + (l.descuento ?? 0), 0),
    medio: p.medio,
    conceptos: [
      ...new Set(
        p.imputaciones.map((l) => {
          const cuota = bd.cuotas.find((c) => c.id === l.cuotaId)
          return cuota ? `${cuota.concepto} ${formatearPeriodo(cuota.periodo)}` : 'Cuota'
        }),
      ),
    ].join(', '),
  }))
  const consecutivo = bd.consecutivos.certificadoPagos ?? 1
  const documento: Documento = {
    id: nuevoId('doc'),
    tipo: 'certificado_pagos',
    numero: `CP-${hoy.slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`,
    codigoVerificacion: nuevoCodigoVerificacion(),
    copropiedadId: parametros.copropiedadId,
    unidadId: parametros.unidadId,
    emitidoEn: hoy,
    certificadoPagos: {
      anio: parametros.anio,
      pagos: filas,
      total: filas.reduce((s, f) => s + f.valor, 0),
      descuentos: filas.reduce((s, f) => s + f.descuento, 0),
      solicitadoPor: parametros.personaId,
    },
    emitidoPor: parametros.personaId,
    estado: 'vigente',
  }
  if (parametros.porAprobar) {
    documento.numero = 'Por aprobar'
    documento.estado = 'por_aprobar'
    documento.preparacion = { por: parametros.personaId, en: ahoraISO() }
    bd.documentos.push(documento)
    return persistir(bd, documento)
  }
  bd.documentos.push(documento)
  bd.consecutivos.certificadoPagos = consecutivo + 1
  return persistir(bd, documento)
}

/**
 * CU-R-47 · RN-464 — Quien radicó la PQRS (o quien maneja la unidad) califica la
 * atención cuando quedó resuelta. Una vez; no se cambia.
 */
export async function calificarAtencion(
  bdActual: BaseDatos,
  parametros: { pqrsId: string; personaId: string; puntaje: number; comentario?: string },
): Promise<Resultado<Pqrs>> {
  await esperar()
  const bd = clonar(bdActual)
  const pqrs = bd.pqrs.find((p) => p.id === parametros.pqrsId)
  if (!pqrs) throw new ErrorDeNegocio('Esa solicitud no existe.')
  if (pqrs.personaId !== parametros.personaId && !puedeManejarUnidad(bd, pqrs.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('La califica quien la radicó.')
  }
  const motivo = motivoCalificacionInvalida(pqrs, parametros.puntaje, parametros.comentario)
  if (motivo) throw new ErrorDeNegocio(motivo)
  pqrs.calificacion = {
    puntaje: parametros.puntaje,
    comentario: parametros.comentario?.trim() || undefined,
    personaId: parametros.personaId,
    fecha: ahoraISO(),
  }
  return persistir(bd, pqrs)
}

/** CU-R-48 · RN-465 — La persona elige por dónde le avisamos y qué temas quiere. */
export async function configurarAvisos(
  bdActual: BaseDatos,
  parametros: {
    personaId: string
    canal: CanalAviso
    temas: Partial<Record<TemaAviso, boolean>>
    /** RN-502 — Su apoderado, que recibe también los avisos. */
    apoderado?: { nombre: string; celular?: string; correo?: string }
  },
): Promise<Resultado<Persona>> {
  await esperar()
  const bd = clonar(bdActual)
  const persona = bd.personas.find((p) => p.id === parametros.personaId)
  if (!persona) throw new ErrorDeNegocio('Esa persona no existe.')
  if (parametros.canal === 'correo' && !persona.email?.trim()) {
    throw new ErrorDeNegocio('No tenemos tu correo. Pídele a la administración que lo registre, o elige otro canal.')
  }
  if ((parametros.canal === 'whatsapp' || parametros.canal === 'sms') && !persona.telefono?.trim()) {
    throw new ErrorDeNegocio('No tenemos tu celular. Pídele a la administración que lo registre, o elige otro canal.')
  }
  const apoderado = parametros.apoderado
  if (apoderado) {
    if (apoderado.nombre.trim().length < 3) throw new ErrorDeNegocio('Escribe el nombre de tu apoderado.')
    if (!apoderado.celular?.trim() && !apoderado.correo?.trim()) {
      throw new ErrorDeNegocio('Escribe el celular o el correo de tu apoderado: por ahí le llegan los avisos.')
    }
  }
  persona.preferenciasAvisos = {
    canal: parametros.canal,
    temas: { ...parametros.temas },
    ...(apoderado
      ? { apoderado: { nombre: apoderado.nombre.trim(), ...(apoderado.celular?.trim() ? { celular: apoderado.celular.trim() } : {}), ...(apoderado.correo?.trim() ? { correo: apoderado.correo.trim() } : {}) } }
      : {}),
    cambiadoEn: ahoraISO(),
  }
  return persistir(bd, persona)
}

// ---------------------------------------------------------------------------
// Objetos perdidos — Mary, 2026-11-20 · CU-R-49 · RN-466
// ---------------------------------------------------------------------------

/** CU-R-49 · RN-466 — Portería (o la administración) registra un objeto encontrado. */
export async function registrarObjetoEncontrado(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; descripcion: string; lugar: string; foto?: string },
): Promise<Resultado<ObjetoEncontrado>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!atiendePorteria(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('Los objetos encontrados los registra portería o la administración.')
  }
  const motivo = motivoObjetoInvalido(parametros)
  if (motivo) throw new ErrorDeNegocio(motivo)
  const ahora = ahoraISO()
  const objeto: ObjetoEncontrado = {
    id: nuevoId('obj'),
    copropiedadId: parametros.copropiedadId,
    descripcion: parametros.descripcion.trim(),
    lugar: parametros.lugar.trim(),
    foto: parametros.foto ? { imagen: parametros.foto, adjuntadoEn: ahora } : undefined,
    encontradoEn: ahora,
    registradoPor: parametros.personaId,
    reclamos: [],
  }
  bd.objetosEncontrados.unshift(objeto)
  return persistir(bd, objeto)
}

/**
 * CU-R-49 · RN-466 — Quien vive en el edificio dice «es mío» con las señas
 * (cómo es, qué tiene adentro). Una vez por persona. Portería lo comprueba al
 * entregarlo.
 */
export async function reclamarObjeto(
  bdActual: BaseDatos,
  parametros: { objetoId: string; personaId: string; unidadId: string; senas: string },
): Promise<Resultado<ObjetoEncontrado>> {
  await esperar()
  const bd = clonar(bdActual)
  const objeto = bd.objetosEncontrados.find((o) => o.id === parametros.objetoId)
  if (!objeto) throw new ErrorDeNegocio('Ese objeto no existe.')
  if (!esDeLaUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('Lo reclama quien vive o es dueño en el edificio.')
  }
  if (!objetoPendiente(objeto)) throw new ErrorDeNegocio('Ese objeto ya se entregó o se dio de baja.')
  if (objeto.reclamos.some((r) => r.personaId === parametros.personaId)) throw new ErrorDeNegocio('Ya dijiste que es tuyo. Pasa por portería.')
  if (parametros.senas.trim().length < 10) throw new ErrorDeNegocio('Cuéntanos alguna seña para que portería sepa que es tuyo.')
  objeto.reclamos.push({ personaId: parametros.personaId, unidadId: parametros.unidadId, senas: parametros.senas.trim(), fecha: ahoraISO() })
  return persistir(bd, objeto)
}

/** CU-R-49 · RN-466 — Portería entrega el objeto a quien lo reclamó (o a quien lo pida en persona). */
export async function entregarObjeto(
  bdActual: BaseDatos,
  parametros: {
    objetoId: string
    personaId: string
    /** Alguien del edificio: quien lo reclamó en la app o lo pide en la portería. */
    entregadoA?: string
    /** RN-487 — Alguien de afuera que lo reclama en persona: nombre y documento. */
    otraPersona?: { nombre: string; documento: string }
  },
): Promise<Resultado<ObjetoEncontrado>> {
  await esperar()
  const bd = clonar(bdActual)
  const objeto = bd.objetosEncontrados.find((o) => o.id === parametros.objetoId)
  if (!objeto) throw new ErrorDeNegocio('Ese objeto no existe.')
  if (!atiendePorteria(bd, parametros.personaId, objeto.copropiedadId)) throw new ErrorDeNegocio('Lo entrega portería o la administración.')
  if (!objetoPendiente(objeto)) throw new ErrorDeNegocio('Ese objeto ya se cerró.')
  const ahora = ahoraISO()
  if (parametros.otraPersona) {
    const nombre = parametros.otraPersona.nombre.trim()
    const documento = parametros.otraPersona.documento.trim()
    if (nombre.length < 3 || documento.length < 4) throw new ErrorDeNegocio('Escribe el nombre y el documento de quien se lo lleva.')
    objeto.entrega = { nombre, documento, por: parametros.personaId, en: ahora }
    return persistir(bd, objeto)
  }
  if (!parametros.entregadoA || !bd.personas.some((p) => p.id === parametros.entregadoA)) throw new ErrorDeNegocio('Elige a quién se entrega.')
  objeto.entrega = { personaId: parametros.entregadoA, por: parametros.personaId, en: ahora }
  return persistir(bd, objeto)
}

/** CU-R-49 · RN-466 — Pasado el plazo y sin reclamos, se da de baja con motivo. */
export async function darDeBajaObjeto(
  bdActual: BaseDatos,
  parametros: { objetoId: string; personaId: string; motivo: string },
): Promise<Resultado<ObjetoEncontrado>> {
  await esperar()
  const bd = clonar(bdActual)
  const objeto = bd.objetosEncontrados.find((o) => o.id === parametros.objetoId)
  if (!objeto) throw new ErrorDeNegocio('Ese objeto no existe.')
  if (!atiendePorteria(bd, parametros.personaId, objeto.copropiedadId)) throw new ErrorDeNegocio('Lo da de baja portería o la administración.')
  const motivo = motivoBajaObjetoInvalida(objeto, parametros.motivo, hoyISO())
  if (motivo) throw new ErrorDeNegocio(motivo)
  objeto.baja = { motivo: parametros.motivo.trim(), por: parametros.personaId, en: ahoraISO() }
  return persistir(bd, objeto)
}

// ---------------------------------------------------------------------------
// Acuerdos de pago — Mary, 2026-11-20 · CU-A-39 · RN-468
// ---------------------------------------------------------------------------

/** CU-A-39 · RN-468 — En la parametrización: si el edificio permite acuerdos y hasta cuántas cuotas. */
export async function configurarAcuerdosPago(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; activo: boolean; cuotasMaximas: number },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Parametrizar los acuerdos de pago')
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  if (parametros.activo) {
    const motivo = motivoConfigAcuerdosInvalida(parametros.cuotasMaximas)
    if (motivo) throw new ErrorDeNegocio(motivo)
  }
  copropiedad.acuerdosPago = {
    activo: parametros.activo,
    cuotasMaximas: parametros.cuotasMaximas,
    cambiadoPor: parametros.personaId,
    cambiadoEn: ahoraISO(),
  }
  return persistir(bd, copropiedad)
}

/** CU-A-39 · RN-468 — El propietario o el arrendatario propone ponerse al día en cuotas. */
export async function proponerAcuerdoPago(
  bdActual: BaseDatos,
  parametros: { unidadId: string; personaId: string; cuotas: number; primera: FechaISO; nota?: string },
): Promise<Resultado<AcuerdoPago>> {
  await esperar()
  const bd = clonar(bdActual)
  const copropiedadId = copropiedadDeUnidad(bd, parametros.unidadId)
  if (!puedeManejarUnidad(bd, parametros.unidadId, parametros.personaId)) {
    throw new ErrorDeNegocio('El acuerdo lo propone el propietario o el arrendatario.')
  }
  const config = bd.copropiedades.find((c) => c.id === copropiedadId)?.acuerdosPago
  const deuda = calcularSaldoVencido(cuotasDe(bd, parametros.unidadId))
  const hayOtro = bd.acuerdosPago.some((a) => a.unidadId === parametros.unidadId && acuerdoEnCurso(a))
  const motivo = motivoAcuerdoInvalido({ cuotas: parametros.cuotas, primera: parametros.primera, deuda }, config, hayOtro, hoyISO())
  if (motivo) throw new ErrorDeNegocio(motivo)
  const acuerdo: AcuerdoPago = {
    id: nuevoId('acu'),
    copropiedadId,
    unidadId: parametros.unidadId,
    personaId: parametros.personaId,
    deudaAcordada: deuda,
    cuotas: calendarioAcuerdo(deuda, parametros.cuotas, parametros.primera),
    nota: parametros.nota?.trim() || undefined,
    estado: 'propuesto',
    creadoEn: ahoraISO(),
  }
  bd.acuerdosPago.push(acuerdo)
  return persistir(bd, acuerdo)
}

/** CU-A-39 · RN-468 — La administración aprueba o no; si no, explica por qué con amabilidad. */
export async function decidirAcuerdoPago(
  bdActual: BaseDatos,
  parametros: { acuerdoId: string; personaId: string; aprobar: boolean; motivo?: string },
): Promise<Resultado<AcuerdoPago>> {
  await esperar()
  const bd = clonar(bdActual)
  const acuerdo = bd.acuerdosPago.find((a) => a.id === parametros.acuerdoId)
  if (!acuerdo) throw new ErrorDeNegocio('Ese acuerdo no existe.')
  exigirAdministracion(bd, parametros.personaId, acuerdo.copropiedadId, 'Aprobar acuerdos de pago')
  if (acuerdo.estado !== 'propuesto') throw new ErrorDeNegocio('Ese acuerdo ya fue decidido.')
  if (!parametros.aprobar && (parametros.motivo ?? '').trim().length < 10) {
    throw new ErrorDeNegocio('Explica con amabilidad por qué no se aprueba y qué se podría proponer.')
  }
  acuerdo.estado = parametros.aprobar ? 'aprobado' : 'rechazado'
  acuerdo.decision = { por: parametros.personaId, en: ahoraISO(), motivo: parametros.motivo?.trim() || undefined }
  const unidad = bd.unidades.find((u) => u.id === acuerdo.unidadId)
  avisarAPersona(bd, {
    copropiedadId: acuerdo.copropiedadId,
    personaId: acuerdo.personaId,
    motivo: 'acuerdo_pago',
    texto: parametros.aprobar
      ? `Idiky: la administración aprobó tu acuerdo de pago para ${unidad ? etiquetaUnidad(unidad) : 'tu unidad'}: ${acuerdo.cuotas.length} cuotas de ${formatearDinero(acuerdo.cuotas[0].valor)}, la primera el ${fechaCorta(acuerdo.cuotas[0].fecha)}. ¡Gracias por ponerte al día!`
      : `Idiky: la administración no pudo aprobar tu acuerdo de pago: ${acuerdo.decision.motivo}. Puedes proponer otro en la app.`,
  })
  return persistir(bd, acuerdo)
}

/** CU-A-39 — Quien lo propuso (mientras está propuesto) o la administración lo cancela. Queda guardado. */
export async function cancelarAcuerdoPago(
  bdActual: BaseDatos,
  parametros: { acuerdoId: string; personaId: string },
): Promise<Resultado<AcuerdoPago>> {
  await esperar()
  const bd = clonar(bdActual)
  const acuerdo = bd.acuerdosPago.find((a) => a.id === parametros.acuerdoId)
  if (!acuerdo) throw new ErrorDeNegocio('Ese acuerdo no existe.')
  const admin = esAdministracion(bd, parametros.personaId, acuerdo.copropiedadId)
  if (!admin && !(acuerdo.personaId === parametros.personaId && acuerdo.estado === 'propuesto')) {
    throw new ErrorDeNegocio('Un acuerdo aprobado lo cancela la administración.')
  }
  if (!acuerdoEnCurso(acuerdo)) throw new ErrorDeNegocio('Ese acuerdo ya está cerrado.')
  acuerdo.estado = 'cancelado'
  acuerdo.cancelacion = { por: parametros.personaId, en: ahoraISO() }
  return persistir(bd, acuerdo)
}

/**
 * RN-23 (T-59) — La administración fija el día de vencimiento de la cuota,
 * según el reglamento. Aplica a las cuotas que se generen desde ahora: las ya
 * generadas no cambian.
 */
export async function configurarDiaVencimiento(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; dia: number },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Fijar el día de vencimiento')
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  const motivo = motivoDiaVencimientoInvalido(parametros.dia)
  if (motivo) throw new ErrorDeNegocio(motivo)
  copropiedad.diaVencimiento = parametros.dia
  return persistir(bd, copropiedad)
}

// ---------------------------------------------------------------------------
// Elecciones en la asamblea — RN-472 · CU-A-12, CU-R-21 (Mary, 2026-11-23)
// ---------------------------------------------------------------------------

/**
 * RN-472 — Postularse (el propietario, desde la app) o registrar una postulación
 * (la administración: el revisor fiscal, o quien se postule en la sala).
 */
export async function postularACargo(
  bdActual: BaseDatos,
  parametros: {
    asambleaId: string
    puntoId: string
    /** Quien hace la postulación: el candidato mismo, o la administración. */
    personaId: string
    /** La unidad desde la que se postula, si es el propietario. */
    unidadId?: string
    /** Solo la administración: el nombre de un candidato que no es ella. */
    nombre?: string
    presentacion: string
    integrantes?: string[]
    matricula?: string
  },
): Promise<Resultado<Postulacion>> {
  await esperar()
  const bd = clonar(bdActual)
  bd.postulaciones ??= []
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  const punto = asamblea.ordenDelDia.find((p) => p.id === parametros.puntoId)
  const admin = esAdministracion(bd, parametros.personaId, asamblea.copropiedadId)
  const rol = parametros.unidadId
    ? bd.residencias.find((r) => r.personaId === parametros.personaId && r.unidadId === parametros.unidadId && residenciaVigente(r))?.rol
    : undefined
  const persona = bd.personas.find((p) => p.id === parametros.personaId)
  const nombre = admin ? (parametros.nombre ?? '') : persona ? `${persona.nombres} ${persona.apellidos}` : ''
  const motivo = motivoPostulacionInvalida({
    asamblea,
    punto,
    hayVotacion: !!votacionVigente(bd.votaciones, parametros.puntoId),
    esAdministracion: admin,
    rol,
    yaPostulado: postulacionesVigentes(bd.postulaciones, parametros.puntoId).some((p) => p.personaId === parametros.personaId),
    nombre,
    presentacion: parametros.presentacion,
    matricula: parametros.matricula,
  })
  if (motivo) throw new ErrorDeNegocio(motivo)
  const integrantes = (parametros.integrantes ?? []).map((n) => n.trim()).filter(Boolean)
  const postulacion: Postulacion = {
    id: nuevoId('pos'),
    asambleaId: asamblea.id,
    puntoId: punto!.id,
    cargo: punto!.eleccion!,
    nombre: integrantes.length > 0 ? `Plancha de ${nombre.trim()}` : nombre.trim(),
    ...(admin ? {} : { personaId: parametros.personaId, unidadId: parametros.unidadId }),
    presentacion: parametros.presentacion.trim(),
    ...(integrantes.length > 0 ? { integrantes: [nombre.trim(), ...integrantes] } : {}),
    ...(parametros.matricula?.trim() ? { matricula: parametros.matricula.trim() } : {}),
    postuladaPor: parametros.personaId,
    postuladaEn: ahoraISO(),
  }
  bd.postulaciones.push(postulacion)
  return persistir(bd, postulacion)
}

/** RN-472 — Retirar una postulación: el candidato o la administración, antes de preparar la votación. No se borra. */
export async function retirarPostulacion(
  bdActual: BaseDatos,
  parametros: { postulacionId: string; personaId: string },
): Promise<Resultado<Postulacion>> {
  await esperar()
  const bd = clonar(bdActual)
  const postulacion = (bd.postulaciones ?? []).find((p) => p.id === parametros.postulacionId)
  if (!postulacion || postulacion.retiro) throw new ErrorDeNegocio('Esa postulación ya no está vigente.')
  const asamblea = bd.asambleas.find((a) => a.id === postulacion.asambleaId)!
  const admin = esAdministracion(bd, parametros.personaId, asamblea.copropiedadId)
  if (!admin && postulacion.postuladaPor !== parametros.personaId) {
    throw new ErrorDeNegocio('Una postulación la retira quien la hizo o la administración.')
  }
  if (votacionVigente(bd.votaciones, postulacion.puntoId)) {
    throw new ErrorDeNegocio('La votación ya está preparada: la postulación ya está en la tarjeta.')
  }
  postulacion.retiro = { por: parametros.personaId, en: ahoraISO() }
  return persistir(bd, postulacion)
}

// ---------------------------------------------------------------------------
// Antes de la asamblea — RN-473 · CU-A-12, CU-R-20 (Mary, 2026-11-23)
// ---------------------------------------------------------------------------

/** RN-473 — El propietario pregunta antes de la asamblea, en general o sobre un punto. */
export async function preguntarAntesDeAsamblea(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; personaId: string; unidadId: string; texto: string; puntoId?: string },
): Promise<Resultado<PreguntaAsamblea>> {
  await esperar()
  const bd = clonar(bdActual)
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  const rol = bd.residencias.find(
    (r) => r.personaId === parametros.personaId && r.unidadId === parametros.unidadId && residenciaVigente(r),
  )?.rol
  const motivo = motivoPreguntaAsambleaInvalida(asamblea, rol, parametros.texto)
  if (motivo) throw new ErrorDeNegocio(motivo)
  if (parametros.puntoId && !asamblea.ordenDelDia.some((p) => p.id === parametros.puntoId)) {
    throw new ErrorDeNegocio('Ese punto no está en el orden del día.')
  }
  const pregunta: PreguntaAsamblea = {
    id: nuevoId('pra'),
    personaId: parametros.personaId,
    unidadId: parametros.unidadId,
    texto: parametros.texto.trim(),
    fecha: ahoraISO(),
    ...(parametros.puntoId ? { puntoId: parametros.puntoId } : {}),
  }
  asamblea.preguntas = [...(asamblea.preguntas ?? []), pregunta]
  return persistir(bd, pregunta)
}

/** RN-473 — La administración responde; la ven todos y a quien preguntó le llega el aviso. */
export async function responderPreguntaAsamblea(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; preguntaId: string; personaId: string; texto: string },
): Promise<Resultado<PreguntaAsamblea>> {
  await esperar()
  const bd = clonar(bdActual)
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  const pregunta = asamblea?.preguntas?.find((p) => p.id === parametros.preguntaId)
  if (!asamblea || !pregunta) throw new ErrorDeNegocio('Esa pregunta no existe.')
  exigirAdministracion(bd, parametros.personaId, asamblea.copropiedadId, 'Responder las preguntas de la asamblea')
  if (pregunta.respuesta) throw new ErrorDeNegocio('Esa pregunta ya tiene respuesta.')
  const motivo = motivoPreguntaInvalida(parametros.texto, 'respuesta')
  if (motivo) throw new ErrorDeNegocio(motivo)
  const ahora = ahoraISO()
  pregunta.respuesta = { texto: parametros.texto.trim(), respondidoPor: parametros.personaId, fecha: ahora }
  const copropiedad = bd.copropiedades.find((c) => c.id === asamblea.copropiedadId)
  avisarAPersona(bd, {
    copropiedadId: asamblea.copropiedadId,
    personaId: pregunta.personaId,
    texto: textoRespuestaAsamblea(asamblea, copropiedad?.nombre ?? 'La copropiedad'),
    motivo: 'respuesta_asamblea',
    ahora,
  })
  return persistir(bd, pregunta)
}

// ---------------------------------------------------------------------------
// Entrada con QR a la asamblea presencial — RN-474 (Mary, 2026-11-23)
// ---------------------------------------------------------------------------

/**
 * RN-474 — La administración lee el QR en la entrada y la llegada queda
 * registrada como presencial. Vale si quien llega es **propietario de la
 * unidad** o su **apoderado con poder vigente** (RN-30); si no, no entra a
 * contar y se le dice por qué.
 */
export async function registrarLlegadaConCodigo(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; codigo: string; personaId: string },
): Promise<Resultado<Asistencia>> {
  const bd0 = clonar(bdActual)
  const asamblea = bd0.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  exigirAdministracion(bd0, parametros.personaId, asamblea.copropiedadId, 'Registrar la llegada')
  const leido = leerCodigoAsistencia(parametros.codigo)
  if (!leido) throw new ErrorDeNegocio('Ese código no es de entrada a una asamblea.')
  if (leido.asambleaId !== asamblea.id) throw new ErrorDeNegocio('Ese código es de otra asamblea.')
  const propietario = bd0.residencias.some(
    (r) => r.personaId === leido.personaId && r.unidadId === leido.unidadId && r.rol === 'propietario' && residenciaVigente(r),
  )
  const poder = propietario
    ? undefined
    : bd0.poderes.find(
        (p) => p.asambleaId === asamblea.id && p.unidadId === leido.unidadId && p.apoderadoId === leido.personaId && poderVigente(p),
      )
  if (!propietario && !poder) {
    throw new ErrorDeNegocio('Quien llega no es propietario de la unidad ni tiene un poder vigente para ella.')
  }
  return marcarAsistencia(bdActual, {
    asambleaId: asamblea.id,
    unidadId: leido.unidadId,
    personaId: leido.personaId,
    forma: 'presencial',
    ...(poder ? { poderId: poder.id } : {}),
  })
}

// ---------------------------------------------------------------------------
// Recordatorios de la asamblea — RN-476 (Mary, 2026-11-26)
// ---------------------------------------------------------------------------

/**
 * RN-476 — Le manda el recordatorio a cada propietario del edificio, **una vez
 * por persona** aunque tenga varias unidades. Si alguna de sus unidades no tiene
 * poder en curso, le recuerda que puede darlo. Devuelve a cuántas personas salió.
 */
function recordarAsamblea(bd: BaseDatos, asamblea: Asamblea, dias: number | 'manual', momento: string): number {
  const copropiedad = bd.copropiedades.find((c) => c.id === asamblea.copropiedadId)
  const unidades = bd.unidades.filter((u) => u.copropiedadId === asamblea.copropiedadId)
  const porPersona = new Map<string, { persona: Persona; sinPoder: boolean }>()
  for (const unidad of unidades) {
    const sinPoder = !poderEnCursoDeUnidad(bd.poderes, asamblea.id, unidad.id)
    for (const persona of propietariosVigentes(bd, unidad.id)) {
      const previo = porPersona.get(persona.id)
      porPersona.set(persona.id, { persona, sinPoder: (previo?.sinPoder ?? false) || sinPoder })
    }
  }
  // Se cuentan los mensajes que salieron: a quien apagó el tema no se le manda (RN-465).
  const antes = bd.mensajes.length
  for (const { persona, sinPoder } of porPersona.values()) {
    avisarAPersona(bd, {
      copropiedadId: asamblea.copropiedadId,
      personaId: persona.id,
      texto: textoRecordatorioAsamblea({
        copropiedad: copropiedad?.nombre ?? 'La copropiedad',
        nombre: persona.nombres.split(' ')[0],
        asamblea,
        dias,
        dioPoder: !sinPoder,
      }),
      motivo: 'recordatorio_asamblea',
      ahora: momento,
    })
  }
  return bd.mensajes.length - antes
}

/** RN-476 — El proceso del sistema: el recordatorio que toque hoy, en cada asamblea convocada. */
function enviarRecordatoriosDeAsamblea(bd: BaseDatos, momento: string = ahoraISO()): boolean {
  let cambio = false
  const hoy = fechaLocalDe(momento)
  for (const asamblea of bd.asambleas) {
    const copropiedad = bd.copropiedades.find((c) => c.id === asamblea.copropiedadId)
    const toca = recordatorioAsambleaQueToca(asamblea, recordatoriosAsambleaDe(copropiedad), hoy)
    if (!toca) continue
    const personas = recordarAsamblea(bd, asamblea, toca.dias, momento)
    asamblea.recordatorios = [
      ...(asamblea.recordatorios ?? []),
      // El que salió lleva a cuántos; los que se saltaron, cero: así no se repiten.
      ...toca.marcar.map((d) => ({ dias: d, enviadoEn: momento, personas: d === toca.dias ? personas : 0 })),
    ]
    cambio = true
  }
  return cambio
}

/** RN-476 — La administración manda un recordatorio a mano (por ejemplo, si teme que no haya quórum). */
export async function enviarRecordatorioAsamblea(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; personaId: string },
): Promise<Resultado<number>> {
  await esperar()
  const bd = clonar(bdActual)
  const asamblea = bd.asambleas.find((a) => a.id === parametros.asambleaId)
  if (!asamblea) throw new ErrorDeNegocio('Esa asamblea no existe.')
  exigirAdministracion(bd, parametros.personaId, asamblea.copropiedadId, 'Enviar recordatorios')
  if (asamblea.estado !== 'convocada') throw new ErrorDeNegocio('Los recordatorios son para una asamblea convocada que todavía no empieza.')
  const momento = ahoraISO()
  const personas = recordarAsamblea(bd, asamblea, 'manual', momento)
  asamblea.recordatorios = [...(asamblea.recordatorios ?? []), { dias: 'manual', enviadoEn: momento, personas }]
  return persistir(bd, personas)
}

/** RN-476 — Si el edificio manda recordatorios de asamblea, y cuántos días antes. */
export async function configurarRecordatoriosAsamblea(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; activo: boolean; dias: number[] },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Parametrizar los recordatorios de asamblea')
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  const motivo = motivoRecordatoriosAsambleaInvalidos(parametros.activo, parametros.dias)
  if (motivo) throw new ErrorDeNegocio(motivo)
  copropiedad.recordatoriosAsamblea = {
    activo: parametros.activo,
    dias: [...new Set(parametros.dias)].sort((a, b) => b - a),
    cambiadoPor: parametros.personaId,
    cambiadoEn: ahoraISO(),
  }
  return persistir(bd, copropiedad)
}

// ---------------------------------------------------------------------------
// Los elegidos y los cargos del edificio — RN-477 (Mary, 2026-11-26)
// ---------------------------------------------------------------------------

/**
 * RN-477 — Al cerrar la votación de una elección: quienes salieron elegidos
 * ocupan el cargo desde el día de la asamblea; los que lo tenían terminan
 * («lo reemplazó la elección»), y a los elegidos del edificio les llega el aviso.
 */
function registrarElegidos(bd: BaseDatos, votacion: Votacion): void {
  const asamblea = bd.asambleas.find((a) => a.id === votacion.asambleaId)
  const punto = asamblea?.ordenDelDia.find((p) => p.id === votacion.puntoId)
  if (!asamblea || !punto?.eleccion) return
  const copropiedad = bd.copropiedades.find((c) => c.id === asamblea.copropiedadId)
  const { elegidos } = elegidosDeEleccion({
    conteo: contarVotacion(votacion, bd.votos),
    base: baseDeVoto(copropiedad, votacion),
    puestos: puestosDe(punto),
    postulaciones: postulacionesVigentes(bd.postulaciones, punto.id),
  })
  if (elegidos.length === 0) return
  bd.cargosElegidos ??= []
  const ahora = ahoraISO()
  for (const anterior of bd.cargosElegidos) {
    if (anterior.copropiedadId === asamblea.copropiedadId && anterior.cargo === punto.eleccion && !anterior.fin) {
      anterior.fin = { en: ahora, motivo: `Lo reemplazó la elección de la ${asamblea.titulo.toLowerCase()}` }
    }
  }
  const desde = fechaLocalDe(asamblea.fechaHora)
  for (const elegido of elegidos) {
    const cargo: CargoElegido = {
      id: nuevoId('car'),
      copropiedadId: asamblea.copropiedadId,
      cargo: punto.eleccion,
      nombre: elegido.nombre,
      ...(elegido.personaId ? { personaId: elegido.personaId, unidadId: elegido.unidadId } : {}),
      ...(elegido.matricula ? { matricula: elegido.matricula } : {}),
      origen: 'eleccion',
      asambleaId: asamblea.id,
      puntoId: punto.id,
      votacionId: votacion.id,
      desde,
    }
    bd.cargosElegidos.push(cargo)
    if (elegido.personaId) {
      const persona = bd.personas.find((p) => p.id === elegido.personaId)
      avisarAPersona(bd, {
        copropiedadId: asamblea.copropiedadId,
        personaId: elegido.personaId,
        texto: textoEleccionCargo({
          copropiedad: copropiedad?.nombre ?? 'La copropiedad',
          nombre: persona?.nombres.split(' ')[0] ?? elegido.nombre,
          cargo: punto.eleccion,
        }),
        motivo: 'eleccion_cargo',
        ahora,
      })
    }
  }
}

/**
 * RN-477 — El elegido acepta o no el cargo. Lo hace él desde la app; si es de
 * afuera (el revisor fiscal) o lo dijo en la sala, lo registra la administración.
 */
export async function responderCargo(
  bdActual: BaseDatos,
  parametros: { cargoId: string; personaId: string; acepta: boolean },
): Promise<Resultado<CargoElegido>> {
  await esperar()
  const bd = clonar(bdActual)
  const cargo = (bd.cargosElegidos ?? []).find((c) => c.id === parametros.cargoId)
  if (!cargo || cargo.fin) throw new ErrorDeNegocio('Ese cargo ya no está vigente.')
  if (cargo.aceptacion || cargo.declinacion) throw new ErrorDeNegocio('Ese cargo ya tiene respuesta.')
  const admin = esAdministracion(bd, parametros.personaId, cargo.copropiedadId)
  if (!admin && cargo.personaId !== parametros.personaId) {
    throw new ErrorDeNegocio('El cargo lo acepta la persona elegida, o la administración por ella.')
  }
  const respuesta = { por: parametros.personaId, en: ahoraISO() }
  if (parametros.acepta) cargo.aceptacion = respuesta
  else cargo.declinacion = respuesta
  return persistir(bd, cargo)
}

/**
 * RN-477 — La administración carga a mano a quien ya está en un cargo (Mary, 2026-11-27): al empezar
 * el contrato con la copropiedad, los del consejo, el comité y el revisor fiscal que ya venían. Quedan
 * aceptados (ya están ejerciendo) y la próxima elección de ese cargo los reemplaza como a los demás.
 */
export async function cargarCargoManual(
  bdActual: BaseDatos,
  parametros: {
    copropiedadId: string
    personaId: string
    cargo: CargoEleccion
    /** La persona de una unidad (consejo y comité). */
    miembroId?: string
    unidadId?: string
    /** El revisor fiscal, que no vive en el edificio. */
    nombre?: string
    matricula?: string
    desde: string
  },
): Promise<Resultado<CargoElegido>> {
  await esperar()
  const bd = clonar(bdActual)
  if (!esAdministracion(bd, parametros.personaId, parametros.copropiedadId)) {
    throw new ErrorDeNegocio('Los cargos los carga la administración.')
  }
  const miembro = parametros.miembroId ? bd.personas.find((p) => p.id === parametros.miembroId) : undefined
  const nombre = miembro ? `${miembro.nombres} ${miembro.apellidos}` : (parametros.nombre ?? '').trim()
  const rol =
    miembro && parametros.unidadId
      ? bd.residencias.find((r) => r.personaId === miembro.id && r.unidadId === parametros.unidadId && residenciaVigente(r))?.rol
      : undefined
  bd.cargosElegidos ??= []
  const yaEnElCargo = cargosVigentesDe(bd.cargosElegidos, parametros.copropiedadId).some(
    (c) => c.cargo === parametros.cargo && (miembro ? c.personaId === miembro.id : c.nombre.toLowerCase() === nombre.toLowerCase()),
  )
  const motivo = motivoCargoManualInvalido({
    cargo: parametros.cargo,
    nombre,
    rol,
    matricula: parametros.matricula,
    desde: parametros.desde,
    hoy: hoyISO(),
    yaEnElCargo,
  })
  if (motivo) throw new ErrorDeNegocio(motivo)
  const ahora = ahoraISO()
  const cargo: CargoElegido = {
    id: nuevoId('car'),
    copropiedadId: parametros.copropiedadId,
    cargo: parametros.cargo,
    nombre,
    ...(miembro ? { personaId: miembro.id, unidadId: parametros.unidadId } : {}),
    ...(parametros.matricula?.trim() ? { matricula: parametros.matricula.trim() } : {}),
    origen: 'manual',
    cargadoPor: parametros.personaId,
    desde: parametros.desde,
    aceptacion: { por: parametros.personaId, en: ahora },
  }
  bd.cargosElegidos.push(cargo)
  return persistir(bd, cargo)
}

// ---------------------------------------------------------------------------
// Lo que prepara el auxiliar y aprueba el administrador — RN-478 (Mary, 2026-11-26)
// ---------------------------------------------------------------------------

/** RN-478 — El Administrador Copropiedad o el Delegado: los que aprueban. */
function esAdministracionPlenaEn(bd: BaseDatos, personaId: string, copropiedadId: string): boolean {
  return bd.perfilesDemo.some(
    (p) => p.rol === 'admin' && p.personaId === personaId && p.copropiedadId === copropiedadId && (!p.cargo || p.cargo === 'administrador' || p.cargo === 'delegado'),
  )
}

/**
 * RN-478 — El administrador aprueba el paz y salvo que preparó el auxiliar: recibe su número y el
 * propietario ya lo ve. Si mientras tanto la unidad quedó debiendo, no se aprueba (RN-26).
 */
export async function aprobarDocumento(
  bdActual: BaseDatos,
  parametros: { documentoId: string; personaId: string },
): Promise<Resultado<Documento>> {
  await esperar()
  const bd = clonar(bdActual)
  const documento = bd.documentos.find((d) => d.id === parametros.documentoId)
  if (!documento || documento.estado !== 'por_aprobar') throw new ErrorDeNegocio('Ese documento no está esperando aprobación.')
  if (!esAdministracionPlenaEn(bd, parametros.personaId, documento.copropiedadId)) {
    throw new ErrorDeNegocio('Lo aprueba el administrador o el delegado.')
  }
  if (documento.tipo === 'paz_y_salvo') {
    const saldo = calcularSaldo(bd.cuotas.filter((c) => c.unidadId === documento.unidadId))
    if (saldo > 0) throw new ErrorDeNegocio('La unidad quedó con saldo pendiente: no se puede aprobar el paz y salvo.')
    const consecutivo = bd.consecutivos.pazYSalvo
    documento.numero = `PS-${hoyISO().slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`
    bd.consecutivos.pazYSalvo = consecutivo + 1
  }
  if (documento.tipo === 'certificado_pagos') {
    const consecutivo = bd.consecutivos.certificadoPagos ?? 1
    documento.numero = `CP-${hoyISO().slice(0, 4)}-${String(consecutivo).padStart(4, '0')}`
    bd.consecutivos.certificadoPagos = consecutivo + 1
  }
  documento.estado = 'vigente'
  documento.emitidoEn = hoyISO()
  documento.preparacion = { ...documento.preparacion!, aprobadoPor: parametros.personaId, aprobadoEn: ahoraISO() }
  return persistir(bd, documento)
}

// ---------------------------------------------------------------------------
// El voto en la sala — RN-479 (Mary, 2026-11-27)
// ---------------------------------------------------------------------------

/**
 * RN-479 — En el salón, quien no tiene celular vota de viva voz o con la mano, y la administración
 * lo registra por él. El voto es de quien asistió por la unidad —el propietario o su apoderado—, con
 * las mismas reglas de siempre (mora, poder, un voto por unidad), y queda marcado «en sala».
 */
export async function registrarVotoEnSala(
  bdActual: BaseDatos,
  parametros: { votacionId: string; unidadId: string; opcionId: string; personaId: string },
): Promise<Resultado<Voto>> {
  const votacion = bdActual.votaciones.find((v) => v.id === parametros.votacionId)
  if (!votacion) throw new ErrorDeNegocio('La votacion no existe.')
  const asamblea = bdActual.asambleas.find((a) => a.id === votacion.asambleaId)
  if (!asamblea || !esAdministracion(bdActual, parametros.personaId, asamblea.copropiedadId)) {
    throw new ErrorDeNegocio('El voto en la sala lo registra la administración.')
  }
  const asistencia = bdActual.asistencias.find((a) => a.asambleaId === asamblea.id && a.unidadId === parametros.unidadId)
  if (!asistencia) throw new ErrorDeNegocio('Esa unidad no registró su llegada: no puede votar.')
  const { bd, datos } = await emitirVoto(bdActual, {
    votacionId: votacion.id,
    unidadId: parametros.unidadId,
    personaId: asistencia.personaId,
    opcionId: parametros.opcionId,
  })
  const voto = bd.votos.find((v) => v.id === datos.id)!
  voto.enSala = { registradoPor: parametros.personaId }
  return persistir(bd, voto)
}

/** RN-309 — La administración fija hasta cuándo se dan y se revocan los poderes. */
export async function configurarPlazoPoderes(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; plazo: PlazoPoderes },
): Promise<Resultado<Copropiedad>> {
  await esperar()
  const bd = clonar(bdActual)
  exigirAdministracion(bd, parametros.personaId, parametros.copropiedadId, 'Fijar el plazo de los poderes')
  const copropiedad = bd.copropiedades.find((c) => c.id === parametros.copropiedadId)
  if (!copropiedad) throw new ErrorDeNegocio('Esa copropiedad no existe.')
  const motivo = motivoPlazoPoderesInvalido(parametros.plazo)
  if (motivo) throw new ErrorDeNegocio(motivo)
  copropiedad.plazoPoderes = parametros.plazo
  return persistir(bd, copropiedad)
}

// ---------------------------------------------------------------------------
// Dar poder con un toque — RN-480 (Mary, 2026-11-27)
// ---------------------------------------------------------------------------

/** RN-480 — El poder a una persona que ya está en el directorio: sin escribir sus datos otra vez. */
export async function darPoderEnUnToque(
  bdActual: BaseDatos,
  parametros: { asambleaId: string; unidadId: string; otorgadoPor: string; apoderadoId: string },
): Promise<Resultado<Poder>> {
  const apoderado = bdActual.personas.find((p) => p.id === parametros.apoderadoId)
  if (!apoderado) throw new ErrorDeNegocio('Esa persona no está en el directorio.')
  return otorgarPoder(bdActual, {
    asambleaId: parametros.asambleaId,
    unidadId: parametros.unidadId,
    otorgadoPor: parametros.otorgadoPor,
    nombresApoderado: apoderado.nombres,
    apellidosApoderado: apoderado.apellidos,
    documentoApoderado: apoderado.documento,
    telefonoApoderado: apoderado.telefono,
  })
}

// ---------------------------------------------------------------------------
// Las novedades del personal — RN-481 (Mary, 2026-11-27)
// ---------------------------------------------------------------------------

/**
 * RN-481 — Aseo, Mantenimiento o el Piscinero registran una novedad en la minuta del edificio. Si
 * Mantenimiento la une a una PQRS de daño, la PQRS recibe el mensaje de lo que se hizo (lo ve quien
 * la radicó) y pasa a «en gestión»; la cierra la administración.
 */
export async function registrarNovedadDelPersonal(
  bdActual: BaseDatos,
  parametros: { copropiedadId: string; personaId: string; texto: string; lugar: string; foto?: Soporte; pqrsId?: string },
): Promise<Resultado<NovedadPorteria>> {
  await esperar()
  const bd = clonar(bdActual)
  const perfil = bd.perfilesDemo.find((p) => p.personaId === parametros.personaId && p.copropiedadId === parametros.copropiedadId && p.rol === 'admin')
  const area = perfil?.cargo ? AREA_DEL_CARGO[perfil.cargo] : undefined
  const pqrs = parametros.pqrsId ? bd.pqrs.find((p) => p.id === parametros.pqrsId && p.copropiedadId === parametros.copropiedadId) : undefined
  const motivo = motivoNovedadInvalida({ area, texto: parametros.texto, lugar: parametros.lugar, pqrs: pqrs ?? null, conPqrs: !!parametros.pqrsId })
  if (motivo) throw new ErrorDeNegocio(motivo)
  const ahora = ahoraISO()
  const novedad: NovedadPorteria = {
    id: nuevoId('nov'),
    copropiedadId: parametros.copropiedadId,
    texto: parametros.texto.trim(),
    registradaEn: ahora,
    registradaPor: parametros.personaId,
    area: area!,
    lugar: parametros.lugar.trim(),
    ...(parametros.foto ? { foto: parametros.foto } : {}),
    ...(pqrs ? { pqrsId: pqrs.id } : {}),
  }
  bd.novedades = [...(bd.novedades ?? []), novedad]
  if (pqrs) {
    const persona = bd.personas.find((p) => p.id === parametros.personaId)
    pqrs.mensajes.push({
      id: nuevoId('mpq'),
      autor: 'administracion',
      autorNombre: `${TEXTO_AREA_NOVEDAD[area!]} · ${persona ? persona.nombres.split(' ')[0] : ''}`.trim(),
      texto: `${novedad.texto} (${novedad.lugar})`,
      fecha: ahora,
    })
    if (pqrs.estado === 'abierta') pqrs.estado = 'en_gestion'
  }
  return persistir(bd, novedad)
}
