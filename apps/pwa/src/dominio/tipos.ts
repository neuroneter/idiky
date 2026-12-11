/**
 * Modelo de datos del dominio de copropiedad horizontal.
 * Documentacion: docs/05-modelo-de-datos.md
 *
 * Estos tipos son el contrato entre la interfaz y los datos. Cuando exista el
 * backend (fase 2) deben coincidir con el esquema de la API.
 */

// ---------------------------------------------------------------------------
// Convenciones
// ---------------------------------------------------------------------------
/** Fecha ISO `AAAA-MM-DD`. */
export type FechaISO = string
/** Fecha y hora ISO completa. */
export type FechaHoraISO = string
/** Periodo contable `AAAA-MM`. */
export type Periodo = string
/** Hora `HH:mm`. */
export type Hora = string
/** Valor en pesos enteros, sin decimales. */
export type Dinero = number

// ---------------------------------------------------------------------------
// Copropiedad y unidades
// ---------------------------------------------------------------------------
export interface Copropiedad {
  id: string
  nombre: string
  nit: string
  direccion: string
  ciudad: string
  tipo: 'residencial' | 'comercial' | 'mixto'
  /**
   * Dias que tiene el copropietario para presentar descargos, y dias para
   * impugnar la decision (Ley 675 de 2001, debido proceso).
   *
   * **Son parametros, no constantes**: el termino lo fija el reglamento de cada
   * copropiedad, no la app. La administracion los traslada, igual que traslada
   * el catalogo de multas (RN-49).
   */
  diasDescargos: number
  diasImpugnacion: number
  /**
   * RN-210 — Si en este edificio el propietario aprueba las estadías de más de
   * 7 días que registra su arrendatario (familia o visitantes). Lo decide la
   * administración (Mary, 2026-10-02: «dejemos una opción para que el
   * administrador parametrice si en ese edificio se hace o no»). Sin el dato,
   * se aprueba: es lo que el demo hacía antes de existir la opción.
   */
  aprobacionPropietario?: boolean
  /**
   * RN-211 — Cómo se votan las decisiones **no económicas** en un edificio
   * **mixto**, según su reglamento. En el residencial es un voto por unidad y en
   * el comercial, por coeficiente: ahí no se escoge.
   */
  votoNoEconomicoMixto?: BaseDeVoto
  /**
   * RN-220 — Cuantos poderes puede llevar una misma persona en una asamblea, si
   * el reglamento lo limita (Mary, 2026-10-13). Ausente = sin tope: la Ley 675
   * no fija ninguno (RN-30).
   */
  topePoderes?: number
  /**
   * RN-309 — Hasta cuándo se dan y se revocan los poderes de una asamblea (Daniel, 2026-11-03;
   * **confirmada por Mary, 2026-11-27**). La Ley 675 no fija plazo: lo dice el reglamento, y la
   * administración lo escoge. Sin dato, hasta que se verifica el quórum.
   */
  plazoPoderes?: PlazoPoderes
  /**
   * RN-221 — Si el reglamento no deja votar a las unidades en mora (Mary,
   * 2026-10-13). Ausente o `false` = votan: es la regla general (Ley 675,
   * art. 37); la restriccion solo vale si el reglamento la trae (Corte
   * Constitucional, T-633 de 2003).
   */
  morososNoVotan?: boolean
  /**
   * RN-42 — Si el edificio cobra interés de mora (Mary, 2026-11-10: *«para el
   * administrador debe estar la opción si aplica o no para el edificio»*). La
   * tasa la fija la ley (art. 30). Ausente = sí: es lo que dice la ley.
   */
  cobraInteresMora?: boolean
  /** Quién cambió por última vez si se cobra, y cuándo: afecta a todos los propietarios. */
  cambioInteresMora?: { por: string; en: FechaHoraISO }
  /**
   * RN-225 — La cuota ordinaria que Idiky genera sola cada mes (CU-S-01; Mary,
   * 2026-11-10). Ausente o `activa: false` = la genera el administrador a mano
   * (CU-A-05).
   */
  cuotaAutomatica?: CuotaAutomatica
  /** RN-233 — Los miembros del consejo de administración: ven a los proveedores. */
  consejo?: string[]
  /**
   * RN-226 — Mensajes de pago a los propietarios: un recordatorio un par de
   * días antes de vencer, y las gracias al pagar. Ausente = apagados.
   */
  recordatorioPago?: { activo: boolean; diasAntes: number }
  /**
   * Si el edificio tiene ascensores. Es de cómo está construido: se define al
   * crearlo (BLOKY, «Arma tu copropiedad»). Sin ascensores, la parametrización
   * de trasteos no pregunta por ellos (Mary, 2026-11-20). Si falta, se asume que sí.
   */
  tieneAscensores?: boolean
  /**
   * RN-23 (T-59) — Qué día del mes vence la cuota en este edificio: lo fija su
   * reglamento (el 10, el 15…). Sin esto, el 10 (Mary, 2026-11-23).
   */
  diaVencimiento?: number
  /** CU-R-44 · RN-459 — Horario y anticipación de los trasteos. Sin esto, los valores por defecto. */
  reglasTrasteo?: ReglasTrasteo
  /**
   * CU-A-39 · RN-468 — Si el edificio permite acuerdos de pago y hasta cuántas
   * cuotas (Mary, 2026-11-20). Sin esto, no se permiten.
   */
  acuerdosPago?: { activo: boolean; cuotasMaximas: number; cambiadoPor?: string; cambiadoEn?: FechaHoraISO }
  /**
   * RN-476 — Los recordatorios de la asamblea a los propietarios: si se mandan y
   * cuántos días antes (Mary, 2026-11-26). Sin dato: sí, a los 8 días, el día
   * anterior y el mismo día.
   */
  recordatoriosAsamblea?: { activo: boolean; dias: number[]; cambiadoPor?: string; cambiadoEn?: FechaHoraISO }
  /** CU-A-31 · RN-450 — Descuento por pronto pago de la cuota ordinaria. */
  prontoPago?: ProntoPago
  /**
   * Meses que un antecedente en firme sigue agravando la multa (RN-72).
   *
   * Parametro por la misma razon que los plazos del debido proceso: **la
   * caducidad de la reincidencia la fija el reglamento de cada copropiedad**, no
   * la app. Doce en esta (Mary, 2026-09-09: «la reincidencia caduca al ano»).
   */
  mesesReincidencia: number
  /**
   * RN-495 — **Quién decide las sanciones en este edificio** (Mary, 2026-12-04, del caso de un edificio real).
   * Lo normal es el **consejo**, cuando el reglamento o la asamblea le dieron esa facultad; si no, la **asamblea**
   * (Ley 675, art. 60). La administración abre el proceso, notifica y registra lo que decide ese órgano, pero no
   * sanciona sola. Sin dato: el consejo, sin respaldo escrito todavía.
   */
  decideSanciones?: OrganoSancionador
  /**
   * RN-500 — **El paso antes de decidir, si el reglamento o el manual lo piden** (Mary, 2026-12-04: «los casos de
   * convivencia se deben regir por lo que está escrito en el reglamento, el manual de convivencia o la norma»).
   * Sin dato: ninguno.
   */
  pasoPrevioSancion?: { paso: PasoPrevioSancion; respaldo: string }
  /**
   * Coeficiente que hay que **superar** para que la asamblea sesione, en
   * porcentaje (Ley 675, art. 45: «mas de la mitad»).
   *
   * Es 50 por ley y **el reglamento solo puede subirlo, nunca bajarlo** — el
   * articulo dice «con excepcion de los casos en que la ley o el reglamento
   * exijan un quorum o mayoria superior».
   *
   * Se supera, no se alcanza: con 50 exacto **no hay quorum**; con 50,5 si. Por
   * eso «el 51 %» que se dice de memoria deja fuera asambleas que si podian
   * sesionar.
   */
  quorumMinimo: number
}

export type TipoUnidad = 'apartamento' | 'casa' | 'local'

export interface Unidad {
  id: string
  copropiedadId: string
  torre: string
  numero: string
  tipo: TipoUnidad
  /** Area privada en metros cuadrados. */
  area: number
  /** Porcentaje de participacion. La suma de la copropiedad es 100 (RN-19). */
  coeficiente: number
  /**
   * RN-222 — Correcciones del coeficiente por **error de digitacion** (Mary,
   * 2026-10-13: *«los coeficientes no se pueden cambiar, no obstante puede ser
   * un error del administrador»*). El historial no se borra (RN-61).
   */
  correccionesCoeficiente?: CorreccionCoeficiente[]
  parqueaderos: string[]
  /**
   * RN-403 — Los dúplex (Daniel, 2026-12-01; Mary, 2026-12-02). El número de la unidad sale del piso de su
   * **entrada principal** (501 es piso 5); `otrosPisos` son los demás que ocupa (hasta tres, seguidos) y
   * `otraEntrada`, el piso de su segunda puerta, si tiene. Es información: no cambia coeficiente, cartera ni voto.
   */
  otrosPisos?: number[]
  otraEntrada?: number
}

export interface Persona {
  id: string
  nombres: string
  apellidos: string
  documento: string
  email: string
  telefono: string
  /** CU-R-48 · RN-465 — Por dónde y de qué quiere que le avisemos. Sin esto, por WhatsApp y de todo. */
  preferenciasAvisos?: PreferenciasAvisos
}

/**
 * El **titulo** con el que una persona esta vinculada a una unidad.
 *
 * Esto si es un rol, y es lo que decide que puede hacer: el propietario registra
 * a los demas (RN-60), el propietario vota (RN-51). «Residente» no aparece aqui
 * porque no es un titulo: es la marca de sesion que llevan el propietario y el
 * arrendatario por igual (ver `RolUsuario`).
 */
/**
 * `familiar`: la familia o el acompañante de quien vive ahí (2026-10-02): vive en
 * la unidad, no vota y no registra a nadie.
 */
/**
 * El papel de la persona en la unidad. `autorizado` es el **Visitante** de la tabla de Mary (el que se
 * queda unos días); `inmobiliaria` y `operador` (RN-478, Mary 2026-11-26) no viven en la unidad y solo
 * ven las unidades que les asignan.
 */
/** RN-492 — `empleado`: el empleado del hogar (Mary, 2026-12-02; decisión 20). */
export type RolResidencia = 'propietario' | 'arrendatario' | 'familiar' | 'autorizado' | 'inmobiliaria' | 'operador' | 'empleado'

/** Vinculo entre una persona y una unidad. Define el rol efectivo (RN-02). */
/** Por qué se inhabilita a alguien en una unidad. */
export type MotivoCierreVinculo = 'cambio_propietario' | 'otro'

export interface Residencia {
  id: string
  personaId: string
  unidadId: string
  rol: RolResidencia
  desde: FechaISO
  hasta?: FechaISO
  /** Contacto principal de la unidad. */
  principal: boolean
  /**
   * La **marca de residente** (Mary, 2026-09-07): si esta persona vive aqui.
   *
   * Es lo que distingue al propietario que habita su apartamento del que lo
   * tiene arrendado o vacio. Los dos son propietarios —votan, reciben la cuota,
   * registran gente— pero **solo uno vive aqui**, y eso cambia cosas concretas:
   * la porteria tiene que reconocer al que entra a diario, no al que viene dos
   * veces al ano.
   *
   * El arrendatario siempre la lleva: arrienda para vivir ahi.
   */
  reside: boolean
  /** Registro que la origino, si nacio por CU-R-27. Las de la semilla no tienen. */
  registroId?: string
  /**
   * Por qué y quién cerró el vínculo (RN-61, RN-65). «Cambio de propietario» es
   * la venta: el anterior sale y la administración registra al nuevo (RN-63).
   */
  /**
   * Los cambios de condición o de fecha de salida, en orden (RN-68, 2026-10-02):
   * «Cambiar» no repite el trámite, pero deja rastro de quién cambió qué.
   */
  cambios?: Array<{
    condicionAntes: CondicionRegistro
    condicion: CondicionRegistro
    hastaAntes?: FechaISO
    hasta?: FechaISO
    por: string
    aprobadoPor?: string
    en: FechaHoraISO
  }>
  /**
   * Un cambio que espera al propietario: el arrendatario alargó la estadía de su
   * visitante a más de 7 días (RN-60).
   */
  cambioPendiente?: { condicion: CondicionRegistro; hasta?: FechaISO; pedidoPor: string; pedidoEn: FechaHoraISO }
  /** La fecha de salida de la que ya se avisó, para no repetir el aviso. */
  avisoFinPara?: FechaISO
  /** El último cambio que el propietario no aprobó, con su motivo. */
  cambioNoAprobado?: { hasta?: FechaISO; motivo: string; por: string; en: FechaHoraISO }
  cierre?: {
    motivo: MotivoCierreVinculo
    detalle?: string
    cerradoPor: string
    cerradoEn: string
  }
  /**
   * RN-227 — El apoderado permanente del propietario (Mary, 2026-11-10: *«si hay
   * un propietario el cual tiene apoderado, debe quedar parametrizado en su
   * perfil para evitar cada asamblea solicitar el poder»*). Solo en la
   * residencia del propietario.
   */
  apoderadoPermanente?: ApoderadoPermanente
  /**
   * RN-228 — Si el propietario tiene el apartamento por **inmobiliaria**, y qué
   * hace ella: asistir a las asambleas y pagar la administración (Mary,
   * 2026-11-10). Solo en la residencia del propietario.
   */
  inmobiliaria?: InmobiliariaDeUnidad
}

