import type { UsuarioIdiky } from '../dominio/permisos'
import type { RolResidencia, Sesion } from '../dominio/tipos'
import { TEXTO_AREA_NOVEDAD, unidadArrendada, unidadRecibeComunicado } from '../dominio/reglas'
/**
 * Selectores: consultas puras sobre la base de datos en memoria.
 *
 * Son funciones sin efectos que reciben la `BaseDatos` y devuelven vistas de
 * ella. Las pantallas las usan para no repetir filtros ni ordenamientos.
 */

import type {
  AvisoClasificado,
  DocumentoEdificio,
  Encuesta,
  FechaISO,
  PagoProgramado,
} from '../dominio/tipos'
import { TEXTO_TIPO_EVENTO, avisoVigente, calcularSaldo, encuestaAbierta, fechaLocalDe, pendienteDesde, pqrsAbierta, veLaCuentaDe } from '../dominio/reglas'
import { formatearFechaHora } from '../utilidades/formato'
import type {
  Asamblea,
  BaseDatos,
  Comunicado,
  Proyecto,
  Asistencia,
  ConceptoSancion,
  Poder,
  Sancion,
  Documento,
  Correspondencia,
  Cuota,
  Pago,
  Persona,
  Pqrs,
  RegistroPersona,
  Reserva,
  Residencia,
  Unidad,
  Visitante,
  Votacion,
  Voto,
  ZonaComun,
} from '../dominio/tipos'
import { hoyISO, ordenAsamblea, proyectosOrdenados, registroEnCurso, residenciaVigente, veProveedores, votacionVigente, enTurno, estadoRealVisitante } from '../dominio/reglas'

// RN-01 — Todo se lee filtrado por copropiedad: un selector nunca mezcla dos.

export function copropiedad(bd: BaseDatos, copropiedadId: string) {
  return bd.copropiedades.find((c) => c.id === copropiedadId)
}

export function unidad(bd: BaseDatos, unidadId?: string): Unidad | undefined {
  if (!unidadId) return undefined
  return bd.unidades.find((u) => u.id === unidadId)
}

export function unidadesDe(bd: BaseDatos, copropiedadId: string): Unidad[] {
  return bd.unidades
    .filter((u) => u.copropiedadId === copropiedadId)
    .sort((a, b) => `${a.torre}${a.numero}`.localeCompare(`${b.torre}${b.numero}`))
}

export function persona(bd: BaseDatos, personaId?: string): Persona | undefined {
  if (!personaId) return undefined
  return bd.personas.find((p) => p.id === personaId)
}

export function nombreCompleto(p?: Persona): string {
  return p ? `${p.nombres} ${p.apellidos}` : 'Sin registrar'
}

/** Los registros de una unidad, del mas reciente al mas viejo (CU-R-27). */
export function registrosDeUnidad(bd: BaseDatos, unidadId?: string): RegistroPersona[] {
  if (!unidadId) return []
  return bd.registros.filter((registro) => registro.unidadId === unidadId)
}

export function registro(bd: BaseDatos, registroId?: string): RegistroPersona | undefined {
  return bd.registros.find((r) => r.id === registroId)
}

/** Vinculos vigentes de una unidad: sin fecha de fin, o con una que aun no llega. */
export function residenciasDeUnidad(bd: BaseDatos, unidadId: string): Residencia[] {
  return bd.residencias.filter((r) => r.unidadId === unidadId && residenciaVigente(r))
}

/**
 * Si la unidad ya tiene propietario: vigente, o con su registro en curso. Es lo
 * que decide si la administración puede registrar uno (RN-63).
 */
export function unidadTienePropietario(bd: BaseDatos, unidadId: string): boolean {
  return (
    bd.residencias.some((r) => r.unidadId === unidadId && r.rol === 'propietario' && residenciaVigente(r)) ||
    bd.registros.some(
      (r) => r.unidadId === unidadId && r.categoria === 'propietario' && registroEnCurso(r),
    )
  )
}

/**
 * Quién responde por un vínculo para inhabilitarlo (RN-65): quien lo registró y,
 * **subiendo en la cadena**, el propietario o la administración (Mary,
 * 2026-10-02: «debe inhabilitar el que lo creó o por orden ascendente el
 * propietario o administrador según sea el caso»). Los propietarios de hoy
 * responden por lo que registró un arrendatario, y por lo que dejó un
 * propietario que ya salió de la unidad (cambio de propietario).
 */
export function responsablesDelVinculo(
  bd: BaseDatos,
  residencia: Residencia,
): { creadoPor?: string; heredadoPor: string[] } {
  const creadoPor = bd.registros.find((r) => r.id === residencia.registroId)?.creadoPor
  return responsablesPorCreador(bd, residencia.unidadId, creadoPor, residencia.id)
}

/** Lo mismo para un registro: responde quien lo creó y, subiendo, el propietario (RN-65, RN-67). */
export function responsablesDeRegistro(
  bd: BaseDatos,
  registro: { unidadId: string; creadoPor: string },
): { creadoPor?: string; heredadoPor: string[] } {
  return responsablesPorCreador(bd, registro.unidadId, registro.creadoPor)
}

