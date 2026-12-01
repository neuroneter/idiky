/**
 * CU-R-05 — Reservar una zona comun.
 * CU-R-06 — Cancelar una reserva.
 * Doc: docs/casos-de-uso/residente.md#cu-r-05
 *
 * Reglas aplicadas: RN-08 (mora bloquea), RN-09 (franja ocupada),
 * RN-10 (anticipacion minima) y el cupo mensual por unidad. Solo se ofrecen las
 * zonas activas (RN-107); la cerrada por mantenimiento se ve con su aviso y no
 * se reserva en esas fechas (RN-108). El costo, el deposito y la multa por no
 * cancelar se leen antes de reservar (RN-109, RN-110). En la zona compartida
 * varias unidades toman el turno hasta el aforo (RN-111); quien reserva dice
 * cuantas personas van (RN-113); cancelar fuera de plazo se advierte antes
 * (RN-112); cada dia tiene su horario (RN-114). Si la zona tiene condiciones,
 * se aceptan antes de reservar y queda constancia (RN-124); los invitados se
 * escriben para porteria (RN-126).
 */

import { useState } from 'react'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import * as sel from '../../datos/selectores'
import { cancelarReserva, crearReserva, editarInvitados } from '../../datos/repositorio'
import {
  estaEnMora,
  franjaOcupada,
  franjasDeZona,
  hoyISO,
  sePuedeCancelar,
  sumarDias,
  validarReserva,
  puntosDeEspecificaciones,
  cierreEnFecha,
  cierresPendientes,
  fechaCorta,
  zonaActiva,
  zonaCompartida,
  cuposLibres,
  horarioDelDia,
  diaDeLaSemana,
  NOMBRES_DIA,
  multaAlCancelar,
  textoHorarioSemanal,
  textoRespaldo,
  condicionesDeLaZona,
  limpiarInvitados,
  motivoInvitadosInvalido,
  puedeEditarInvitados,
  limiteParaCancelar,
  reservaOcupaFranja,
} from '../../dominio/reglas'
import { formatearDinero, formatearFecha } from '../../utilidades/formato'
import type { Reserva, ZonaComun } from '../../dominio/tipos'
import { Modal } from '../../componentes/Modal'
import { FotosZona } from '../../componentes/FotosZona'
import { CondicionesZona, resumenCondicionesZona } from '../../componentes/CondicionesZona'
import { EstadoVacio } from '../../componentes/EstadoVacio'
import { ChipReserva } from '../../componentes/Etiquetas'