// ---------------------------------------------------------------------------
// Cartera
// ---------------------------------------------------------------------------
/** `uso_zona`: el cobro por usar una zona comun, al cerrar la reserva (RN-119). */
export type TipoCuota = 'ordinaria' | 'extraordinaria' | 'interes' | 'sancion' | 'uso_zona'

/**
 * Estado de una cuota. `abonada` es el estado intermedio: ya recibio pagos
 * parciales pero todavia queda saldo por cubrir (RN-75).
 * `vencida` no se almacena: se deriva de la fecha con `estadoRealCuota`.
 */
export type EstadoCuota = 'pendiente' | 'abonada' | 'pagada' | 'vencida'

export interface Cuota {
  id: string
  unidadId: string
  periodo: Periodo
  tipo: TipoCuota
  concepto: string
  /** Valor facturado. No cambia nunca. */
  valor: Dinero
  /** Lo que falta por pagar. Nace igual a `valor` y baja con cada abono (RN-75). */
  saldo: Dinero
  fechaVencimiento: FechaISO
  estado: EstadoCuota
  /**
   * Que autoriza el cobro (RN-45).
   *
   * **Solo la ordinaria puede ir sin respaldo**: es la del mes, la que sostiene
   * el edificio. Todo lo demas apunta a un documento. En la extraordinaria es
   * siempre `'asamblea'`, nunca el reglamento (RN-46): una obra que nadie voto no
   * se cobra porque el reglamento diga que pueden existir extraordinarias.
   */
  origen?: 'reglamento' | 'asamblea'
  /** El acta del sistema, cuando la asamblea esta registrada aqui. */
  actaId?: string
  /** Numero y fecha del acta, o el articulo del reglamento. */
  referencia?: string
  /**
   * **Por que se cobra**, citando el acta y su fecha (RN-47).
   *
   * No es prosa decorativa: es lo que el copropietario lee en su estado de
   * cuenta cuando le aparece un cobro que no esperaba. Un cobro que no se puede
   * explicar en una frase es un cobro que va a terminar en una PQRS.
   */
  justificacion?: string
  /** RN-226 — Cuándo se recordó, para no repetir. */
  recordatorios?: { antes?: FechaHoraISO }
}

/**
 * `bre_b` es Bre-B, el sistema de pagos inmediatos interoperable del Banco de la
 * Republica: se paga desde el banco propio con una **llave** (celular, correo,
 * documento) y el dinero llega al instante, cualquier dia y a cualquier hora.
 *
 * Sin tilde ni guion en el valor, como el resto del dominio: el guion de la marca
 * vive en el texto que se muestra, no en el dato (docs/08-convenciones.md).
 */
export type MedioPago = 'pse' | 'tarjeta' | 'bre_b' | 'transferencia' | 'efectivo' | 'otro'

/**
 * Ciclo de vida de un pago:
 *  - `reportado`: el propietario informo el abono, la administracion aun no lo
 *    aplica. No afecta la cartera (RN-79).
 *  - `aplicado`: imputado a las cuotas y con recibo de caja emitido.
 *  - `anulado`: se revirtio; el saldo volvio a las cuotas (RN-78).
 */
export type EstadoPago = 'reportado' | 'aplicado' | 'anulado'

/** Quien origina el pago: lo reporta el propietario o lo registra la administracion. */
export type OrigenPago = 'residente' | 'administracion'

/** Parte del valor de un pago aplicada a una cuota concreta (RN-76). */
export interface Imputacion {
  cuotaId: string
  valor: Dinero
  /**
   * RN-450 — Descuento por pronto pago que se concedio sobre esta cuota. Baja
   * el saldo junto con `valor`, pero **no es plata recibida**: el recibo lo
   * muestra aparte y la contable lo registra como descuento (T-51).
   */
  descuento?: Dinero
}

/**
 * Un pago es tambien el recibo de caja de la copropiedad: es la constancia de
 * que el dinero entro. Por eso no se borra nunca, se anula (RN-78).
 */
export interface Pago {
  id: string
  unidadId: string
  valor: Dinero
  medio: MedioPago
  referencia: string
  fecha: FechaHoraISO
  estado: EstadoPago
  origen: OrigenPago

  /** Lo que el propietario informa que esta pagando (CU-R-30). */
  conceptoInformado?: string
  /** Cuotas a las que el propietario dice que corresponde su abono (CU-R-30). */
  cuotasInformadas?: string[]
  /** Persona que reporto el abono, cuando el origen es el residente. */
  reportadoPor?: string

  /** Consecutivo del recibo de caja; se asigna al aplicar el pago (RN-77). */
  recibo?: string
  /** Como quedo repartido el valor entre las cuotas (RN-76). */
  imputaciones: Imputacion[]
  /** Parte del valor que no se imputo a ninguna cuota: queda a favor (RN-76). */
  saldoAFavor: Dinero

  fechaAplicacion?: FechaHoraISO
  registradoPor: string
  motivoAnulacion?: string
  fechaAnulacion?: FechaHoraISO
}

// ---------------------------------------------------------------------------
// Catalogo de multas — CU-A-22 · RN-38, RN-40
// ---------------------------------------------------------------------------

/**
 * De donde sale la autoridad para cobrar algo que no es la cuota ordinaria.
 *
 * Los cuatro son rastreables y **se citan distinto**: el reglamento y el manual
 * por articulo, el acta por fecha, y `otro` obligando a decir cual es el
 * documento (RN-38).
 *
 * `manual` cuenta aparte de `reglamento` porque son documentos distintos: el
 * reglamento de propiedad horizontal es el constitutivo —escritura publica,
 * registrado— y el manual de convivencia lo adopta la asamblea para el dia a
 * dia. **En la practica el catalogo de sanciones suele vivir en el manual**, y
 * obligar a citar «reglamento» donde la conducta esta en el manual haria que la
 * referencia no se pudiera comprobar (Mary, 2026-09-08).
 */
export type OrigenRespaldo = 'reglamento' | 'manual' | 'asamblea' | 'otro'

/**
 * Un concepto del catalogo de multas.
 *
 * **El administrador no lo inventa, lo traslada** (Mary, 2026-09-08): las multas
 * las define la asamblea o ya estan en el reglamento o el manual de convivencia.
 * Por eso `origen` y `referencia` no son opcionales, y por eso el concepto se
 * desactiva pero no se borra (RN-40): las multas impuestas lo referencian.
 */
/**
 * Lo que el documento dice que pasa **cuando la conducta se repite** (RN-72).
 *
 * Es opcional a proposito, y esa es la regla entera: **si nadie lo parametrizo,
 * la multa no sube**. La app no agrava por su cuenta ni «porque es obvio» —
 * agravar es sancionar mas duro, y eso lo tiene que haber decidido antes la
 * asamblea, el reglamento o el manual (Mary, 2026-09-09).
 *
 * Lleva **su propio respaldo** y no hereda el de la multa base: es normal que el
 * reglamento fije la multa y una asamblea posterior agrave la reincidencia, y si
 * heredara la cita el expediente diria que el aumento sale de un articulo que no
 * lo menciona.
 */
/** RN-500 — Lo que el reglamento o el manual piden antes de decidir: nada, el comité de convivencia o una conciliación. */
export type PasoPrevioSancion = 'ninguno' | 'comite_convivencia' | 'conciliacion'

/** RN-495 — El órgano que impone las sanciones y la norma o el acta que le da esa facultad. */
export interface OrganoSancionador {
  organo: 'consejo' | 'asamblea'
  /** «Reglamento, artículo 51» o «Asamblea del 26 de marzo de 2024, acta 2402». Obligatorio si es el consejo. */
  respaldo: string
  cambiadoPor?: string
  cambiadoEn?: FechaHoraISO
}

/**
 * RN-496 — Qué pasa **la primera vez** que una unidad incurre en la conducta. Muchos reglamentos dicen que la
 * primera vez solo hay **llamado de atención** (o publicación) y que la multa es para quien reincide.
 */
export type PrimeraVezSancion = 'multa' | 'llamado_atencion'

export interface Reincidencia {
  /** Valor a partir de la segunda vez, tal como lo fija el documento. */
  valor: Dinero
  origen: OrigenRespaldo
  referencia: string
  /** Solo con `origen: 'otro'`: cual es el documento. */
  documento?: string
}

export interface ConceptoSancion {
  id: string
  copropiedadId: string
  /** «Ruido fuera de horario», «Mascota sin correa». */
  nombre: string
  /** Que conducta se sanciona. Lo lee quien recibe la multa. */
  descripcion: string
  /** Valor que fija el documento. Se copia al imponer la multa (RN-37). */
  valor: Dinero
  origen: OrigenRespaldo
  /** El articulo, la fecha del acta, o donde lo diga el otro documento. */
  referencia: string
  /** Solo con `origen: 'otro'`: cual es el documento. Sin esto no se crea (RN-38). */
  documento?: string
  /** El acta, cuando el origen es una asamblea del sistema. */
  actaId?: string
  /** Lo que pasa si la conducta se repite. Sin esto, no pasa nada (RN-72). */
  reincidencia?: Reincidencia
  /** RN-496 — La primera vez: multa (lo de siempre) o solo llamado de atención; la multa, desde la segunda. */
  primeraVez?: PrimeraVezSancion
  activo: boolean
  creadoEn: FechaHoraISO
  /** Cuando se dio de baja. El concepto queda, deja de ofrecerse (RN-40). */
  inactivoDesde?: FechaISO
}

// ---------------------------------------------------------------------------
// Sanciones — CU-A-23, CU-R-29 · RN-39, RN-69
//
// **Una multa no es un cobro cualquiera.** La Ley 675 de 2001 exige debido
// proceso antes de sancionar: el copropietario tiene que ser oido, poder
// defenderse y poder impugnar. Por eso la sancion es una maquina de estados con
// su expediente, y **la cuota nace solo cuando queda firme** (RN-39).
// ---------------------------------------------------------------------------

/**
 * Las etapas del debido proceso.
 *
 *   notificada  -> se le comunicaron los hechos; corre el plazo de descargos
 *   en_estudio  -> presento descargos; la administracion los estudia
 *   resuelta    -> hay decision de sancionar; corre el plazo de impugnacion
 *   impugnada   -> el copropietario impugno; falta resolver el recurso
 *   firme       -> ya no admite recurso. **Aqui, y solo aqui, nace la cuota**
 *   archivada   -> se le dio la razon, o la administracion desistio. No cobra
 */
export type EstadoSancion =
  | 'notificada'
  | 'en_estudio'
  | 'resuelta'
  | 'impugnada'
  | 'firme'
  | 'archivada'

/** RN-497 — Una prueba del expediente: lo que se le traslada al propietario antes de decidir. */
export interface PruebaSancion {
  id: string
  tipo: 'foto' | 'video' | 'documento' | 'testimonio'
  descripcion: string
  /** En el demo, hasta el tamaño de los documentos; en el producto, el archivo va al servidor. */
  archivo?: { nombre: string; tipo: string; datos: string }
  agregadaEn: FechaHoraISO
  agregadaPor: string
}

/** RN-499 — La recusación: quién lleva el caso es testigo, afectado o parte, y el propietario pide que no siga. */
export interface RecusacionSancion {
  texto: string
  personaId: string
  fecha: FechaHoraISO
  /** La decide el órgano que decide las sanciones (RN-495), con su acta, antes de resolver el proceso. */
  decision?: { acepta: boolean; motivo: string; acta: string; fecha: FechaHoraISO; quienLleva?: string }
}

/** Quien actua en el expediente. */
export type AutorActuacion = 'administracion' | 'copropietario'

/**
 * Cada paso del expediente, con fecha y autor.
 *
 * **Es la prueba del debido proceso**, no un historial decorativo: si alguien
 * discute la multa, lo que se revisa es si se le notifico, si tuvo plazo, si lo
 * oyeron y si pudo impugnar. Un expediente sin actuaciones es una multa que no
 * se puede defender.
 */
export interface ActuacionSancion {
  id: string
  fecha: FechaHoraISO
  autor: AutorActuacion
  /** Quien la hizo, cuando se sabe. */
  personaId?: string
  /** Que paso, en una linea. */
  titulo: string
  /** Lo que se escribio: los hechos, los descargos, la motivacion. */
  texto?: string
}