/** Lo mismo para una visita de un día: la creó quien la autorizó (RN-65). */
export function responsablesDeVisita(bd: BaseDatos, visitante: Visitante): { creadoPor?: string; heredadoPor: string[] } {
  // RN-490 — Con arriendo vigente, la visita la retiran quien la creó o el arrendatario; el propietario no la ve.
  if (unidadArrendada(bd.residencias, visitante.unidadId)) {
    const arrendatarios = residenciasDeUnidad(bd, visitante.unidadId).filter((r) => r.rol === 'arrendatario').map((r) => r.personaId)
    return { creadoPor: visitante.personaId, heredadoPor: arrendatarios.filter((p) => p !== visitante.personaId) }
  }
  return responsablesPorCreador(bd, visitante.unidadId, visitante.personaId)
}

function responsablesPorCreador(
  bd: BaseDatos,
  unidadId: string,
  creadoPor: string | undefined,
  excluirResidenciaId?: string,
): { creadoPor?: string; heredadoPor: string[] } {
  const vigentes = residenciasDeUnidad(bd, unidadId)
  const creadorSigue = vigentes.some((r) => r.personaId === creadoPor)
  const creadorEsAdministracion = bd.perfilesDemo.some((p) => p.rol === 'admin' && p.personaId === creadoPor)
  const creadoPorArrendatario = bd.residencias.some(
    (r) => r.unidadId === unidadId && r.personaId === creadoPor && r.rol === 'arrendatario',
  )
  // RN-489 — La visita que invitó un familiar la puede retirar también quien manda en la unidad
  // (el propietario o el arrendatario): «la inactiva quien la creó o el perfil superior» (decisión 3).
  const creadoPorFamiliar = bd.residencias.some(
    (r) => r.unidadId === unidadId && r.personaId === creadoPor && r.rol === 'familiar',
  )
  const heredadoPor =
    creadoPor && creadoPorFamiliar
      ? vigentes.filter((r) => (r.rol === 'propietario' || r.rol === 'arrendatario') && r.id !== excluirResidenciaId).map((r) => r.personaId)
      : creadoPor && !creadorEsAdministracion && (!creadorSigue || creadoPorArrendatario)
        ? vigentes.filter((r) => r.rol === 'propietario' && r.id !== excluirResidenciaId).map((r) => r.personaId)
        : []
  return { creadoPor, heredadoPor }
}

export function residenciasDePersona(bd: BaseDatos, personaId: string): Residencia[] {
  return bd.residencias.filter((r) => r.personaId === personaId && residenciaVigente(r))
}

export function cuotasDeUnidad(bd: BaseDatos, unidadId?: string): Cuota[] {
  if (!unidadId) return []
  return bd.cuotas
    .filter((c) => c.unidadId === unidadId)
    .sort((a, b) => b.fechaVencimiento.localeCompare(a.fechaVencimiento))
}

export function cuotasDeCopropiedad(bd: BaseDatos, copropiedadId: string): Cuota[] {
  const ids = new Set(unidadesDe(bd, copropiedadId).map((u) => u.id))
  return bd.cuotas.filter((c) => ids.has(c.unidadId))
}

/** El catalogo de multas de la copropiedad: activos primero (CU-A-22). */
export function conceptosSancionDe(bd: BaseDatos, copropiedadId: string): ConceptoSancion[] {
  return bd.conceptosSancion
    .filter((concepto) => concepto.copropiedadId === copropiedadId)
    .sort((a, b) => {
      if (a.activo !== b.activo) return a.activo ? -1 : 1
      return a.nombre.localeCompare(b.nombre)
    })
}

/**
 * Los procesos sancionatorios de una unidad, del mas nuevo al mas viejo
 * (CU-R-29).
 *
 * El copropietario ve los de **su** unidad y ninguno mas: un expediente
 * sancionatorio dice que hizo una persona en su casa, y eso no es informacion
 * de la comunidad.
 */
export function sancionesDeUnidad(bd: BaseDatos, unidadId?: string): Sancion[] {
  return bd.sanciones
    .filter((sancion) => sancion.unidadId === unidadId)
    .sort((a, b) => b.fechaImposicion.localeCompare(a.fechaImposicion))
}

/** La asistencia registrada a una asamblea, en el orden en que fue llegando. */
export function asistenciasDeAsamblea(bd: BaseDatos, asambleaId: string): Asistencia[] {
  return bd.asistencias
    .filter((asistencia) => asistencia.asambleaId === asambleaId)
    .sort((a, b) => a.registradaEn.localeCompare(b.registradaEn))
}

/** Los poderes de una asamblea, vigentes y revocados: ninguno se borra (RN-61). */
export function poderesDeAsambleaTodos(bd: BaseDatos, asambleaId: string): Poder[] {
  return bd.poderes
    .filter((poder) => poder.asambleaId === asambleaId)
    .sort((a, b) => a.registradoEn.localeCompare(b.registradoEn))
}

export function zonasDe(bd: BaseDatos, copropiedadId: string): ZonaComun[] {
  return bd.zonasComunes.filter((z) => z.copropiedadId === copropiedadId)
}

export function zona(bd: BaseDatos, zonaId: string): ZonaComun | undefined {
  return bd.zonasComunes.find((z) => z.id === zonaId)
}

