/**
 * CU-R-11 — Ver correspondencia pendiente y confirmar que la recibi.
 * Doc: docs/casos-de-uso/residente.md#cu-r-11
 *
 * Quien registra y entrega es porteria (CU-P-01); el residente **confirma** que
 * lo recibio con el boton «Recibido» (RN-103, Mary 2026-10-01): la otra mitad
 * de la cadena de custodia.
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import * as sel from '../../datos/selectores'
import { confirmarRecepcionCorrespondencia, dejarNovedadCorrespondencia } from '../../datos/repositorio'
import { puedeConfirmarRecepcion } from '../../dominio/reglas'
import { Icono } from '../../componentes/Icono'
import { formatearFechaHora } from '../../utilidades/formato'
import { capitalizar } from '../../utilidades/formato'
import { BotonVolver } from '../../componentes/BotonVolver'
import { EstadoVacio } from '../../componentes/EstadoVacio'
import { ChipCorrespondencia } from '../../componentes/Etiquetas'

export function CorrespondenciaPage() {
  const { bd, ejecutar, cargando } = useDatos()
  const { sesion } = useSesion()
  // RN-419 — «Con un problema» abre la nota; RN-420 — «No aparece» abre la novedad.
  const [abierto, setAbierto] = useState<{ id: string; que: 'problema' | 'novedad' } | null>(null)
  const [nota, setNota] = useState('')
  if (!sesion) return null

  const registros = sel.correspondenciaDeUnidad(bd, sesion.unidadActivaId)
  const pendientes = registros.filter((registro) => registro.estado === 'en_porteria')

  if (registros.length === 0) {
    return (
      <EstadoVacio
        titulo="Sin correspondencia"
        detalle="Cuando llegue un paquete o carta a tu nombre, aparecera aquí."
      />
    )
  }

  return (
    <>
      <div className="encabezado-pagina">
        <BotonVolver />
      </div>

      <div className="tarjeta tarjeta--marca">
        <span className="subtitulo">Te espera en porteria</span>
        <div className="dato-grande" style={{ marginTop: 'var(--e1)' }}>
          {pendientes.length}
        </div>
      </div>

      <div className="lista lista--compacta">
        {registros.map((registro) => (
          <div key={registro.id} className="tarjeta tarjeta--plana">
            <div className="fila fila-inicio">
              <div className="columna" style={{ flex: 1 }}>
                <strong>
                  {capitalizar(registro.tipo)} de {registro.remitente}
                </strong>
                <span className="subtitulo">
                  Recibido el {formatearFechaHora(registro.fechaRecepcion)}
                </span>
                {registro.observaciones && (
                  <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                    {registro.observaciones}
                  </span>
                )}
                {registro.estado === 'entregada' && registro.fechaEntrega && (
                  <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                    Entregado a {registro.recibidoPor} el{' '}
                    {formatearFechaHora(registro.fechaEntrega)}
                    {!registro.confirmadoEn && ', según portería'}
                  </span>
                )}
                {registro.confirmadoEn && (
                  <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                    Confirmaste que lo recibiste el {formatearFechaHora(registro.confirmadoEn)}
                  </span>
                )}
                {registro.recepcion === 'con_problema' && (
                  <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>Dejaste esta nota: {registro.notaRecepcion}</span>
                )}
                {/* RN-420 — La novedad del paquete que no aparece: lo de la unidad y lo de la portería. */}
                {(registro.novedades ?? []).map((n, i) => (
                  <span key={i} className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                    {n.autor === 'unidad' ? 'Tu unidad' : 'Portería'} ({formatearFechaHora(n.fecha)}): {n.texto}
                  </span>
                ))}
                {registro.novedadEstado === 'no_aparecio' && (
                  <span className="subtitulo">
                    La portería dice que no apareció. El paso siguiente es una{' '}
                    <Link to="/app/solicitudes/pqrs">PQRS a la administración</Link>.
                  </span>
                )}
                {abierto?.id === registro.id && (
                  <div className="campo" style={{ marginTop: 'var(--e2)' }}>
                    <label htmlFor={`nota-${registro.id}`}>
                      {abierto.que === 'problema' ? '¿Qué encontraste?' : '¿Qué pasó al ir por él?'}
                    </label>
                    <textarea
                      id={`nota-${registro.id}`}
                      value={nota}
                      onChange={(e) => setNota(e.target.value)}
                      placeholder={abierto.que === 'problema' ? 'La caja llegó abierta y falta un libro.' : 'Fui a portería y no lo encontraron.'}
                    />
                    <button
                      className="boton boton--primario boton--pequeno"
                      style={{ marginTop: 'var(--e2)' }}
                      disabled={cargando}
                      onClick={async () => {
                        const hecho = await ejecutar(
                          (base) =>
                            abierto.que === 'problema'
                              ? confirmarRecepcionCorrespondencia(base, { correspondenciaId: registro.id, personaId: sesion.personaId, recepcion: 'con_problema', nota })
                              : dejarNovedadCorrespondencia(base, { correspondenciaId: registro.id, personaId: sesion.personaId, autor: 'unidad', texto: nota }),
                          abierto.que === 'problema' ? 'Listo. La portería ve tu nota.' : 'Novedad enviada a la portería.',
                        )
                        if (hecho) {
                          setAbierto(null)
                          setNota('')
                        }
                      }}
                    >
                      Enviar
                    </button>
                  </div>
                )}
              </div>
              <div className="columna" style={{ alignItems: 'flex-end', gap: 'var(--e2)' }}>
                {registro.confirmadoEn ? (
                  <span className="chip chip--exito">Recibido</span>
                ) : (
                  <ChipCorrespondencia estado={registro.estado} />
                )}
                {/* RN-103 — El botón que cierra la entrega desde el lado de quien
                    recibe. Aparece mientras no haya confirmado, esté o no
                    entregado según portería: si ya lo tiene en la mano, lo dice. */}
                {puedeConfirmarRecepcion(registro, bd.residencias, sesion.personaId) && (
                  <button
                    className="boton boton--primario boton--pequeno"
                    disabled={cargando}
                    onClick={() =>
                      void ejecutar(
                        (base) =>
                          confirmarRecepcionCorrespondencia(base, {
                            correspondenciaId: registro.id,
                            personaId: sesion.personaId,
                          }),
                        'Listo. Queda registrado que llegó bien.',
                      )
                    }
                  >
                    <Icono nombre="check" tamano={14} />
                    Llegó bien
                  </button>
                )}
                {puedeConfirmarRecepcion(registro, bd.residencias, sesion.personaId) && (
                  <button className="boton boton--pequeno" onClick={() => { setAbierto({ id: registro.id, que: 'problema' }); setNota('') }}>
                    Con un problema
                  </button>
                )}
                {registro.estado === 'en_porteria' && registro.novedadEstado !== 'abierta' && registro.novedadEstado !== 'no_aparecio' && (
                  <button className="boton boton--pequeno" onClick={() => { setAbierto({ id: registro.id, que: 'novedad' }); setNota('') }}>
                    No aparece
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