export interface Sancion {
  id: string
  copropiedadId: string
  unidadId: string
  /** Del catalogo (RN-38). Se guarda tambien lo copiado, por si se inhabilita. */
  conceptoId: string
  /** Copiados al imponerla, como el coeficiente (RN-37). */
  concepto: string
  valor: Dinero
  /**
   * La norma que sanciona la conducta, tal como se citaba al imponerla
   * («Manual de convivencia · Articulo 14, numeral 3»).
   *
   * Se copia y no se deriva del catalogo en cada lectura, por lo mismo que el
   * valor: el expediente tiene que seguir diciendo **con que norma** se sanciono
   * aunque manana el concepto se inhabilite o le cambien la cita. Es la mitad
   * comprobable de la multa — la otra son los hechos (RN-38, RN-49).
   */
  respaldo: string
  /**
   * Si esta multa se impuso **como reincidencia** (RN-72).
   *
   * Se guarda y no se recalcula: manana la unidad puede tener mas sanciones
   * firmes, y el expediente tiene que seguir diciendo que era la segunda vez
   * cuando se impuso — no la quinta.
   */
  reincidencia?: boolean
  /** RN-496 — Es la primera vez y el reglamento solo pide llamado de atención: no hay multa (valor 0). */
  llamadoAtencion?: true
  /** RN-498 — Cuándo ocurrieron los hechos. Con la unidad y la conducta, identifica lo que ya se decidió. */
  fechaHechos?: FechaISO
  /** RN-497 — Las pruebas: el propietario las ve desde que se le notifican. */
  pruebas?: PruebaSancion[]
  /** RN-499 — El propietario pidió que quien lleva el caso no siga (es testigo, afectado o parte). */
  recusacion?: RecusacionSancion
  /** RN-500 — El paso previo hecho (comité o conciliación), con su acta y si hubo acuerdo. */
  pasoPrevio?: { paso: Exclude<PasoPrevioSancion, 'ninguno'>; acta: string; acuerdo: boolean; texto: string; fecha: FechaHoraISO }
  /** RN-495 — Quién decidió (consejo o asamblea) y en qué acta. La administración solo lo registra. */
  decision?: { organo: 'consejo' | 'asamblea'; acta: string }
  /** Que paso, cuando y donde. Es lo que se le notifica. */
  hechos: string
  estado: EstadoSancion
  /** Consecutivo del expediente: se cita en la notificacion y en la cuota. */
  radicado: string
  impuestaPor: string
  fechaImposicion: FechaHoraISO
  /** Hasta cuando puede presentar descargos (se copia del parametro). */
  limiteDescargos: FechaISO
  /** Hasta cuando puede impugnar. Solo existe una vez resuelta. */
  limiteImpugnacion?: FechaISO
  /** Por que se archivo, o por que se sanciono pese a los descargos. */
  motivo?: string
  /** La cuota que genera. **Solo cuando queda firme** (RN-39). */
  cuotaId?: string
  actuaciones: ActuacionSancion[]
}

// ---------------------------------------------------------------------------
// Zonas comunes y reservas
// ---------------------------------------------------------------------------
export interface ZonaComun {
  id: string
  copropiedadId: string
  nombre: string
  descripcion: string
  icono: string
  aforo: number
  requiereAprobacion: boolean
  horaInicio: Hora
  horaFin: Hora
  duracionBloqueHoras: number
  anticipacionMinimaHoras: number
  cupoMensualPorUnidad: number
  /**
   * RN-470 — Es un parqueadero de visitantes (Mary, 2026-11-23): se reserva como
   * cualquier zona, pero pide la placa del visitante y portería la ve ese día.
   */
  parqueaderoVisitantes?: boolean
  /** RN-478 — Es la piscina: el piscinero solo ve las reservas de esta zona (Mary, 2026-11-26). */
  piscina?: boolean
  /**
   * Fotos de la zona, para reservar viendo como es (RN-104, Mary 2026-10-01).
   * Configuracion, no registro: se agregan y se quitan desde la consola. Hasta
   * cinco, reducidas (ADR-0009).
   */
  fotos?: Soporte[]
  /**
   * Especificaciones generales de la zona, en palabras del administrador
   * (RN-104, Mary 2026-10-01): que incluye, que no, condiciones de uso.
   * Texto libre, un renglon por punto; el residente lo ve al reservar.
   */
  especificaciones?: string
  /**
   * Si la zona recibe reservas (CU-A-10, RN-107). Ausente es activa: las zonas
   * que ya existian no tienen que migrarse. Una zona no se borra, se desactiva:
   * su historia de reservas sigue apuntandole.
   */
  activa?: boolean
  desactivadaEn?: FechaHoraISO
  /** Por que se desactivo; es la justificacion que les llega a quienes tenian reserva. */
  motivoDesactivacion?: string
  /**
   * Cierres por mantenimiento (RN-108): la zona sigue activa pero no se
   * reserva entre dos fechas. Se guardan todos, tambien los levantados: son la
   * historia de la zona.
   */
  cierres?: CierreZona[]
  /**
   * Lo que cuesta usarla (RN-109): valor por reserva. Ausente o 0 es gratis.
   */
  valorUso?: Dinero
  /** Deposito de garantia, reembolsable (RN-109). Ausente o 0 es que no aplica. */
  deposito?: Dinero
  /** El documento que autoriza el cobro y el deposito (RN-45, RN-109). */
  respaldoCobro?: RespaldoCobroZona
  /** La multa del catalogo que aplica si no se cancela a tiempo (RN-110). */
  multaNoCancelar?: MultaNoCancelar
  /**
   * Como se usa (RN-111). `exclusivo`: el turno es de una sola unidad (el
   * salon). `compartido`: varias unidades en el mismo turno hasta llenar el
   * aforo (el gimnasio). Ausente es exclusivo, como funcionaba antes.
   */
  modoUso?: ModoUsoZona
  /**
   * Horario por dia de la semana (RN-114). Ausente: abre todos los dias con
   * `horaInicio`–`horaFin`. Presente: solo abre los dias que estan, cada uno
   * con su horario.
   */
  horarioSemanal?: HorarioDia[]
  /**
   * Hasta cuantas horas antes del turno se puede cancelar (RN-128). Ausente o
   * 0: hasta que empiece. Despues de ese limite ya no se cancela.
   */
  horasLimiteCancelacion?: number
}

/** Un dia de la semana en que abre la zona. `dia`: 0 domingo … 6 sabado. */
export interface HorarioDia {
  dia: number
  horaInicio: Hora
  horaFin: Hora
}

export type ModoUsoZona = 'exclusivo' | 'compartido'

/** Que documento autoriza cobrar por usar la zona (RN-109). */
export interface RespaldoCobroZona {
  origen: OrigenRespaldo
  referencia: string
  /** Solo con `origen: 'otro'`: cual es el documento (RN-38). */
  documento?: string
}

/**
 * RN-110 — La multa por no cancelar sale del catalogo de multas (CU-A-22):
 * el valor y el respaldo son los del concepto, no se escriben aqui.
 */
export interface MultaNoCancelar {
  conceptoId: string
  /** Hasta cuantas horas antes de la reserva se puede cancelar sin multa. */
  horasParaCancelar: number
}

/** Un cierre temporal de una zona comun (RN-108). */
export interface CierreZona {
  id: string
  desde: FechaISO
  hasta: FechaISO
  motivo: string
  registradoEn: FechaHoraISO
  /** Si la administracion lo termino antes de `hasta`: desde ese dia se reserva otra vez. */
  levantadoEn?: FechaHoraISO
  /** El comunicado con que se aviso a toda la copropiedad, si se escogio (RN-117). */
  comunicadoId?: string
}

/**
 * `vencida`: nadie la aprobo ni la rechazo antes de su turno (RN-122, CU-S-03).
 * El turno se libera y al residente se le avisa.
 */
export type EstadoReserva = 'solicitada' | 'confirmada' | 'rechazada' | 'cancelada' | 'vencida'

export interface Reserva {
  id: string
  zonaId: string
  unidadId: string
  personaId: string
  fecha: FechaISO
  horaInicio: Hora
  horaFin: Hora
  estado: EstadoReserva
  motivoRechazo?: string
  creadaEn: FechaHoraISO
  /**
   * Cuando la cancela la administracion y no el residente (RN-107): el motivo
   * que se le mando. Sin el, «cancelada» no le dice a quien reservo por que.
   */
  motivoCancelacion?: string
  canceladaEn?: FechaHoraISO
  /** RN-470 — En un parqueadero de visitantes: la placa y a quién se espera. */
  placaVisitante?: string
  visitanteEsperado?: string
  /**
   * Cuantas personas van, contando a quien reserva (RN-113). En una zona
   * compartida es lo que llena el turno (RN-111). Ausente cuenta como una.
   */
  personas?: number
  /**
   * El residente la cancelo dentro del plazo con multa, despues de ver el
   * aviso (RN-112). No impone nada: es el dato con el que la administracion
   * decide si abre el proceso.
   */
  canceladaFueraDePlazo?: boolean
  /**
   * Lo que costaba cuando se reservo (RN-118). Se copia de la zona al crear la
   * reserva: si la administracion cambia el precio despues, lo pactado no cambia.
   */
  valorUso?: Dinero
  deposito?: Dinero
  /** Cuando la administracion recibio el deposito (RN-120). */
  depositoRecibidoEn?: FechaHoraISO
  /** Como termino: se uso o no se presento (RN-119 a RN-121). */
  cierre?: CierreReserva
  /** El proceso por la multa, si la administracion lo abrio (RN-121). */
  sancionId?: string
  /** Cuando vencio sin respuesta (RN-122). */
  vencidaEn?: FechaHoraISO
  /** Cuando se le recordo al residente (RN-125): una sola vez. */
  recordatorioEnviadoEn?: FechaHoraISO
  /**
   * Las condiciones que el residente acepto al reservar, tal como las leyo
   * (RN-124): valor, deposito y multa. Es la constancia si despues las reclama.
   */
  condicionesAceptadas?: { aceptadasEn: FechaHoraISO; texto: string }
  /** Los nombres de los invitados, para porteria (RN-126). */
  invitados?: string[]
  /** El limite para cancelar con que se reservo, copiado de la zona (RN-128, RN-118). */
  horasLimiteCancelacion?: number
}

/**
 * El cierre de una reserva, despues del turno (RN-119). Es el momento en que
 * la plata se mueve: el cobro por uso, el deposito y, si no se presento, la
 * multa.
 */
export interface CierreReserva {
  resultado: 'usada' | 'no_se_presento'
  registradoEn: FechaHoraISO
  registradoPor: string
  /** Como quedo la zona al recibirla (RN-120). Solo si se uso. */
  estadoZona?: 'bien' | 'con_novedades'
  observaciones?: string
  foto?: Soporte
  /** La cuota del cobro por uso, en el estado de cuenta (RN-119). */
  cuotaUsoId?: string
  /** Lo que se devolvio y lo que se retuvo del deposito, con su motivo (RN-120). */
  depositoDevuelto?: Dinero
  depositoRetenido?: Dinero
  motivoRetencion?: string
  /** La cerró el sistema al terminar el turno: no movía plata (RN-129). */
  automatico?: boolean
}

// ---------------------------------------------------------------------------
// PQRS
// ---------------------------------------------------------------------------
export type TipoPqrs = 'peticion' | 'queja' | 'reclamo' | 'sugerencia'
export type CategoriaPqrs =
  | 'convivencia'
  | 'mantenimiento'
  | 'seguridad'
  | 'administracion'
  | 'otro'
export type EstadoPqrs = 'abierta' | 'en_gestion' | 'resuelta' | 'cerrada'

export interface MensajePqrs {
  id: string
  autor: 'residente' | 'administracion'
  autorNombre: string
  texto: string
  fecha: FechaHoraISO
}

export interface Pqrs {
  id: string
  /** Consecutivo `PQRS-AAAA-NNNN` (RN-12). */
  radicado: string
  copropiedadId: string
  unidadId: string
  personaId: string
  tipo: TipoPqrs
  categoria: CategoriaPqrs
  asunto: string
  descripcion: string
  estado: EstadoPqrs
  fechaRadicacion: FechaHoraISO
  /** Vencimiento del SLA (RN-13). */
  fechaLimite: FechaISO
  mensajes: MensajePqrs[]
  /** CU-R-40 — La foto del daño, cuando se reportó con ella. */
  foto?: Soporte
  /** CU-R-40 — Dónde está el daño: «piso 4, pasillo», «parqueadero P-06». */
  ubicacion?: string
  /** CU-R-47 · RN-464 — Cómo calificó la atención quien la radicó. Una vez, no se cambia. */
  calificacion?: CalificacionAtencion
}

/** RN-464 — De 1 a 5, con un comentario opcional. */
export interface CalificacionAtencion {
  puntaje: number
  comentario?: string
  personaId: string
  fecha: FechaHoraISO
}

// ---------------------------------------------------------------------------
// Comunicados
// ---------------------------------------------------------------------------
export type CategoriaComunicado = 'general' | 'urgente' | 'mantenimiento' | 'asamblea' | 'proyecto'

export interface Comunicado {
  id: string
  copropiedadId: string
  titulo: string
  cuerpo: string
  categoria: CategoriaComunicado
  fijado: boolean
  fechaPublicacion: FechaHoraISO
  vigenteHasta?: FechaISO
  autor: string
  /** Ids de persona que ya lo abrieron. */
  leidoPor: string[]
  /** Si lo genero un avance de proyecto (RN-101): desde la cartelera se llega al tablero. */
  proyectoId?: string
  /** RN-493 — A quién va: todo el edificio (sin `destino`), una torre o un piso (Mary, 2026-12-02). */
  destino?: DestinoComunicado
}

/** RN-493 — Para quién es un comunicado. En un piso, con o sin los dúplex que también lo ocupan. */
export type DestinoComunicado =
  | { alcance: 'torre'; torre: string }
  | { alcance: 'piso'; torre: string; piso: number; incluirDuplex: boolean }

// ---------------------------------------------------------------------------
// Correspondencia
// ---------------------------------------------------------------------------
export type TipoCorrespondencia = 'paquete' | 'carta' | 'domicilio'
export type EstadoCorrespondencia = 'en_porteria' | 'entregada'