export function reservasDeUnidad(bd: BaseDatos, unidadId?: string): Reserva[] {
  if (!unidadId) return []
  return bd.reservas
    .filter((r) => r.unidadId === unidadId)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
}

export function reservasDeCopropiedad(bd: BaseDatos, copropiedadId: string): Reserva[] {
  const zonas = new Set(zonasDe(bd, copropiedadId).map((z) => z.id))
  return bd.reservas
    .filter((r) => zonas.has(r.zonaId))
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
}

export function proximaReserva(bd: BaseDatos, unidadId?: string): Reserva | undefined {
  const hoy = hoyISO()
  return reservasDeUnidad(bd, unidadId)
    .filter((r) => r.fecha >= hoy && (r.estado === 'confirmada' || r.estado === 'solicitada'))
    .sort((a, b) => a.fecha.localeCompare(b.fecha))[0]
}

export function pqrsDeUnidad(bd: BaseDatos, unidadId?: string): Pqrs[] {
  if (!unidadId) return []
  return bd.pqrs
    .filter((p) => p.unidadId === unidadId)
    .sort((a, b) => b.fechaRadicacion.localeCompare(a.fechaRadicacion))
}

export function pqrsDeCopropiedad(bd: BaseDatos, copropiedadId: string): Pqrs[] {
  return bd.pqrs
    .filter((p) => p.copropiedadId === copropiedadId)
    .sort((a, b) => b.fechaRadicacion.localeCompare(a.fechaRadicacion))
}

/** RN-15: los fijados primero, luego por fecha de publicacion descendente. */
/** Los proyectos de la copropiedad, en marcha primero (CU-A-28, CU-R-32). */
export function proyectosDe(bd: BaseDatos, copropiedadId: string): Proyecto[] {
  return proyectosOrdenados(bd.proyectos, copropiedadId)
}

export function comunicadosVigentes(bd: BaseDatos, copropiedadId: string): Comunicado[] {
  const hoy = hoyISO()
  return bd.comunicados
    .filter((c) => c.copropiedadId === copropiedadId)
    .filter((c) => !c.vigenteHasta || c.vigenteHasta >= hoy)
    .sort((a, b) => {
      if (a.fijado !== b.fijado) return a.fijado ? -1 : 1
      return b.fechaPublicacion.localeCompare(a.fechaPublicacion)
    })
}

/** RN-493 — Los comunicados vigentes que le llegan a una unidad: los del edificio, los de su torre y los de su piso. */
export function comunicadosParaUnidad(bd: BaseDatos, copropiedadId: string, unidadId?: string): Comunicado[] {
  const u = unidadId ? unidad(bd, unidadId) : undefined
  return comunicadosVigentes(bd, copropiedadId).filter((c) => !c.destino || (!!u && unidadRecibeComunicado(u, c.destino)))
}

export function correspondenciaDeUnidad(bd: BaseDatos, unidadId?: string): Correspondencia[] {
  if (!unidadId) return []
  return bd.correspondencia
    .filter((c) => c.unidadId === unidadId)
    .sort((a, b) => b.fechaRecepcion.localeCompare(a.fechaRecepcion))
}

export function correspondenciaDeCopropiedad(
  bd: BaseDatos,
  copropiedadId: string,
): Correspondencia[] {
  const ids = new Set(unidadesDe(bd, copropiedadId).map((u) => u.id))
  return bd.correspondencia
    .filter((c) => ids.has(c.unidadId))
    .sort((a, b) => b.fechaRecepcion.localeCompare(a.fechaRecepcion))
}

export function visitantesDeUnidad(bd: BaseDatos, unidadId?: string): Visitante[] {
  if (!unidadId) return []
  return bd.visitantes
    .filter((v) => v.unidadId === unidadId)
    .sort((a, b) => b.creadoEn.localeCompare(a.creadoEn))
}

// ---------------------------------------------------------------------------
// Asambleas — CU-R-13, CU-R-20
// ---------------------------------------------------------------------------

/** En curso primero, despues las convocadas, y al final el historial. */
export function asambleasDe(bd: BaseDatos, copropiedadId: string): Asamblea[] {
  return bd.asambleas
    .filter((a) => a.copropiedadId === copropiedadId)
    .sort((a, b) => {
      const orden = ordenAsamblea(a) - ordenAsamblea(b)
      if (orden !== 0) return orden
      // Dentro del mismo estado: lo proximo antes que lo lejano, lo reciente antes
      // que lo viejo.
      return a.estado === 'cerrada'
        ? b.fechaHora.localeCompare(a.fechaHora)
        : a.fechaHora.localeCompare(b.fechaHora)
    })
}

export function asamblea(bd: BaseDatos, asambleaId?: string): Asamblea | undefined {
  if (!asambleaId) return undefined
  return bd.asambleas.find((a) => a.id === asambleaId)
}

export function votacionesDe(bd: BaseDatos, asambleaId: string): Votacion[] {
  return bd.votaciones.filter((v) => v.asambleaId === asambleaId)
}

/** La votación vigente del punto: la anulada queda en el historial, no aquí (RN-34). */
export function votacionDePunto(bd: BaseDatos, puntoId: string): Votacion | undefined {
  return votacionVigente(bd.votaciones, puntoId)
}

