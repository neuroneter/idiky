/**
 * Datos ficticios iniciales del demo (ADR-0003, ADR-0004).
 *
 * Se generan en relacion con la fecha actual para que el demo siempre luzca
 * vigente: periodos de cartera, vencimientos, reservas y comunicados se calculan
 * a partir de hoy.
 *
 * NINGUNA PANTALLA DEBE IMPORTAR ESTE ARCHIVO. Solo `almacen.ts` lo usa.
 */

import type {
  Soporte,
  Proyecto,
  Asamblea,
  Asistencia,
  BaseDatos,
  Comunicado,
  ConceptoSancion,
  FormaAsistencia,
  Correspondencia,
  Cuota,
  Pago,
  Periodo,
  Persona,
  Pqrs,
  Reserva,
  Residencia,
  Sancion,
  Unidad,
  Visitante,
  Votacion,
  Voto,
  ZonaComun,
} from '../dominio/tipos'
import { hoyISO, numeroRecibo, sumarDias, vencimientoDelPeriodo } from '../dominio/reglas'

// Sube con cada cambio de forma de los datos: `almacen.ts` regenera la semilla
// cuando no coincide, para que nadie quede con una base a medias.
// 2 — asambleas, votaciones, votos y documentos.
// 3 — rol de porteria: la correspondencia guarda quien la recibio del mensajero.
// 4 — paz y salvo: cubiertoHasta, codigo de verificacion y una unidad sin saldo.
// 5 — el portero entra al demo como persona y perfil.
// 12 — la sancion guarda la norma que la respalda, copiada al imponerla (RN-38).
// 13 — el concepto puede llevar reincidencia, con su propio respaldo (RN-72).
// 14 — la reincidencia caduca: mesesReincidencia en la copropiedad (RN-72).
// 15 — la cuota lleva el respaldo que la autoriza: acta y para que (RN-46, RN-47).
// 16 — asistencia a la asamblea, con su forma y su coeficiente (ADR-0007).
// 17 — poderes: quien representa a una unidad, con el documento adjunto (RN-30).
// 18 — el poder tambien se otorga desde la app, y ahi Idiky emite el documento.
// 19 — quorum y mayorias segun la Ley 675 (arts. 41, 45 y 46), verificada.
// 20 — el acta de la asamblea, con lo que exige el articulo 47.
// 21 — integracion con la rama contable: la cuota lleva saldo, el pago lleva
//      imputaciones y recibo de caja, y hay abonos por conciliar (RN-75 a RN-79).
// 22 — poderes enviados en foto por el propietario y marca «No obligatorio» en el
//      registro (Mary, 2026-09-17; su rama tambien llamo 21 a ese cambio).
// 27 — zonas comunes con cobro por uso, deposito y multa por no cancelar
//      (RN-109, RN-110), y la multa «Reserva no cancelada a tiempo» en el catalogo.
// 28 — zonas compartidas (gimnasio y coworking, RN-111), personas por reserva
//      (RN-113), horario por dia del gimnasio (RN-114) y reservas de hoy y de
//      mañana para ver portería (RN-116) y el aviso al cancelar (RN-112).
// 29 — la plata de la reserva: valores copiados al reservar (RN-118) y dos
//      reservas pasadas por cerrar, una con deposito recibido (RN-119 a RN-121).
// 30 — una solicitud sin respuesta ya pasada, que vence al abrir (RN-122); otra
//      que vence mañana, para la alerta del tablero; invitados en la de hoy (RN-126).
// 31 — el salón se cancela hasta 12 horas antes del turno (RN-128), y sus
//      reservas llevan ese límite copiado.
// 32 — el registro separa quién es (propietario, arrendatario, visitante) de cómo
//      se queda (residente, no residente, temporal); el residente temporal deja
//      de ser una categoría (Mary, 2026-10-02). Las unidades 301 y 502 tienen
//      propietario no residente.
// 33 — Gustavo, dueño no residente de la 301, en la lista de perfiles del demo.
// 34 — cada votación dice si es de contenido económico, y la asamblea en curso
//      trae una que no lo es (mascotas), que se cuenta por unidad (RN-211).
// 35 — la asamblea en curso se instaló con quórum (51,8 %), que queda guardado
//      (RN-215); se agrega la asistencia de la Torre 1 · 302.
// 36 — vehículos y mascotas de las unidades (CU-R-15, RN-230, RN-231).
// 37 — el directorio de teléfonos útiles y el consejo de administración (CU-R-17, RN-232, RN-233).
// 38 — portería: turnos, ingresos y novedades; un turno de ayer cerrado con su entrega (RN-234 a RN-237).
export const VERSION_ESQUEMA = 59

const COPROPIEDAD_ID = 'cop-1'

/** Valor de la cuota ordinaria por punto de coeficiente. */
const VALOR_POR_COEFICIENTE = 45_000

/** Valor total de la cuota extraordinaria vigente, prorrateada por coeficiente. */
const EXTRAORDINARIA_TOTAL = 40_000_000

/** Desplaza un periodo `AAAA-MM` en meses. */
function periodoRelativo(meses: number): Periodo {
  const hoy = new Date(`${hoyISO()}T12:00:00`)
  const fecha = new Date(hoy.getFullYear(), hoy.getMonth() + meses, 1)
  return `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`
}

// ---------------------------------------------------------------------------
// Unidades — la suma de coeficientes es exactamente 100 (RN-19)
// ---------------------------------------------------------------------------
const DEFINICION_UNIDADES: Array<[torre: string, numero: string, area: number, coeficiente: number]> = [
  ['Torre 1', '201', 78, 9.1],
  ['Torre 1', '202', 78, 9.1],
  ['Torre 1', '301', 74, 8.6],
  ['Torre 1', '302', 74, 8.6],
  ['Torre 1', '401', 70, 8.2],
  ['Torre 1', '402', 70, 8.2],
  ['Torre 2', '501', 72, 8.4],
  ['Torre 2', '502', 72, 8.4],
  ['Torre 2', '601', 68, 8.0],
  ['Torre 2', '602', 68, 8.0],
  ['Torre 2', '901', 66, 7.7],
  ['Torre 2', '902', 66, 7.7],
]

function idUnidad(torre: string, numero: string): string {
  return `uni-${torre.toLowerCase().replace(/\s+/g, '')}-${numero}`
}

const unidades: Unidad[] = [
  ...DEFINICION_UNIDADES.map(([torre, numero, area, coeficiente], i) => ({
    id: idUnidad(torre, numero),
    copropiedadId: COPROPIEDAD_ID,
    torre,
    numero,
    tipo: 'apartamento' as const,
    area,
    coeficiente,
    parqueaderos: [`P-${String(i + 1).padStart(2, '0')}`],
    // RN-403 — El 501 de la Torre 2 es dúplex: entra por el piso 5 y sube al 6 (Mary, 2026-12-02).
    ...(idUnidad(torre, numero) === 'uni-torre2-501' ? { otrosPisos: [6] } : {}),
  })),
  // CU-A-15 — El segundo edificio que administra Olga (Mary, 2026-11-23).
  ...[['101', 25], ['102', 25], ['201', 25], ['202', 25]].map(([numero, coeficiente]) => ({
    id: `uni-mirador-${numero}`,
    copropiedadId: 'cop-2',
    torre: 'Mirador',
    numero: String(numero),
    tipo: 'apartamento' as const,
    area: 60,
    coeficiente: Number(coeficiente),
    parqueaderos: [],
  })),
]

/**
 * Perfil de cartera por unidad: cuantos periodos recientes tiene sin pagar.
 * 0 = al dia. Se cuenta hacia atras desde el periodo actual.
 */
/**
 * Unidades que **no deben absolutamente nada**: pagaron incluso la cuota del
 * periodo siguiente, que se factura por anticipado.
 *
 * Existen porque sin ellas nadie podia emitir un paz y salvo sin pagar primero:
 * el saldo incluye lo ya facturado (RN-26), y a todo el mundo se le factura el
 * mes que viene. Es un caso normal —quien paga por adelantado— y es el que hay
 * que poder mostrar (Mary, 2026-08-28).
 */
const UNIDADES_SIN_SALDO = ['uni-torre1-202']

const MORA_POR_UNIDAD: Record<string, number> = {
  'uni-torre2-901': 3,
  'uni-torre1-302': 2,
  'uni-torre2-602': 1,
  'uni-torre1-201': 1,
}

// ---------------------------------------------------------------------------
// Personas y residencias
// ---------------------------------------------------------------------------
const DEFINICION_PERSONAS: Array<[nombres: string, apellidos: string, unidad: string, rol: Residencia['rol'], reside?: boolean]> = [
  ['Maria Camila', 'Restrepo Ossa', 'uni-torre1-402', 'propietario'],
  ['Andres Felipe', 'Gomez Lara', 'uni-torre2-901', 'propietario'],
  ['Luisa Fernanda', 'Marin Castro', 'uni-torre1-201', 'propietario'],
  ['Jorge Enrique', 'Valencia Ruiz', 'uni-torre1-202', 'propietario'],
  ['Sandra Milena', 'Ortiz Pena', 'uni-torre1-301', 'arrendatario'],
  ['Carlos Alberto', 'Duque Mesa', 'uni-torre1-302', 'propietario'],
  ['Paula Andrea', 'Rojas Vega', 'uni-torre1-401', 'propietario'],
  ['Ricardo', 'Salazar Nino', 'uni-torre2-501', 'propietario'],
  ['Diana Patricia', 'Cardenas Leal', 'uni-torre2-502', 'arrendatario'],
  ['Mauricio', 'Bermudez Silva', 'uni-torre2-601', 'propietario'],
  ['Angela Maria', 'Trujillo Pardo', 'uni-torre2-602', 'propietario'],
  ['Hernan Dario', 'Quintero Arias', 'uni-torre2-902', 'propietario'],
  // Los dueños de las unidades arrendadas: propietarios **no residentes**
  // (RN-68). Aprueban las estadías largas de sus arrendatarias (RN-60).
  ['Gustavo Adolfo', 'Mejia Toro', 'uni-torre1-301', 'propietario', false],
  ['Beatriz Elena', 'Franco Rios', 'uni-torre2-502', 'propietario', false],
  // RN-469 — El hijo de María Camila: familiar. Para ver qué no le aparece (Mary, 2026-11-20).
  ['Tomas', 'Restrepo Ossa', 'uni-torre1-402', 'familiar'],
]

const personas: Persona[] = DEFINICION_PERSONAS.map(([nombres, apellidos], i) => ({
  id: `per-${i + 1}`,
  nombres,
  apellidos,
  documento: `${1_010_000_000 + i * 4_137}`,
  email: `${nombres.split(' ')[0].toLowerCase()}.${apellidos.split(' ')[0].toLowerCase()}@correo.com`,
  telefono: `+57 31${i % 10} ${200 + i} ${4000 + i * 7}`,
}))

const residencias: Residencia[] = [
  ...DEFINICION_PERSONAS.map(([, , unidadId, rol, reside], i) => ({
    id: `res-${i + 1}`,
    personaId: `per-${i + 1}`,
    unidadId,
    rol,
    desde: `${new Date().getFullYear() - 2}-03-01`,
    principal: true,
    // Casi todos viven en su unidad; los dueños de las arrendadas, no.
    reside: reside ?? true,
  })),
  // RN-467 — Gustavo tiene dos: la 301 y, con Beatriz, la 502. Así se ve
  // «Mis propiedades» en el demo (Mary, 2026-11-20).
  {
    id: 'res-gustavo-502',
    personaId: 'per-13',
    unidadId: 'uni-torre2-502',
    rol: 'propietario' as const,
    desde: `${new Date().getFullYear() - 1}-06-01`,
    principal: false,
    reside: false,
  },
  // RN-492 — La empleada del hogar de la 402 (decisión 20): Residente Recurrente, sin fecha de fin.
  {
    id: 'res-empleada-402',
    personaId: 'per-empleada',
    unidadId: 'uni-torre1-402',
    rol: 'empleado' as const,
    desde: `${new Date().getFullYear()}-02-01`,
    principal: false,
    reside: true,
  },
  // RN-478 — La inmobiliaria maneja dos unidades arrendadas y el operador, una (Mary, 2026-11-26):
  // cada uno solo ve las unidades que le asignan.
  ...([
    ['res-inmobiliaria-502', 'per-inmobiliaria', 'uni-torre2-502', 'inmobiliaria'],
    ['res-inmobiliaria-301', 'per-inmobiliaria', 'uni-torre1-301', 'inmobiliaria'],
    ['res-operador-602', 'per-operador', 'uni-torre2-602', 'operador'],
  ] as const).map(([id, personaId, unidadId, rol]) => ({
    id,
    personaId,
    unidadId,
    rol,
    desde: `${new Date().getFullYear()}-01-15`,
    principal: false,
    reside: false,
  })),
]