export interface Correspondencia {
  id: string
  unidadId: string
  tipo: TipoCorrespondencia
  remitente: string
  observaciones: string
  fechaRecepcion: FechaHoraISO
  /**
   * Quien la recibio del mensajero y respondio por ella hasta entregarla.
   * No confundir con `recibidoPor`, que es el residente que se la lleva: sin
   * este campo la cadena de custodia empieza en el aire (RN-52).
   */
  registradoPor: string
  estado: EstadoCorrespondencia
  /** El residente que la recogio, segun porteria. */
  recibidoPor?: string
  /** RN-485 — Si se lo llevó alguien de la unidad, quién (Mary, 2026-12-01). Si no, solo el nombre y el documento. */
  recibidoPorPersonaId?: string
  fechaEntrega?: FechaHoraISO
  /**
   * La confirmacion del residente desde su app: «Recibido» (RN-103, Mary
   * 2026-10-01). Es la otra mitad de la entrega: porteria dice que lo
   * entrego; quien lo recibio dice que lo recibio. Con las dos, la cadena de
   * custodia cierra; con una sola, queda la palabra de porteria.
   */
  confirmadoPor?: string
  confirmadoEn?: FechaHoraISO
  /** RN-419 — Cómo llegó, según quien lo recibió: bien, o con un problema y su nota (dañado, abierto, incompleto). */
  recepcion?: 'bien' | 'con_problema'
  notaRecepcion?: string
  /** RN-419 — Si se asignó a la unidad equivocada, la portería la cambió: de cuál a cuál, quién y cuándo. */
  cambiosUnidad?: Array<{ de: string; a: string; por: string; en: FechaHoraISO }>
  /** RN-420 — El paquete registrado que no aparece: lo que dejan la unidad y la portería, y cómo se cerró. */
  novedades?: Array<{ autor: 'unidad' | 'porteria'; personaId: string; texto: string; fecha: FechaHoraISO }>
  novedadEstado?: 'abierta' | 'aparecio' | 'no_aparecio'
}

// ---------------------------------------------------------------------------
// Visitantes
// ---------------------------------------------------------------------------
export type EstadoVisitante = 'programado' | 'activo' | 'vencido' | 'revocado'

export interface Visitante {
  id: string
  unidadId: string
  personaId: string
  nombre: string
  documento: string
  placa?: string
  vigenciaDesde: FechaISO
  vigenciaHasta: FechaISO
  /** Codigo que presenta el visitante en porteria (RN-16, RN-17). */
  codigo: string
  recurrente: boolean
  /** El visitante frecuente: los días de la semana en que entra (0 = domingo). Ya no se ofrece (RN-392). */
  dias?: number[]
  /**
   * RN-392 (BLOKY, adoptada por Mary el 2026-11-27) — La franja de horas opcional que vale para cada
   * día de la vigencia; va completa o no va. Fuera de ella no entra.
   */
  horaDesde?: string
  horaHasta?: string
  /**
   * RN-367 — El visitante entra con **su ALICE** y una cuenta de IDIKY: la persona del directorio que
   * es este visitante. En su app ve su pase.
   */
  personaVisitanteId?: string
  estado: EstadoVisitante
  creadoEn: FechaHoraISO
  /** Registro que lo origino (CU-R-27). Los de la semilla no tienen. */
  registroId?: string
}

// ---------------------------------------------------------------------------
// Registro de personas — CU-R-27, CU-R-28 · docs/05-modelo-de-datos.md
//
// Quien vive o entra a una unidad no aparece de la nada: alguien lo registra,
// **la propia persona adjunta sus soportes** y el responsable de la unidad
// autoriza. Las tres cosas son pasos distintos, con actores distintos, y por eso
// el registro es una entidad y no un formulario (RN-57 a RN-62).
// ---------------------------------------------------------------------------

/**
 * **Quién es** la persona que se registra (Mary, 2026-10-02).
 *
 * Antes la categoría mezclaba dos preguntas —quién es y cómo se queda— y por eso
 * existía un «residente temporal» aparte. Ahora son dos datos: este, y la
 * condición de abajo. «Con este cambio el usuario denominado residente temporal
 * ya no va» (Mary, 2026-10-02).
 */
/** El documento con que se identifica la persona. */
export type TipoIdentificacion = 'cc' | 'ti' | 'rc' | 'ce' | 'pasaporte'

export type CategoriaRegistro = 'propietario' | 'arrendatario' | 'familiar' | 'visitante' | 'inmobiliaria' | 'operador' | 'empleado'

/**
 * **Cómo se queda** en la unidad (RN-62, RN-68). Se escoge siempre, al crear a
 * cualquiera: «cuando se crea a un propietario, arrendatario y/o visitante se
 * debe seleccionar si es residente, no residente o residente temporal» (Mary,
 * 2026-10-02). El visitante no puede ser residente: quien vive ahí no es visita.
 */
/**
 * `frecuente`: solo el visitante que viene ciertos días de la semana —la
 * empleada del servicio, la niñera, el conductor— hasta una fecha (2026-10-02).
 */
export type CondicionRegistro = 'residente' | 'no_residente' | 'temporal' | 'frecuente'

/**
 * Los cinco estados por los que pasa un registro.
 *
 * `esperando_soportes` y `esperando_autorizacion` son dos esperas distintas y no
 * se pueden juntar en un «pendiente»: en la primera la pelota la tiene la
 * persona registrada, en la segunda quien la registro. Mostrar «pendiente» a los
 * dos es la forma segura de que ninguno haga nada.
 */
export type EstadoRegistro =
  | 'esperando_soportes'
  | 'esperando_autorizacion'
  | 'autorizado'
  | 'rechazado'
  | 'anulado'

/**
 * Una foto adjuntada como soporte.
 *
 * `imagen` es un data URI reducido; en la fase 2 sera la URL de un archivo en el
 * servidor y este tipo no cambia de forma (ADR-0009).
 */
export interface Soporte {
  imagen: string
  adjuntadoEn: FechaHoraISO
}

/**
 * El registro de una persona en una unidad, con su rastro completo.
 *
 * No se borra nunca: se anula, se rechaza o se autoriza, y en los tres casos
 * queda. Es lo unico que despues permite responder «¿quien autorizo a esta
 * persona a entrar aqui, y con que soportes?».
 */
export interface RegistroPersona {
  id: string
  copropiedadId: string
  unidadId: string
  /** Quien lo creo. Propietario para residentes; cualquier residente para visitantes. */
  creadoPor: string
  /** Quién es: propietario, arrendatario o visitante. */
  categoria: CategoriaRegistro
  /** Cómo se queda: residente, no residente o temporal (RN-62, RN-68). */
  condicion: CondicionRegistro
  /**
   * RN-57 — A la visita de un día se le **pueden** pedir las fotos: lo decide
   * quien la registra (Mary, 2026-10-02: «para el visitante también debe existir
   * la opción de las fotos»). A los demás siempre se les piden.
   */
  pedirFotos?: boolean
  /** Días de la semana en que viene el visitante frecuente (0 = domingo). */
  dias?: number[]
  /** RN-392 — La franja de horas opcional del visitante y del residente recurrente. */
  horaDesde?: string
  horaHasta?: string
  /**
   * Menor de edad (2026-10-02): no se le exige celular ni correo, y su documento
   * puede ser tarjeta de identidad o registro civil.
   */
  menorDeEdad?: boolean
  tipoIdentificacion?: TipoIdentificacion
  nombres: string
  apellidos: string
  documento: string
  email: string
  telefono: string
  /** Obligatoria para el temporal y el visitante (RN-62). */
  vigenciaDesde?: FechaISO
  vigenciaHasta?: FechaISO
  placa?: string
  /** Foto del documento de identidad (RN-57). */
  fotoDocumento?: Soporte
  /** Foto de la persona (RN-57). */
  fotoPersona?: Soporte
  /**
   * La autorizacion de tratamiento de datos que dio la persona al adjuntar
   * (RN-66). Va aqui y no en una tabla aparte porque el registro no se borra
   * nunca: es donde la constancia sobrevive a las fotos, que si tienen plazo.
   */
  consentimiento?: { version: string; aceptadoEn: FechaHoraISO }
  /**
   * Lo que la persona escribe para abrir su registro y adjuntar (RN-58) — y, con
   * la marca de abajo, para **activar su cuenta** (RN-97): es la clave que Idiky
   * le asigno cuando la crearon.
   */
  codigo: string
  /**
   * La marca **«No obligatorio»** — RN-97.
   *
   * La pone el administrador (equipo, 2026-09-17) sobre un registro concreto
   * para que esa persona no tenga que adjuntar la foto ni el documento. Con
   * ella el registro no espera soportes: pasa directo a la autorizacion de
   * quien lo creo, y la persona entra con el codigo que Idiky le asigno.
   * Queda quien la puso y cuando, porque aliviar el requisito es una decision
   * que alguien tomo y el expediente tiene que decir quien.
   */
  soportesNoObligatorios?: { marcadoPor: string; marcadoEn: FechaHoraISO }
  /**
   * RN-60 — La estadía larga que registra un arrendatario: un visitante temporal
   * de **más de 7 días** lo aprueba el propietario (Mary, 2026-10-02). Que
   * exista significa que hace falta; `aprobadoPor` dice que ya se dio.
   */
  aprobacionPropietario?: { aprobadoPor?: string; aprobadoEn?: FechaHoraISO }
  estado: EstadoRegistro
  creadoEn: FechaHoraISO
  soportesEn?: FechaHoraISO
  decididoEn?: FechaHoraISO
  decididoPor?: string
  /** Por que se rechazo. Sin esto, el rechazo no le dice nada a nadie. */
  motivo?: string
  /** Lo que produjo al autorizarse. Uno de los dos, segun la categoria. */
  residenciaId?: string
  visitanteId?: string
}

/**
 * Constancia de que alguien miro un soporte (RN-67).
 *
 * Una foto de cedula archivada que cualquiera puede abrir sin dejar rastro es
 * una foto de cedula sin dueno. **No se trata de desconfiar de la
 * administracion**: se trata de que el dia que un titular pregunte «¿quien vio mi
 * documento?», la respuesta exista.
 */
export interface AccesoSoporte {
  id: string
  registroId: string
  /** Quien lo miro. */
  personaId: string
  vistoEn: FechaHoraISO
}

// ---------------------------------------------------------------------------
// Mensajes salientes — RN-64
//
// Lo que la copropiedad le manda a una persona por fuera de la app: hoy solo el
// aviso de que su registro quedo autorizado, manana el codigo de un solo uso y
// los comunicados urgentes.
//
// **Se guardan aunque el demo no los envie.** Un mensaje que se manda y no queda
// escrito es un mensaje que despues nadie puede probar que se mando, y «yo nunca
// recibi nada» es la discusion mas comun de una copropiedad.
// ---------------------------------------------------------------------------

export type MotivoMensaje =
  | 'registro_autorizado'
  | 'registro_rechazado'
  | 'avance_proyecto'
  | 'reserva_cancelada'
  | 'cierre_zona'
  | 'reserva_decidida'
  | 'reserva_vencida'
  | 'recordatorio_reserva'
  | 'estadia_por_aprobar'
  | 'estadia_decidida'
  | 'fin_de_estadia'
  | 'recordatorio_pago'
  | 'agradecimiento_pago'
  | 'respuesta_proyecto'
  | 'respuesta_asamblea'
  | 'recordatorio_asamblea'
  | 'eleccion_cargo'
  | 'pago_programado'
  | 'permiso_decidido'
  | 'acuerdo_pago'

export interface Mensaje {
  id: string
  copropiedadId: string
  /** El celular al que se manda, tal como lo escribio quien registro. */
  destino: string
  texto: string
  motivo: MotivoMensaje
  /** El registro que lo origino, para poder volver de uno al otro. */
  registroId?: string
  /** El proyecto cuyo avance lo origino (RN-101). */
  proyectoId?: string
  /** La reserva cuya cancelacion lo origino (RN-107). */
  reservaId?: string
  /** La zona cuyo cierre por mantenimiento se aviso a todos (RN-117). */
  zonaId?: string
  /** RN-226 — La cuota que se recuerda. */
  cuotaId?: string
  /** RN-226 — El pago que se agradece. */
  pagoId?: string
  /** RN-465 — A quién y por dónde salió. Los mensajes viejos no lo traen. */
  personaId?: string
  canal?: CanalAviso
  enviadoEn: FechaHoraISO
}

// ---------------------------------------------------------------------------
// Proyectos de la copropiedad — CU-A-28, CU-R-32 · RN-100, RN-101
//
// «El administrador registra un proyecto y va registrando el avance; a los
// propietarios les llega un mensaje con los avances y pueden entrar a ver un
// tablero» (Mary, 2026-09-29). Una obra —la cubierta, el ascensor, la
// fachada— es lo que mas plata mueve en una copropiedad y lo que menos se ve
// desde un apartamento. El tablero existe para que el propietario que pago la
// extraordinaria sepa en que va sin tener que preguntar.
// ---------------------------------------------------------------------------

/**
 * Un avance del proyecto. **No se edita ni se borra**: si se registro mal, se
 * registra otro que lo corrija (RN-100, RN-61). Cada uno queda con fecha,
 * porcentaje y quien lo registro, que es lo que permite reconstruir la
 * historia de la obra el dia que alguien la discuta.
 */
export interface AvanceProyecto {
  id: string
  fecha: FechaHoraISO
  /** 0 a 100. Puede bajar respecto al anterior, pero entonces exige explicacion (RN-100). */
  porcentaje: number
  titulo: string
  detalle: string
  /** Una foto de la obra, si la hubo (ADR-0009). */
  foto?: Soporte
  registradoPor: string
  /** El comunicado que se publico con este avance (RN-101). */
  comunicadoId?: string
  /**
   * RN-238 — Lo pagado de la obra **hasta este avance**, acumulado. Opcional:
   * si no se dice, vale lo del avance anterior. Hoy lo escribe el
   * administrador; con backend saldra de los pagos de la contable (T-50).
   */
  pagado?: number
}

/** Con que se paga la obra (CU-A-28): lo primero que pregunta quien la paga. */
export type FuenteProyecto = 'cuota_extraordinaria' | 'fondo_imprevistos' | 'presupuesto_ordinario' | 'otro'