/** Las votaciones anuladas de un punto, para el historial y el acta (RN-34). */
export function votacionesAnuladasDePunto(bd: BaseDatos, puntoId: string): Votacion[] {
  return bd.votaciones.filter((v) => v.puntoId === puntoId && v.estado === 'anulada')
}

export function votosDe(bd: BaseDatos, votacionId: string): Voto[] {
  return bd.votos.filter((v) => v.votacionId === votacionId)
}

// ---------------------------------------------------------------------------
// Documentos — CU-R-12
// ---------------------------------------------------------------------------

export function documentosDeUnidad(bd: BaseDatos, unidadId?: string): Documento[] {
  if (!unidadId) return []
  return bd.documentos
    .filter((d) => d.unidadId === unidadId)
    .sort((a, b) => b.emitidoEn.localeCompare(a.emitidoEn))
}

/**
 * El ultimo paz y salvo emitido que no se haya anulado.
 *
 * No se filtra por vigencia porque **el documento no caduca solo**: certifica que
 * la unidad estaba al dia hasta cierto dia, y eso sigue siendo cierto manana. Si
 * la copropiedad decide darle un plazo de validez, sera otra regla (§3 ter).
 */
export function ultimoPazYSalvo(bd: BaseDatos, unidadId?: string): Documento | undefined {
  return documentosDeUnidad(bd, unidadId).find(
    (d) => d.tipo === 'paz_y_salvo' && d.estado === 'vigente',
  )
}


/**
 * Busca un visitante por el codigo que presenta en la entrada (CU-P-02).
 *
 * Sin distinguir mayusculas ni espacios: el portero lo teclea de la pantalla
 * ajena de un visitante, muchas veces de noche y con alguien esperando.
 */
export function visitantePorCodigo(bd: BaseDatos, codigo: string): Visitante | undefined {
  const limpio = codigo.trim().toUpperCase().replace(/\s+/g, '')
  if (!limpio) return undefined
  return bd.visitantes.find((v) => v.codigo.toUpperCase().replace(/\s+/g, '') === limpio)
}

/** Lo que un turno le hereda al siguiente: lo que llego y nadie ha recogido. */
export function correspondenciaPendiente(bd: BaseDatos, copropiedadId: string): Correspondencia[] {
  return correspondenciaDeCopropiedad(bd, copropiedadId).filter((c) => c.estado === 'en_porteria')
}

/** Pagos de una unidad, del mas reciente al mas antiguo. */
export function pagosDeUnidad(bd: BaseDatos, unidadId?: string): Pago[] {
  if (!unidadId) return []
  return bd.pagos.filter((p) => p.unidadId === unidadId).sort(porFechaDescendente)
}

export function pagosDeCopropiedad(bd: BaseDatos, copropiedadId: string): Pago[] {
  const ids = new Set(unidadesDe(bd, copropiedadId).map((u) => u.id))
  return bd.pagos.filter((p) => ids.has(p.unidadId)).sort(porFechaDescendente)
}

/** CU-A-27 — Abonos informados por propietarios que esperan conciliacion (RN-79). */
export function abonosReportados(bd: BaseDatos, copropiedadId: string): Pago[] {
  return pagosDeCopropiedad(bd, copropiedadId)
    .filter((p) => p.estado === 'reportado')
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
}

/** Recibos de caja ya emitidos, anulados incluidos: el libro no se filtra. */
export function recibosEmitidos(bd: BaseDatos, copropiedadId: string): Pago[] {
  return pagosDeCopropiedad(bd, copropiedadId).filter((p) => p.estado !== 'reportado')
}

/** Pagos aplicados que abonaron a una cuota concreta. */
export function pagosDeCuota(bd: BaseDatos, cuotaId: string): Pago[] {
  return bd.pagos
    .filter((p) => p.estado === 'aplicado')
    .filter((p) => p.imputaciones.some((linea) => linea.cuotaId === cuotaId))
    .sort(porFechaDescendente)
}

function porFechaDescendente(a: Pago, b: Pago): number {
  return b.fecha.localeCompare(a.fecha)
}

/**
 * Los propietarios vigentes de una unidad: a nombre de quienes se expiden el paz
 * y salvo y el estado de cuenta. Pueden ser varios.
 */
export function propietariosDeUnidad(bd: BaseDatos, unidadId?: string): Persona[] {
  return residenciasDeUnidad(bd, unidadId ?? '')
    .filter((r) => r.rol === 'propietario')
    .map((r) => persona(bd, r.personaId))
    .filter((p): p is Persona => !!p)
}

/** Quien firma como administración. En el demo, la persona del perfil de administrador. */
export function administradorDe(bd: BaseDatos): Persona | undefined {
  return persona(bd, bd.perfilesDemo.find((perfil) => perfil.rol === 'admin')?.personaId)
}


/** RN-22, RN-225 — Si el periodo ya tiene sus cuotas ordinarias en la copropiedad. */
export function tieneOrdinariaDelPeriodo(bd: BaseDatos, copropiedadId: string, periodo: string): boolean {
  const unidades = new Set(unidadesDe(bd, copropiedadId).map((u) => u.id))
  return bd.cuotas.some((c) => c.periodo === periodo && c.tipo === 'ordinaria' && unidades.has(c.unidadId))
}

