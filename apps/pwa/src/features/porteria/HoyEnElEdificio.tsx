/**
 * CU-P-01 · RN-459, RN-460, RN-484 — Lo que portería debe saber hoy: los trasteos
 * aprobados y las obras que trabajan, con los trabajadores autorizados. De cada
 * trabajador, la portería registra a qué hora entró y salió (RN-484, Mary 2026-12-01).
 */

import { AccionesDeposito, TextoDeposito } from '../../componentes/DepositoTrasteo'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import * as sel from '../../datos/selectores'
import { marcarTrasteoRealizado, registrarEntradaTrabajador, registrarSalida } from '../../datos/repositorio'
import { formatearHora } from '../../utilidades/formato'
import { TEXTO_TIPO_EVENTO, etiquetaUnidad, hoyISO, obraTrabajaHoy } from '../../dominio/reglas'

export function HoyEnElEdificio() {
  const { bd, ejecutar, cargando } = useDatos()
  const { sesion } = useSesion()
  if (!sesion) return null
  const hoy = hoyISO()
  const trasteos = (bd.trasteos ?? []).filter((t) => t.copropiedadId === sesion.copropiedadId && t.fecha === hoy && t.estado === 'aprobado')
  const obras = (bd.permisosObra ?? []).filter((o) => o.copropiedadId === sesion.copropiedadId && obraTrabajaHoy(o, hoy))
  // RN-456 — Lo que la administración programó para hoy: portería es a quien le preguntan.
  const eventos = (bd.eventosEdificio ?? []).filter((e) => e.copropiedadId === sesion.copropiedadId && e.fecha === hoy && !e.cancelacion)
  // RN-470 — Los parqueaderos de visitantes reservados para hoy, con la placa.
  const parqueaderos = (bd.reservas ?? []).filter((r) => {
    const zona = bd.zonasComunes.find((z) => z.id === r.zonaId)
    return zona?.copropiedadId === sesion.copropiedadId && zona.parqueaderoVisitantes && r.fecha === hoy && r.estado === 'confirmada'
  })
  if (trasteos.length === 0 && obras.length === 0 && eventos.length === 0 && parqueaderos.length === 0) return null
  const turno = sel.turnoAbierto(bd, sesion.copropiedadId)
  const ascensor = (id?: string) =>
    sel.copropiedad(bd, sesion.copropiedadId)?.reglasTrasteo?.ascensores?.find((a) => a.id === id)?.nombre

  return (
    <div className="tarjeta columna" style={{ gap: 'var(--e2)' }}>
      <strong>Hoy en el edificio</strong>
      {parqueaderos.map((r) => {
        const unidad = sel.unidad(bd, r.unidadId)
        return (
          <span key={r.id}>
            <strong>Parqueadero de visitantes</strong> · placa {r.placaVisitante} para {unidad ? etiquetaUnidad(unidad) : ''} · de {r.horaInicio} a {r.horaFin}
            {r.visitanteEsperado ? ` · ${r.visitanteEsperado}` : ''}
          </span>
        )
      })}
      {eventos.map((e) => (
        <span key={e.id}>
          <strong>{TEXTO_TIPO_EVENTO[e.tipo]}</strong> · {e.titulo}
          {e.horaInicio ? ` · ${e.horaInicio}${e.horaFin ? ` a ${e.horaFin}` : ''}` : ''}
          {e.detalle ? <span className="subtitulo"> · {e.detalle}</span> : null}
        </span>
      ))}
      {trasteos.map((t) => {
        const unidad = sel.unidad(bd, t.unidadId)
        return (
          <div key={t.id} className="columna" style={{ gap: 'var(--e1)' }}>
          <div className="fila">
            <span>
              <strong>Trasteo</strong> · {unidad ? etiquetaUnidad(unidad) : ''} {t.sentido === 'llegada' ? 'llega' : 'se va'} de {t.horaInicio} a {t.horaFin}
              {ascensor(t.ascensorId) ? ` · ${ascensor(t.ascensorId)}` : ''}
              {t.empresa ? ` · ${t.empresa}` : ''}
              {t.placa ? ` · ${t.placa}` : ''}
            </span>
            {t.realizado ? (
              <span className="chip chip--exito">Hecho</span>
            ) : (
              <button
                className="boton boton--pequeno"
                disabled={cargando}
                onClick={() => void ejecutar((base) => marcarTrasteoRealizado(base, { trasteoId: t.id, personaId: sesion.personaId }), 'Trasteo marcado como hecho.')}
              >
                Se hizo
              </button>
            )}
          </div>
          <TextoDeposito trasteo={t} />
          <AccionesDeposito trasteo={t} puedeRetener={false} />
          </div>
        )
      })}
      {obras.map((o) => {
        const unidad = sel.unidad(bd, o.unidadId)
        return (
          <div key={o.id} className="columna" style={{ gap: 'var(--e1)' }}>
            <span>
              <strong>Obra</strong> · {unidad ? etiquetaUnidad(unidad) : ''} · {o.descripcion}
            </span>
            <span className="subtitulo">Pueden entrar{turno ? '. Marca cuando entra y cuando sale cada uno' : ''}:</span>
            <div className="lista lista--compacta">
              {o.trabajadores.map((t) => {
                const adentro = (bd.ingresos ?? []).find((i) => i.permisoObraId === o.id && i.documento === t.documento && !i.salidaEn)
                return (
                  <div key={t.documento} className="fila" style={{ gap: 'var(--e2)', alignItems: 'center' }}>
                    <span>
                      {t.nombre} <span className="tenue">({t.documento})</span>
                      {adentro && <span className="chip chip--marca" style={{ marginLeft: 'var(--e2)' }}>Adentro desde las {formatearHora(adentro.entradaEn)}</span>}
                    </span>
                    {turno &&
                      (adentro ? (
                        <button
                          className="boton boton--pequeno"
                          disabled={cargando}
                          onClick={() => void ejecutar((base) => registrarSalida(base, { copropiedadId: sesion.copropiedadId, personaId: sesion.personaId, ingresoId: adentro.id }), `Salida de ${t.nombre} registrada.`)}
                        >
                          Salió
                        </button>
                      ) : (
                        <button
                          className="boton boton--pequeno"
                          disabled={cargando}
                          onClick={() => void ejecutar((base) => registrarEntradaTrabajador(base, { copropiedadId: sesion.copropiedadId, personaId: sesion.personaId, permisoObraId: o.id, documento: t.documento }), `Entrada de ${t.nombre} registrada.`)}
                        >
                          Entró
                        </button>
                      ))}
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