export interface FinanciacionProyecto {
  fuente: FuenteProyecto
  /** Lo que aclara: «aprobada en la asamblea de marzo», «3 cuotas de $250.000». */
  detalle?: string
}

/**
 * RN-239 — Una pregunta de un propietario sobre la obra. **No se borra ni se
 * edita.** La respuesta la ven todos los propietarios, **sin el nombre de quien
 * pregunto**: la duda de uno suele ser la de muchos, y nadie debe sentirse
 * señalado por preguntar (docs/08-convenciones.md §6 bis).
 */
export interface PreguntaProyecto {
  id: string
  personaId: string
  unidadId: string
  texto: string
  fecha: FechaHoraISO
  respuesta?: { texto: string; respondidoPor: string; fecha: FechaHoraISO }
}

/** RN-473 — Una pregunta antes de la asamblea; puede ser sobre un punto. */
export interface PreguntaAsamblea extends PreguntaProyecto {
  puntoId?: string
}

export interface Proyecto {
  id: string
  copropiedadId: string
  nombre: string
  descripcion: string
  /** Quien ejecuta: el contratista, la empresa, el comite. Texto libre. */
  responsable?: string
  fechaInicio?: FechaISO
  fechaFinPrevista?: FechaISO
  presupuesto?: number
  /** Con que se paga. Opcional en los proyectos viejos. */
  financiacion?: FinanciacionProyecto
  /** El estado **se deriva** de los avances (`estadoProyecto`); no se guarda. */
  avances: AvanceProyecto[]
  /** RN-239 — Las preguntas de los propietarios y sus respuestas. */
  preguntas?: PreguntaProyecto[]
  creadoPor: string
  creadoEn: FechaHoraISO
}

// ---------------------------------------------------------------------------
// Asambleas — CU-R-13, CU-R-20 · docs/05-modelo-de-datos.md
//
// Es un subconjunto deliberado del modelo documentado: estan las entidades que
// necesita el copropietario para enterarse de la asamblea, marcar asistencia y
// votar sus puntos.
//
// `Asistencia` entro el 2026-09-10 con ADR-0007, y conviene decir por que se
// pudo: **registrar quien asistio y sumar sus coeficientes no exige saber cuanto
// quorum se necesita**. Son dos cosas distintas, y solo la segunda depende de
// reglas sin confirmar. Idiky registra y suma; **no afirma que haya quorum**.
//
// **Sigue faltando a proposito** `Poder` y el quorum en si: dependen de reglas
// que el equipo todavia no ha confirmado (RN-28, RN-30, T-10 y T-11), y
// escribirlas de memoria seria inventar la ley.
// ---------------------------------------------------------------------------
export type TipoAsamblea = 'ordinaria' | 'extraordinaria'

/** `sin_quorum`: el día de la asamblea no se reunió el quórum y se citó la segunda convocatoria (RN-216). */
export type EstadoAsamblea = 'convocada' | 'instalada' | 'cerrada' | 'cancelada' | 'sin_quorum'

export type ModalidadAsamblea = 'presencial' | 'virtual' | 'mixta'

/** Ley 675 de 2001, articulos 45 y 46. Revisado contra la norma el 2026-09-10. */
/** RN-224 — `unanimidad`: la exige el reglamento para ciertos puntos (Mary, 2026-10-13). */
export type MayoriaExigida = 'simple' | 'calificada' | 'unanimidad'

export interface PuntoOrdenDelDia {
  id: string
  orden: number
  titulo: string
  descripcion: string
  /** Los puntos informativos no se votan (un informe de gestion, por ejemplo). */
  seVota: boolean
  /**
   * Que mayoria exige este punto (Ley 675 de 2001, articulos 45 y 46).
   *
   * - `simple`: la regla general — **la mitad mas uno de los coeficientes
   *   representados en la sesion** (art. 45). Ojo: sobre lo representado, no
   *   sobre el edificio entero.
   * - `calificada`: **el 70 % de los coeficientes que integran el edificio**
   *   (art. 46), y esta vez si sobre el total. Es para lo grave: cambiar la
   *   destinacion de bienes comunes, extraordinarias que superen cuatro veces
   *   las expensas mensuales, gastos distintos de los necesarios, dar un bien
   *   comun al uso exclusivo de una unidad, reconstruccion.
   *
   * Si falta, se asume `simple`, que es la regla general de la ley.
   */
  mayoria?: MayoriaExigida
  /**
   * RN-211 — Si el punto es una decisión **de contenido económico**, definido
   * **al citar** (Mary, 2026-11-23: «depende de lo que se vote, y eso lo define
   * el administrador en la parametrización: cuando cite la asamblea o desde la
   * creación del edificio»). De eso depende si se cuenta por coeficiente o por
   * unidad; la votación lo trae ya marcado. Sin marcar, se escoge al abrirla.
   */
  contenidoEconomico?: boolean
  /**
   * RN-472 — Si el punto es **una elección** y de qué cargo (Mary, 2026-11-23).
   * Una elección es una decisión no económica: se cuenta según el edificio.
   */
  eleccion?: CargoEleccion
  /** RN-477 — Cuántos puestos se eligen en este punto (consejo y comité: impar, 3 o más). */
  puestos?: number
}

/**
 * RN-477 — Una persona en un cargo que eligió la asamblea (consejo, comité de
 * convivencia, revisor fiscal). Nace al cerrar la votación de la elección.
 * **No se borra**: termina (la reemplaza otra elección, no aceptó, se anuló la
 * votación), con cuándo y por qué.
 */
export interface CargoElegido {
  id: string
  copropiedadId: string
  cargo: CargoEleccion
  nombre: string
  personaId?: string
  unidadId?: string
  matricula?: string
  /**
   * RN-477 — `eleccion`: lo eligió la asamblea (trae asamblea, punto y votación). `manual`: lo cargó
   * la administración al empezar el contrato con la copropiedad, con los que ya estaban (Mary, 2026-11-27).
   */
  origen?: 'eleccion' | 'manual'
  asambleaId?: string
  puntoId?: string
  votacionId?: string
  /** Quién lo cargó a mano (origen `manual`). */
  cargadoPor?: string
  /** El día de la asamblea que lo eligió, o desde cuándo está en el cargo (manual). */
  desde: FechaISO
  aceptacion?: { por: string; en: FechaHoraISO }
  declinacion?: { por: string; en: FechaHoraISO }
  fin?: { en: FechaHoraISO; motivo: string }
}

/** RN-472 — Los cargos que elige la asamblea (Ley 675 de 2001, arts. 53, 56 y 58). */
export type CargoEleccion = 'consejo' | 'comite_convivencia' | 'revisor_fiscal'

/**
 * RN-472 — Una postulación a un cargo que se elige en la asamblea (CU-A-12, CU-R-21).
 *
 * El propietario se postula desde la app; la administración registra al revisor
 * fiscal (es un contador de afuera) y a quien se postule en la sala. **No se
 * borra**: se retira, y queda quién y cuándo.
 */
export interface Postulacion {
  id: string
  asambleaId: string
  puntoId: string
  cargo: CargoEleccion
  /** Cómo aparece en la votación: el nombre del candidato o de la plancha. */
  nombre: string
  /** Si es alguien del edificio. El revisor fiscal no lo es (art. 56). */
  personaId?: string
  unidadId?: string
  /** Por qué votar por él: lo lee el propietario antes de la asamblea. */
  presentacion: string
  /** Una plancha: los demás nombres que van con el candidato. */
  integrantes?: string[]
  /** Revisor fiscal: matrícula profesional de contador público (art. 56). */
  matricula?: string
  postuladaPor: string
  postuladaEn: FechaHoraISO
  retiro?: { por: string; en: FechaHoraISO }
}

export interface Asamblea {
  id: string
  copropiedadId: string
  tipo: TipoAsamblea
  titulo: string
  fechaHora: FechaHoraISO
  modalidad: ModalidadAsamblea
  /**
   * 1 = primera convocatoria; 2 = **segunda convocatoria** (Ley 675, art. 41).
   *
   * No es un dato administrativo: **cambia el quorum**. Si la primera no pudo
   * sesionar por falta de quorum, la segunda sesiona con **cualquier numero
   * plural de propietarios, sea cual sea el coeficiente que representen**. Es lo
   * que impide que una copropiedad quede paralizada porque la gente no va.
   */
  numeroConvocatoria: 1 | 2
  lugar?: string
  /**
   * El enlace de la reunion o de la transmision (ADR-0007). Idiky no
   * transmite: enlaza. **De que herramienta es se deduce del enlace** (RN-98):
   * Zoom, Meet o Teams son reuniones de dos vias; Vimeo o YouTube son
   * transmisiones de una sola, y eso cambia como interviene quien esta
   * conectado.
   */
  enlaceTransmision?: string
  /**
   * La grabacion de la sesion, si la hubo — RN-99.
   *
   * Vimeo y las demas herramientas la guardan solas; aqui solo se enlaza, al
   * cerrar la asamblea, para que el acta la cite. **No reemplaza nada**: la
   * asistencia, los votos y el acta siguen siendo lo que prueba la asamblea.
   */
  enlaceGrabacion?: string
  ordenDelDia: PuntoOrdenDelDia[]
  estado: EstadoAsamblea
  /**
   * RN-473 — Lo que los propietarios preguntan **antes** de la asamblea
   * (Mary, 2026-11-23). Se responde antes de la reunión y la respuesta la ven
   * todos, sin el nombre de quien preguntó.
   */
  preguntas?: PreguntaAsamblea[]
  /**
   * RN-476 — Los recordatorios que ya salieron: cuántos días antes (o `manual`,
   * si la administración lo mandó a mano), cuándo y a cuántas personas.
   */
  recordatorios?: Array<{ dias: number | 'manual'; enviadoEn: FechaHoraISO; personas: number }>
  /**
   * RN-215 — El quórum con que se instaló: la asistencia de ese momento (Mary,
   * 2026-10-11: «la asistencia es el quórum y se verifica al inicio de la
   * asamblea»). Lo que pase después —alguien que llega o se va— no lo cambia.
   */
  quorumAlInstalar?: { unidades: number; coeficiente: number; en: FechaHoraISO }
  /**
   * RN-216 — Cuando no se reunió el quórum: la segunda convocatoria que se citó
   * (en la primera) y la primera de la que viene (en la segunda).
   */
  segundaConvocatoriaId?: string
  primeraConvocatoriaId?: string
  /** Lo que convoca: numero y fecha del acta o de la citacion. */
  citacion: string
  /** CU-A-12 — El documento de la citacion (RN-219). Ausente en las de la semilla. */
  citacionDocumentoId?: string
  /** RN-219 — La constancia de envio: a quien, cuando y por donde. */
  envioCitacion?: EnvioCitacion[]
}

/** RN-225 — La configuracion de la cuota ordinaria automatica de un edificio. */
export interface CuotaAutomatica {
  activa: boolean
  concepto: string
  /** Valor por punto de coeficiente, como en la generacion manual (CU-A-05). */
  valorPorPunto: Dinero
  /** Dia del mes en que se genera: de 1 a 28, para que exista en todos los meses. */
  dia: number
  configuradaPor: string
  configuradaEn: FechaHoraISO
  /** Lo que ya genero sola: un periodo, cuando y cuantas cuotas. No se borra. */
  generadas?: Array<{ periodo: Periodo; en: FechaHoraISO; cuotas: number }>
}

/** RN-222 — Una correccion del coeficiente: de cuanto a cuanto, por que y quien. */
export interface CorreccionCoeficiente {
  antes: number
  despues: number
  motivo: string
  por: string
  en: FechaHoraISO
}

/** RN-219 — Por donde le llega la citacion a un propietario. */
export type CanalCitacion = 'app' | 'correo' | 'impresa'

/** RN-219 — Una linea de la constancia de envio de la citacion. */
export interface EnvioCitacion {
  unidadId: string
  personaId: string
  canales: CanalCitacion[]
  enviadoEn: FechaHoraISO
  /** Solo con canal `impresa`: cuando la administracion la entrego en mano. */
  impresaEntregadaEn?: FechaHoraISO
}

/**
 * Por donde entro quien asistio (ADR-0007).
 *
 * No es un dato de curiosidad: en una asamblea **mixta** las dos formas suman al
 * mismo quorum, y el acta tiene que poder decir cuantos habia de cada lado. Y en
 * la virtual es la unica prueba util — **la lista de asistentes de Zoom no
 * sirve**, porque no conoce unidades ni coeficientes, y el quorum se mide en
 * coeficientes (RN-28).
 */
export type FormaAsistencia = 'presencial' | 'virtual'

/**
 * Que una unidad estuvo en la asamblea, y con que peso.
 *
 * **Asiste la unidad, no la persona.** El coeficiente es de la unidad, asi que
 * dos copropietarios del mismo apartamento no suman dos veces — igual que en el
 * voto (RN-27). Se guarda quien marco por ella para el acta.
 */
export interface Asistencia {
  id: string
  asambleaId: string
  unidadId: string
  /** Quien marco la asistencia por la unidad, o quien la representa. */
  personaId: string
  /**
   * El poder con el que asiste, si viene representada (RN-30).
   *
   * Se guarda el **id**, no una copia: si el poder se revoca despues, el
   * expediente tiene que poder llegar a el y ver que paso. Sin esto, una
   * asistencia por poder seria indistinguible de una del propietario.
   */
  poderId?: string
  forma: FormaAsistencia
  /**
   * Copiado al marcar, como en el voto (RN-37): si el coeficiente cambia
   * despues, el acta de esta asamblea sigue diciendo con cuanto se conto.
   */
  coeficiente: number
  registradaEn: FechaHoraISO
}