/** CU-R-15 — Los vehículos vigentes de la unidad. */
export function vehiculosDeUnidad(bd: BaseDatos, unidadId?: string) {
  return (bd.vehiculos ?? []).filter((v) => v.unidadId === unidadId && !v.bajaEn)
}

/** CU-R-15 — Las mascotas vigentes de la unidad. */
export function mascotasDeUnidad(bd: BaseDatos, unidadId?: string) {
  return (bd.mascotas ?? []).filter((m) => m.unidadId === unidadId && !m.bajaEn)
}

/**
 * RN-232, RN-233 — Los contactos activos que esta persona puede ver: los
 * proveedores, solo la administración y el consejo.
 */
export function contactosVisibles(bd: BaseDatos, copropiedadId: string, personaId: string, esAdministracion: boolean) {
  const cop = copropiedad(bd, copropiedadId)
  const proveedores = veProveedores(cop, personaId, esAdministracion)
  return (bd.contactos ?? []).filter(
    (c) => c.copropiedadId === copropiedadId && !c.desactivadoEn && (c.grupo !== 'proveedores' || proveedores),
  )
}

/** RN-234 — El turno abierto de la copropiedad, si hay uno. */
export function turnoAbierto(bd: BaseDatos, copropiedadId: string) {
  return (bd.turnos ?? []).find((t) => t.copropiedadId === copropiedadId && !t.cerradoEn)
}

/** RN-234 — Los turnos de la copropiedad, el más reciente primero. */
export function turnosDe(bd: BaseDatos, copropiedadId: string) {
  return (bd.turnos ?? []).filter((t) => t.copropiedadId === copropiedadId).sort((a, b) => b.abiertoEn.localeCompare(a.abiertoEn))
}

/** RN-235 — Los visitantes que entraron y no han salido. */
export function visitantesAdentro(bd: BaseDatos, copropiedadId: string) {
  return (bd.ingresos ?? []).filter((i) => i.copropiedadId === copropiedadId && !i.salidaEn)
}

/**
 * RN-236 — **La minuta de un turno**: entradas y salidas, paquetes recibidos y
 * entregados, y novedades, en orden de hora. Se arma con lo que pasó entre la
 * apertura y el cierre; nada se escribe dos veces.
 */
