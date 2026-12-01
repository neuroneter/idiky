/**
 * CU-P-01 — Registrar y entregar la correspondencia de la porteria.
 * CU-A-09 — El administrador la gestiona tambien, de respaldo.
 * Doc: docs/casos-de-uso/porteria.md#cu-p-01
 *
 * Vive en `features/porteria/` porque **su actor principal es la porteria**:
 * quien recibe el paquete del mensajero es quien esta en la entrada a las siete
 * de la noche, no quien tiene horario de oficina. El administrador entra a la
 * misma pantalla desde su consola, para cuando la porteria no alcanza o hay que
 * corregir.
 *
 * RN-25: un registro entregado ya no se edita.
 * RN-52: `registradoPor` guarda quien lo recibio del mensajero. Es el comienzo de
 * la cadena de custodia, y no es lo mismo que `recibidoPor`, que es el residente
 * que se lo lleva.
 */

import { useState } from 'react'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import * as sel from '../../datos/selectores'
import { nombreCompleto } from '../../datos/selectores'
import { entregarCorrespondencia, registrarCorrespondencia } from '../../datos/repositorio'
import { etiquetaUnidad } from '../../dominio/reglas'
import { capitalizar, formatearFechaHora } from '../../utilidades/formato'
import type { TipoCorrespondencia } from '../../dominio/tipos'
import { Modal } from '../../componentes/Modal'
import { Icono } from '../../componentes/Icono'
import { EstadoVacio } from '../../componentes/EstadoVacio'
import { ChipCorrespondencia } from '../../componentes/Etiquetas'