/**
 * Un poder: quien representa a una unidad en una asamblea (RN-30).
 *
 * **La asamblea es de propietarios, y el poder es lo que deja entrar a quien no
 * lo es** (Mary, 2026-09-10: *«puede entrar un externo si tiene poder»*). El
 * apoderado puede ser un hijo, un abogado, alguien sin ninguna relacion con el
 * conjunto — y por eso **casi nunca tiene cuenta en Idiky**. De ahi salen dos
 * cosas del modelo:
 *
 * 1. **Lo registra el administrador**, no el apoderado ni el propietario desde
 *    su telefono (CU-A-19). Es tambien quien lo valida.
 * 2. **Hay dos puertas, y lo que cambia es que lo respalda** (Mary, 2026-09-10).
 *    No compiten: son dos caminos al mismo sitio.
 *
 *    - `papel`: el poder se otorga **fuera** de la app —ante notario o de puno y
 *      letra— y el administrador lo registra con **la foto del documento**
 *      (ADR-0009). Idiky no puede exigirle al mundo que use Idiky, asi que este
 *      camino tiene que existir siempre.
 *    - `app`: el **propietario lo otorga desde su telefono**, sin salir del
 *      flujo. Aqui no hay papel firmado: lo que lo respalda es **su
 *      autenticacion** — es el quien lo esta otorgando, en su sesion. Idiky
 *      **emite el documento** con su consecutivo y su codigo de verificacion,
 *      como el paz y salvo (RN-36, ADR-0006).
 *
 *    **Lo que sigue abierto es juridico, no tecnico:** si la ley exige documento
 *    escrito y firmado, el camino `app` no basta por si solo (§3 bis). Y su PDF
 *    espera al backend, como todos los documentos formales.
 *
 * **No se borra: se revoca** (RN-61). Un poder revocado sigue en el expediente
 * de la asamblea, porque si voto antes de revocarse hay que poder explicarlo.
 */
export type OrigenPoder = 'papel' | 'app'

/**
 * La validacion de un poder que **llego por la app pero en papel** — CU-R-31.
 *
 * Existe para la tercera puerta: el propietario fotografia el poder firmado y
 * lo envia desde su app. Ahi el papel lo vio el propietario, no la
 * administracion, y **es la administracion quien tiene que verlo** antes de
 * que ese poder represente a la unidad (RN-96). Los otros dos caminos no llevan
 * esto: en ellos darlo de alta ya es validarlo.
 *
 * Un rechazo lleva **motivo** siempre, y no se borra (RN-61): el propietario
 * tiene que saber que corregir, y el expediente que se rechazo y por que.
 */
/**
 * RN-227 — Quien representa siempre al propietario. Se acepta (si el apoderado
 * tiene la app) y se recibe **una vez**; desde ahi, cada asamblea nueva le crea
 * su poder sola. Nada se borra: se retira con fecha (RN-61).
 */
export interface ApoderadoPermanente {
  apoderadoId: string
  registradoEn: FechaHoraISO
  aceptacion?: AceptacionPoder
  recepcion?: RecepcionPoder
  /** Las asambleas en las que el propietario prefirió ir él: «esta vez voy yo». */
  excepciones?: string[]
  retiradoEn?: FechaHoraISO
}

/**
 * RN-228 — La inmobiliaria que maneja la unidad. Es una persona del sistema (la
 * razón social en `nombres`, el NIT en `documento`). Vale cuando la
 * administración revisó el soporte y la recibió. Nada se borra: se retira.
 */
export interface InmobiliariaDeUnidad {
  personaId: string
  asisteAsambleas: boolean
  pagaAdministracion: boolean
  /** El contrato con la inmobiliaria o el poder: sin soporte no se crea (Mary, 2026-11-10). */
  soporte: Soporte
  registradaEn: FechaHoraISO
  revision: { estado: 'esperando' | 'recibida' | 'rechazada'; por?: string; en?: FechaHoraISO; motivo?: string }
  /** Asambleas a las que el propietario prefirió ir él. */
  excepciones?: string[]
  retiradaEn?: FechaHoraISO
}

/** RN-217 — Lo que decidio el apoderado. Con «no acepto», el motivo es opcional. */
export interface AceptacionPoder {
  estado: 'esperando' | 'aceptado' | 'no_aceptado'
  decididoEn?: FechaHoraISO
  motivo?: string
}

/** RN-218 — La administracion lo da por recibido. */
export interface RecepcionPoder {
  estado: 'esperando' | 'recibido'
  recibidoPor?: string
  recibidoEn?: FechaHoraISO
}

export interface ValidacionPoder {
  estado: 'esperando' | 'validado' | 'rechazado'
  decididoPor?: string
  decididoEn?: FechaHoraISO
  motivo?: string
}

export interface Poder {
  id: string
  asambleaId: string
  /** La unidad representada. El coeficiente es suyo, no del apoderado. */
  unidadId: string
  /** Quien lo otorga: el propietario de la unidad. */
  otorgadoPor: string
  /**
   * El apoderado, como **persona del sistema**.
   *
   * Si su documento ya existe se reutiliza; si no, se le crea ahi mismo un
   * **usuario temporal de asamblea** (Mary, 2026-09-10). «Temporal» no es un
   * campo ni un estado: es que **su unica vinculacion con la copropiedad es este
   * poder**, y el poder muere con la asamblea. Lo que caduca por construccion no
   * hay que acordarse de apagarlo.
   */
  apoderadoId: string
  /** Que lo respalda: el papel firmado, o la autenticacion de quien lo otorgo. */
  origen: OrigenPoder
  /** Solo con `origen: 'papel'`: el documento firmado, fotografiado (ADR-0009). */
  soporte?: Soporte
  /** Solo con `origen: 'app'`: el documento que emitio Idiky (RN-36, ADR-0006). */
  documentoId?: string
  /**
   * Quien lo dio de alta: el **administrador** si vino en papel, el **propietario**
   * si lo otorgo desde su app.
   *
   * En los dos casos darlo de alta **es** validarlo, y por la misma razon: quien
   * lo hace es quien tiene la potestad. El administrador tuvo el papel en la
   * mano; el propietario esta cediendo un voto que es suyo.
   */
  registradoPor: string
  registradoEn: FechaHoraISO
  /**
   * Solo cuando el propietario **envio la foto del papel desde su app**
   * (CU-R-31). Ausente = validado por construccion: lo dio de alta quien tenia
   * la potestad. Presente = pasa por la administracion (RN-96).
   */
  validacion?: ValidacionPoder
  /**
   * RN-217 — Solo en el poder dado **desde la app** (CU-R-23) y solo si el
   * apoderado **tiene la app**: es usuario en alguna copropiedad (Mary,
   * 2026-10-11: *«si no tiene la app no puede aceptar»*). Ausente = no hay
   * aceptacion que esperar.
   */
  aceptacion?: AceptacionPoder
  /**
   * RN-218 — El poder dado desde la app lo **recibe la administracion** (Mary,
   * 2026-10-02). Ausente = recibido por construccion (los de la semilla, y los
   * que la propia administracion registro).
   */
  recepcion?: RecepcionPoder
  /** RN-227 — Lo creó solo el apoderado permanente del propietario. */
  permanente?: boolean
  /** RN-228 — El apoderado es la inmobiliaria de la unidad. */
  porInmobiliaria?: boolean
  /** Cuando se revoco. Presente = ya no representa (RN-61). */
  revocadoEn?: FechaHoraISO
}

/**
 * El acta de una asamblea — Ley 675 de 2001, articulo 47.
 *
 * **La mitad del acta la sabe el sistema y la otra mitad no**, y el modelo
 * separa las dos a proposito. El articulo 47 exige que el acta indique «si la
 * reunion es ordinaria o extraordinaria, la forma de la convocatoria, orden del
 * dia, nombre y calidad de los asistentes, su unidad privada y su respectivo
 * coeficiente, y los votos emitidos en cada caso». **Todo eso ya esta
 * registrado**: no se copia aqui, se lee de donde vive.
 *
 * Lo que el sistema no puede saber —lo que se dijo, lo que se propuso, a que se
 * comprometieron— va en `desarrollo`, y lo escribe quien estuvo.
 *
 * **Por que no se congela una copia al aprobar** (RN-35): porque no hace falta.
 * Una asamblea cerrada no admite asistencia nueva (ADR-0007) ni votos nuevos
 * (RN-34), y **cada asistencia y cada voto guardan su propio coeficiente,
 * copiado en su momento** (RN-37). Si manana cambia el coeficiente de una
 * unidad, esta acta sigue diciendo con cuanto se conto. Lo que se congela es el
 * texto y el estado, que es lo unico que una persona podria cambiar.
 */
/**
 * Lo que deja un miembro de la comision al revisar el acta — CU-A-20.
 *
 * Guarda **la fecha**, y no por prolijidad: es lo que permite saber si la
 * revision sigue valiendo cuando el acta se edito despues (`verificacionVigente`).
 */
export interface VerificacionActa {
  personaId: string
  verificadaEn: FechaHoraISO
  /** Lo que anoto al revisar, si anoto algo. Queda en el acta. */
  observacion?: string
}

export interface Acta {
  id: string
  asambleaId: string
  /**
   * Quienes la firman (art. 47). Los elige la asamblea, normalmente como primer
   * punto del orden del dia — por eso no viven en `Asamblea`: al convocar
   * todavia no se sabe quienes van a ser.
   */
  presidenteId?: string
  secretarioId?: string
  /** Lo que el sistema no puede saber: intervenciones, proposiciones, compromisos. */
  desarrollo: string
  estado: 'borrador' | 'aprobada'
  /**
   * La **comision verificadora**, si la hay — CU-A-20.
   *
   * «Dejala como una opcion para que el administrador seleccione, **a veces hay
   * revision**» (Mary, 2026-09-10). No es un requisito de la Ley 675: el art. 47
   * pide presidente y secretario y nada mas. La comision la designa la asamblea
   * o la exige el reglamento, y por eso aqui es **una lista que puede estar
   * vacia** en vez de un campo obligatorio.
   *
   * Vacia = no hay revision y el acta se aprueba directo, como siempre.
   */
  verificadores: string[]
  verificaciones: VerificacionActa[]
  /**
   * Cuando se toco por ultima vez. Existe para una sola cosa: **una
   * verificacion vale sobre el texto que se verifico** (ver `verificacionVigente`).
   */
  editadaEn?: FechaHoraISO
  /**
   * Hasta cuando hay para verificarla y ponerla a disposicion: el termino del
   * reglamento y, **en su defecto, veinte dias habiles** siguientes a la reunion
   * (art. 47). Se copia al generarla, como los plazos del debido proceso (RN-69).
   */
  limiteVerificacion: FechaISO
  /**
   * Hasta cuando tiene la comision para revisar — RN-95.
   *
   * «Para la revision del acta debe existir un plazo maximo que lo define el
   * administrador» (Mary, 2026-09-17). Lo fija el administrador al designar la
   * comision, por acta y no por reglamento, y **no puede pasar de
   * `limiteVerificacion`**: el acta tiene que estar a disposicion dentro del
   * termino del art. 47, con o sin revision. Vencido, las revisiones que
   * faltan dejan de esperar; el acta deja constancia de quien no reviso.
   *
   * Solo tiene sentido con `verificadores`; sin comision no hay a quien
   * ponerle plazo.
   */
  limiteComision?: FechaISO
  /** El documento con su consecutivo, cuando se aprueba (RN-36, ADR-0006). */
  documentoId?: string
  /**
   * Si esta acta **aclara** otra ya aprobada (CU-A-20, A2).
   *
   * Un acta aprobada no se edita: se aclara con una nueva que la referencia
   * (RN-35). La original no se toca — corregir el pasado y corregirlo *a la
   * vista* no son lo mismo.
   */
  aclaraActaId?: string
  creadaEn: FechaHoraISO
  aprobadaEn?: FechaHoraISO
}

export type EstadoVotacion = 'preparada' | 'abierta' | 'cerrada' | 'anulada'

export interface OpcionVotacion {
  id: string
  texto: string
}

/** Sobre qué se cuenta una votación (RN-211). */
export type BaseDeVoto = 'coeficiente' | 'unidad'

export interface Votacion {
  id: string
  asambleaId: string
  puntoId: string
  pregunta: string
  /**
   * RN-211 — Si la decisión es **de contenido económico**. Decide cómo se cuenta:
   * las económicas, por coeficiente; las demás, en un conjunto de vivienda, un
   * voto por unidad (Corte Constitucional, C-522 de 2002). La administración lo
   * escoge siempre al crear la votación (Mary, 2026-10-02).
   */
  contenidoEconomico: boolean
  /**
   * RN-505 — En un edificio **mixto**, a qué toca una decisión no económica: a la **vivienda** (un voto por unidad) o
   * **solo a lo comercial** (por coeficiente). Es la distinción al votar que pide la Corte (C-522 de 2002); no es una
   * elección del edificio (Mary, 2026-12-11: «en mixto se vota de acuerdo a la norma»).
   */
  alcanceMixto?: 'vivienda' | 'comercial'
  opciones: OpcionVotacion[]
  estado: EstadoVotacion
  /** Quién la preparó y cuándo (CU-A-18). Las de la semilla no lo tienen. */
  preparadaPor?: string
  preparadaEn?: FechaHoraISO
  abiertaEn?: FechaHoraISO
  cerradaEn?: FechaHoraISO
  /** RN-34 — Una votación no se borra ni se reabre: se anula con motivo y se repite. */
  anulacion?: { motivo: string; por: string; en: FechaHoraISO }
}