export function minutaDeTurno(bd: BaseDatos, turno: { id: string; copropiedadId: string; abiertoEn: string; cerradoEn?: string }) {
  const lineas: Array<{ en: string; tipo: 'entrada' | 'salida' | 'paquete' | 'entrega' | 'novedad' | 'ayuda' | 'trasteo' | 'objeto'; texto: string }> = []
  const unidadTexto = (id: string) => {
    const u = unidad(bd, id)
    return u ? `${u.torre} · ${u.numero}` : 'unidad'
  }
  for (const i of bd.ingresos ?? []) {
    if (i.copropiedadId !== turno.copropiedadId) continue
    const como = i.forma === 'vehicular' ? `en vehículo ${i.placa}` : 'a pie'
    // RN-484 — El trabajador de una obra queda dicho como tal.
    const quien = i.permisoObraId ? 'trabajador de la obra' : como
    if (enTurno(i.entradaEn, turno)) lineas.push({ en: i.entradaEn, tipo: 'entrada', texto: `Entró ${i.nombre} (${i.documento}), ${quien}, a ${unidadTexto(i.unidadId)}` })
    if (i.salidaEn && enTurno(i.salidaEn, turno)) lineas.push({ en: i.salidaEn, tipo: 'salida', texto: `Salió ${i.nombre}, de ${unidadTexto(i.unidadId)}` })
  }
  const deLaCopropiedad = new Set(unidadesDe(bd, turno.copropiedadId).map((u) => u.id))
  for (const c of bd.correspondencia) {
    if (!deLaCopropiedad.has(c.unidadId)) continue
    if (enTurno(c.fechaRecepcion, turno)) lineas.push({ en: c.fechaRecepcion, tipo: 'paquete', texto: `Llegó ${c.tipo} de ${c.remitente} para ${unidadTexto(c.unidadId)}` })
    if (c.fechaEntrega && enTurno(c.fechaEntrega, turno)) lineas.push({ en: c.fechaEntrega, tipo: 'entrega', texto: `Se entregó ${c.tipo} de ${unidadTexto(c.unidadId)}${c.recibidoPor ? ` a ${c.recibidoPor}` : ''}` })
  }
  for (const n of bd.novedades ?? []) {
    if (n.turnoId === turno.id) lineas.push({ en: n.registradaEn, tipo: 'novedad', texto: n.texto })
    // RN-481 — Las del personal entran a la minuta del turno en que pasaron: una sola minuta.
    else if (!n.turnoId && n.area && n.copropiedadId === turno.copropiedadId && enTurno(n.registradaEn, turno)) {
      lineas.push({ en: n.registradaEn, tipo: 'novedad', texto: `${TEXTO_AREA_NOVEDAD[n.area]}, ${n.lugar ?? ''}: ${n.texto}` })
    }
  }
  // RN-458 — Los pedidos de ayuda: cuándo llegaron y cómo se atendieron.
  for (const a of bd.alertasAyuda ?? []) {
    if (a.copropiedadId !== turno.copropiedadId) continue
    if (enTurno(a.creadaEn, turno)) lineas.push({ en: a.creadaEn, tipo: 'ayuda', texto: `Pidieron ayuda desde ${unidadTexto(a.unidadId)}${a.detalle ? `: ${a.detalle}` : ''}` })
    if (a.atendida && enTurno(a.atendida.en, turno)) lineas.push({ en: a.atendida.en, tipo: 'ayuda', texto: `Se atendió la ayuda de ${unidadTexto(a.unidadId)}${a.atendida.nota ? `: ${a.atendida.nota}` : ''}` })
  }
  // RN-459, RN-462 — Los trasteos hechos y su depósito.
  for (const t of bd.trasteos ?? []) {
    if (t.copropiedadId !== turno.copropiedadId) continue
    if (t.realizado && enTurno(t.realizado.en, turno)) lineas.push({ en: t.realizado.en, tipo: 'trasteo', texto: `Se hizo el trasteo de ${unidadTexto(t.unidadId)}${t.empresa ? ` (${t.empresa})` : ''}` })
    if (t.deposito?.recibido && enTurno(t.deposito.recibido.en, turno)) lineas.push({ en: t.deposito.recibido.en, tipo: 'trasteo', texto: `Se recibió el depósito del trasteo de ${unidadTexto(t.unidadId)}` })
    if (t.deposito?.cierre && enTurno(t.deposito.cierre.en, turno)) {
      lineas.push({ en: t.deposito.cierre.en, tipo: 'trasteo', texto: `Depósito del trasteo de ${unidadTexto(t.unidadId)}: ${t.deposito.cierre.resultado === 'devuelto' ? 'devuelto' : `retenido por ${t.deposito.cierre.motivo}`}` })
    }
  }
  // RN-466 — Los objetos encontrados, entregados y dados de baja.
  for (const o of bd.objetosEncontrados ?? []) {
    if (o.copropiedadId !== turno.copropiedadId) continue
    if (enTurno(o.encontradoEn, turno)) lineas.push({ en: o.encontradoEn, tipo: 'objeto', texto: `Se recibió: ${o.descripcion} (en ${o.lugar.toLowerCase()})` })
    if (o.entrega && enTurno(o.entrega.en, turno)) {
      const quien = o.entrega.personaId ? persona(bd, o.entrega.personaId) : undefined
      lineas.push({ en: o.entrega.en, tipo: 'objeto', texto: `Se entregó ${o.descripcion} a ${quien ? nombreCompleto(quien) : o.entrega.nombre ? `${o.entrega.nombre} (${o.entrega.documento})` : 'su dueño'}` })
    }
    if (o.baja && enTurno(o.baja.en, turno)) lineas.push({ en: o.baja.en, tipo: 'objeto', texto: `Se dio de baja ${o.descripcion}: ${o.baja.motivo}` })
  }
  return lineas.sort((a, b) => a.en.localeCompare(b.en))
}

/**
 * RN-237 — De quién es una placa: un vehículo de residente vigente, o un
 * visitante autorizado hoy.
 */
export function quienEsLaPlaca(bd: BaseDatos, copropiedadId: string, placaEscrita: string) {
  const placa = placaEscrita.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (placa.length < 5) return undefined
  const vehiculo = (bd.vehiculos ?? []).find(
    (v) => !v.bajaEn && v.placa === placa && unidad(bd, v.unidadId)?.copropiedadId === copropiedadId,
  )
  if (vehiculo) return { tipo: 'residente' as const, placa, unidadId: vehiculo.unidadId, vehiculo }
  const hoy = hoyISO()
  const visitante = bd.visitantes.find(
    (v) => (v.placa ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '') === placa && estadoRealVisitante(v, hoy) === 'activo',
  )
  if (visitante) return { tipo: 'visitante' as const, placa, unidadId: visitante.unidadId, visitante }
  // RN-470 — La placa de un parqueadero de visitantes reservado para hoy.
  const reserva = bd.reservas.find(
    (r) => r.placaVisitante === placa && r.fecha === hoy && r.estado === 'confirmada' && unidad(bd, r.unidadId)?.copropiedadId === copropiedadId,
  )
  if (reserva) return { tipo: 'parqueadero' as const, placa, unidadId: reserva.unidadId, reserva }
  return { tipo: 'desconocida' as const, placa }
}

// ---------------------------------------------------------------------------
// Para competir — Mary, 2026-11-20 · CU-R-35…43, CU-A-31…36
// ---------------------------------------------------------------------------

/** CU-R-36 — El pago programado activo de la unidad, si lo hay. */
export function pagoProgramadoDe(bd: BaseDatos, unidadId?: string): PagoProgramado | undefined {
  return (bd.pagosProgramados ?? []).find((p) => p.unidadId === unidadId && p.activo)
}

/** CU-R-38 — Los documentos vigentes del edificio, del más nuevo al más viejo. */
export function documentosEdificioDe(bd: BaseDatos, copropiedadId: string, incluirRetirados = false): DocumentoEdificio[] {
  return (bd.documentosEdificio ?? [])
    .filter((d) => d.copropiedadId === copropiedadId && (incluirRetirados || !d.retiro))
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
}