/**
 * RN-478 — El personal y los terceros de la tabla de Mary (2026-11-26). No viven en el edificio:
 * entran a la consola (los de la administración) o a ALICE (la inmobiliaria y el operador).
 */
const PERSONAL: Persona[] = ([
  ['per-auxiliar', 'Natalia', 'Cifuentes Ramos', '1036987456', 'auxiliar@altosdelbosque.co', '+57 320 555 3030'],
  ['per-contador', 'Fernando', 'Ospina Lara', '71654987', 'contabilidad@altosdelbosque.co', '+57 320 555 4040'],
  ['per-revisor', 'Claudia Patricia', 'Mora', '43123987', 'revisoria@contadoresmora.co', '+57 320 555 5050'],
  ['per-piscinero', 'Wilmer', 'Hurtado Gil', '1017456123', 'piscina@altosdelbosque.co', '+57 320 555 6060'],
  ['per-aseo', 'Luz Dary', 'Mosquera', '43987123', 'aseo@altosdelbosque.co', '+57 320 555 7070'],
  ['per-mantenimiento', 'Jhon Fredy', 'Arango', '98654321', 'mantenimiento@altosdelbosque.co', '+57 320 555 8080'],
  ['per-inmobiliaria', 'Inmobiliaria', 'Habitar S.A.S.', '900456789', 'arriendos@habitar.co', '+57 320 555 9090'],
  ['per-operador', 'Estadías', 'Medellín S.A.S.', '901234567', 'reservas@estadiasmedellin.co', '+57 320 555 9191'],
  // RN-367 — El visitante de la 402 tiene su cuenta de IDIKY: con ella ve su pase en ALICE.
  ['per-visitante', 'Juan Sebastian', 'Restrepo', '1023456789', '', '+57 311 555 4545'],
  // RN-492 — La empleada del hogar de la 402, interna: sin fecha de fin (Mary, 2026-12-02).
  ['per-empleada', 'Rosa Elena', 'Quintero', '43123987', '', '+57 315 555 7070'],
] as const).map(([id, nombres, apellidos, documento, email, telefono]) => ({ id, nombres, apellidos, documento, email, telefono }))

/**
 * El portero del turno de la manana.
 *
 * No es residente: no tiene unidad ni residencia, y por eso no esta en
 * `DEFINICION_PERSONAS`. Trabaja para la empresa de vigilancia (RN-52).
 */
const portero: Persona = {
  id: 'per-porteria',
  nombres: 'Jairo Alberto',
  apellidos: 'Pineda Cortes',
  documento: '79456123',
  email: 'porteria@altosdelbosque.co',
  telefono: '+57 320 555 2020',
}

/** El administrador de la copropiedad. */
const administrador: Persona = {
  id: 'per-admin',
  nombres: 'Olga Lucia',
  apellidos: 'Henao Vargas',
  documento: '52987412',
  email: 'administracion@altosdelbosque.co',
  telefono: '+57 320 555 1010',
}

// ---------------------------------------------------------------------------
// Zonas comunes
// ---------------------------------------------------------------------------

/**
 * Una «foto» ilustrativa para el demo (RN-104): un SVG con un color, unas
 * formas y el rotulo «Foto ilustrativa del demo». No es una fotografia y lo
 * dice; existe para que la galeria se vea con algo antes de que la
 * administracion cargue las fotos reales. Pesa menos de 1 KB.
 */