export interface Voto {
  id: string
  votacionId: string
  unidadId: string
  opcionId: string
  /** Quien lo emitio; con poderes (CU-R-23) puede no ser el propietario. */
  emitidoPor: string
  /** Copiado al votar: si el coeficiente cambia, la votacion cerrada no (RN-37). */
  coeficiente: number
  fecha: FechaHoraISO
  /**
   * RN-479 — Lo votó en el salón quien no tiene celular, y lo registró la administración
   * (Mary, 2026-11-27). El voto sigue siendo de quien asistió por la unidad (`emitidoPor`).
   */
  enSala?: { registradoPor: string }
}

// ---------------------------------------------------------------------------
// Documentos formales — CU-R-12
// ---------------------------------------------------------------------------
export type TipoDocumento = 'paz_y_salvo' | 'acta' | 'poder' | 'estado_cuenta' | 'citacion' | 'certificado_pagos'

export interface Documento {
  id: string
  tipo: TipoDocumento
  /** Consecutivo por tipo (RN-36). */
  numero: string
  /**
   * Codigo aleatorio que va impreso junto al numero (ADR-0006).
   *
   * El numero es consecutivo y adivinable; el codigo no. Hacen falta los dos para
   * verificar un documento desde fuera de la app, que es lo que necesita una
   * notaria o un banco al que le presentan el papel.
   */
  codigoVerificacion: string
  copropiedadId: string
  unidadId: string
  emitidoEn: FechaISO
  /**
   * Hasta que dia certifica que la unidad esta al dia.
   *
   * Sale del modelo de paz y salvo que uso Mary (2026-08-28): el documento no
   * dice «vale 30 dias», dice «se encuentra a paz y salvo ... **hasta el dia 31
   * de agosto**». Es el fin del ultimo periodo cubierto, no una caducidad del
   * papel; si la copropiedad ademas quiere darle vigencia al documento, esa es
   * otra decision y sigue abierta (§3 ter del levantamiento).
   */
  /** Solo en el paz y salvo. */
  cubiertoHasta?: FechaISO
  /** La asamblea a la que se refiere: el acta da fe de ella, el poder vale para ella. */
  asambleaId?: string
  /**
   * Solo en el estado de cuenta (CU-R-18, RN-127): lo que afirma, congelado al
   * emitirlo. Reimprimirlo da el mismo papel aunque la cartera siga su curso.
   */
  estadoCuenta?: EstadoCuentaCongelado
  /** Solo en el certificado de pagos (CU-R-46, RN-463): lo que certifica, congelado al emitirlo. */
  certificadoPagos?: CertificadoPagosCongelado
  /** Quien lo emitio: el residente desde su app (CU-R-12) o la administracion (CU-A-13). */
  emitidoPor?: string
  /**
   * RN-478 — `por_aprobar`: lo preparó el Auxiliar Administrativo y **no sale hasta que lo aprueba el
   * administrador** (tabla de Mary, 2026-11-26). Mientras tanto no tiene número ni lo ve el propietario.
   */
  estado: 'vigente' | 'anulado' | 'por_aprobar'
  /** RN-478 — Quién lo preparó y quién lo aprobó. */
  preparacion?: { por: string; en: FechaHoraISO; aprobadoPor?: string; aprobadoEn?: FechaHoraISO }
  /** Un documento no se borra: se anula, con motivo (ADR-0006 §5, O3). */
  anuladoEn?: FechaHoraISO
  anuladoPor?: string
  motivoAnulacion?: string
}

/** Un renglón del estado de cuenta: un cobro o un pago aplicado (RN-127). */
export interface MovimientoCuenta {
  fecha: FechaISO
  tipo: 'cargo' | 'abono'
  concepto: string
  valor: Dinero
  /** El saldo después de este movimiento. */
  saldo: Dinero
}

export interface EstadoCuentaCongelado {
  /** Periodos `AAAA-MM`, incluidos los dos. */
  desde: Periodo
  hasta: Periodo
  saldoInicial: Dinero
  movimientos: MovimientoCuenta[]
  totalCargos: Dinero
  totalAbonos: Dinero
  /** Positivo: lo que se debe. Negativo: saldo a favor. */
  saldoFinal: Dinero
  /** Quien lo pidió. */
  solicitadoPor: string
}

// ---------------------------------------------------------------------------
// Sesion y perfiles demo
// ---------------------------------------------------------------------------
/**
 * Con que cara de la aplicacion entra la persona. **No es su titulo.**
 *
 * `residente` **no es un usuario distinto de propietario o arrendatario**: es
 * una **marca** que se le pone a quien tiene uno de esos dos titulos (Mary,
 * 2026-09-07). Dice «esta persona vive aqui y usa la app del residente»; el
 * titulo —quien es dueno y quien arrienda— vive en `Residencia.rol`, y es el que
 * decide lo que puede hacer (RN-02, RN-60).
 *
 * Confundirlos lleva a errores concretos: creer que «residente» es lo contrario
 * de «propietario» y escribir un permiso al reves.
 *
 * `porteria` se agrego el 2026-08-28: quien recibe los paquetes y valida a los
 * visitantes esta en la entrada a cualquier hora, y suele ser empleado de una
 * empresa de vigilancia externa. Por eso tiene marca propia y no la cuenta del
 * administrador (RN-52).
 */
export type RolUsuario = 'residente' | 'admin' | 'porteria'

/** Perfil seleccionable en la pantalla de acceso del demo (ADR-0004). */
export interface PerfilDemo {
  id: string
  etiqueta: string
  descripcion: string
  rol: RolUsuario
  /**
   * RN-478 — En la consola, el cargo de quien entra (tabla de Mary). Sin dato, es el Administrador
   * Copropiedad. Decide qué menús ve y qué puede cambiar.
   */
  cargo?: CargoConsola
  personaId: string
  copropiedadId: string
  /** Unidad preseleccionada; los admin no tienen. */
  unidadId?: string
  /**
   * CU-A-15 — Una asignación más de la misma persona (otro edificio que
   * administra): no se muestra en la lista de entrada del demo.
   */
  oculto?: boolean
}

/** RN-309 — El plazo de los poderes: el día anterior, hasta verificar el quórum o N días antes. */
export type PlazoPoderes = { tipo: 'hasta_quorum' } | { tipo: 'dia_anterior' } | { tipo: 'dias_antes'; dias: number }

/** RN-478 — Los usuarios que entran a la consola (la de la administración). */
export type CargoConsola =
  | 'administrador'
  | 'delegado'
  | 'presidente_consejo'
  | 'consejero'
  | 'auxiliar_administrativo'
  | 'contador'
  | 'revisor_fiscal'
  | 'piscinero'
  | 'aseo'
  | 'mantenimiento'

export interface Sesion {
  perfilId: string
  personaId: string
  rol: RolUsuario
  /** RN-478 — Copiado del perfil: el cargo en la consola. */
  cargo?: CargoConsola
  copropiedadId: string
  unidadActivaId?: string
}

// ---------------------------------------------------------------------------
// Estado completo persistido del demo
// ---------------------------------------------------------------------------
/** RN-230 — Un vehículo de la unidad (CU-R-15). */
export type TipoVehiculo = 'carro' | 'moto' | 'bicicleta'
export interface Vehiculo {
  id: string
  unidadId: string
  tipo: TipoVehiculo
  /** Obligatoria en carro y moto; única en la copropiedad mientras esté vigente. */
  placa?: string
  marca?: string
  color?: string
  /** Uno de los parqueaderos de la unidad, si tiene. */
  parqueadero?: string
  registradoPor: string
  registradoEn: FechaHoraISO
  /** Nada se borra (RN-61): se da de baja. */
  bajaEn?: FechaHoraISO
}

/**
 * RN-231 — Una mascota de la unidad (CU-R-15). Tiene perfil y **no usuario**: no
 * entra a la app (como en BLOKY, RN-321).
 */
export type EspecieMascota = 'perro' | 'gato' | 'otro'
export interface Mascota {
  id: string
  unidadId: string
  nombre: string
  especie: EspecieMascota
  raza?: string
  foto?: string
  registradoPor: string
  registradoEn: FechaHoraISO
  bajaEn?: FechaHoraISO
}

/**
 * RN-234 — El turno de portería: lo abre y lo cierra quien está en el puesto.
 * Todo lo que pasa entre una hora y otra es su minuta (RN-236).
 */
export interface TurnoPorteria {
  id: string
  copropiedadId: string
  personaId: string
  abiertoEn: FechaHoraISO
  cerradoEn?: FechaHoraISO
  /** Lo que deja escrito al cerrar, para quien sigue. */
  entrega?: string
}

/** RN-235 — Una entrada (y su salida) de un visitante, peatonal o vehicular. */
export type FormaIngreso = 'peatonal' | 'vehicular'
export interface IngresoVisitante {
  id: string
  copropiedadId: string
  turnoId: string
  /** El visitante autorizado. No lo tiene el trabajador de una obra (RN-484): ese trae `permisoObraId`. */
  visitanteId?: string
  /** RN-484 — El permiso de obra del trabajador que entró (Mary, 2026-12-01). */
  permisoObraId?: string
  unidadId: string
  nombre: string
  documento: string
  forma: FormaIngreso
  /** Obligatoria si es vehicular. */
  placa?: string
  entradaEn: FechaHoraISO
  salidaEn?: FechaHoraISO
  registradoPor: string
  /** RN-491 — Entró con el pase sin app: ese pase ya quedó usado (sirve para una sola entrada). */
  paseSinApp?: true
}

/** RN-236 — Una novedad que el portero escribe en su turno. No se borra. */
export interface NovedadPorteria {
  id: string
  copropiedadId: string
  /** El turno de portería. Las del personal (RN-481) no tienen: entran a la minuta por la hora. */
  turnoId?: string
  texto: string
  registradaEn: FechaHoraISO
  registradaPor: string
  /**
   * RN-481 — Si la registró el personal (Mary, 2026-11-27): Aseo, Mantenimiento o el Piscinero, en la
   * **misma minuta del edificio**, desde la consola o el celular.
   */
  area?: AreaNovedad
  /** Dónde: «Torre 2, piso 5», «cuarto de bombas». */
  lugar?: string
  foto?: Soporte
  /** Mantenimiento: la PQRS de daño que atendió con este trabajo. */
  pqrsId?: string
}

/** RN-481 — Las áreas del personal que registra novedades. */
export type AreaNovedad = 'aseo' | 'mantenimiento' | 'piscina'

/** RN-232 — Los grupos del directorio. Los proveedores no los ven todos (RN-233). */
export type GrupoContacto = 'edificio' | 'emergencias' | 'servicios' | 'proveedores'
export interface Contacto {
  id: string
  copropiedadId: string
  grupo: GrupoContacto
  nombre: string
  /** Qué hace o para qué se llama: «Ascensores», «Reportar fugas». */
  descripcion?: string
  telefono: string
  /** Nada se borra (RN-61): se desactiva. */
  desactivadoEn?: FechaHoraISO
}

export interface BaseDatos {
  /** Version del esquema; si cambia, la semilla se regenera. */
  version: number
  /** CU-R-15 — Los vehículos y las mascotas de cada unidad. */
  vehiculos: Vehiculo[]
  mascotas: Mascota[]
  /** CU-R-17 — El directorio de teléfonos útiles de cada copropiedad. */
  contactos: Contacto[]
  /** CU-P-01, CU-P-02 — Turnos, ingresos y novedades de portería: la minuta (RN-234 a RN-237). */
  turnos: TurnoPorteria[]
  ingresos: IngresoVisitante[]
  novedades: NovedadPorteria[]
  copropiedades: Copropiedad[]
  unidades: Unidad[]
  personas: Persona[]
  residencias: Residencia[]
  cuotas: Cuota[]
  pagos: Pago[]
  conceptosSancion: ConceptoSancion[]
  sanciones: Sancion[]
  zonasComunes: ZonaComun[]
  reservas: Reserva[]
  pqrs: Pqrs[]
  comunicados: Comunicado[]
  correspondencia: Correspondencia[]
  visitantes: Visitante[]
  registros: RegistroPersona[]
  mensajes: Mensaje[]
  proyectos: Proyecto[]
  /** CU-R-36 — Pagos programados de la cuota ordinaria. */
  pagosProgramados: PagoProgramado[]
  /** CU-A-32 — Las cuentas claras de cada mes. */
  informesMensuales: InformeMensual[]
  /** CU-A-33 — Reglamento, manual, actas, pólizas. */
  documentosEdificio: DocumentoEdificio[]
  /** CU-A-34 — Encuestas rápidas. */
  encuestas: Encuesta[]
  /** CU-A-35 — Lo que se programa en el edificio. */
  eventosEdificio: EventoEdificio[]
  /** CU-R-42 — Clasificados entre vecinos. */
  clasificados: AvisoClasificado[]
  /** CU-R-43 — Pedidos de ayuda a portería. */
  alertasAyuda: AlertaAyuda[]
  /** CU-R-44 — Permisos de trasteo. */
  trasteos: Trasteo[]
  /** CU-R-45 — Permisos de obra en el apartamento. */
  permisosObra: PermisoObra[]
  /** CU-R-49 — Objetos encontrados en el edificio. */
  objetosEncontrados: ObjetoEncontrado[]
  /** CU-A-39 — Acuerdos de pago. */
  acuerdosPago: AcuerdoPago[]
  /** RN-472 — Postulaciones a los cargos que elige la asamblea. */
  postulaciones: Postulacion[]
  /** RN-477 — Quién ocupa los cargos que elige la asamblea, y quién los ocupó. */
  cargosElegidos: CargoElegido[]
  accesosSoportes: AccesoSoporte[]
  asambleas: Asamblea[]
  asistencias: Asistencia[]
  poderes: Poder[]
  actas: Acta[]
  votaciones: Votacion[]
  votos: Voto[]
  documentos: Documento[]
  perfilesDemo: PerfilDemo[]
  consecutivos: {
    pqrs: number
    sancion: number
    pazYSalvo: number
    poder: number
    acta: number
    /** Consecutivo del recibo de caja (RN-77). */
    recibo: number
    /** Consecutivo del estado de cuenta (RN-36, CU-R-18). Ausente en bases viejas: empieza en 1. */
    estadoCuenta?: number
    /** Consecutivo de la citacion a asamblea (RN-36, RN-219). Ausente en bases viejas: empieza en 1. */
    citacion?: number
    /** Consecutivo del certificado de pagos (RN-36, RN-463). Ausente en bases viejas: empieza en 1. */
    certificadoPagos?: number
  }
}