/** CU-R-39 — Las encuestas, las abiertas primero. */
export function encuestasDe(bd: BaseDatos, copropiedadId: string): Encuesta[] {
  const hoy = hoyISO()
  return (bd.encuestas ?? [])
    .filter((e) => e.copropiedadId === copropiedadId)
    .sort((a, b) => Number(encuestaAbierta(b, hoy)) - Number(encuestaAbierta(a, hoy)) || b.creadaEn.localeCompare(a.creadaEn))
}

/** CU-R-42 — Los avisos vigentes de clasificados. */
export function clasificadosVigentes(bd: BaseDatos, copropiedadId: string): AvisoClasificado[] {
  const hoy = hoyISO()
  return (bd.clasificados ?? []).filter((a) => a.copropiedadId === copropiedadId && avisoVigente(a, hoy))
}

/** Una fila del calendario del edificio. */
export interface FilaCalendario {
  id: string
  fecha: FechaISO
  hora?: string
  titulo: string
  detalle?: string
  tipo: 'evento' | 'asamblea' | 'vencimiento' | 'reserva'
  etiqueta: string
  enlace?: string
  cancelado?: string
}

/**
 * CU-R-41 · RN-456 — **El calendario del edificio**: lo que programó la
 * administración, las asambleas, el vencimiento de las cuotas de la unidad y
 * sus reservas confirmadas. Desde hoy, en orden.
 */
export function calendarioDelEdificio(bd: BaseDatos, copropiedadId: string, unidadId?: string): FilaCalendario[] {
  const hoy = hoyISO()
  const filas: FilaCalendario[] = []
  for (const evento of bd.eventosEdificio ?? []) {
    if (evento.copropiedadId !== copropiedadId || evento.fecha < hoy) continue
    filas.push({
      id: evento.id,
      fecha: evento.fecha,
      hora: evento.horaInicio ? `${evento.horaInicio}${evento.horaFin ? ` a ${evento.horaFin}` : ''}` : undefined,
      titulo: evento.titulo,
      detalle: evento.detalle,
      tipo: 'evento',
      etiqueta: TEXTO_TIPO_EVENTO[evento.tipo],
      cancelado: evento.cancelacion?.motivo,
    })
  }
  for (const a of asambleasDe(bd, copropiedadId)) {
    const fecha = fechaLocalDe(a.fechaHora)
    if (fecha < hoy || a.estado === 'cancelada') continue
    filas.push({
      id: a.id,
      fecha,
      hora: formatearFechaHora(a.fechaHora).split(', ')[1],
      titulo: `Asamblea ${a.tipo}`,
      tipo: 'asamblea',
      etiqueta: 'Asamblea',
      enlace: `/app/asambleas/${a.id}`,
    })
  }
  if (unidadId) {
    for (const c of cuotasDeUnidad(bd, unidadId)) {
      if (c.saldo <= 0 || c.fechaVencimiento < hoy) continue
      filas.push({
        id: c.id,
        fecha: c.fechaVencimiento,
        titulo: `Vence ${c.concepto.toLowerCase()}`,
        tipo: 'vencimiento',
        etiqueta: 'Tu cuota',
        enlace: '/app/cuenta',
      })
    }
    for (const r of reservasDeUnidad(bd, unidadId)) {
      if (r.estado !== 'confirmada' || r.fecha < hoy) continue
      filas.push({
        id: r.id,
        fecha: r.fecha,
        hora: r.horaInicio,
        titulo: `Tu reserva: ${zona(bd, r.zonaId)?.nombre ?? 'zona común'}`,
        tipo: 'reserva',
        etiqueta: 'Tu reserva',
        enlace: '/app/solicitudes/reservas',
      })
    }
  }
  return filas.sort((a, b) => a.fecha.localeCompare(b.fecha) || (a.hora ?? '').localeCompare(b.hora ?? ''))
}

// ---------------------------------------------------------------------------
// Todas mis propiedades — Mary, 2026-11-20 · CU-R-01 (A6) · RN-467
// ---------------------------------------------------------------------------

export interface ResumenPropiedad {
  residencia: Residencia
  unidad: Unidad
  copropiedad?: string
  /** `null` cuando su rol no ve la cuenta (RN-467). */
  saldo: number | null
  pendienteDesde?: FechaISO
  proximoVencimiento?: FechaISO
  pqrsAbiertas: number
}

/**
 * RN-467 — **Todas las propiedades de una persona en una sola vista**: cada
 * unidad con vínculo vigente, lo que se debe (si su rol la ve), desde cuándo hay
 * algo pendiente, el próximo vencimiento y las solicitudes abiertas.
 */