function fotoIlustrativa(titulo: string, colorA: string, colorB: string, adjuntadoEn: string): Soporte {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${colorA}"/><stop offset="1" stop-color="${colorB}"/></linearGradient></defs>` +
    `<rect width="800" height="600" fill="url(#g)"/>` +
    `<rect x="60" y="380" width="680" height="120" rx="12" fill="rgba(255,255,255,0.22)"/>` +
    `<rect x="120" y="300" width="160" height="80" rx="10" fill="rgba(255,255,255,0.35)"/>` +
    `<rect x="520" y="280" width="200" height="100" rx="10" fill="rgba(255,255,255,0.3)"/>` +
    `<circle cx="660" cy="120" r="48" fill="rgba(255,255,255,0.45)"/>` +
    `<text x="400" y="200" text-anchor="middle" font-family="sans-serif" font-size="44" font-weight="700" fill="#fff">${titulo}</text>` +
    `<text x="400" y="560" text-anchor="middle" font-family="sans-serif" font-size="22" fill="rgba(255,255,255,0.85)">Foto ilustrativa del demo</text>` +
    `</svg>`
  return { imagen: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`, adjuntadoEn }
}

const zonasComunes: ZonaComun[] = [
  {
    id: 'zon-salon',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Salón social',
    descripcion: 'Salón para reuniones y celebraciones, con cocineta y baño.',
    icono: 'salon',
    fotos: [
      fotoIlustrativa('Salón social', '#1d2e7a', '#4b5fb8', '2026-09-01T10:00:00.000Z'),
      fotoIlustrativa('Cocineta y baño', '#812485', '#c41e8c', '2026-09-01T10:05:00.000Z'),
    ],
    especificaciones:
      'Incluye 8 mesas y 40 sillas\nCocineta con nevera, microondas y estufa de dos puestos\nBaño para invitados\nSonido y decoración los pone el residente\nSe entrega limpio y se devuelve limpio antes de las 9:00 p. m.',
    aforo: 40,
    requiereAprobacion: true,
    horaInicio: '09:00',
    horaFin: '21:00',
    duracionBloqueHoras: 4,
    anticipacionMinimaHoras: 48,
    cupoMensualPorUnidad: 2,
    // RN-109, RN-110 — El salon es la zona que en casi todos los conjuntos cuesta.
    valorUso: 80000,
    deposito: 200000,
    respaldoCobro: { origen: 'reglamento', referencia: 'Artículo 42' },
    multaNoCancelar: { conceptoId: 'cs-6', horasParaCancelar: 48 },
    // RN-128 — Hasta 12 horas antes se cancela (con multa si faltan menos de 48); después, no.
    horasLimiteCancelacion: 12,
  },
  {
    id: 'zon-bbq',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Terraza BBQ',
    descripcion: 'Zona de asados en la terraza de la Torre 2.',
    icono: 'bbq',
    fotos: [fotoIlustrativa('Terraza BBQ', '#a6620a', '#e0a04a', '2026-09-01T10:10:00.000Z')],
    especificaciones:
      'Asador a carbón y mesón de trabajo\nDos mesas con parasol\nEl carbón lo trae el residente\nSin música después de las 10:00 p. m.',
    aforo: 12,
    requiereAprobacion: true,
    horaInicio: '11:00',
    horaFin: '23:00',
    duracionBloqueHoras: 4,
    anticipacionMinimaHoras: 24,
    cupoMensualPorUnidad: 3,
    // Cobra el uso pero no pide deposito: las dos cosas son independientes.
    valorUso: 30000,
    respaldoCobro: { origen: 'reglamento', referencia: 'Artículo 42' },
  },
  {
    id: 'zon-gimnasio',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Gimnasio',
    descripcion: 'Equipos cardiovasculares y de fuerza. Aforo controlado.',
    icono: 'gimnasio',
    fotos: [fotoIlustrativa('Gimnasio', '#0f7a52', '#3fb98a', '2026-09-01T10:15:00.000Z')],
    especificaciones:
      'Dos caminadoras, una elíptica y una bicicleta\nMancuernas de 2 a 20 kg y multifuerza\nToalla obligatoria; se limpia cada equipo al terminar\nMenores de 14 años solo con un adulto',
    aforo: 8,
    requiereAprobacion: false,
    horaInicio: '05:00',
    horaFin: '21:00',
    duracionBloqueHoras: 2,
    anticipacionMinimaHoras: 2,
    cupoMensualPorUnidad: 12,
    // RN-111 — Varias unidades por turno, hasta ocho personas.
    modoUso: 'compartido',
    // RN-114 — De lunes a sabado de 5 a 9; el domingo, solo la mañana.
    horarioSemanal: [
      ...[1, 2, 3, 4, 5, 6].map((dia) => ({ dia, horaInicio: '05:00', horaFin: '21:00' })),
      { dia: 0, horaInicio: '07:00', horaFin: '13:00' },
    ],
  },
  {
    id: 'zon-coworking',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Sala de coworking',
    descripcion: 'Seis puestos de trabajo con internet e impresora.',
    icono: 'coworking',
    aforo: 6,
    requiereAprobacion: false,
    horaInicio: '07:00',
    horaFin: '19:00',
    duracionBloqueHoras: 2,
    anticipacionMinimaHoras: 2,
    cupoMensualPorUnidad: 10,
     modoUso: 'compartido',
  },
  {
    id: 'zon-cancha',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Cancha multiple',
    descripcion: 'Cancha de fútbol y baloncesto con iluminación.',
    icono: 'cancha',
    aforo: 20,
    requiereAprobacion: false,
    horaInicio: '08:00',
    horaFin: '20:00',
    duracionBloqueHoras: 2,
    anticipacionMinimaHoras: 4,
    cupoMensualPorUnidad: 8,
  },
  // RN-470 — Parqueaderos de visitantes (Mary, 2026-11-23): se reservan por turnos y piden la placa.
  {
    id: 'zon-parq-visitantes',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Parqueadero de visitantes',
    descripcion: 'Cuatro cupos en el sótano para los carros de tus visitantes.',
    icono: 'parqueadero',
    especificaciones: 'Un cupo por unidad a la vez\nEl visitante deja el documento en portería\nNo se deja el carro de un día para otro',
    aforo: 4,
    requiereAprobacion: false,
    horaInicio: '07:00',
    horaFin: '22:00',
    duracionBloqueHoras: 3,
    anticipacionMinimaHoras: 1,
    cupoMensualPorUnidad: 8,
    modoUso: 'compartido',
    parqueaderoVisitantes: true,
  },
  // RN-478 — La piscina: el piscinero ve solo sus reservas (Mary, 2026-11-26).
  {
    id: 'zon-piscina',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Piscina',
    descripcion: 'Piscina para adultos y niños, con zona húmeda.',
    icono: 'gimnasio',
    especificaciones: 'Ducha antes de entrar\nMenores de 12 años solo con un adulto\nSe cierra los lunes para mantenimiento',
    aforo: 15,
    requiereAprobacion: false,
    horaInicio: '08:00',
    horaFin: '20:00',
    duracionBloqueHoras: 2,
    anticipacionMinimaHoras: 2,
    cupoMensualPorUnidad: 12,
    modoUso: 'compartido',
    piscina: true,
  },
]

// ---------------------------------------------------------------------------
// Cartera: cuotas y pagos
// ---------------------------------------------------------------------------
function construirCartera(): {
  cuotas: Cuota[]
  pagos: Pago[]
  consecutivoRecibo: number
} {
  const cuotas: Cuota[] = []
  const pagos: Pago[] = []
  let consecutivo = 1

  /** Cuota saldada por completo, con su recibo de caja aplicado. */
  function pagoTotal(cuota: Cuota, medio: Pago['medio'], diasAntes: number): Pago {
    const pago: Pago = {
      id: `pag-${cuota.id}`,
      unidadId: cuota.unidadId,
      valor: cuota.valor,
      medio,
      referencia: `REF${String(400_000 + consecutivo)}`,
      fecha: `${sumarDias(cuota.fechaVencimiento, -diasAntes)}T10:15:00.000Z`,
      estado: 'aplicado',
      origen: 'administracion',
      recibo: numeroRecibo(consecutivo),
      imputaciones: [{ cuotaId: cuota.id, valor: cuota.valor }],
      saldoAFavor: 0,
      fechaAplicacion: `${sumarDias(cuota.fechaVencimiento, -diasAntes)}T10:15:00.000Z`,
      registradoPor: 'Sistema',
    }
    cuota.saldo = 0
    cuota.estado = 'pagada'
    consecutivo += 1
    return pago
  }

  // Periodos: tres anteriores, el actual y el proximo (facturacion anticipada).
  const periodos = [-3, -2, -1, 0, 1].map(periodoRelativo)
  const periodoActual = periodoRelativo(0)
  const periodoExtraordinaria = periodoRelativo(-1)

  for (const unidad of unidades) {
    const periodosEnMora = MORA_POR_UNIDAD[unidad.id] ?? 0
    // Los periodos en mora son los ultimos `periodosEnMora` hasta el actual.
    const indiceActual = periodos.indexOf(periodoActual)
    const desdeMora = indiceActual - periodosEnMora + 1

    periodos.forEach((periodo, indice) => {
      const alDiaTotal = UNIDADES_SIN_SALDO.includes(unidad.id)
      const esFuturo = indice > indiceActual && !alDiaTotal
      const enMora = periodosEnMora > 0 && indice >= desdeMora && indice <= indiceActual
      const pagada = !esFuturo && !enMora
      const valor = Math.round(unidad.coeficiente * VALOR_POR_COEFICIENTE)

      const cuota: Cuota = {
        id: `cuo-${unidad.id}-${periodo}`,
        unidadId: unidad.id,
        periodo,
        tipo: 'ordinaria',
        concepto: 'Cuota de administración',
        valor,
        saldo: valor,
        fechaVencimiento: vencimientoDelPeriodo(periodo),
        estado: 'pendiente',
      }

      if (pagada) pagos.push(pagoTotal(cuota, indice % 2 === 0 ? 'pse' : 'transferencia', 3))
      cuotas.push(cuota)
    })

    // Cuota extraordinaria prorrateada por coeficiente (RN-05).
    const valorExtra = Math.round((EXTRAORDINARIA_TOTAL * unidad.coeficiente) / 100)
    const extraordinaria: Cuota = {
      id: `cuo-${unidad.id}-extra`,
      unidadId: unidad.id,
      periodo: periodoExtraordinaria,
      tipo: 'extraordinaria',
      concepto: 'Extraordinaria: impermeabilización de cubiertas',
      valor: valorExtra,
      saldo: valorExtra,
      fechaVencimiento: vencimientoDelPeriodo(periodoExtraordinaria),
      estado: 'pendiente',
      // El respaldo viaja en cada cuota: es lo que el copropietario lee cuando
      // le aparece un cobro que no esperaba (RN-46, RN-47, RN-48).
      origen: 'asamblea',
      referencia: 'Asamblea extraordinaria del 14 de febrero',
      justificacion:
        'Impermeabilización de las cubiertas de las dos torres, aprobada por unanimidad tras las filtraciones del invierno. El recaudo se destina exclusivamente a esa obra.',
    }
    if (periodosEnMora === 0) pagos.push(pagoTotal(extraordinaria, 'transferencia', 5))
    cuotas.push(extraordinaria)
  }

  // -------------------------------------------------------------------------
  // Casos que el demo necesita mostrar desde el primer arranque
  // -------------------------------------------------------------------------

  // 1. Un abono parcial ya aplicado: la extraordinaria de la unidad en mora
  //    quedo a medias, para que se vea el estado `abonada` (RN-75).
  const extraEnMora = cuotas.find((c) => c.id === 'cuo-uni-torre2-901-extra')
  if (extraEnMora) {
    const abono = Math.round(extraEnMora.valor * 0.4)
    pagos.push({
      id: 'pag-abono-parcial',
      unidadId: extraEnMora.unidadId,
      valor: abono,
      medio: 'transferencia',
      referencia: 'REF554120',
      fecha: `${sumarDias(hoyISO(), -12)}T15:40:00.000Z`,
      estado: 'aplicado',
      origen: 'residente',
      conceptoInformado: 'Primer contado de la cuota extraordinaria de cubiertas.',
      cuotasInformadas: [extraEnMora.id],
      reportadoPor: 'per-2',
      recibo: numeroRecibo(consecutivo),
      imputaciones: [{ cuotaId: extraEnMora.id, valor: abono }],
      saldoAFavor: 0,
      fechaAplicacion: `${sumarDias(hoyISO(), -12)}T16:05:00.000Z`,
      registradoPor: 'Olga Lucia Henao',
    })
    extraEnMora.saldo = extraEnMora.valor - abono
    extraEnMora.estado = 'abonada'
    consecutivo += 1
  }

  // 2. Un abono parcial sobre una cuota que todavia no vence: es el unico caso
  //    en que se ve el estado `abonada`, porque una cuota vencida se sigue
  //    reportando como vencida aunque tenga abonos (RN-04 manda sobre RN-75).
  const proximaAlDia = cuotas.find(
    (c) => c.unidadId === 'uni-torre1-402' && c.periodo === periodoRelativo(1),
  )
  if (proximaAlDia) {
    const abono = Math.round(proximaAlDia.valor * 0.5)
    pagos.push({
      id: 'pag-abono-anticipado',
      unidadId: proximaAlDia.unidadId,
      valor: abono,
      medio: 'pse',
      referencia: 'REF554980',
      fecha: `${sumarDias(hoyISO(), -2)}T09:10:00.000Z`,
      estado: 'aplicado',
      origen: 'residente',
      conceptoInformado: 'Adelanto de la mitad de la cuota del mes entrante.',
      cuotasInformadas: [proximaAlDia.id],
      reportadoPor: 'per-1',
      recibo: numeroRecibo(consecutivo),
      imputaciones: [{ cuotaId: proximaAlDia.id, valor: abono }],
      saldoAFavor: 0,
      fechaAplicacion: `${sumarDias(hoyISO(), -2)}T09:12:00.000Z`,
      registradoPor: 'Olga Lucia Henao',
    })
    proximaAlDia.saldo = proximaAlDia.valor - abono
    proximaAlDia.estado = 'abonada'
    consecutivo += 1
  }

  // 3. Dos abonos informados por propietarios y todavia sin conciliar, para que
  //    la bandeja del administrador no arranque vacia (RN-79).
  pagos.unshift(
    {
      id: 'pag-reportado-1',
      unidadId: 'uni-torre2-901',
      valor: 180_000,
      medio: 'transferencia',
      referencia: 'CONS-88213',
      fecha: `${sumarDias(hoyISO(), -1)}T08:20:00.000Z`,
      estado: 'reportado',
      origen: 'residente',
      conceptoInformado:
        'Consigne para ponerme al día con las dos cuotas de administración más viejas.',
      cuotasInformadas: [],
      reportadoPor: 'per-2',
      imputaciones: [],
      saldoAFavor: 0,
      registradoPor: 'Andres Felipe Gomez',
    },
    {
      id: 'pag-reportado-2',
      unidadId: 'uni-torre1-302',
      valor: 95_000,
      medio: 'efectivo',
      referencia: 'RECIBIDO-PORTERIA',
      fecha: `${sumarDias(hoyISO(), -3)}T17:05:00.000Z`,
      estado: 'reportado',
      origen: 'residente',
      conceptoInformado: 'Abono a la cuota de administración del mes pasado.',
      cuotasInformadas: [],
      reportadoPor: 'per-1',
      imputaciones: [],
      saldoAFavor: 0,
      registradoPor: 'Residente Torre 1 apto 302',
    },
  )

  return { cuotas, pagos, consecutivoRecibo: consecutivo }
}

// ---------------------------------------------------------------------------
// Reservas, PQRS, comunicados, correspondencia y visitantes
// ---------------------------------------------------------------------------
function construirReservas(): Reserva[] {
  const hoy = hoyISO()
  return [
    {
      id: 'rsv-1',
      zonaId: 'zon-salon',
      unidadId: 'uni-torre1-402',
      personaId: 'per-1',
      fecha: sumarDias(hoy, 6),
      horaInicio: '13:00',
      horaFin: '17:00',
      estado: 'confirmada',
      creadaEn: `${sumarDias(hoy, -2)}T18:20:00.000Z`,
      personas: 30,
      valorUso: 80000,
      deposito: 200000,
      horasLimiteCancelacion: 12,
    },
    {
      id: 'rsv-2',
      zonaId: 'zon-bbq',
      unidadId: 'uni-torre1-202',
      personaId: 'per-4',
      fecha: sumarDias(hoy, 3),
      horaInicio: '15:00',
      horaFin: '19:00',
      estado: 'solicitada',
      creadaEn: `${sumarDias(hoy, -1)}T20:05:00.000Z`,
      valorUso: 30000,
    },
    {
      id: 'rsv-3',
      zonaId: 'zon-salon',
      unidadId: 'uni-torre2-501',
      personaId: 'per-8',
      fecha: sumarDias(hoy, 9),
      horaInicio: '17:00',
      horaFin: '21:00',
      estado: 'solicitada',
      creadaEn: `${sumarDias(hoy, -1)}T08:40:00.000Z`,
      valorUso: 80000,
      deposito: 200000,
      horasLimiteCancelacion: 12,
    },
    {
      id: 'rsv-4',
      zonaId: 'zon-coworking',
      unidadId: 'uni-torre1-402',
      personaId: 'per-1',
      fecha: sumarDias(hoy, -5),
      horaInicio: '09:00',
      horaFin: '11:00',
      estado: 'confirmada',
      creadaEn: `${sumarDias(hoy, -8)}T11:00:00.000Z`,
    },
    // RN-116 — Una de hoy, para que portería vea a quién dejar entrar.
    {
      id: 'rsv-5',
      zonaId: 'zon-bbq',
      unidadId: 'uni-torre1-202',
      personaId: 'per-4',
      fecha: hoy,
      horaInicio: '19:00',
      horaFin: '23:00',
      estado: 'confirmada',
      creadaEn: `${sumarDias(hoy, -3)}T10:00:00.000Z`,
      personas: 10,
      valorUso: 30000,
      invitados: ['Ana María Gómez', 'Carlos Ruiz', 'Lucía Pardo'],
    },
    // RN-111 — Dos unidades comparten el gimnasio mañana a las 7: quedan 3 cupos.
    {
      id: 'rsv-6',
      zonaId: 'zon-gimnasio',
      unidadId: 'uni-torre1-202',
      personaId: 'per-4',
      fecha: sumarDias(hoy, 1),
      horaInicio: '07:00',
      horaFin: '09:00',
      estado: 'confirmada',
      creadaEn: `${sumarDias(hoy, -1)}T19:00:00.000Z`,
      personas: 2,
    },
    {
      id: 'rsv-7',
      zonaId: 'zon-gimnasio',
      unidadId: 'uni-torre2-501',
      personaId: 'per-8',
      fecha: sumarDias(hoy, 1),
      horaInicio: '07:00',
      horaFin: '09:00',
      estado: 'confirmada',
      creadaEn: `${sumarDias(hoy, -1)}T21:30:00.000Z`,
      personas: 3,
    },
    // RN-112 — El salón mañana: cancelarla hoy está dentro de las 48 horas con multa.
    {
      id: 'rsv-8',
      zonaId: 'zon-salon',
      unidadId: 'uni-torre1-402',
      personaId: 'per-1',
      fecha: sumarDias(hoy, 1),
      horaInicio: '17:00',
      horaFin: '21:00',
      estado: 'confirmada',
      creadaEn: `${sumarDias(hoy, -10)}T09:00:00.000Z`,
      personas: 20,
      valorUso: 80000,
      deposito: 200000,
      horasLimiteCancelacion: 12,
    },
    // RN-119 a RN-121 — Dos turnos ya pasados, para cerrar desde la consola:
    // el salón, con el depósito recibido; la terraza, para el «no se presentó».
    {
      id: 'rsv-9',
      zonaId: 'zon-salon',
      unidadId: 'uni-torre1-202',
      personaId: 'per-4',
      fecha: sumarDias(hoy, -2),
      horaInicio: '13:00',
      horaFin: '17:00',
      estado: 'confirmada',
      creadaEn: `${sumarDias(hoy, -12)}T15:00:00.000Z`,
      personas: 25,
      valorUso: 80000,
      deposito: 200000,
      horasLimiteCancelacion: 12,
      depositoRecibidoEn: `${sumarDias(hoy, -3)}T16:00:00.000Z`,
    },
    {
      id: 'rsv-10',
      zonaId: 'zon-bbq',
      unidadId: 'uni-torre2-501',
      personaId: 'per-8',
      fecha: sumarDias(hoy, -3),
      horaInicio: '15:00',
      horaFin: '19:00',
      estado: 'confirmada',
      creadaEn: `${sumarDias(hoy, -9)}T12:00:00.000Z`,
      personas: 8,
      valorUso: 30000,
    },
    // RN-122 — Nadie la contestó y su turno ya pasó: vence al abrir el demo.
    {
      id: 'rsv-11',
      zonaId: 'zon-salon',
      unidadId: 'uni-torre2-501',
      personaId: 'per-8',
      fecha: sumarDias(hoy, -1),
      horaInicio: '09:00',
      horaFin: '13:00',
      estado: 'solicitada',
      creadaEn: `${sumarDias(hoy, -6)}T14:00:00.000Z`,
      personas: 15,
      valorUso: 80000,
      deposito: 200000,
      horasLimiteCancelacion: 12,
    },
    // RN-122 — Por aprobar y a menos de 48 horas: sale en la alerta del tablero.
    {
      id: 'rsv-12',
      zonaId: 'zon-bbq',
      unidadId: 'uni-torre1-402',
      personaId: 'per-1',
      fecha: sumarDias(hoy, 1),
      horaInicio: '11:00',
      horaFin: '15:00',
      estado: 'solicitada',
      creadaEn: `${sumarDias(hoy, -1)}T09:00:00.000Z`,
      personas: 6,
      valorUso: 30000,
    },
  ]
}

function construirPqrs(): { pqrs: Pqrs[]; consecutivo: number } {
  const hoy = hoyISO()
  const anio = hoy.slice(0, 4)
  const pqrs: Pqrs[] = [
    {
      id: 'pqr-1',
      radicado: `PQRS-${anio}-0001`,
      copropiedadId: COPROPIEDAD_ID,
      unidadId: 'uni-torre1-402',
      personaId: 'per-1',
      tipo: 'reclamo',
      categoria: 'mantenimiento',
      asunto: 'Filtración de agua en el baño social',
      descripcion:
        'Desde la semana pasada baja agua por el techo del baño social. Parece venir del apartamento de arriba o de una tubería común.',
      estado: 'en_gestion',
      fechaRadicacion: `${sumarDias(hoy, -9)}T14:30:00.000Z`,
      fechaLimite: sumarDias(hoy, 6),
      mensajes: [
        {
          id: 'msg-1',
          autor: 'administracion',
          autorNombre: 'Olga Lucia Henao',
          texto:
            'Recibido. Programamos visita del plomero para el próximo martes entre 8 y 10 de la mañana.',
          fecha: `${sumarDias(hoy, -7)}T09:10:00.000Z`,
        },
      ],
    },
    {
      id: 'pqr-2',
      radicado: `PQRS-${anio}-0002`,
      copropiedadId: COPROPIEDAD_ID,
      unidadId: 'uni-torre2-601',
      personaId: 'per-10',
      tipo: 'queja',
      categoria: 'convivencia',
      asunto: 'Ruido después de las 11 de la noche',
      descripcion:
        'El apartamento vecino hace reuniones con musica alta entre semana. Ya se hablo directamente sin resultado.',
      estado: 'abierta',
      fechaRadicacion: `${sumarDias(hoy, -2)}T22:45:00.000Z`,
      fechaLimite: sumarDias(hoy, 13),
      mensajes: [],
    },
    {
      id: 'pqr-3',
      radicado: `PQRS-${anio}-0003`,
      copropiedadId: COPROPIEDAD_ID,
      unidadId: 'uni-torre1-201',
      personaId: 'per-3',
      tipo: 'peticion',
      categoria: 'seguridad',
      asunto: 'Camara del parqueadero sin cobertura',
      descripcion: 'La camara del sotano no cubre la rampa de entrada. Solicito revisar el angulo.',
      estado: 'resuelta',
      fechaRadicacion: `${sumarDias(hoy, -25)}T10:00:00.000Z`,
      fechaLimite: sumarDias(hoy, -10),
      mensajes: [
        {
          id: 'msg-2',
          autor: 'administracion',
          autorNombre: 'Olga Lucia Henao',
          texto: 'Se reorientaron dos camaras del sotano. Queda cubierta la rampa completa.',
          fecha: `${sumarDias(hoy, -18)}T16:20:00.000Z`,
        },
      ],
      // RN-464 — Calificada por quien la radicó.
      calificacion: {
        puntaje: 5,
        comentario: 'Respondieron rápido y quedó bien.',
        personaId: 'per-3',
        fecha: `${sumarDias(hoy, -17)}T12:00:00.000Z`,
      },
    },
    {
      id: 'pqr-4',
      radicado: `PQRS-${anio}-0004`,
      copropiedadId: COPROPIEDAD_ID,
      unidadId: 'uni-torre2-901',
      personaId: 'per-2',
      tipo: 'reclamo',
      categoria: 'administracion',
      asunto: 'Cobro de intereses que no reconozco',
      descripcion: 'En mi estado de cuenta aparece un valor que no corresponde a lo acordado.',
      estado: 'abierta',
      fechaRadicacion: `${sumarDias(hoy, -20)}T08:00:00.000Z`,
      fechaLimite: sumarDias(hoy, -5),
      mensajes: [],
    },
  ]
  return { pqrs, consecutivo: pqrs.length + 1 }
}

/**
 * 18 — proyectos: la obra que paga la extraordinaria, con su avance (CU-A-28).
 *
 * Es la misma cubierta de la cuota extraordinaria y de la asamblea en curso:
 * el demo cuenta una sola historia, y el tablero es donde el propietario ve
 * en que se esta yendo su plata.
 */
function construirProyectos(): Proyecto[] {
  const hoy = hoyISO()
  return [
    {
      id: 'pro-cubierta',
      copropiedadId: COPROPIEDAD_ID,
      nombre: 'Impermeabilización de cubiertas',
      descripcion:
        'Retiro del manto deteriorado, reparación de las grietas de la placa y aplicación de manto asfáltico nuevo en las cubiertas de las dos torres. Se financia con la cuota extraordinaria aprobada por la asamblea.',
      responsable: 'Impermeabilizaciones del Norte S. A. S.',
      fechaInicio: sumarDias(hoy, -20),
      fechaFinPrevista: sumarDias(hoy, 40),
      presupuesto: 40000000,
      financiacion: { fuente: 'cuota_extraordinaria', detalle: 'Aprobada por la asamblea general' },
      avances: [
        {
          id: 'avn-1',
          fecha: `${sumarDias(hoy, -18)}T15:30:00.000Z`,
          porcentaje: 15,
          titulo: 'Retiro del manto viejo en la Torre 1',
          detalle: 'Se retiró el manto deteriorado de la cubierta de la Torre 1 y se limpió la placa.',
          registradoPor: 'per-admin',
          pagado: 12000000,
        },
        {
          id: 'avn-2',
          fecha: `${sumarDias(hoy, -6)}T16:10:00.000Z`,
          porcentaje: 40,
          titulo: 'Reparación de grietas y sellado de juntas',
          detalle:
            'Se repararon las grietas de la placa de la Torre 1 y se selló la junta de dilatación. La semana entrante empieza la Torre 2.',
          registradoPor: 'per-admin',
          pagado: 18000000,
        },
      ],
      // RN-239 — Una pregunta ya respondida: la ven todos, sin el nombre de quien preguntó.
      preguntas: [
        {
          id: 'prg-1',
          personaId: 'per-2',
          unidadId: 'uni-torre2-901',
          texto: '¿Durante la obra se puede seguir usando la terraza de la Torre 2?',
          fecha: `${sumarDias(hoy, -5)}T13:00:00.000Z`,
          respuesta: {
            texto: 'Sí, hasta que empiece la Torre 2. Avisaremos con una semana de anticipación cuando se cierre.',
            respondidoPor: 'per-admin',
            fecha: `${sumarDias(hoy, -4)}T10:00:00.000Z`,
          },
        },
      ],
      creadoPor: 'per-admin',
      creadoEn: `${sumarDias(hoy, -22)}T14:00:00.000Z`,
    },
    // La obra callada: tres semanas sin avance, para que el tablero del
    // administrador abra con la alerta de RN-102 (Mary, 2026-10-01).
    {
      id: 'pro-fachada',
      copropiedadId: COPROPIEDAD_ID,
      nombre: 'Pintura de fachadas',
      descripcion:
        'Lavado, resane y pintura de las fachadas de las dos torres, con el color aprobado por el consejo. Se paga con el fondo de imprevistos.',
      responsable: 'Pinturas y Acabados Ltda.',
      fechaInicio: sumarDias(hoy, -35),
      fechaFinPrevista: sumarDias(hoy, 25),
      presupuesto: 18000000,
      financiacion: { fuente: 'fondo_imprevistos' },
      avances: [
        {
          id: 'avn-3',
          fecha: `${sumarDias(hoy, -21)}T14:20:00.000Z`,
          porcentaje: 30,
          titulo: 'Lavado y resane de la fachada norte de la Torre 1',
          detalle: 'Se lavó a presión la fachada norte y se resanaron las fisuras. Falta la pintura.',
          registradoPor: 'per-admin',
        },
      ],
      creadoPor: 'per-admin',
      creadoEn: `${sumarDias(hoy, -36)}T09:00:00.000Z`,
    },
  ]
}

function construirComunicados(): Comunicado[] {
  const hoy = hoyISO()
  return [
    // RN-493 — Un aviso a un piso, con sus dúplex: le llega también al 501, que sube al piso 6.
    {
      id: 'com-piso-6',
      copropiedadId: COPROPIEDAD_ID,
      titulo: 'Revisión de tuberías en el piso 6 de la Torre 2',
      cuerpo:
        'El jueves, de 9:00 a. m. a 12:00 m., el plomero revisa las tuberías del piso 6 de la Torre 2 por una filtración. Puede haber cortes de agua cortos en ese piso.',
      categoria: 'mantenimiento',
      fijado: false,
      fechaPublicacion: `${sumarDias(hoy, -1)}T15:00:00.000Z`,
      vigenteHasta: sumarDias(hoy, 5),
      autor: 'Administración',
      leidoPor: [],
      destino: { alcance: 'piso', torre: 'Torre 2', piso: 6, incluirDuplex: true },
    },
    {
      id: 'com-1',
      copropiedadId: COPROPIEDAD_ID,
      titulo: 'Corte programado de agua el sábado',
      cuerpo:
        'El próximo sábado, entre las 8:00 a. m. y la 1:00 p. m., se suspendera el suministro de agua en las dos torres por mantenimiento de los tanques. Recomendamos almacenar el agua necesaria la noche anterior.',
      categoria: 'urgente',
      fijado: true,
      fechaPublicacion: `${sumarDias(hoy, -1)}T17:00:00.000Z`,
      vigenteHasta: sumarDias(hoy, 7),
      autor: 'Administración',
      leidoPor: [],
    },
    {
      id: 'com-2',
      copropiedadId: COPROPIEDAD_ID,
      titulo: 'Convocatoria a asamblea ordinaria',
      cuerpo:
        'Se convoca a todos los copropietarios a la asamblea ordinaria que se realizará en el salón social. Orden del día: informe de gestión, estados financieros, presupuesto y elección del consejo de administración. Quien no pueda asistir puede dar poder desde la app.',
      categoria: 'asamblea',
      fijado: true,
      fechaPublicacion: `${sumarDias(hoy, -6)}T12:00:00.000Z`,
      vigenteHasta: sumarDias(hoy, 20),
      autor: 'Administración',
      leidoPor: [],
    },
    {
      id: 'com-3',
      copropiedadId: COPROPIEDAD_ID,
      titulo: 'Mantenimiento de ascensores Torre 2',
      cuerpo:
        'El ascensor 2 de la Torre 2 estará fuera de servicio el jueves durante toda la mañana por mantenimiento preventivo. Agradecemos su comprensión.',
      categoria: 'mantenimiento',
      fijado: false,
      fechaPublicacion: `${sumarDias(hoy, -3)}T09:30:00.000Z`,
      autor: 'Administración',
      leidoPor: [],
    },
    {
      id: 'com-4',
      copropiedadId: COPROPIEDAD_ID,
      titulo: 'Nuevo horario del gimnasio',
      cuerpo:
        'A partir de este mes el gimnasio abre a las 5:00 a. m. y cierra a las 9:00 p. m. Recuerden reservar su franja desde la aplicación y respetar el aforo de 8 personas.',
      categoria: 'general',
      fijado: false,
      fechaPublicacion: `${sumarDias(hoy, -12)}T15:00:00.000Z`,
      autor: 'Administración',
      leidoPor: [],
    },
  ]
}

function construirCorrespondencia(): Correspondencia[] {
  const hoy = hoyISO()
  return [
    {
      id: 'cor-1',
      unidadId: 'uni-torre1-402',
      tipo: 'paquete',
      remitente: 'Mercado en linea',
      observaciones: 'Caja mediana, se recibe en portería principal.',
      fechaRecepcion: `${sumarDias(hoy, -1)}T11:20:00.000Z`,
      registradoPor: 'Jairo Alberto Pineda',
      estado: 'en_porteria',
    },
    {
      id: 'cor-2',
      unidadId: 'uni-torre1-402',
      tipo: 'carta',
      remitente: 'Notaria 12',
      observaciones: 'Sobre certificado.',
      fechaRecepcion: `${sumarDias(hoy, -8)}T16:00:00.000Z`,
      registradoPor: 'Jairo Alberto Pineda',
      estado: 'entregada',
      recibidoPor: 'Maria Camila Restrepo',
      fechaEntrega: `${sumarDias(hoy, -7)}T19:10:00.000Z`,
    },
    {
      id: 'cor-3',
      unidadId: 'uni-torre2-901',
      tipo: 'domicilio',
      remitente: 'Farmacia del barrio',
      observaciones: 'Requiere refrigeración.',
      fechaRecepcion: `${sumarDias(hoy, 0)}T08:45:00.000Z`,
      registradoPor: 'Jairo Alberto Pineda',
      estado: 'en_porteria',
    },
    {
      id: 'cor-4',
      unidadId: 'uni-torre1-201',
      tipo: 'paquete',
      remitente: 'Tienda de tecnologia',
      observaciones: '',
      fechaRecepcion: `${sumarDias(hoy, -2)}T13:05:00.000Z`,
      registradoPor: 'Jairo Alberto Pineda',
      estado: 'en_porteria',
    },
  ]
}

function construirVisitantes(): Visitante[] {
  const hoy = hoyISO()
  return [
    // RN-492 — El pase de la empleada del hogar: de 7 a. m. a 6 p. m., sin fecha de fin.
    {
      id: 'vis-empleada',
      unidadId: 'uni-torre1-402',
      personaId: 'per-1',
      nombre: 'Rosa Elena Quintero',
      documento: '43123987',
      vigenciaDesde: sumarDias(hoy, -60),
      vigenciaHasta: sumarDias(hoy, 3650),
      codigo: 'IDK-7R2QE',
      recurrente: true,
      horaDesde: '07:00',
      horaHasta: '18:00',
      personaVisitanteId: 'per-empleada',
      estado: 'activo',
      creadoEn: `${sumarDias(hoy, -60)}T14:00:00.000Z`,
    },
    {
      id: 'vis-1',
      unidadId: 'uni-torre1-402',
      personaId: 'per-1',
      nombre: 'Juan Sebastian Restrepo',
      documento: '1023456789',
      placa: 'HKL45D',
      vigenciaDesde: hoy,
      vigenciaHasta: sumarDias(hoy, 2),
      codigo: 'IDK-4F7Q2',
      recurrente: false,
      // RN-367, RN-392 — Entra con su ALICE y de 8 a. m. a 8 p. m. (adoptadas por Mary, 2026-11-27).
      horaDesde: '08:00',
      horaHasta: '20:00',
      personaVisitanteId: 'per-visitante',
      estado: 'activo',
      creadoEn: `${sumarDias(hoy, -1)}T19:00:00.000Z`,
    },
    {
      id: 'vis-2',
      unidadId: 'uni-torre1-402',
      personaId: 'per-1',
      nombre: 'Marta Lucia Ossa',
      documento: '41567890',
      vigenciaDesde: sumarDias(hoy, -10),
      vigenciaHasta: sumarDias(hoy, -8),
      codigo: 'IDK-9B3XT',
      recurrente: false,
      estado: 'activo',
      creadoEn: `${sumarDias(hoy, -11)}T10:00:00.000Z`,
    },
  ]
}

// ---------------------------------------------------------------------------
// Asambleas — CU-R-13, CU-R-20
//
// Tres, a proposito, para que se vean los tres momentos: una en curso donde se
// puede votar, una convocada que todavia no abre votaciones, y una cerrada con
// su resultado. Hay ordinaria y extraordinaria porque en las dos se vota.
// ---------------------------------------------------------------------------

/**
 * Fecha y hora completas a partir de un desplazamiento en dias.
 *
 * Con el desfase de Colombia escrito, no en UTC: una asamblea sembrada a las
 * 19:00Z se mostraba «14:00», que es la hora equivocada y ademas la del error de
 * zona horaria que ya se corrigio una vez en este demo.
 */
function fechaHoraRelativa(dias: number, hora: string): string {
  return `${sumarDias(hoyISO(), dias)}T${hora}:00-05:00`
}

const ASAMBLEA_EN_CURSO = 'asa-extra-cubierta'
const ASAMBLEA_CONVOCADA = 'asa-ordinaria-anual'
const ASAMBLEA_CERRADA = 'asa-ordinaria-anterior'

const asambleas: Asamblea[] = [
  {
    id: ASAMBLEA_EN_CURSO,
    copropiedadId: COPROPIEDAD_ID,
    tipo: 'extraordinaria',
    titulo: 'Asamblea extraordinaria — obras de la cubierta',
    fechaHora: fechaHoraRelativa(0, '19:00'),
    modalidad: 'mixta',
    numeroConvocatoria: 1,
    lugar: 'Salón social, Torre 1',
    // Con ADR-0007 el enlace es el de la herramienta que la copropiedad ya usa.
    // Se ve asi a proposito: es lo que hace evidente que el video no es de Idiky.
    enlaceTransmision: 'https://meet.google.com/idiky-demo-asm',
    estado: 'instalada',
    // RN-215 — Se instaló con las seis unidades que habían llegado a las 19:13.
    quorumAlInstalar: { unidades: 6, coeficiente: 51.8, en: fechaHoraRelativa(0, '19:15') },
    citacion: 'Citación 003 del consejo de administración',
    ordenDelDia: [
      {
        id: 'pun-ex-1',
        orden: 1,
        titulo: 'Verificación del quórum e instalación',
        descripcion: 'Registro de asistentes y representados, y lectura del orden del día.',
        seVota: false,
      },
      {
        id: 'pun-ex-2',
        orden: 2,
        titulo: 'Cuota extraordinaria para impermeabilizar la cubierta',
        // Ley 675 art. 46: una extraordinaria que supere cuatro veces las
        // expensas mensuales necesarias exige el 70 % del coeficiente del
        // edificio. $ 40.000.000 contra ~$ 4.500.000 al mes: lo supera de sobra.
        mayoria: 'calificada' as const,
        descripcion:
          'Se somete a consideración una cuota extraordinaria de $40.000.000, prorrateada por coeficiente, con destinación exclusiva a la impermeabilización de la cubierta de las dos torres.',
        seVota: true,
      },
      {
        id: 'pun-ex-3',
        orden: 3,
        titulo: 'Contratista de la obra',
        descripcion:
          'Tres propuestas recibidas. La ganadora ejecuta la obra bajo supervisión del consejo.',
        seVota: true,
      },
      {
        // RN-211 — Una decisión que **no** es económica: en un conjunto de
        // vivienda se vota una unidad, un voto (C-522 de 2002).
        id: 'pun-ex-4',
        orden: 4,
        titulo: 'Mascotas en las zonas comunes',
        descripcion:
          'Propuesta del consejo: las mascotas pueden circular por las zonas comunes con traílla, salvo en la piscina y el gimnasio.',
        seVota: true,
      },
    ],
  },
  {
    id: ASAMBLEA_CONVOCADA,
    copropiedadId: COPROPIEDAD_ID,
    tipo: 'ordinaria',
    titulo: 'Asamblea ordinaria anual',
    fechaHora: fechaHoraRelativa(22, '18:30'),
    modalidad: 'presencial',
    numeroConvocatoria: 1,
    lugar: 'Salón social, Torre 1',
    estado: 'convocada',
    citacion: 'Convocatoria 001 de la administración',
    // RN-473 — Una pregunta ya respondida antes de la reunión.
    preguntas: [
      {
        id: 'pra-1',
        personaId: 'per-13',
        unidadId: 'uni-torre1-301',
        puntoId: 'pun-or-3',
        texto: '¿El presupuesto incluye el cambio de las bombas del agua?',
        fecha: `${sumarDias(hoyISO(), -2)}T14:00:00.000Z`,
        respuesta: {
          texto: 'Sí: está en el rubro de mantenimiento, por 18 millones. El detalle está en el documento del presupuesto.',
          respondidoPor: 'per-admin',
          fecha: `${sumarDias(hoyISO(), -1)}T16:00:00.000Z`,
        },
      },
    ],
    ordenDelDia: [
      {
        id: 'pun-or-1',
        orden: 1,
        titulo: 'Informe de gestión de la administración',
        descripcion: 'Presentación del informe del periodo. Punto informativo.',
        seVota: false,
      },
      {
        id: 'pun-or-2',
        orden: 2,
        titulo: 'Aprobación de los estados financieros',
        descripcion: 'Estados financieros del último periodo, con el informe del revisor fiscal.',
        seVota: true,
        contenidoEconomico: true,
      },
      {
        id: 'pun-or-3',
        orden: 3,
        titulo: 'Presupuesto del próximo año',
        descripcion: 'Presupuesto de ingresos y gastos, y el valor de la cuota de administración.',
        seVota: true,
        contenidoEconomico: true,
      },
      {
        id: 'pun-or-4',
        orden: 4,
        titulo: 'Elección del consejo de administración',
        descripcion: 'Postulaciones recibidas hasta ocho días antes de la asamblea.',
        seVota: true,
        contenidoEconomico: false,
        eleccion: 'consejo',
      },
    ],
  },
  {
    id: ASAMBLEA_CERRADA,
    copropiedadId: COPROPIEDAD_ID,
    tipo: 'ordinaria',
    titulo: 'Asamblea ordinaria del periodo anterior',
    fechaHora: fechaHoraRelativa(-150, '18:30'),
    modalidad: 'presencial',
    numeroConvocatoria: 1,
    lugar: 'Salón social, Torre 1',
    estado: 'cerrada',
    citacion: 'Convocatoria 004 de la administración',
    ordenDelDia: [
      {
        id: 'pun-an-1',
        orden: 1,
        titulo: 'Aprobación del presupuesto',
        descripcion: 'Presupuesto que rige el periodo en curso.',
        seVota: true,
      },
    ],
  },
]

const votaciones: Votacion[] = [
  {
    id: 'vta-ex-2',
    asambleaId: ASAMBLEA_EN_CURSO,
    puntoId: 'pun-ex-2',
    pregunta: '¿Aprueba la cuota extraordinaria para impermeabilizar la cubierta?',
    contenidoEconomico: true,
    opciones: [
      { id: 'op-si', texto: 'A favor' },
      { id: 'op-no', texto: 'En contra' },
      { id: 'op-abs', texto: 'Me abstengo' },
    ],
    estado: 'abierta',
    abiertaEn: fechaHoraRelativa(0, '19:20'),
  },
  {
    id: 'vta-ex-3',
    asambleaId: ASAMBLEA_EN_CURSO,
    puntoId: 'pun-ex-3',
    pregunta: '¿Cuál propuesta debe ejecutar la obra?',
    contenidoEconomico: true,
    opciones: [
      { id: 'op-a', texto: 'Impermeabilizados del Norte' },
      { id: 'op-b', texto: 'Construcciones Andinas' },
      { id: 'op-c', texto: 'Tecnicubiertas' },
    ],
    estado: 'abierta',
    abiertaEn: fechaHoraRelativa(0, '19:40'),
  },
  {
    id: 'vta-ex-4',
    asambleaId: ASAMBLEA_EN_CURSO,
    puntoId: 'pun-ex-4',
    pregunta: '¿Aprueba la regla de mascotas en las zonas comunes?',
    contenidoEconomico: false,
    opciones: [
      { id: 'op-si', texto: 'A favor' },
      { id: 'op-no', texto: 'En contra' },
      { id: 'op-abs', texto: 'Me abstengo' },
    ],
    estado: 'abierta',
    abiertaEn: fechaHoraRelativa(0, '19:50'),
  },
  {
    id: 'vta-or-2',
    asambleaId: ASAMBLEA_CONVOCADA,
    puntoId: 'pun-or-2',
    pregunta: '¿Aprueba los estados financieros del periodo?',
    contenidoEconomico: true,
    opciones: [
      { id: 'op-si', texto: 'A favor' },
      { id: 'op-no', texto: 'En contra' },
      { id: 'op-abs', texto: 'Me abstengo' },
    ],
    estado: 'preparada',
  },
  {
    id: 'vta-an-1',
    asambleaId: ASAMBLEA_CERRADA,
    puntoId: 'pun-an-1',
    pregunta: '¿Aprueba el presupuesto presentado?',
    contenidoEconomico: true,
    opciones: [
      { id: 'op-si', texto: 'A favor' },
      { id: 'op-no', texto: 'En contra' },
      { id: 'op-abs', texto: 'Me abstengo' },
    ],
    estado: 'cerrada',
    abiertaEn: fechaHoraRelativa(-150, '19:10'),
    cerradaEn: fechaHoraRelativa(-150, '19:35'),
  },
]

/** Votos de la asamblea ya cerrada: `[unidad, opcion]`. El coeficiente se copia (RN-37). */
const VOTOS_ASAMBLEA_CERRADA: Array<[string, string]> = [
  ['uni-torre1-402', 'op-si'],
  ['uni-torre1-201', 'op-si'],
  ['uni-torre1-202', 'op-si'],
  ['uni-torre1-301', 'op-si'],
  ['uni-torre1-302', 'op-no'],
  ['uni-torre2-501', 'op-si'],
  ['uni-torre2-502', 'op-abs'],
  ['uni-torre2-601', 'op-no'],
  ['uni-torre2-602', 'op-si'],
]

const votos: Voto[] = VOTOS_ASAMBLEA_CERRADA.map(([unidadId, opcionId], i) => ({
  id: `vot-${i + 1}`,
  votacionId: 'vta-an-1',
  unidadId,
  opcionId,
  emitidoPor: residencias.find((r) => r.unidadId === unidadId)?.personaId ?? 'per-1',
  coeficiente: unidades.find((u) => u.id === unidadId)?.coeficiente ?? 0,
  fecha: fechaHoraRelativa(-150, '19:2' + String(i % 10)),
}))

/**
 * El catalogo de multas de la copropiedad (CU-A-22).
 *
 * **Los cuatro salen del manual de convivencia**, y es a proposito: es donde
 * viven en la practica (Mary, 2026-09-08). El quinto esta inactivo para que se
 * vea que un concepto dado de baja no desaparece — sigue ahi porque las multas
 * que se impusieron con el lo referencian (RN-40).
 *
 * Los valores estan en salarios minimos diarios en la vida real; aqui van en
 * pesos redondos porque el demo no tiene el SMLDV del ano.
 */
const conceptosSancion: ConceptoSancion[] = [
  {
    id: 'cs-1',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Ruido fuera de horario',
    descripcion:
      'Música, fiestas o trabajos ruidosos entre las 10:00 p. m. y las 7:00 a. m., o fuera del horario que fije la administración.',
    valor: 180000,
    origen: 'manual',
    referencia: 'Artículo 14, numeral 3',
    // La unica del catalogo con reincidencia parametrizada, y con un respaldo
    // **distinto** del de la multa base: el manual fija la multa y una asamblea
    // posterior agravo la repeticion. Es el caso que hay que poder mostrar
    // (RN-72) — y que las otras cinco no la tengan es igual de informativo:
    // sin documento que lo diga, la multa no sube.
    reincidencia: {
      valor: 360000,
      origen: 'asamblea',
      referencia: 'Asamblea ordinaria del 18 de marzo',
    },
    activo: true,
    creadoEn: fechaHoraRelativa(-320, '09:15'),
  },
  {
    id: 'cs-2',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Mascota sin correa en zonas comunes',
    descripcion:
      'Circular con la mascota suelta por pasillos, ascensores o zonas comunes, o no recoger sus excrementos.',
    valor: 120000,
    origen: 'manual',
    referencia: 'Artículo 21',
    // RN-496 — El ejemplo de gradualidad: la primera vez, solo llamado de atención; la multa, al repetirse.
    primeraVez: 'llamado_atencion',
    activo: true,
    creadoEn: fechaHoraRelativa(-320, '09:20'),
  },
  {
    id: 'cs-3',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Uso indebido del parqueadero de visitantes',
    descripcion:
      'Estacionar un vehículo de la unidad en los cupos de visitantes, o cederlos a terceros ajenos a una visita.',
    valor: 150000,
    origen: 'manual',
    referencia: 'Artículo 18, parágrafo 2',
    activo: true,
    creadoEn: fechaHoraRelativa(-320, '09:25'),
  },
  {
    id: 'cs-4',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Daño a bienes comunes',
    descripcion:
      'Deterioro de ascensores, puertas, jardines o equipos de las zonas comunes por uso descuidado. Se cobra además la reparación.',
    valor: 250000,
    origen: 'reglamento',
    referencia: 'Artículo 42',
    activo: true,
    creadoEn: fechaHoraRelativa(-320, '09:30'),
  },
  {
    id: 'cs-5',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Incumplimiento del aforo del salón social',
    descripcion:
      'Superar el número de asistentes autorizado en una reserva del salón social.',
    valor: 200000,
    origen: 'asamblea',
    referencia: 'Asamblea ordinaria del 12 de marzo de 2025',
    // Inactivo a proposito: la reforma del manual de 2026 absorbio esta conducta.
    // Sigue en el catalogo porque las multas impuestas en su momento lo citan.
    activo: false,
    creadoEn: fechaHoraRelativa(-540, '11:00'),
    inactivoDesde: sumarDias(hoyISO(), -60),
  },
  {
    id: 'cs-6',
    copropiedadId: COPROPIEDAD_ID,
    nombre: 'Reserva no cancelada a tiempo',
    descripcion:
      'No usar una zona común reservada sin haber cancelado la reserva dentro del plazo que fija la zona.',
    valor: 50000,
    origen: 'manual',
    referencia: 'Artículo 25',
    activo: true,
    creadoEn: fechaHoraRelativa(-320, '09:40'),
  },
]

/**
 * Dos expedientes sancionatorios, cada uno en una etapa distinta (CU-A-23).
 *
 * Uno **espera los descargos del copropietario** y el otro **espera que la
 * administracion resuelva** los que ya presento: son los dos turnos del proceso,
 * y con uno solo no se ve que el debido proceso es de ida y vuelta.
 *
 * Ninguno esta en firme, asi que **ninguno genero cuota** — que es justo lo que
 * RN-39 exige y lo que un demo tiene que dejar ver.
 */
function construirSanciones(): { sanciones: Sancion[]; consecutivo: number } {
  const hoy = hoyISO()
  const anio = new Date().getFullYear()

  const sanciones: Sancion[] = [
    {
      id: 'san-1',
      copropiedadId: COPROPIEDAD_ID,
      unidadId: 'uni-torre2-901',
      conceptoId: 'cs-1',
      concepto: 'Ruido fuera de horario',
      valor: 180000,
      respaldo: 'Manual de convivencia · Artículo 14, numeral 3',
      hechos:
        'El sábado 5 a la 1:30 a. m. se recibieron tres llamadas de vecinos por música a alto volumen. La portería subió y pidió bajarla; volvió a subir a las 2:10 a. m. por el mismo motivo.',
      estado: 'notificada',
      radicado: `SAN-${anio}-0001`,
      impuestaPor: 'per-admin',
      fechaImposicion: fechaHoraRelativa(-3, '09:40'),
      limiteDescargos: sumarDias(hoy, 7),
      actuaciones: [
        {
          id: 'act-1',
          fecha: fechaHoraRelativa(-3, '09:40'),
          autor: 'administracion',
          personaId: 'per-admin',
          titulo: 'Se notificó la apertura del proceso',
          texto:
            'Se le comunicaron los hechos, la norma del manual de convivencia (artículo 14, numeral 3) y el plazo para presentar descargos.',
        },
      ],
    },
    {
      id: 'san-2',
      copropiedadId: COPROPIEDAD_ID,
      unidadId: 'uni-torre1-402',
      conceptoId: 'cs-3',
      concepto: 'Uso indebido del parqueadero de visitantes',
      valor: 150000,
      respaldo: 'Manual de convivencia · Artículo 18, parágrafo 2',
      hechos:
        'Los días 2, 3 y 4 el vehículo de la unidad permaneció en el cupo de visitantes número 4 durante la noche.',
      estado: 'en_estudio',
      radicado: `SAN-${anio}-0002`,
      impuestaPor: 'per-admin',
      fechaImposicion: fechaHoraRelativa(-9, '11:15'),
      limiteDescargos: sumarDias(hoy, 1),
      actuaciones: [
        {
          id: 'act-2',
          fecha: fechaHoraRelativa(-9, '11:15'),
          autor: 'administracion',
          personaId: 'per-admin',
          titulo: 'Se notificó la apertura del proceso',
          texto:
            'Se le comunicaron los hechos, la norma del manual de convivencia (artículo 18, parágrafo 2) y el plazo para presentar descargos.',
        },
        {
          id: 'act-3',
          fecha: fechaHoraRelativa(-2, '20:05'),
          autor: 'copropietario',
          personaId: 'per-1',
          titulo: 'Presentó descargos',
          texto:
            'El parqueadero asignado estuvo bloqueado esas tres noches por la obra de impermeabilización. La administración autorizó por WhatsApp usar el cupo de visitantes mientras durara el trabajo.',
        },
      ],
    },
  ]

  return { sanciones, consecutivo: 2 }
}

/**
 * Asistencia a la asamblea en curso, que es mixta (ADR-0007).
 *
 * Seis unidades y de las dos formas, a proposito: en una mixta el acta tiene
 * que poder decir cuantos habia de cada lado, y con todas iguales eso no se
 * veria. **Quedan sin marcar las dos unidades de los perfiles del demo** —Torre
 * 1 · 402 y Torre 2 · 901— para que quien lo abra pueda marcar la suya.
 */
function construirAsistencias(): Asistencia[] {
  const definicion: Array<[unidadId: string, personaId: string, forma: FormaAsistencia, hora: string]> = [
    ['uni-torre1-201', 'per-3', 'presencial', '19:02'],
    ['uni-torre1-202', 'per-4', 'presencial', '19:05'],
    ['uni-torre1-301', 'per-5', 'virtual', '19:03'],
    ['uni-torre2-501', 'per-8', 'virtual', '19:08'],
    ['uni-torre2-602', 'per-11', 'presencial', '19:11'],
    // RN-215 — Con esta se alcanza el quórum (51,8 %) y por eso se pudo instalar.
    ['uni-torre1-302', 'per-6', 'presencial', '19:13'],
  ]
  return definicion.map(([unidadId, personaId, forma, hora], i) => ({
    id: `asi-${i + 1}`,
    asambleaId: ASAMBLEA_EN_CURSO,
    unidadId,
    personaId,
    forma,
    // Copiado al marcar, como el voto (RN-37).
    coeficiente: unidades.find((u) => u.id === unidadId)!.coeficiente,
    registradaEn: fechaHoraRelativa(0, hora),
  }))
}

// ---------------------------------------------------------------------------
// Semilla completa
// ---------------------------------------------------------------------------
export function crearSemilla(): BaseDatos {
  const { cuotas, pagos, consecutivoRecibo } = construirCartera()
  const { pqrs, consecutivo: consecutivoPqrs } = construirPqrs()
  const { sanciones, consecutivo: consecutivoSancion } = construirSanciones()

  return {
    version: VERSION_ESQUEMA,
    copropiedades: [
      {
        id: COPROPIEDAD_ID,
        nombre: 'Conjunto Residencial Altos del Bosque',
        nit: '901.234.567-8',
        direccion: 'Calle 134 # 45-20',
        ciudad: 'Bogotá',
        tipo: 'residencial',
        // Los terminos del debido proceso, tomados del reglamento de esta
        // copropiedad. No son constantes de la app (RN-69).
        diasDescargos: 10,
        diasImpugnacion: 5,
        // Un ano, tomado del reglamento de esta copropiedad. Como los plazos:
        // no es una constante de la app (RN-72).
        mesesReincidencia: 12,
        // RN-495 — Lo normal: decide el consejo, porque el reglamento se lo da (Mary, 2026-12-04).
        decideSanciones: { organo: 'consejo', respaldo: 'Reglamento de propiedad horizontal, artículo 62' },
        // Ley 675 art. 45: «mas de la mitad». Es el piso legal — el reglamento
        // puede exigir mas, nunca menos (RN-28).
        // RN-233 — Andrés es del consejo: ve a los proveedores en el directorio.
        consejo: ['per-2'],
        quorumMinimo: 50,
        // RN-450 — Aprobado en la asamblea: 5 % de descuento pagando hasta el día 5.
        prontoPago: { activo: true, porcentaje: 5, diaLimite: 5 },
        // RN-468 — Lo parametriza la administración: este edificio sí hace acuerdos, hasta 6 cuotas.
        acuerdosPago: { activo: true, cuotasMaximas: 6 },
        // Se define al crear el edificio: con ascensores, la parametrización de trasteos los pregunta.
        tieneAscensores: true,
        // RN-459 — Lo parametriza la administración: horario y ascensores para trasteos.
        reglasTrasteo: {
          horaDesde: '08:00',
          horaHasta: '17:00',
          diasAnticipacion: 2,
          sabados: true,
          deposito: 200000,
          ascensores: [
            { id: 'asc-t1', nombre: 'Ascensor de servicio Torre 1', habilitado: true },
            { id: 'asc-t2', nombre: 'Ascensor de servicio Torre 2', habilitado: true },
          ],
        },
      },
      // CU-A-15 — Un segundo edificio, pequeño, para ver el cambio de edificio en la consola.
      {
        id: 'cop-2',
        nombre: 'Edificio Mirador del Parque',
        nit: '901.876.543-2',
        direccion: 'Carrera 7 # 120-15',
        ciudad: 'Bogotá',
        tipo: 'residencial',
        diasDescargos: 10,
        diasImpugnacion: 5,
        mesesReincidencia: 12,
        quorumMinimo: 50,
        diaVencimiento: 15,
      },
    ],
    unidades,
    personas: [...personas, administrador, portero, ...PERSONAL],
    residencias,
    cuotas,
    pagos,
    conceptosSancion,
    sanciones,
    zonasComunes,
    reservas: construirReservas(),
    pqrs,
    comunicados: construirComunicados(),
    proyectos: construirProyectos(),
    ...construirParaCompetir(),
    correspondencia: construirCorrespondencia(),
    visitantes: construirVisitantes(),
    // Sin registros de ejemplo: llevan fotos, y una foto en la semilla es peso
    // muerto en el paquete del demo para todo el que lo abra (ADR-0009).
    registros: [],
    // Sin mensajes de ejemplo: los mensajes son consecuencia de algo que
    // alguien hizo, y sembrar consecuencias sin causa confunde mas que ayuda.
    mensajes: [],
    // Sin accesos a soportes: la constancia nace cuando alguien mira una foto.
    accesosSoportes: [],
    asambleas,
    asistencias: construirAsistencias(),
    // Sin poderes de ejemplo: llevan el documento firmado adjunto, y una imagen
    // en la semilla es peso muerto en el paquete del demo para todo el que lo
    // abra (ADR-0009). Que el primer poder del demo sea el de quien lo prueba.
    poderes: [],
    // CU-R-15 — Un carro y una mascota en la 402 de María Camila, para verlos en el demo.
    vehiculos: [
      {
        id: 'veh-1',
        unidadId: 'uni-torre1-402',
        tipo: 'carro',
        placa: 'KHT482',
        marca: 'Mazda',
        color: 'Gris',
        parqueadero: 'P-06',
        registradoPor: 'per-1',
        registradoEn: `${sumarDias(hoyISO(), -120)}T10:00:00-05:00`,
      },
    ],
    // CU-R-17 — El directorio. El 123 es la línea única de emergencias de Colombia;
    // los demás números son de ejemplo.
    contactos: [
      { id: 'con-1', copropiedadId: COPROPIEDAD_ID, grupo: 'emergencias', nombre: 'Línea de emergencias', descripcion: 'Policía, bomberos y ambulancia', telefono: '123' },
      { id: 'con-2', copropiedadId: COPROPIEDAD_ID, grupo: 'emergencias', nombre: 'Cuadrante de policía', descripcion: 'El del barrio', telefono: '+57 310 555 0110' },
      { id: 'con-3', copropiedadId: COPROPIEDAD_ID, grupo: 'emergencias', nombre: 'Clínica más cercana', descripcion: 'Urgencias', telefono: '+57 604 555 0120' },
      { id: 'con-4', copropiedadId: COPROPIEDAD_ID, grupo: 'edificio', nombre: 'Administración', descripcion: 'Lunes a viernes, 8:00 a. m. a 5:00 p. m.', telefono: '+57 320 555 2000' },
      { id: 'con-5', copropiedadId: COPROPIEDAD_ID, grupo: 'edificio', nombre: 'Portería', descripcion: 'Las 24 horas', telefono: '+57 320 555 2020' },
      { id: 'con-6', copropiedadId: COPROPIEDAD_ID, grupo: 'servicios', nombre: 'Energía', descripcion: 'Reportar daños y cortes', telefono: '+57 604 555 0130' },
      { id: 'con-7', copropiedadId: COPROPIEDAD_ID, grupo: 'servicios', nombre: 'Gas', descripcion: 'Reportar fugas', telefono: '+57 604 555 0140' },
      { id: 'con-8', copropiedadId: COPROPIEDAD_ID, grupo: 'servicios', nombre: 'Acueducto', descripcion: 'Daños y falta de agua', telefono: '+57 604 555 0150' },
      { id: 'con-9', copropiedadId: COPROPIEDAD_ID, grupo: 'proveedores', nombre: 'Ascensores Andinos', descripcion: 'Mantenimiento de ascensores', telefono: '+57 311 555 0160' },
      { id: 'con-10', copropiedadId: COPROPIEDAD_ID, grupo: 'proveedores', nombre: 'Plomería La Llave', descripcion: 'Plomero de turno', telefono: '+57 312 555 0170' },
    ],
    // RN-234 — El turno de anoche, ya cerrado, con lo que dejó para el siguiente.
    turnos: [
      {
        id: 'tur-1',
        copropiedadId: COPROPIEDAD_ID,
        personaId: 'per-porteria',
        abiertoEn: `${sumarDias(hoyISO(), -1)}T18:00:00-05:00`,
        cerradoEn: `${hoyISO()}T06:00:00-05:00`,
        entrega: 'Sin novedades graves. El citófono de la Torre 2 está fallando: ya se le avisó a la administración.',
      },
    ],
    ingresos: [],
    novedades: [
      {
        id: 'nov-1',
        copropiedadId: COPROPIEDAD_ID,
        turnoId: 'tur-1',
        texto: 'A las 11:40 p. m. se activó la alarma del parqueadero. Se revisó: fue un gato. Sin daños.',
        registradaEn: `${sumarDias(hoyISO(), -1)}T23:45:00-05:00`,
        registradaPor: 'per-porteria',
      },
    ],
    mascotas: [
      {
        id: 'mas-1',
        unidadId: 'uni-torre1-402',
        nombre: 'Lupe',
        especie: 'perro',
        raza: 'Criolla',
        registradoPor: 'per-1',
        registradoEn: `${sumarDias(hoyISO(), -200)}T10:00:00-05:00`,
      },
    ],
    // Sin actas de ejemplo: el acta se genera de una asamblea cerrada, y que la
    // primera del demo sea la que arme quien lo prueba.
    actas: [],
    votaciones,
    votos,
    // Sin paz y salvo emitido: que la primera emision del demo sea la de quien lo prueba.
    documentos: [],
    perfilesDemo: [
      {
        id: 'perfil-residente-al-dia',
        etiqueta: 'Maria Camila Restrepo',
        descripcion: 'Propietaria al día · Torre 1 apto 402',
        rol: 'residente',
        personaId: 'per-1',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-402',
      },
      {
        id: 'perfil-propietario-sin-saldo',
        etiqueta: 'Jorge Enrique Valencia',
        descripcion: 'Propietario sin deuda · Torre 1 apto 202',
        rol: 'residente',
        personaId: 'per-4',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-202',
      },
      {
        id: 'perfil-residente-mora',
        etiqueta: 'Andres Felipe Gomez',
        descripcion: 'Propietario en mora · Torre 2 apto 901',
        rol: 'residente',
        personaId: 'per-2',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre2-901',
      },
      {
        id: 'perfil-arrendataria',
        etiqueta: 'Sandra Milena Ortiz',
        // El unico perfil que NO es propietario: sirve para ver que RN-60 se
        // cumple de verdad — solo puede registrar visitantes, y la pantalla se
        // lo dice en vez de esconderle el boton sin explicacion.
        descripcion: 'Arrendataria · Torre 1 · 301',
        rol: 'residente',
        personaId: 'per-5',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-301',
      },
      {
        id: 'perfil-familiar',
        etiqueta: 'Tomas Restrepo Ossa',
        descripcion: 'Familiar (hijo de María Camila) · Torre 1 · 402',
        rol: 'residente',
        personaId: 'per-15',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-402',
      },
      {
        id: 'perfil-propietario-no-residente',
        etiqueta: 'Gustavo Adolfo Mejia',
        // El dueño de la 301, donde vive Sandra: propietario no residente
        // (RN-68). Es quien aprueba las estadías largas que ella registra (RN-60).
        descripcion: 'Propietario no residente · Torre 1 · 301',
        rol: 'residente',
        personaId: 'per-13',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-301',
      },
      {
        id: 'perfil-porteria',
        etiqueta: 'Jairo Alberto Pineda',
        descripcion: 'Portería · turno de la mañana',
        rol: 'porteria',
        personaId: 'per-porteria',
        copropiedadId: COPROPIEDAD_ID,
      },
      {
        id: 'perfil-admin',
        etiqueta: 'Olga Lucia Henao',
        descripcion: 'Administradora de la copropiedad',
        rol: 'admin',
        personaId: 'per-admin',
        copropiedadId: COPROPIEDAD_ID,
      },
      // RN-478 — Un perfil por cada usuario de la tabla de Mary (2026-11-26): cada uno ve solo lo suyo.
      ...([
        ['perfil-delegado', 'Luisa Fernanda Marin', 'Delegada · propietaria de la 201', 'delegado', 'per-3'],
        ['perfil-presidente', 'Paula Andrea Rojas', 'Presidenta del consejo', 'presidente_consejo', 'per-7'],
        ['perfil-consejero', 'Ricardo Salazar Nino', 'Consejero', 'consejero', 'per-8'],
        ['perfil-auxiliar', 'Natalia Cifuentes', 'Auxiliar administrativa', 'auxiliar_administrativo', 'per-auxiliar'],
        ['perfil-contador', 'Fernando Ospina', 'Contador', 'contador', 'per-contador'],
        ['perfil-revisor', 'Claudia Patricia Mora', 'Revisora fiscal', 'revisor_fiscal', 'per-revisor'],
        ['perfil-piscinero', 'Wilmer Hurtado', 'Piscinero', 'piscinero', 'per-piscinero'],
        ['perfil-aseo', 'Luz Dary Mosquera', 'Aseo', 'aseo', 'per-aseo'],
        ['perfil-mantenimiento', 'Jhon Fredy Arango', 'Mantenimiento', 'mantenimiento', 'per-mantenimiento'],
      ] as const).map(([id, etiqueta, descripcion, cargo, personaId]) => ({
        id,
        etiqueta,
        descripcion,
        rol: 'admin' as const,
        cargo,
        personaId,
        copropiedadId: COPROPIEDAD_ID,
      })),
      {
        id: 'perfil-inmobiliaria',
        etiqueta: 'Inmobiliaria Habitar',
        descripcion: 'Inmobiliaria · Torre 1 · 301 y Torre 2 · 502',
        rol: 'residente',
        personaId: 'per-inmobiliaria',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre2-502',
      },
      {
        id: 'perfil-empleada',
        etiqueta: 'Rosa Elena Quintero',
        descripcion: 'Empleada del hogar de la 402 · su pase y los paquetes',
        rol: 'residente',
        personaId: 'per-empleada',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-402',
      },
      {
        id: 'perfil-visitante',
        etiqueta: 'Juan Sebastian Restrepo',
        descripcion: 'Visitante de la 402 · ve su pase en la app',
        rol: 'residente',
        personaId: 'per-visitante',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-402',
      },
      {
        id: 'perfil-operador',
        etiqueta: 'Estadías Medellín',
        descripcion: 'Operador · Torre 2 · 602',
        rol: 'residente',
        personaId: 'per-operador',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre2-602',
      },
      // CU-A-15 — Olga también administra el Mirador: no sale en la lista de entrada.
      {
        id: 'perfil-admin-mirador',
        etiqueta: 'Olga Lucia Henao',
        descripcion: 'Administradora del Edificio Mirador del Parque',
        rol: 'admin',
        personaId: 'per-admin',
        copropiedadId: 'cop-2',
        oculto: true,
      },
    ],
    consecutivos: {
      pqrs: consecutivoPqrs,
      sancion: consecutivoSancion,
      pazYSalvo: 1,
      poder: 1,
      acta: 1,
      recibo: consecutivoRecibo,
      estadoCuenta: 1,
    },
  }
}

// ---------------------------------------------------------------------------
// Para competir — Mary, 2026-11-20 · CU-R-35…43, CU-A-31…36
// ---------------------------------------------------------------------------

/** Un archivo de texto liviano para que los documentos del demo se puedan abrir. */
function archivoDeTexto(nombre: string, texto: string) {
  return { nombre, tipo: 'text/plain', datos: `data:text/plain;charset=utf-8,${encodeURIComponent(texto)}` }
}

function construirParaCompetir() {
  const hoy = hoyISO()
  const mesPasado = sumarDias(`${hoy.slice(0, 7)}-01`, -1).slice(0, 7)
  return {
    pagosProgramados: [],
    informesMensuales: [
      {
        id: 'inf-1',
        copropiedadId: COPROPIEDAD_ID,
        periodo: mesPasado,
        ingresos: 21450000,
        gastos: [
          { rubro: 'Vigilancia y portería', valor: 9800000 },
          { rubro: 'Aseo y jardinería', valor: 3200000 },
          { rubro: 'Servicios públicos de zonas comunes', valor: 2650000 },
          { rubro: 'Mantenimiento de ascensores', valor: 1450000 },
          { rubro: 'Administración y contabilidad', valor: 2900000 },
        ],
        saldoFondo: 38500000,
        nota: 'El ahorro en servicios públicos viene del cambio a bombillos LED en los parqueaderos.',
        publicadoPor: 'per-admin',
        publicadoEn: `${hoy.slice(0, 7)}-03T15:00:00.000Z`,
      },
    ],
    documentosEdificio: [
      {
        id: 'ded-1',
        copropiedadId: COPROPIEDAD_ID,
        titulo: 'Reglamento de propiedad horizontal',
        categoria: 'reglamento' as const,
        descripcion: 'Escritura pública 2345 de 2015, Notaría 21 de Bogotá.',
        fecha: '2015-06-12',
        archivo: archivoDeTexto('reglamento.txt', 'Reglamento de propiedad horizontal del Conjunto Residencial Altos del Bosque (resumen del demo).'),
        publicadoPor: 'per-admin',
        publicadoEn: `${sumarDias(hoy, -60)}T14:00:00.000Z`,
      },
      {
        id: 'ded-2',
        copropiedadId: COPROPIEDAD_ID,
        titulo: 'Manual de convivencia',
        categoria: 'manual' as const,
        descripcion: 'Horarios de ruido, mascotas, zonas comunes y trasteos.',
        fecha: '2024-03-20',
        archivo: archivoDeTexto('manual-de-convivencia.txt', 'Manual de convivencia (resumen del demo): silencio de 10 p. m. a 7 a. m.; mascotas con traílla en zonas comunes; trasteos de lunes a sábado.'),
        publicadoPor: 'per-admin',
        publicadoEn: `${sumarDias(hoy, -60)}T14:05:00.000Z`,
      },
      {
        id: 'ded-3',
        copropiedadId: COPROPIEDAD_ID,
        titulo: 'Póliza de áreas comunes',
        categoria: 'poliza' as const,
        descripcion: 'Incendio, terremoto y responsabilidad civil. Vigente hasta el 31 de marzo.',
        fecha: sumarDias(hoy, -200),
        archivo: archivoDeTexto('poliza.txt', 'Póliza de áreas comunes (resumen del demo).'),
        publicadoPor: 'per-admin',
        publicadoEn: `${sumarDias(hoy, -40)}T14:10:00.000Z`,
      },
    ],
    encuestas: [
      {
        id: 'enc-1',
        copropiedadId: COPROPIEDAD_ID,
        pregunta: '¿En qué horario prefieres que abra el gimnasio los domingos?',
        descripcion: 'No es una votación de asamblea: nos ayuda a decidir el horario de diciembre.',
        opciones: [
          { id: 'op-1', texto: '6:00 a. m. a 12:00 m.' },
          { id: 'op-2', texto: '8:00 a. m. a 2:00 p. m.' },
          { id: 'op-3', texto: 'Todo el día' },
        ],
        cierraEl: sumarDias(hoy, 7),
        creadaPor: 'per-admin',
        creadaEn: `${sumarDias(hoy, -2)}T14:00:00.000Z`,
        respuestas: [
          { unidadId: 'uni-torre2-901', personaId: 'per-2', opcionId: 'op-3', fecha: `${sumarDias(hoy, -1)}T13:00:00.000Z` },
          { unidadId: 'uni-torre1-201', personaId: 'per-3', opcionId: 'op-2', fecha: `${sumarDias(hoy, -1)}T15:00:00.000Z` },
          { unidadId: 'uni-torre1-202', personaId: 'per-4', opcionId: 'op-3', fecha: `${sumarDias(hoy, -1)}T16:00:00.000Z` },
        ],
      },
    ],
    eventosEdificio: [
      {
        id: 'evt-1',
        copropiedadId: COPROPIEDAD_ID,
        titulo: 'Fumigación de zonas comunes y sótanos',
        tipo: 'fumigacion' as const,
        fecha: sumarDias(hoy, 5),
        horaInicio: '08:00',
        horaFin: '12:00',
        detalle: 'Mantén a tus mascotas dentro del apartamento durante la mañana.',
        creadoPor: 'per-admin',
        creadoEn: `${sumarDias(hoy, -3)}T14:00:00.000Z`,
      },
      {
        id: 'evt-2',
        copropiedadId: COPROPIEDAD_ID,
        titulo: 'Mantenimiento del ascensor de la Torre 2',
        tipo: 'mantenimiento' as const,
        fecha: sumarDias(hoy, 12),
        horaInicio: '09:00',
        horaFin: '13:00',
        detalle: 'El ascensor de la Torre 2 no funcionará en ese horario.',
        creadoPor: 'per-admin',
        creadoEn: `${sumarDias(hoy, -3)}T14:10:00.000Z`,
      },
    ],
    clasificados: [
      {
        id: 'avi-1',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre2-901',
        personaId: 'per-2',
        tipo: 'vendo' as const,
        titulo: 'Bicicleta de niño, rin 16',
        descripcion: 'En muy buen estado, con rueditas de apoyo. Se puede ver en la portería de la Torre 2.',
        precio: 180000,
        mostrarCelular: true,
        publicadoEn: `${sumarDias(hoy, -4)}T18:00:00.000Z`,
        venceEl: sumarDias(hoy, 26),
      },
      {
        id: 'avi-2',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-201',
        personaId: 'per-3',
        tipo: 'servicio' as const,
        titulo: 'Clases de inglés para niños',
        descripcion: 'Soy docente certificada. Clases en el salón social o en tu apartamento, entre semana en la tarde.',
        mostrarCelular: true,
        publicadoEn: `${sumarDias(hoy, -2)}T18:00:00.000Z`,
        venceEl: sumarDias(hoy, 28),
      },
    ],
    alertasAyuda: [],
    // CU-R-44 — Un trasteo aprobado para hoy (portería lo ve) y uno por aprobar.
    trasteos: [
      {
        id: 'tra-1',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-202',
        personaId: 'per-4',
        sentido: 'llegada' as const,
        fecha: hoy,
        horaInicio: '09:00',
        horaFin: '12:00',
        ascensorId: 'asc-t1',
        empresa: 'Mudanzas El Roble',
        placa: 'TRK512',
        estado: 'aprobado' as const,
        creadoEn: `${sumarDias(hoy, -5)}T14:00:00.000Z`,
        decision: { por: 'per-admin', en: `${sumarDias(hoy, -4)}T14:00:00.000Z` },
        deposito: { valor: 200000, recibido: { por: 'per-admin', en: `${sumarDias(hoy, -2)}T15:00:00.000Z` } },
      },
      {
        id: 'tra-2',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre2-901',
        personaId: 'per-2',
        sentido: 'salida' as const,
        fecha: sumarDias(hoy, 4),
        horaInicio: '08:00',
        horaFin: '11:00',
        ascensorId: 'asc-t2',
        estado: 'solicitado' as const,
        creadoEn: `${sumarDias(hoy, -1)}T14:00:00.000Z`,
        deposito: { valor: 200000 },
      },
    ],
    acuerdosPago: [],
    // RN-477 — El consejo y el revisor fiscal que eligió la ordinaria anterior.
    cargosElegidos: [
      ...([
        ['per-4', 'Jorge Enrique Valencia Ruiz', 'uni-torre1-202'],
        ['per-7', 'Paula Andrea Rojas Vega', 'uni-torre1-401'],
        ['per-8', 'Ricardo Salazar Nino', 'uni-torre2-501'],
      ] as const).map(([personaId, nombre, unidadId], i) => ({
        id: `car-consejo-${i + 1}`,
        copropiedadId: COPROPIEDAD_ID,
        cargo: 'consejo' as const,
        nombre,
        personaId,
        unidadId,
        asambleaId: ASAMBLEA_CERRADA,
        puntoId: 'pun-anterior-consejo',
        votacionId: 'vta-anterior-consejo',
        desde: sumarDias(hoy, -150),
        aceptacion: { por: personaId, en: `${sumarDias(hoy, -149)}T15:00:00.000Z` },
      })),
      {
        id: 'car-revisor-1',
        copropiedadId: COPROPIEDAD_ID,
        cargo: 'revisor_fiscal' as const,
        nombre: 'Claudia Patricia Mora',
        matricula: '45678-T',
        asambleaId: ASAMBLEA_CERRADA,
        puntoId: 'pun-anterior-revisor',
        votacionId: 'vta-anterior-revisor',
        desde: sumarDias(hoy, -150),
        aceptacion: { por: 'per-admin', en: `${sumarDias(hoy, -148)}T15:00:00.000Z` },
      },
    ],
    // RN-472 — Una postulación al consejo ya recibida: así se ve la elección en el demo.
    postulaciones: [
      {
        id: 'pos-1',
        asambleaId: ASAMBLEA_CONVOCADA,
        puntoId: 'pun-or-4',
        cargo: 'consejo' as const,
        nombre: 'Gustavo Adolfo Mejia Toro',
        personaId: 'per-13',
        unidadId: 'uni-torre1-301',
        presentacion: 'Propietario hace seis años. Quiero que el consejo publique cada mes en qué se gasta la cuota.',
        postuladaPor: 'per-13',
        postuladaEn: `${sumarDias(hoy, -3)}T15:00:00.000Z`,
      },
    ],
    // CU-R-49 — Dos objetos en portería: uno ya reclamado y uno viejo, que se puede dar de baja.
    objetosEncontrados: [
      {
        id: 'obj-1',
        copropiedadId: COPROPIEDAD_ID,
        descripcion: 'Llaves con llavero de Totoro',
        lugar: 'Parque infantil',
        encontradoEn: `${sumarDias(hoy, -2)}T18:30:00.000Z`,
        registradoPor: 'per-porteria',
        reclamos: [],
      },
      {
        id: 'obj-2',
        copropiedadId: COPROPIEDAD_ID,
        descripcion: 'Chaqueta azul de niño, talla 8',
        lugar: 'Salón social',
        encontradoEn: `${sumarDias(hoy, -70)}T20:00:00.000Z`,
        registradoPor: 'per-porteria',
        reclamos: [],
      },
    ],
    // CU-R-45 — Una obra en curso con sus trabajadores y una por aprobar.
    permisosObra: [
      {
        id: 'obr-1',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre1-201',
        personaId: 'per-3',
        descripcion: 'Cambio del enchape de la cocina y los baños.',
        desde: sumarDias(hoy, -3),
        hasta: sumarDias(hoy, 12),
        contratista: 'Remodelaciones Bogotá',
        trabajadores: [
          { nombre: 'Wilson Andrés Cárdenas', documento: '80123456' },
          { nombre: 'Jhon Fredy Ortiz', documento: '1012345678' },
        ],
        estado: 'aprobado' as const,
        creadoEn: `${sumarDias(hoy, -8)}T14:00:00.000Z`,
        decision: { por: 'per-admin', en: `${sumarDias(hoy, -7)}T14:00:00.000Z` },
      },
      {
        id: 'obr-2',
        copropiedadId: COPROPIEDAD_ID,
        unidadId: 'uni-torre2-901',
        personaId: 'per-2',
        descripcion: 'Pintura del apartamento y arreglo de humedad en una pared.',
        desde: sumarDias(hoy, 6),
        hasta: sumarDias(hoy, 10),
        trabajadores: [{ nombre: 'Luis Carlos Peña', documento: '79888777' }],
        estado: 'solicitado' as const,
        creadoEn: `${sumarDias(hoy, -1)}T15:00:00.000Z`,
      },
    ],
  }
}