// ---------------------------------------------------------------------------
// Para competir — Mary, 2026-11-20 · CU-R-35…43, CU-A-31…36
//
// «La idea es salir siendo competitivos.» Lo que traen las apps de propiedad
// horizontal del mercado, con el trato de IDIKY: cuidar al propietario. Las
// reglas son RN-450…RN-458 (antes PN-01…PN-09, renumeradas el 2026-12-01, T-55); antes el integrador
// le asigne a Mary un rango nuevo de RN.
// ---------------------------------------------------------------------------

/** RN-450 — Descuento por pronto pago (lo aprueba la asamblea). */
export interface ProntoPago {
  activo: boolean
  /** Porcentaje sobre el valor de la cuota ordinaria. */
  porcentaje: number
  /** Hasta qué día del mes de la cuota aplica (1 a 28). */
  diaLimite: number
  cambiadoPor?: string
  cambiadoEn?: FechaHoraISO
}

export type MedioProgramado = 'pse' | 'tarjeta'

/** RN-451 — El propietario deja programado el pago de la ordinaria de cada mes. */
export interface PagoProgramado {
  id: string
  unidadId: string
  personaId: string
  medio: MedioProgramado
  /** Día del mes en que se paga (1 a 28). */
  dia: number
  activo: boolean
  creadoEn: FechaHoraISO
  desactivadoEn?: FechaHoraISO
  /** El último periodo que ya se pagó: una vez por mes. */
  ultimoPeriodo?: Periodo
}

export interface RubroInforme {
  rubro: string
  valor: Dinero
}

/**
 * RN-452 — Las cuentas claras del mes: cuánto entró, en qué se gastó y cuánto
 * hay en el fondo. Una por periodo; si se corrige, la nueva **reemplaza** a la
 * anterior y la anterior queda guardada (nada se borra).
 */
export interface InformeMensual {
  id: string
  copropiedadId: string
  periodo: Periodo
  ingresos: Dinero
  gastos: RubroInforme[]
  saldoFondo: Dinero
  nota?: string
  publicadoPor: string
  publicadoEn: FechaHoraISO
  reemplazadoPor?: string
}

export type CategoriaDocumentoEdificio = 'reglamento' | 'manual' | 'acta' | 'poliza' | 'presupuesto' | 'otro'

/** RN-453 — Un documento del edificio. Se retira (con motivo), no se borra. */
export interface DocumentoEdificio {
  id: string
  copropiedadId: string
  titulo: string
  categoria: CategoriaDocumentoEdificio
  descripcion?: string
  fecha: FechaISO
  /** El archivo, como data URL en el demo (ADR-0009). */
  archivo?: { nombre: string; tipo: string; datos: string }
  /** RN-473 — Si se publicó para una asamblea: el propietario lo lee antes de ir. */
  asambleaId?: string
  publicadoPor: string
  publicadoEn: FechaHoraISO
  retiro?: { por: string; en: FechaHoraISO; motivo: string }
}

export interface OpcionEncuesta {
  id: string
  texto: string
}

/**
 * RN-454 — Una encuesta rápida. **No es una votación de asamblea**: no obliga.
 * Una respuesta por unidad, sin nombre a la vista de los demás.
 */
export interface Encuesta {
  id: string
  copropiedadId: string
  pregunta: string
  descripcion?: string
  opciones: OpcionEncuesta[]
  cierraEl: FechaISO
  creadaPor: string
  creadaEn: FechaHoraISO
  respuestas: Array<{ unidadId: string; personaId: string; opcionId: string; fecha: FechaHoraISO }>
  cerradaAntes?: { por: string; en: FechaHoraISO }
}

export type TipoEventoEdificio = 'mantenimiento' | 'corte' | 'reunion' | 'fumigacion' | 'otro'

/** RN-456 — Algo que pasa en el edificio y conviene saber de antemano. Se cancela, no se borra. */
export interface EventoEdificio {
  id: string
  copropiedadId: string
  titulo: string
  tipo: TipoEventoEdificio
  fecha: FechaISO
  horaInicio?: string
  horaFin?: string
  detalle?: string
  creadoPor: string
  creadoEn: FechaHoraISO
  cancelacion?: { por: string; en: FechaHoraISO; motivo: string }
}

export type TipoAviso = 'vendo' | 'regalo' | 'busco' | 'servicio'

/** RN-457 — Un aviso de clasificados entre vecinos. Vence a los 30 días. */
export interface AvisoClasificado {
  id: string
  copropiedadId: string
  unidadId: string
  personaId: string
  tipo: TipoAviso
  titulo: string
  descripcion: string
  precio?: Dinero
  foto?: Soporte
  /** Si deja ver su celular para que le escriban. */
  mostrarCelular: boolean
  publicadoEn: FechaHoraISO
  venceEl: FechaISO
  cierre?: { motivo: 'resuelto' | 'retirado' | 'retirado_admin'; por: string; en: FechaHoraISO; detalle?: string }
}

export type TipoAyuda = 'salud' | 'seguridad' | 'otro'

/** RN-458 — Un pedido de ayuda a portería desde la app. */
export interface AlertaAyuda {
  id: string
  copropiedadId: string
  unidadId: string
  personaId: string
  tipo: TipoAyuda
  detalle?: string
  creadaEn: FechaHoraISO
  /** Portería la vio y va en camino. */
  vista?: { por: string; en: FechaHoraISO }
  atendida?: { por: string; en: FechaHoraISO; nota?: string }
}

// ---------------------------------------------------------------------------
// Trasteos y obras en el apartamento — Mary, 2026-11-20 · CU-R-44, CU-R-45, CU-A-37
// ---------------------------------------------------------------------------

export type EstadoPermiso = 'solicitado' | 'aprobado' | 'rechazado' | 'cancelado'

/** RN-459 — Cómo se trastea en este edificio (lo fija el reglamento o el manual). */
export interface ReglasTrasteo {
  horaDesde: string
  horaHasta: string
  /** Días de anticipación para pedirlo. */
  diasAnticipacion: number
  /** Si se puede trastear los sábados (domingos y festivos, nunca). */
  sabados: boolean
  /** Depósito que pide el edificio para responder por daños, si lo pide. */
  deposito?: number
  /**
   * RN-459 — Los ascensores que se pueden usar para trasteos. Cada uno lleva su
   * propia agenda: dos trasteos a la misma hora solo si van por ascensores
   * distintos. Se deshabilitan, no se borran. Sin ninguno, una sola agenda.
   */
  ascensores?: AscensorTrasteo[]
  cambiadoPor?: string
  cambiadoEn?: FechaHoraISO
}

export interface AscensorTrasteo {
  id: string
  nombre: string
  habilitado: boolean
}

export interface DecisionPermiso {
  por: string
  en: FechaHoraISO
  motivo?: string
}

/** RN-459 — Un permiso de trasteo: llega o se va un trasteo, en un horario, con el ascensor. */
export interface Trasteo {
  id: string
  copropiedadId: string
  unidadId: string
  personaId: string
  sentido: 'llegada' | 'salida'
  fecha: FechaISO
  horaInicio: string
  horaFin: string
  /** RN-459 — Por qué ascensor va, si el edificio tiene ascensores habilitados. */
  ascensorId?: string
  empresa?: string
  placa?: string
  observaciones?: string
  estado: EstadoPermiso
  creadoEn: FechaHoraISO
  decision?: DecisionPermiso
  cancelacion?: { por: string; en: FechaHoraISO }
  /** Portería lo marca el día del trasteo. */
  realizado?: { por: string; en: FechaHoraISO }
  /** RN-462 — El depósito, si el edificio lo pide: cuánto, cuándo se recibió y cómo terminó. */
  deposito?: DepositoTrasteo
}

/**
 * RN-462 — El depósito de un trasteo. Es **plata del residente** que el edificio
 * guarda mientras tanto: se recibe antes y se devuelve después, completo o con
 * lo que se retuvo por daños, siempre con el motivo.
 */
export interface DepositoTrasteo {
  valor: Dinero
  recibido?: { por: string; en: FechaHoraISO }
  cierre?: {
    resultado: 'devuelto' | 'retenido'
    /** Lo que se retuvo por daños (todo o una parte). */
    valorRetenido?: Dinero
    motivo?: string
    por: string
    en: FechaHoraISO
  }
}

export interface TrabajadorObra {
  nombre: string
  documento: string
}

/** RN-460 — Un permiso de obra en el apartamento, con los trabajadores que entran. */
export interface PermisoObra {
  id: string
  copropiedadId: string
  unidadId: string
  personaId: string
  descripcion: string
  desde: FechaISO
  hasta: FechaISO
  contratista?: string
  trabajadores: TrabajadorObra[]
  estado: EstadoPermiso
  creadoEn: FechaHoraISO
  decision?: DecisionPermiso
  cancelacion?: { por: string; en: FechaHoraISO }
}

/**
 * RN-463 — Lo que dice el certificado de pagos de un año, **congelado al emitirlo**:
 * reimprimirlo da el mismo papel aunque después se anule un recibo.
 */
export interface CertificadoPagosCongelado {
  anio: number
  pagos: Array<{ fecha: FechaISO; recibo: string; valor: Dinero; descuento: Dinero; medio: MedioPago; conceptos: string }>
  total: Dinero
  descuentos: Dinero
  solicitadoPor: string
}

// ---------------------------------------------------------------------------
// Por dónde me avisan — Mary, 2026-11-20 · CU-R-48 · RN-465
// ---------------------------------------------------------------------------

/** Por dónde le llegan los avisos a la persona. En la app le llegan siempre. */
export type CanalAviso = 'whatsapp' | 'sms' | 'correo' | 'app'

/** Los avisos que se pueden apagar. Lo que responde a algo que la persona pidió, no. */
export type TemaAviso = 'pagos' | 'obras' | 'reservas' | 'asambleas'

export interface PreferenciasAvisos {
  canal: CanalAviso
  /**
   * RN-502 — **El canal que pide el propietario: su apoderado** (Mary, 2026-12-04, del caso de un edificio real).
   * Si lo da, cada aviso se le manda **también** a él, por su celular o su correo.
   */
  apoderado?: { nombre: string; celular?: string; correo?: string }
  /** `false` = no quiere ese tema. Lo que falta, se envía. */
  temas: Partial<Record<TemaAviso, boolean>>
  cambiadoEn?: FechaHoraISO
}

// ---------------------------------------------------------------------------
// Objetos perdidos — Mary, 2026-11-20 · CU-R-49 · RN-466
// ---------------------------------------------------------------------------

/** Quien dice que el objeto es suyo, con las señas para comprobarlo. */
export interface ReclamoObjeto {
  personaId: string
  unidadId: string
  senas: string
  fecha: FechaHoraISO
}

/**
 * RN-466 — Un objeto que alguien encontró en el edificio y quedó en portería.
 * Se entrega a su dueño o, pasado el plazo, se da de baja con motivo. No se borra.
 */
export interface ObjetoEncontrado {
  id: string
  copropiedadId: string
  descripcion: string
  /** Dónde se encontró: «salón social», «parqueadero P-12». */
  lugar: string
  foto?: Soporte
  encontradoEn: FechaHoraISO
  registradoPor: string
  reclamos: ReclamoObjeto[]
  /**
   * A quién se entregó. `personaId` si es alguien del edificio; si no (RN-487: lo reclama en persona alguien
   * de afuera), `nombre` y `documento`.
   */
  entrega?: { personaId?: string; nombre?: string; documento?: string; por: string; en: FechaHoraISO }
  baja?: { motivo: string; por: string; en: FechaHoraISO }
}

// ---------------------------------------------------------------------------
// Acuerdos de pago — Mary, 2026-11-20 · CU-A-39 · RN-468
// ---------------------------------------------------------------------------

export type EstadoAcuerdo = 'propuesto' | 'aprobado' | 'rechazado' | 'cancelado'

/**
 * RN-468 — Un acuerdo de pago: quien está atrasado propone ponerse al día en
 * cuotas y la administración lo aprueba. **No cambia la deuda ni borra cuotas**:
 * es un calendario pactado; lo que se paga entra a la cartera como siempre
 * (RN-06) y se mide contra ese calendario.
 */
export interface AcuerdoPago {
  id: string
  copropiedadId: string
  unidadId: string
  personaId: string
  /** Lo vencido al proponerlo: lo que se pacta pagar. */
  deudaAcordada: Dinero
  cuotas: Array<{ numero: number; fecha: FechaISO; valor: Dinero }>
  nota?: string
  estado: EstadoAcuerdo
  creadoEn: FechaHoraISO
  decision?: { por: string; en: FechaHoraISO; motivo?: string }
  cancelacion?: { por: string; en: FechaHoraISO }
}