export function propiedadesDePersona(bd: BaseDatos, personaId: string): ResumenPropiedad[] {
  const hoy = hoyISO()
  return residenciasDePersona(bd, personaId)
    .filter((r) => !r.cierre)
    .map((residencia): ResumenPropiedad | null => {
      const u = unidad(bd, residencia.unidadId)
      if (!u) return null
      const cuotas = cuotasDeUnidad(bd, u.id)
      const ve = veLaCuentaDe(residencia.rol)
      const proximo = cuotas
        .filter((c) => c.saldo > 0 && c.fechaVencimiento >= hoy)
        .map((c) => c.fechaVencimiento)
        .sort()[0]
      return {
        residencia,
        unidad: u,
        copropiedad: copropiedad(bd, u.copropiedadId)?.nombre,
        saldo: ve ? calcularSaldo(cuotas) : null,
        pendienteDesde: ve ? pendienteDesde(cuotas) : undefined,
        proximoVencimiento: ve ? proximo : undefined,
        pqrsAbiertas: pqrsDeUnidad(bd, u.id).filter(pqrsAbierta).length,
      }
    })
    .filter((x): x is ResumenPropiedad => x !== null)
}

/** RN-469 — El rol de la persona en esa unidad, si tiene vínculo vigente. */
export function rolEnUnidad(bd: BaseDatos, personaId: string, unidadId?: string): Residencia['rol'] | undefined {
  if (!unidadId) return undefined
  return residenciasDePersona(bd, personaId).find((r) => r.unidadId === unidadId && !r.cierre)?.rol
}

/**
 * CU-A-15 — Los edificios que administra una persona (Mary, 2026-11-23: «sí,
 * varios» desde la misma cuenta). En el demo salen de sus perfiles de
 * administración; en BLOKY, de las asignaciones que hace BOB (RN-161).
 */
export function edificiosQueAdministra(bd: BaseDatos, personaId: string) {
  const ids = new Set(bd.perfilesDemo.filter((p) => p.rol === 'admin' && p.personaId === personaId).map((p) => p.copropiedadId))
  return bd.copropiedades.filter((c) => ids.has(c.id))
}

/**
 * RN-478 — Qué usuario de la tabla de Mary es quien entró: en la consola, su cargo (sin cargo, el
 * Administrador Copropiedad); en portería, Portería; en ALICE, su papel en la unidad activa.
 */
export function usuarioDeSesion(bd: BaseDatos, sesion: Pick<Sesion, 'rol' | 'cargo' | 'personaId' | 'unidadActivaId'>): UsuarioIdiky {
  if (sesion.rol === 'porteria') return 'porteria'
  if (sesion.rol === 'admin') return sesion.cargo ?? 'administrador'
  const rol = rolEnUnidad(bd, sesion.personaId, sesion.unidadActivaId)
  if (rol === 'autorizado') return 'visitante'
  // RN-492 — El empleado del hogar.
  if (rol === 'empleado') return 'empleado_hogar'
  return rol ?? 'visitante'
}

/** El usuario de la tabla de roles que corresponde a cada rol en la unidad. */
export function usuarioDeRol(rol: RolResidencia): UsuarioIdiky {
  return rol === 'autorizado' ? 'visitante' : rol === 'empleado' ? 'empleado_hogar' : rol
}

/** RN-481 — Las novedades del personal (Aseo, Mantenimiento, Piscina), las más nuevas primero. */
export function novedadesDelPersonal(bd: BaseDatos, copropiedadId: string) {
  return (bd.novedades ?? [])
    .filter((n) => n.copropiedadId === copropiedadId && n.area)
    .sort((a, b) => b.registradaEn.localeCompare(a.registradaEn))
}

/** RN-372 — De respaldo, la portería busca al visitante por su documento: el autorizado más reciente. */
export function visitantePorDocumento(bd: BaseDatos, documento: string): Visitante | undefined {
  const limpio = documento.trim().replace(/[.\s]/g, '')
  if (!limpio) return undefined
  return bd.visitantes
    .filter((v) => v.documento.replace(/[.\s]/g, '') === limpio)
    .sort((a, b) => b.creadoEn.localeCompare(a.creadoEn))[0]
}

/** RN-491 — Si la visita tiene su cuenta de ALICE (en el demo, un perfil); si no, entra con el pase sin app. */
export function visitanteTieneApp(bd: BaseDatos, visitante: Pick<Visitante, 'personaVisitanteId'>): boolean {
  return !!visitante.personaVisitanteId && bd.perfilesDemo.some((p) => p.personaId === visitante.personaVisitanteId)
}

/** RN-491 — Si el pase sin app de esta visita ya se usó: sirve para una sola entrada. */
export function paseSinAppUsado(bd: BaseDatos, visitanteId: string): boolean {
  return (bd.ingresos ?? []).some((i) => i.visitanteId === visitanteId && i.paseSinApp)
}

/** RN-491 — El celular de la visita: el de su persona en el directorio o el que se dio al invitarla. */
export function celularDeVisita(bd: BaseDatos, visitante: Pick<Visitante, 'personaVisitanteId' | 'registroId'>): string {
  return persona(bd, visitante.personaVisitanteId)?.telefono || registro(bd, visitante.registroId)?.telefono || ''
}

/** RN-491 — Cuántas veces ha entrado esta persona (por su documento) al edificio. */
export function entradasDeDocumento(bd: BaseDatos, copropiedadId: string, documento: string): number {
  const limpio = documento.replace(/[.\s]/g, '')
  return (bd.ingresos ?? []).filter((i) => i.copropiedadId === copropiedadId && i.documento.replace(/[.\s]/g, '') === limpio).length
}