export function CorrespondenciaPage() {
  const { bd, ejecutar, cargando, mostrarAviso } = useDatos()
  const { sesion } = useSesion()
  const [creando, setCreando] = useState(false)
  const [entregando, setEntregando] = useState<string | null>(null)
  const [recibidoPor, setRecibidoPor] = useState('')
  // RN-485 — Quién de la unidad se lo lleva; vacío es «otra persona» (nombre y documento).
  const [quienRecibe, setQuienRecibe] = useState('')
  const [formulario, setFormulario] = useState({
    unidadId: '',
    tipo: 'paquete' as TipoCorrespondencia,
    remitente: '',
    observaciones: '',
  })

  if (!sesion) return null

  const unidades = sel.unidadesDe(bd, sesion.copropiedadId)
  const registros = sel.correspondenciaDeCopropiedad(bd, sesion.copropiedadId)
  const pendientes = registros.filter((registro) => registro.estado === 'en_porteria')

  async function registrar() {
    const unidadId = formulario.unidadId || unidades[0]?.id
    if (!unidadId || formulario.remitente.trim().length < 2) {
      mostrarAviso('Selecciona la unidad e indica el remitente.', 'error')
      return
    }
    const creado = await ejecutar(
      (base) =>
        registrarCorrespondencia(base, {
          ...formulario,
          unidadId,
          // Quien esta en el turno responde por el paquete hasta entregarlo.
          registradoPor: nombreCompleto(sel.persona(base, sesion!.personaId)),
        }),
      'Correspondencia registrada. El residente ya la ve en su app.',
    )
    if (creado) {
      setCreando(false)
      setFormulario({ unidadId: '', tipo: 'paquete', remitente: '', observaciones: '' })
    }
  }

  // RN-485 — Las personas de la unidad del envío: se escoge a quien se lo lleva.
  const envio = entregando ? registros.find((r) => r.id === entregando) : undefined
  const deLaUnidad = envio
    ? sel
        .residenciasDeUnidad(bd, envio.unidadId)
        .map((r) => ({ residencia: r, persona: sel.persona(bd, r.personaId) }))
        .filter((x) => !!x.persona)
    : []

  function cerrarEntrega() {
    setEntregando(null)
    setRecibidoPor('')
    setQuienRecibe('')
  }

  async function entregar() {
    if (!entregando) return
    const persona = quienRecibe ? sel.persona(bd, quienRecibe) : undefined
    if (!persona && recibidoPor.trim().length < 3) {
      mostrarAviso('Escoge quién de la unidad se lo lleva, o escribe el nombre y el documento de quien lo recoge.', 'error')
      return
    }
    const entregado = await ejecutar(
      (base) =>
        entregarCorrespondencia(base, entregando, persona ? nombreCompleto(persona) : recibidoPor.trim(), persona?.id),
      'Entrega registrada.',
    )
    if (entregado) cerrarEntrega()
  }

  return (
    <>
      <div className="fila">
        <span className="subtitulo">
          {pendientes.length} envios sin entregar de {registros.length} registrados.
        </span>
        <button className="boton boton--primario" onClick={() => setCreando(true)}>
          <Icono nombre="mas" tamano={15} />
          Registrar envío
        </button>
      </div>

      {registros.length === 0 ? (
        <EstadoVacio titulo="Sin registros" detalle="Registra la correspondencia que llega a portería." />
      ) : (
        <div className="tarjeta" style={{ padding: 0 }}>
          <div className="contenedor-tabla">
            <table className="tabla tabla--apilable">
              <thead>
                <tr>
                  <th>Unidad</th>
                  <th>Tipo</th>
                  <th>Remitente</th>
                  <th>Recibido</th>
                  <th>Estado</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {registros.map((registro) => {
                  const unidad = sel.unidad(bd, registro.unidadId)
                  const residencia = sel.residenciasDeUnidad(bd, registro.unidadId)[0]
                  return (
                    <tr key={registro.id}>
                      <td>
                        <strong>{unidad && etiquetaUnidad(unidad)}</strong>
                        <div className="subtitulo">
                          {residencia
                            ? nombreCompleto(sel.persona(bd, residencia.personaId))
                            : 'Sin residente'}
                        </div>
                      </td>
                      <td className="suave" data-etiqueta="Tipo">{capitalizar(registro.tipo)}</td>
                      <td className="suave" data-etiqueta="Remitente">{registro.remitente}</td>
                      <td className="suave" data-etiqueta="Recibido">
                        {formatearFechaHora(registro.fechaRecepcion)}
                        {/* Quien lo recibio del mensajero: sin esto, si el paquete
                            se pierde el registro no dice quien lo tenia. */}
                        <div className="subtitulo">{registro.registradoPor}</div>
                      </td>
                      <td data-etiqueta="Estado">
                        <ChipCorrespondencia estado={registro.estado} />
                        {registro.estado === 'entregada' && registro.fechaEntrega && (
                          <div className="subtitulo">
                            a {registro.recibidoPor}
                          </div>
                        )}
                        {/* RN-103 — La otra mitad: el residente confirmó desde su app. */}
                        {registro.confirmadoEn && (
                          <div className="subtitulo">
                            <span className="chip chip--exito">Confirmado por el residente</span>
                          </div>
                        )}
                      </td>
                      <td className="tabla__accion" style={{ textAlign: 'right' }}>
                        {registro.estado === 'en_porteria' && (
                          <button
                            className="boton boton--pequeno"
                            onClick={() => setEntregando(registro.id)}
                          >
                            Marcar entregado
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {creando && (
        <Modal
          titulo="Registrar correspondencia"
          descripcion="El residente verá el aviso en su aplicación."
          onCerrar={() => setCreando(false)}
        >
          <div className="fila-campos">
            <div className="campo">
              <label htmlFor="unidad-correspondencia">Unidad destino</label>
              <select
                id="unidad-correspondencia"
                value={formulario.unidadId || unidades[0]?.id}
                onChange={(evento) =>
                  setFormulario({ ...formulario, unidadId: evento.target.value })
                }
              >
                {unidades.map((unidad) => (
                  <option key={unidad.id} value={unidad.id}>
                    {etiquetaUnidad(unidad)}
                  </option>
                ))}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="tipo-correspondencia">Tipo</label>
              <select
                id="tipo-correspondencia"
                value={formulario.tipo}
                onChange={(evento) =>
                  setFormulario({
                    ...formulario,
                    tipo: evento.target.value as TipoCorrespondencia,
                  })
                }
              >
                <option value="paquete">Paquete</option>
                <option value="carta">Carta</option>
                <option value="domicilio">Domicilio</option>
              </select>
            </div>
          </div>
          <div className="campo">
            <label htmlFor="remitente">Remitente</label>
            <input
              id="remitente"
              value={formulario.remitente}
              onChange={(evento) =>
                setFormulario({ ...formulario, remitente: evento.target.value })
              }
              placeholder="Ej: tienda en linea"
            />
          </div>
          <div className="campo">
            <label htmlFor="observaciones">Observaciones</label>
            <input
              id="observaciones"
              value={formulario.observaciones}
              onChange={(evento) =>
                setFormulario({ ...formulario, observaciones: evento.target.value })
              }
              placeholder="Ej: caja grande, requiere refrigeración…"
            />
          </div>
          <button className="boton boton--primario boton--bloque" disabled={cargando} onClick={registrar}>
            Registrar
          </button>
        </Modal>
      )}

      {entregando && (
        <Modal
          titulo="Registrar entrega"
          descripcion="Queda constancia de quién lo recibió y cuándo."
          onCerrar={cerrarEntrega}
        >
          {/* RN-485 — Se escoge a la persona de la unidad; si lo recoge otra, nombre y documento. */}
          <span className="subtitulo">¿Quién se lo lleva?</span>
          <div className="lista lista--compacta" role="radiogroup" aria-label="Quién se lo lleva" style={{ margin: 'var(--e2) 0' }}>
            {deLaUnidad.map(({ residencia, persona }) => (
              <button
                key={residencia.id}
                type="button"
                role="radio"
                aria-checked={quienRecibe === persona!.id}
                className={`tarjeta tarjeta--plana tarjeta--accion${quienRecibe === persona!.id ? ' tarjeta--seleccionada' : ''}`}
                onClick={() => setQuienRecibe(persona!.id)}
              >
                <strong>{nombreCompleto(persona)}</strong>
              </button>
            ))}
            <button
              type="button"
              role="radio"
              aria-checked={quienRecibe === ''}
              className={`tarjeta tarjeta--plana tarjeta--accion${quienRecibe === '' ? ' tarjeta--seleccionada' : ''}`}
              onClick={() => setQuienRecibe('')}
            >
              <strong>Otra persona</strong>
            </button>
          </div>
          {quienRecibe === '' && (
            <div className="campo">
              <label htmlFor="recibido-por">Nombre y documento de quien lo recoge</label>
              <input
                id="recibido-por"
                value={recibidoPor}
                onChange={(evento) => setRecibidoPor(evento.target.value)}
                placeholder="Ej: Pedro Gómez, CC 80123456"
              />
            </div>
          )}
          <button className="boton boton--primario boton--bloque" disabled={cargando} onClick={entregar}>
            Confirmar entrega
          </button>
        </Modal>
      )}
    </>
  )
}