export function ReservasPage() {
  const { bd, ejecutar, cargando, mostrarAviso } = useDatos()
  const { sesion } = useSesion()
  const [zonaElegida, setZonaElegida] = useState<ZonaComun | null>(null)
  const [fecha, setFecha] = useState(sumarDias(hoyISO(), 3))
  const [franja, setFranja] = useState<string | null>(null)
  /** RN-113 — Cuántas personas van, contando a quien reserva. */
  const [personas, setPersonas] = useState(1)
  /** RN-112 — La reserva que va a cancelar dentro del plazo con multa. */
  const [cancelando, setCancelando] = useState<Reserva | null>(null)
  /** RN-124 — Marcó que acepta las condiciones de la zona. */
  const [acepta, setAcepta] = useState(false)
  /** RN-126 — Los invitados, un nombre por renglón. */
  const [invitadosTexto, setInvitadosTexto] = useState('')
  // RN-470 — Parqueadero de visitantes: la placa y a quién se espera.
  const [placaVisitante, setPlacaVisitante] = useState('')
  const [visitanteEsperado, setVisitanteEsperado] = useState('')
  /** RN-126 — La reserva cuya lista de invitados se está editando. */
  const [editandoInvitados, setEditandoInvitados] = useState<Reserva | null>(null)
  const [invitadosEdicion, setInvitadosEdicion] = useState('')

  if (!sesion) return null

  const unidadId = sesion.unidadActivaId!
  const zonas = sel.zonasDe(bd, sesion.copropiedadId).filter(zonaActiva)
  const hoy = hoyISO()
  const conceptos = sel.conceptosSancionDe(bd, sesion.copropiedadId)
  const misReservas = sel.reservasDeUnidad(bd, unidadId)
  const cuotas = sel.cuotasDeUnidad(bd, unidadId)
  const enMora = estaEnMora(cuotas)
  const cierreDelDia = zonaElegida ? cierreEnFecha(zonaElegida, fecha) : undefined
  const condiciones = zonaElegida ? condicionesDeLaZona(zonaElegida, conceptos) : null
  const motivoInvitados = motivoInvitadosInvalido(limpiarInvitados(invitadosTexto), personas)
  const compartida = zonaElegida ? zonaCompartida(zonaElegida) : false
  const abreEseDia = zonaElegida ? !!horarioDelDia(zonaElegida, fecha) : true
  const multaCancelando = cancelando
    ? multaAlCancelar(cancelando, sel.zona(bd, cancelando.zonaId), conceptos)
    : null

  function abrirZona(zona: ZonaComun) {
    // RN-08: el bloqueo por mora se avisa antes de que el residente pierda tiempo.
    if (enMora) {
      mostrarAviso(
        'Para reservar zonas comunes, el reglamento pide estar al día con las cuotas. En cuanto te pongas al día, podrás reservar.',
        'error',
      )
      return
    }
    setZonaElegida(zona)
    setFranja(null)
    setPersonas(1)
    setAcepta(false)
    setInvitadosTexto('')
    setFecha(sumarDias(hoyISO(), Math.ceil(zona.anticipacionMinimaHoras / 24) || 1))
  }

  /** RN-112 — Si cancelar ahora tiene multa, primero se advierte. */
  function pedirCancelacion(reserva: Reserva) {
    if (multaAlCancelar(reserva, sel.zona(bd, reserva.zonaId), conceptos)) {
      setCancelando(reserva)
      return
    }
    void ejecutar((base) => cancelarReserva(base, reserva.id), 'Reserva cancelada.')
  }

  async function confirmar() {
    if (!zonaElegida || !franja) return
    const franjas = franjasDeZona(zonaElegida, fecha)
    const seleccionada = franjas.find((f) => f.inicio === franja)
    if (!seleccionada) return

    const validacion = validarReserva({
      zona: zonaElegida,
      fecha,
      horaInicio: seleccionada.inicio,
      unidadId,
      cuotasDeLaUnidad: cuotas,
      reservas: bd.reservas,
      personas,
    })
    if (!validacion.valido) {
      mostrarAviso(validacion.motivo!, 'error')
      return
    }

    const reserva = await ejecutar(
      (base) =>
        crearReserva(base, {
          zonaId: zonaElegida.id,
          unidadId,
          personaId: sesion!.personaId,
          fecha,
          horaInicio: seleccionada.inicio,
          horaFin: seleccionada.fin,
          personas,
          aceptaCondiciones: acepta,
          invitados: limpiarInvitados(invitadosTexto),
          placaVisitante,
          visitanteEsperado,
        }),
      zonaElegida.requiereAprobacion
        ? 'Solicitud enviada. La administración la revisará.'
        : 'Reserva confirmada.',
    )
    if (reserva) setZonaElegida(null)
  }

  return (
    <>
      {enMora && (
        // Sin rojo ni «bloqueadas»: se explica y se dice cómo seguir (docs/08-convenciones.md §6 bis).
        <div className="tarjeta tarjeta--plana">
          <strong>Para reservar, ponte al día</strong>
          <p className="subtitulo" style={{ marginTop: 'var(--e1)' }}>
            El reglamento pide estar al día con las cuotas para reservar zonas comunes. Puedes pagar
            desde Mi cuenta y enseguida podrás reservar.
          </p>
        </div>
      )}

      <div className="pila">
        {/* Sin titulo de seccion: la barra superior ya dice "Zonas comunes" y
            repetirlo dos veces seguidas no informa nada. */}
        <div className="lista lista--compacta">
          {zonas.map((zona) => {
            const cierre = cierresPendientes(zona, hoy)[0]
            return (
            <button
              key={zona.id}
              className="tarjeta tarjeta--accion"
              onClick={() => abrirZona(zona)}
            >
              <div className="fila fila-inicio">
                {/* RN-104 — La primera foto, en la lista: se elige viendo. */}
                {zona.fotos?.[0] && (
                  <img
                    src={zona.fotos[0].imagen}
                    alt={zona.nombre}
                    style={{ width: 72, height: 56, objectFit: 'cover', borderRadius: 'var(--radio-sm)', flex: '0 0 72px' }}
                  />
                )}
                <div className="columna" style={{ flex: 1 }}>
                  <strong>{zona.nombre}</strong>
                  <span className="subtitulo">{zona.descripcion}</span>
                  {/* RN-108 — El cierre se avisa en la lista: que no lo descubra al escoger fecha. */}
                  {cierre && (
                    <span className="chip chip--alerta" style={{ alignSelf: 'flex-start', whiteSpace: 'normal', borderRadius: 'var(--radio-sm)' }}>
                      {cierre.desde > hoy
                        ? `Se cierra por mantenimiento del ${fechaCorta(cierre.desde)} al ${fechaCorta(cierre.hasta)}`
                        : `Cerrada por mantenimiento hasta el ${fechaCorta(cierre.hasta)}`}
                    </span>
                  )}
                  <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                    {textoHorarioSemanal(zona)} ·{' '}
                    {zonaCompartida(zona) ? `compartida, hasta ${zona.aforo} personas por turno` : `aforo ${zona.aforo}`} ·{' '}
                    {zona.requiereAprobacion ? 'requiere aprobacion' : 'confirmación inmediata'}
                    {zona.fotos && zona.fotos.length > 1 ? ` · ${zona.fotos.length} fotos` : ''}
                  </span>
                  {/* RN-109, RN-110 — Lo que cuesta, a la vista antes de abrirla. */}
                  <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                    {resumenCondicionesZona(zona, conceptos)}
                  </span>
                </div>
                <span className="chip chip--marca">Reservar</span>
              </div>
            </button>
            )
          })}
        </div>
      </div>

      <div className="pila">
        <span className="titulo-seccion">Mis reservas</span>
        {misReservas.length === 0 ? (
          <EstadoVacio
            titulo="Todavia no has reservado"
            detalle="Elige una zona común arriba para hacer tu primera reserva."
          />
        ) : (
          <div className="lista lista--compacta">
            {misReservas.map((reserva) => {
              const zona = sel.zona(bd, reserva.zonaId)
              return (
                <div key={reserva.id} className="tarjeta tarjeta--plana">
                  <div className="fila fila-inicio">
                    <div className="columna" style={{ flex: 1 }}>
                      <strong>{zona?.nombre ?? 'Zona'}</strong>
                      <span className="subtitulo">
                        {formatearFecha(reserva.fecha)} · {reserva.horaInicio} a{' '}
                        {reserva.horaFin}
                        {reserva.personas ? ` · ${reserva.personas} ${reserva.personas === 1 ? 'persona' : 'personas'}` : ''}
                      </span>
                      {/* RN-128 — Hasta cuándo puede cancelar esta reserva, con fecha y hora. */}
                      {reservaOcupaFranja(reserva) && !reserva.cierre && (
                        <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                          {sePuedeCancelar(reserva, zona)
                            ? `Puedes cancelar hasta el ${textoMomento(limiteParaCancelar(reserva, zona))}.`
                            : `Ya no se puede cancelar: el límite era el ${textoMomento(limiteParaCancelar(reserva, zona))}.`}
                        </span>
                      )}
                      {/* RN-119 a RN-121 — Lo que pasó con la plata de su reserva. */}
                      {textosDePlata(reserva, bd).map((linea) => (
                        <span key={linea} className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                          {linea}
                        </span>
                      ))}
                      {reserva.motivoCancelacion && (
                        <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                          Cancelada por la administración. Motivo: {reserva.motivoCancelacion}
                        </span>
                      )}
                      {reserva.motivoRechazo && (
                        <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                          Motivo: {reserva.motivoRechazo}
                        </span>
                      )}
                    </div>
                    <div className="columna" style={{ alignItems: 'flex-end', gap: 'var(--e2)' }}>
                      <ChipReserva estado={reserva.estado} />
                      {puedeEditarInvitados(reserva) && (reserva.personas ?? 1) > 1 && (
                        <button
                          className="boton boton--pequeno"
                          onClick={() => {
                            setEditandoInvitados(reserva)
                            setInvitadosEdicion((reserva.invitados ?? []).join('\n'))
                          }}
                        >
                          Invitados{reserva.invitados?.length ? ` (${reserva.invitados.length})` : ''}
                        </button>
                      )}
                      {sePuedeCancelar(reserva, zona) && (
                        <button
                          className="boton boton--pequeno boton--peligro"
                          disabled={cargando}
                          onClick={() => pedirCancelacion(reserva)}
                        >
                          Cancelar
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {zonaElegida && (
        <Modal
          titulo={zonaElegida.nombre}
          descripcion={`Reserva con al menos ${zonaElegida.anticipacionMinimaHoras} horas de anticipacion.`}
          onCerrar={() => setZonaElegida(null)}
        >
          {/* RN-104 — Las fotos y las especificaciones antes de la fecha:
              primero se mira qué es y qué incluye, después se reserva. */}
          <div style={{ marginBottom: 'var(--e3)' }}>
            <FotosZona fotos={zonaElegida.fotos} nombre={zonaElegida.nombre} />
          </div>
          {puntosDeEspecificaciones(zonaElegida).length > 0 && (
            <div className="columna" style={{ gap: 'var(--e1)', marginBottom: 'var(--e3)' }}>
              <span className="titulo-seccion">Qué incluye y cómo se usa</span>
              <ul className="especificaciones">
                {puntosDeEspecificaciones(zonaElegida).map((punto, i) => (
                  <li key={i}>{punto}</li>
                ))}
              </ul>
            </div>
          )}
          {/* RN-109, RN-110 — Antes de la fecha: cuánto cuesta y qué pasa si no cancela. */}
          <div className="columna" style={{ gap: 'var(--e1)', marginBottom: 'var(--e3)' }}>
            <span className="titulo-seccion">Costos y cancelación</span>
            <CondicionesZona zona={zonaElegida} conceptos={conceptos} />
          </div>
          <div className="campo">
            <label htmlFor="fecha-reserva">Fecha</label>
            <input
              id="fecha-reserva"
              type="date"
              value={fecha}
              min={hoyISO()}
              onChange={(evento) => {
                setFecha(evento.target.value)
                setFranja(null)
              }}
            />
          </div>

          {cierreDelDia && (
            <p className="ayuda-campo" style={{ color: 'var(--color-error)', marginBottom: 'var(--e2)' }}>
              Cerrada por mantenimiento del {fechaCorta(cierreDelDia.desde)} al {fechaCorta(cierreDelDia.hasta)}:{' '}
              {cierreDelDia.motivo}. Escoge otra fecha.
            </p>
          )}

          {/* RN-113 — Cuántos van: llena el turno compartido y no pasa del aforo. */}
          <div className="campo">
            <label htmlFor="personas-reserva">¿Cuántas personas van, contándote?</label>
            <input
              id="personas-reserva"
              type="number"
              min={1}
              max={zonaElegida.aforo}
              inputMode="numeric"
              value={personas}
              onChange={(evento) => {
                setPersonas(Number(evento.target.value))
                setFranja(null)
              }}
            />
            <span className="ayuda-campo">
              {compartida
                ? `Se comparte con otras unidades: el turno se llena con ${zonaElegida.aforo} personas.`
                : `Es solo para tu unidad. Aforo: ${zonaElegida.aforo} personas. Portería lo ve para dejar entrar a tus invitados.`}
            </span>
          </div>

          {!cierreDelDia && !abreEseDia && (
            <p className="ayuda-campo" style={{ color: 'var(--color-error)', marginBottom: 'var(--e2)' }}>
              {zonaElegida.nombre} no abre los {NOMBRES_DIA[diaDeLaSemana(fecha)]}. Escoge otra fecha.
            </p>
          )}

          <div className="campo">
            <label>Franja horaria</label>
            <div className="franjas">
              {franjasDeZona(zonaElegida, fecha).map((opcion) => {
                const libres = compartida ? cuposLibres(zonaElegida, bd.reservas, fecha, opcion.inicio) : null
                const ocupada =
                  !!cierreDelDia ||
                  (compartida
                    ? (libres ?? 0) < Math.max(1, personas)
                    : franjaOcupada(bd.reservas, zonaElegida.id, fecha, opcion.inicio))
                return (
                  <button
                    key={opcion.inicio}
                    className="franja"
                    disabled={ocupada}
                    aria-pressed={franja === opcion.inicio}
                    onClick={() => setFranja(opcion.inicio)}
                  >
                    {opcion.inicio} - {opcion.fin}
                    {libres !== null && (
                      <span style={{ display: 'block', fontWeight: 400 }}>
                        {libres === 0 ? 'lleno' : `quedan ${libres}`}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
            <span className="ayuda-campo">
              {compartida
                ? 'Las franjas tachadas no tienen cupo para tantas personas.'
                : 'Las franjas tachadas ya están reservadas por otra unidad.'}
            </span>
          </div>

          {/* RN-470 — En el parqueadero de visitantes, la placa que portería espera. */}
          {zonaElegida.parqueaderoVisitantes && (
            <div className="fila-campos">
              <div className="campo">
                <label htmlFor="placa-visitante">Placa del visitante</label>
                <input id="placa-visitante" value={placaVisitante} onChange={(e) => setPlacaVisitante(e.target.value)} style={{ textTransform: 'uppercase' }} placeholder="ABC123" />
              </div>
              <div className="campo">
                <label htmlFor="nombre-visitante-parq">A quién esperas (opcional)</label>
                <input id="nombre-visitante-parq" value={visitanteEsperado} onChange={(e) => setVisitanteEsperado(e.target.value)} />
              </div>
            </div>
          )}

          {/* RN-126 — Los invitados, para que portería los deje entrar. */}
          {personas > 1 && !zonaElegida.parqueaderoVisitantes && (
            <div className="campo">
              <label htmlFor="invitados-reserva">Tus invitados (opcional)</label>
              <textarea
                id="invitados-reserva"
                value={invitadosTexto}
                onChange={(e) => setInvitadosTexto(e.target.value)}
                placeholder={'Un nombre por renglón. Por ejemplo:\nAna María Gómez\nCarlos Ruiz'}
              />
              <span className="ayuda-campo" style={motivoInvitados ? { color: 'var(--color-error)' } : undefined}>
                {motivoInvitados ?? 'Portería los ve el día de la reserva. Puedes cambiarlos hasta que empiece el turno.'}
              </span>
            </div>
          )}

          {/* RN-124 — Si hay cobro, depósito o multa, se aceptan y queda constancia. */}
          {condiciones && (
            <label className="fila fila-inicio" style={{ justifyContent: 'flex-start', gap: 'var(--e2)', marginBottom: 'var(--e3)' }}>
              <input type="checkbox" checked={acepta} onChange={(e) => setAcepta(e.target.checked)} />
              <span className="subtitulo">{condiciones}</span>
            </label>
          )}

          <button
            className="boton boton--primario boton--bloque"
            disabled={
              !franja ||
              cargando ||
              !!cierreDelDia ||
              personas < 1 ||
              personas > zonaElegida.aforo ||
              (!!condiciones && !acepta) ||
              !!motivoInvitados
            }
            onClick={confirmar}
          >
            {zonaElegida.requiereAprobacion ? 'Solicitar reserva' : 'Confirmar reserva'}
          </button>
        </Modal>
      )}

      {/* RN-126 — Cambiar la lista de invitados hasta que empiece el turno. */}
      {editandoInvitados && (() => {
        const lista = limpiarInvitados(invitadosEdicion)
        const invalido = motivoInvitadosInvalido(lista, editandoInvitados.personas ?? 1)
        return (
          <Modal
            titulo="Tus invitados"
            descripcion={`${sel.zona(bd, editandoInvitados.zonaId)?.nombre ?? 'Zona'} · ${formatearFecha(editandoInvitados.fecha)} · ${editandoInvitados.horaInicio} a ${editandoInvitados.horaFin}`}
            onCerrar={() => setEditandoInvitados(null)}
          >
            <div className="campo">
              <label htmlFor="invitados-edicion">Un nombre por renglón</label>
              <textarea id="invitados-edicion" value={invitadosEdicion} onChange={(e) => setInvitadosEdicion(e.target.value)} />
              <span className="ayuda-campo" style={invalido ? { color: 'var(--color-error)' } : undefined}>
                {invalido ?? `${lista.length} de ${Math.max(0, (editandoInvitados.personas ?? 1) - 1)}. Portería los ve el día de la reserva.`}
              </span>
            </div>
            <button
              className="boton boton--primario boton--bloque"
              disabled={cargando || !!invalido}
              onClick={() =>
                void ejecutar(
                  (base) => editarInvitados(base, { reservaId: editandoInvitados.id, invitados: lista }),
                  'Lista de invitados guardada.',
                ).then((hecho) => {
                  if (hecho) setEditandoInvitados(null)
                })
              }
            >
              Guardar
            </button>
          </Modal>
        )
      })()}

      {/* RN-112 — Cancelar dentro del plazo: primero se sabe, después se decide. */}
      {cancelando && multaCancelando && (
        <Modal
          titulo="Cancelar fuera de plazo"
          descripcion={`${sel.zona(bd, cancelando.zonaId)?.nombre ?? 'Zona'} · ${formatearFecha(cancelando.fecha)} · ${cancelando.horaInicio} a ${cancelando.horaFin}`}
          onCerrar={() => setCancelando(null)}
        >
          <div className="tarjeta tarjeta--plana tarjeta--alerta" style={{ marginBottom: 'var(--e4)' }}>
            <p>
              Faltan <strong>{multaCancelando.horasRestantes} horas</strong> y esta zona se cancela sin multa hasta{' '}
              {multaCancelando.plazo} horas antes. Si cancelas ahora, puede aplicarse la multa de{' '}
              <strong>{formatearDinero(multaCancelando.concepto.valor)}</strong> («{multaCancelando.concepto.nombre}»,{' '}
              {textoRespaldo(multaCancelando.concepto)}).
            </p>
            <p className="subtitulo" style={{ marginTop: 'var(--e2)' }}>
              No se cobra sola: la administración decide si abre el proceso, y en él puedes presentar descargos.
            </p>
          </div>
          <div className="columna" style={{ gap: 'var(--e2)' }}>
            <button className="boton boton--primario boton--bloque" onClick={() => setCancelando(null)}>
              Conservar mi reserva
            </button>
            <button
              className="boton boton--peligro boton--bloque"
              disabled={cargando}
              onClick={() =>
                void ejecutar((base) => cancelarReserva(base, cancelando.id), 'Reserva cancelada fuera de plazo.').then(
                  (hecho) => {
                    if (hecho) setCancelando(null)
                  },
                )
              }
            >
              Cancelar de todos modos
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}

/** RN-119 a RN-121 — El depósito, el cobro y el proceso de la reserva, dichos al residente. */
function textosDePlata(reserva: Reserva, bd: ReturnType<typeof useDatos>['bd']): string[] {
  const lineas: string[] = []
  const cierre = reserva.cierre
  if (!cierre) {
    if (reserva.deposito && reserva.estado === 'confirmada') {
      lineas.push(
        reserva.depositoRecibidoEn
          ? `Depósito de ${formatearDinero(reserva.deposito)}: la administración ya lo recibió.`
          : `Depósito de ${formatearDinero(reserva.deposito)}: entrégalo a la administración antes del turno.`,
      )
    }
  } else {
    lineas.push(cierre.resultado === 'no_se_presento' ? 'La administración registró que no te presentaste.' : 'Reserva cerrada: se usó.')
    if (cierre.cuotaUsoId && reserva.valorUso) {
      lineas.push(`Se cargaron ${formatearDinero(reserva.valorUso)} a tu estado de cuenta.`)
    }
    if (cierre.depositoRetenido) {
      lineas.push(
        `Depósito: te devuelven ${formatearDinero(cierre.depositoDevuelto ?? 0)} y se retienen ${formatearDinero(cierre.depositoRetenido)}. Motivo: ${cierre.motivoRetencion}`,
      )
    } else if (cierre.depositoDevuelto) {
      lineas.push(`Depósito: te devuelven ${formatearDinero(cierre.depositoDevuelto)}.`)
    }
  }
  const sancion = reserva.sancionId ? bd.sanciones.find((s) => s.id === reserva.sancionId) : undefined
  if (sancion) lineas.push(`La administración abrió el proceso ${sancion.radicado}: puedes presentar descargos en Procesos.`)
  return lineas
}

/** `2026-10-05 13:00` → «5 de octubre de 2026 a las 13:00», en la hora del teléfono. */
function textoMomento(momento: Date): string {
  const fecha = `${momento.getFullYear()}-${String(momento.getMonth() + 1).padStart(2, '0')}-${String(momento.getDate()).padStart(2, '0')}`
  const hora = `${String(momento.getHours()).padStart(2, '0')}:${String(momento.getMinutes()).padStart(2, '0')}`
  return `${formatearFecha(fecha)} a las ${hora}`
}
