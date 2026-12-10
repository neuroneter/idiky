/**
 * CU-A-03 — Consultar cartera y morosidad.
 * CU-A-05 — Generar cuotas del periodo.
 * Doc: docs/casos-de-uso/administrador.md#cu-a-03
 *
 * Cartera tiene dos pestañas: la cartera y el paz y salvo (CU-A-13, en
 * `PazYSalvoAdminPage`): el certificado se emite donde se ve si la unidad debe.
 *
 * Cartera responde dos preguntas: quien debe y por que. Registrar la plata que
 * entra es el otro modulo (`PagosPage`), para no mezclar la consulta con la caja.
 */

import { InfoNorma } from '../../componentes/InfoNorma'
import { descargarCsv } from '../../utilidades/descarga'
import { DiaVencimientoTarjeta } from './DiaVencimientoTarjeta'
import { PagosProgramadosAdmin } from './PagosProgramadosAdmin'
import { AcuerdosPagoAdmin } from './AcuerdosPagoAdmin'
import { ProntoPagoTarjeta } from './ProntoPagoTarjeta'
import { useMemo, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import * as sel from '../../datos/selectores'
import { nombreCompleto } from '../../datos/selectores'
import { configurarCuotaAutomatica, configurarInteresMora, configurarRecordatorioPago, generarCuotas, previsualizarCuotas, type ParametrosGeneracion } from '../../datos/repositorio'
import {
  cobraInteresMora,
  DIAS_RECORDATORIO_PAGO,
  proximaGeneracion,
  abonadoDeCuota,
  calcularSaldo,
  calcularSaldoVencido,
  cuotaPendiente,
  diasDeMora,
  estadoRealCuota,
  estaEnMora,
  etiquetaUnidad,
  periodoActual,
  respaldoDeCuotaCompleto,
} from '../../dominio/reglas'
import { formatearDinero, formatearFecha, formatearFechaHora, formatearPeriodo } from '../../utilidades/formato'
import { Modal } from '../../componentes/Modal'
import { Icono } from '../../componentes/Icono'
import { ChipCuota, ChipPago } from '../../componentes/Etiquetas'
import { EstadoVacio } from '../../componentes/EstadoVacio'

type Filtro = 'todas' | 'mora' | 'al-dia'

/** Las pestañas de Cartera. Son navegación, no filtros: cada una tiene su ruta. */
export function CarteraSeccionAdmin() {
  return (
    <>
      <nav className="segmentos" aria-label="Cartera">
        <NavLink to="/admin/cartera" end className="segmento">
          Cartera
        </NavLink>
        <NavLink to="/admin/cartera/paz-y-salvo" className="segmento">
          Paz y salvo
        </NavLink>
        <NavLink to="/admin/cartera/certificados" className="segmento">
          Certificados de pago
        </NavLink>
      </nav>
      <Outlet />
    </>
  )
}

export function CarteraPage() {
  const [ajustesAbiertos, setAjustesAbiertos] = useState(() => typeof window === 'undefined' || !window.matchMedia?.('(max-width: 860px)').matches)
  const { bd, ejecutar, cargando } = useDatos()
  const { sesion } = useSesion()
  const [filtro, setFiltro] = useState<Filtro>('todas')
  const [unidadDetalle, setUnidadDetalle] = useState<string | null>(null)
  const [generando, setGenerando] = useState(false)
  const [generacion, setGeneracion] = useState<ParametrosGeneracion>({
    copropiedadId: '',
    periodo: periodoActual(),
    tipo: 'ordinaria',
    referencia: '',
    justificacion: '',
    concepto: 'Cuota de administración',
    valor: 45000,
  })

  if (!sesion) return null

  const respaldoListo = respaldoDeCuotaCompleto(generacion)
  const unidades = sel.unidadesDe(bd, sesion.copropiedadId)

  const filas = unidades
    .map((unidad) => {
      const cuotas = sel.cuotasDeUnidad(bd, unidad.id)
      const residencia = sel.residenciasDeUnidad(bd, unidad.id)[0]
      return {
        unidad,
        cuotas,
        propietario: residencia
          ? nombreCompleto(sel.persona(bd, residencia.personaId))
          : 'Sin registrar',
        saldo: calcularSaldo(cuotas),
        vencido: calcularSaldoVencido(cuotas),
        mora: diasDeMora(cuotas),
        enMora: estaEnMora(cuotas),
      }
    })
    .filter((fila) => {
      if (filtro === 'mora') return fila.enMora
      if (filtro === 'al-dia') return !fila.enMora
      return true
    })
    .sort((a, b) => b.vencido - a.vencido || b.saldo - a.saldo)

  const totalSaldo = filas.reduce((total, fila) => total + fila.saldo, 0)
  const totalVencido = filas.reduce((total, fila) => total + fila.vencido, 0)

  /** Abonos informados y todavia sin conciliar: no bajan la cartera pero se avisan. */
  const porConciliar = sel.abonosReportados(bd, sesion.copropiedadId)

  const previsualizacion = useMemo(
    () =>
      generando
        ? previsualizarCuotas(bd, { ...generacion, copropiedadId: sesion.copropiedadId })
        : [],
    [bd, generando, generacion, sesion.copropiedadId],
  )

  const detalle = useMemo(() => {
    if (!unidadDetalle) return null
    const unidad = sel.unidad(bd, unidadDetalle)
    if (!unidad) return null
    const cuotas = sel.cuotasDeUnidad(bd, unidadDetalle)
    const residencia = sel.residenciasDeUnidad(bd, unidadDetalle)[0]
    return {
      unidad,
      cuotas,
      recibos: sel.pagosDeUnidad(bd, unidadDetalle).filter((pago) => pago.estado !== 'reportado'),
      propietario: residencia
        ? nombreCompleto(sel.persona(bd, residencia.personaId))
        : 'Sin registrar',
      saldo: calcularSaldo(cuotas),
      vencido: calcularSaldoVencido(cuotas),
    }
  }, [bd, unidadDetalle])

  async function confirmarGeneracion() {
    const creadas = await ejecutar(
      (base) => generarCuotas(base, { ...generacion, copropiedadId: sesion!.copropiedadId }),
      'Cuotas generadas.',
    )
    if (creadas) setGenerando(false)
  }

  return (
    <>
      {/* Mary, 2026-12-01 — Los ajustes de la cartera, juntos y plegables: en el celular empiezan cerrados para
          que lo primero sea quién debe; en el escritorio, abiertos como siempre. */}
      <details className="ajustes-cartera" open={ajustesAbiertos} onToggle={(e) => setAjustesAbiertos((e.target as HTMLDetailsElement).open)}>
        <summary>
          <strong>Ajustes de la cartera</strong>
          <span className="subtitulo">Interés de mora, cuota automática, vencimiento, recordatorios, pronto pago y acuerdos</span>
        </summary>
        <div className="pila" style={{ marginTop: 'var(--e3)' }}>
      {/* RN-42, CU-A-25 — Si este edificio cobra interés de mora. La tasa la fija la ley. */}
      <InteresMora />

      {/* RN-225, CU-S-01 — La cuota ordinaria que se genera sola cada mes. */}
      <CuotaAutomaticaTarjeta />

      {/* RN-226, CU-S-06 — Recordatorios de pago a los propietarios. */}
      <DiaVencimientoTarjeta />
      <RecordatoriosPago />
      <ProntoPagoTarjeta />
      <AcuerdosPagoAdmin />
        </div>
      </details>
      <PagosProgramadosAdmin />

      <div className="fila">
        <div className="filtros">
          {(
            [
              ['todas', 'Todas'],
              ['mora', 'En mora'],
              ['al-dia', 'Al día'],
            ] as Array<[Filtro, string]>
          ).map(([id, texto]) => (
            <button
              key={id}
              className="filtro"
              aria-pressed={filtro === id}
              onClick={() => setFiltro(id)}
            >
              {texto}
            </button>
          ))}
        </div>
        <div className="grupo-botones">
          {/* CU-A-16 — La cartera, para Excel: lo que se ve con el filtro elegido. */}
          <button
            className="boton"
            onClick={() =>
              void descargarCsv(`cartera-${new Date().toISOString().slice(0, 10)}.csv`, [
                ['Unidad', 'Propietario', 'Saldo', 'Vencido', 'Días de mora'],
                ...filas.map((f) => [etiquetaUnidad(f.unidad), f.propietario, f.saldo, f.vencido, f.mora]),
              ])
            }
          >
            Descargar a Excel
          </button>
          <button className="boton boton--primario" onClick={() => setGenerando(true)}>
            <Icono nombre="mas" tamano={15} />
            Generar cuotas
          </button>
        </div>
      </div>

      <div className="rejilla-indicadores">
        <div className="tarjeta">
          <div className="indicador">
            <span className="indicador__etiqueta">Saldo total</span>
            <span className="indicador__valor">{formatearDinero(totalSaldo)}</span>
          </div>
        </div>
        <div className="tarjeta">
          <div className="indicador">
            <span className="indicador__etiqueta">Vencido</span>
            <span className="indicador__valor" style={{ color: 'var(--color-error)' }}>
              {formatearDinero(totalVencido)}
            </span>
          </div>
        </div>
        <div className="tarjeta">
          <div className="indicador">
            <span className="indicador__etiqueta">Unidades listadas</span>
            <span className="indicador__valor">{filas.length}</span>
          </div>
        </div>
      </div>

      {porConciliar.length > 0 && (
        <div className="tarjeta">
          <div className="fila">
            <div className="columna">
              <strong>
                {porConciliar.length} abono{porConciliar.length > 1 ? 's' : ''} sin conciliar
              </strong>
              <span className="subtitulo">
                Esta cartera no los descuenta todavia: hay que aplicarlos en Pagos.
              </span>
            </div>
            <Link to="/admin/pagos" className="boton">
              Ir a Pagos
            </Link>
          </div>
        </div>
      )}

      <div className="tarjeta" style={{ padding: 0 }}>
        <div className="contenedor-tabla">
          <table className="tabla">
            <thead>
              <tr>
                <th>Unidad</th>
                <th>Propietario</th>
                <th className="numerico">Saldo</th>
                <th className="numerico">Vencido</th>
                <th className="numerico">Mora</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filas.map((fila) => (
                <tr key={fila.unidad.id}>
                  <td>
                    <strong>{etiquetaUnidad(fila.unidad)}</strong>
                  </td>
                  <td className="suave">{fila.propietario}</td>
                  <td className="numerico">{formatearDinero(fila.saldo)}</td>
                  <td
                    className="numerico"
                    style={{ color: fila.vencido ? 'var(--color-error)' : undefined }}
                  >
                    {formatearDinero(fila.vencido)}
                  </td>
                  <td className="numerico suave">{fila.mora ? `${fila.mora} d` : '—'}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className="boton boton--pequeno"
                      onClick={() => setUnidadDetalle(fila.unidad.id)}
                    >
                      Estado de cuenta
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filas.length === 0 && <EstadoVacio titulo="Sin unidades en este filtro" />}
      </div>

      {/* CU-A-03 — estado de cuenta de una unidad */}
      {detalle && (
        <Modal
          titulo={`Estado de cuenta · ${etiquetaUnidad(detalle.unidad)}`}
          descripcion={detalle.propietario}
          onCerrar={() => setUnidadDetalle(null)}
        >
          <div className="rejilla-indicadores">
            <div className="tarjeta tarjeta--plana">
              <div className="indicador">
                <span className="indicador__etiqueta">Saldo</span>
                <span className="indicador__valor">{formatearDinero(detalle.saldo)}</span>
              </div>
            </div>
            <div className="tarjeta tarjeta--plana">
              <div className="indicador">
                <span className="indicador__etiqueta">Vencido</span>
                <span className="indicador__valor" style={{ color: 'var(--color-error)' }}>
                  {formatearDinero(detalle.vencido)}
                </span>
              </div>
            </div>
          </div>

          <div className="separador" />
          <span className="titulo-seccion">Cuotas</span>
          <div className="lista lista--compacta">
            {detalle.cuotas.map((cuota) => {
              const estado = estadoRealCuota(cuota)
              const abonado = abonadoDeCuota(cuota)
              return (
                <div key={cuota.id} className="tarjeta tarjeta--plana">
                  <div className="fila fila-inicio">
                    <div className="columna" style={{ flex: 1 }}>
                      <strong style={{ fontSize: 'var(--texto-sm)' }}>{cuota.concepto}</strong>
                      <span className="subtitulo">
                        {formatearPeriodo(cuota.periodo)} · vence{' '}
                        {formatearFecha(cuota.fechaVencimiento)}
                      </span>
                      {abonado > 0 && cuota.saldo > 0 && (
                        <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                          Abonado {formatearDinero(abonado)} de {formatearDinero(cuota.valor)}
                        </span>
                      )}
                    </div>
                    <div className="columna" style={{ alignItems: 'flex-end' }}>
                      <strong className="numerico">
                        {formatearDinero(cuotaPendiente(cuota) ? cuota.saldo : cuota.valor)}
                      </strong>
                      <ChipCuota estado={estado} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="separador" />
          <span className="titulo-seccion">Recibos de caja</span>
          {detalle.recibos.length === 0 ? (
            <EstadoVacio titulo="Esta unidad no tiene pagos registrados" />
          ) : (
            <div className="lista lista--compacta">
              {detalle.recibos.map((pago) => (
                <div key={pago.id} className="fila">
                  <div className="columna">
                    <strong className="numerico" style={{ fontSize: 'var(--texto-sm)' }}>
                      {pago.recibo}
                    </strong>
                    <span className="subtitulo">{formatearFechaHora(pago.fecha)}</span>
                  </div>
                  <div className="columna" style={{ alignItems: 'flex-end' }}>
                    <strong className="numerico">{formatearDinero(pago.valor)}</strong>
                    <ChipPago estado={pago.estado} />
                  </div>
                </div>
              ))}
            </div>
          )}

          <Link
            to="/admin/pagos"
            className="boton boton--primario boton--bloque"
            style={{ marginTop: 'var(--e4)' }}
          >
            Registrar un pago de esta unidad
          </Link>
        </Modal>
      )}

      {/* CU-A-05 */}
      {generando && (
        <Modal
          titulo="Generar cuotas del periodo"
          descripcion="Revisa la previsualización antes de confirmar."
          onCerrar={() => setGenerando(false)}
        >
          <div className="fila-campos">
            <div className="campo">
              <label htmlFor="periodo">Periodo</label>
              <input
                id="periodo"
                type="month"
                value={generacion.periodo}
                onChange={(evento) =>
                  setGeneracion({ ...generacion, periodo: evento.target.value })
                }
              />
            </div>
            <div className="campo">
              <label htmlFor="tipo-cuota">Tipo</label>
              <select
                id="tipo-cuota"
                value={generacion.tipo}
                onChange={(evento) =>
                  setGeneracion({
                    ...generacion,
                    tipo: evento.target.value as 'ordinaria' | 'extraordinaria',
                    concepto:
                      evento.target.value === 'ordinaria'
                        ? 'Cuota de administración'
                        : 'Cuota extraordinaria',
                  })
                }
              >
                <option value="ordinaria">Ordinaria</option>
                <option value="extraordinaria">Extraordinaria</option>
              </select>
            </div>
          </div>

          <div className="campo">
            <label htmlFor="concepto">Concepto</label>
            <input
              id="concepto"
              value={generacion.concepto}
              onChange={(evento) => setGeneracion({ ...generacion, concepto: evento.target.value })}
            />
          </div>

          <div className="campo">
            <label htmlFor="valor">
              {generacion.tipo === 'ordinaria'
                ? 'Valor por punto de coeficiente'
                : 'Valor total a prorratear'}
            </label>
            <input
              id="valor"
              type="number"
              min={0}
              value={generacion.valor}
              onChange={(evento) =>
                setGeneracion({ ...generacion, valor: Number(evento.target.value) })
              }
            />
            <span className="ayuda-campo">
              {generacion.tipo === 'ordinaria'
                ? 'El valor de cada unidad es su coeficiente multiplicado por este número.'
                : 'Se reparte entre las unidades según su coeficiente.'}
            </span>
          </div>

          {/* El respaldo solo aparece en la extraordinaria, y no es un detalle
              de completitud: la ordinaria es la del mes, la que el reglamento
              autoriza de una vez y para siempre. Una obra que nadie votó, en
              cambio, no se cobra (RN-45, RN-46). */}
          {generacion.tipo === 'extraordinaria' && (
            <>
              <div className="campo">
                <label htmlFor="acta">¿Qué acta la aprobó?</label>
                <input
                  id="acta"
                  value={generacion.referencia}
                  onChange={(evento) =>
                    setGeneracion({ ...generacion, referencia: evento.target.value })
                  }
                  placeholder="Asamblea extraordinaria del 18 de marzo de 2026"
                />
                <span className="ayuda-campo">
                  Siempre un acta, nunca el reglamento: el reglamento dice que pueden existir
                  extraordinarias, no que esta se cobre.
                </span>
              </div>

              <div className="campo">
                <label htmlFor="justificacion">¿Para qué se aprobó?</label>
                <textarea
                  id="justificacion"
                  value={generacion.justificacion}
                  onChange={(evento) =>
                    setGeneracion({ ...generacion, justificacion: evento.target.value })
                  }
                  placeholder="Impermeabilización de las cubiertas de las dos torres, aprobada por unanimidad. El recaudo se destina exclusivamente a esa obra."
                />
                <span className="ayuda-campo">
                  Es lo que el copropietario va a leer en su estado de cuenta cuando le aparezca
                  el cobro, y la destinación a la que se compromete el recaudo.
                </span>
              </div>
            </>
          )}

          <div className="separador" />
          <span className="titulo-seccion">Previsualizacion</span>
          <div className="contenedor-tabla" style={{ maxHeight: 220, overflowY: 'auto' }}>
            <table className="tabla">
              <tbody>
                {previsualizacion.map((linea) => (
                  <tr key={linea.unidadId}>
                    <td>{linea.etiqueta}</td>
                    <td className="numerico">{formatearDinero(linea.valor)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="fila" style={{ margin: 'var(--e3) 0' }}>
            <span className="subtitulo">Total a facturar</span>
            <strong className="numerico">
              {formatearDinero(previsualizacion.reduce((total, linea) => total + linea.valor, 0))}
            </strong>
          </div>

          {/* Deshabilitado y con el motivo a la vista: dejar pulsar para
              contestar «falta el acta» hace escribir cualquier cosa con tal de
              pasar. El repositorio lo vuelve a comprobar de todos modos. */}
          {!respaldoListo && (
            <p className="acceso__nota" style={{ marginBottom: 'var(--e3)' }}>
              Falta decir <strong>qué acta la aprobó</strong> y <strong>para qué</strong>. Una
              extraordinaria sin eso no se puede comprobar, y es lo que el copropietario va a
              pedir cuando le llegue el cobro.
            </p>
          )}

          <button
            className="boton boton--primario boton--bloque"
            disabled={cargando || !respaldoListo}
            onClick={confirmarGeneracion}
          >
            Generar {previsualizacion.length} cuotas
          </button>
        </Modal>
      )}
    </>
  )
}

/** RN-42 — La opción del edificio: cobra o no interés de mora. */
function InteresMora() {
  const { bd, ejecutar, cargando } = useDatos()
  const { sesion } = useSesion()
  if (!sesion) return null
  const copropiedad = sel.copropiedad(bd, sesion.copropiedadId)
  const cobra = cobraInteresMora(copropiedad)
  const cambio = copropiedad?.cambioInteresMora
  return (
    <div className="tarjeta">
      <strong>Interés de mora<InfoNorma clave="interes_mora" /></strong>
      <p className="subtitulo">
        La tasa la fija la ley: 1,5 veces el interés bancario corriente que certifica la
        Superintendencia Financiera (Ley 675, art. 30). Aquí se escoge si este edificio lo cobra.
      </p>
      <span className="segmentos" style={{ display: 'inline-flex' }}>
        {(
          [
            [true, 'Se cobra'],
            [false, 'No se cobra'],
          ] as const
        ).map(([valor, texto]) => (
          <button
            key={texto}
            type="button"
            className="segmento"
            disabled={cargando}
            aria-current={cobra === valor ? 'page' : undefined}
            onClick={() =>
              void ejecutar(
                (base) =>
                  configurarInteresMora(base, {
                    copropiedadId: sesion.copropiedadId,
                    personaId: sesion.personaId,
                    cobra: valor,
                  }),
                valor ? 'Este edificio cobra interés de mora.' : 'Este edificio no cobra interés de mora.',
              )
            }
          >
            {texto}
          </button>
        ))}
      </span>
      <p className="tenue" style={{ fontSize: 'var(--texto-xs)', marginTop: 'var(--e2)' }}>
        {cambio
          ? `Último cambio: ${nombreCompleto(sel.persona(bd, cambio.por))}, el ${formatearFechaHora(cambio.en)}.`
          : 'Sin cambios: rige lo que dice la ley (se cobra).'}{' '}
        El cálculo del interés en la cartera llega cuando se acuerde con la aplicación contable.
      </p>
    </div>
  )
}

/** RN-225 — Configurar la cuota ordinaria que Idiky genera sola cada mes. */
function CuotaAutomaticaTarjeta() {
  const { bd, ejecutar, cargando } = useDatos()
  const { sesion } = useSesion()
  const config = sesion ? sel.copropiedad(bd, sesion.copropiedadId)?.cuotaAutomatica : undefined
  const [editando, setEditando] = useState(false)
  const [concepto, setConcepto] = useState(config?.concepto ?? 'Cuota de administración')
  const [valor, setValor] = useState(String(config?.valorPorPunto ?? 45000))
  const [dia, setDia] = useState(String(config?.dia ?? 1))
  if (!sesion) return null

  const activa = !!config?.activa
  const tiene = (periodo: string) => sel.tieneOrdinariaDelPeriodo(bd, sesion.copropiedadId, periodo)
  const proxima = config ? proximaGeneracion(config, tiene) : undefined
  const ultimas = [...(config?.generadas ?? [])].reverse().slice(0, 3)

  async function guardar(nuevaActiva: boolean) {
    const hecho = await ejecutar(
      (base) =>
        configurarCuotaAutomatica(base, {
          copropiedadId: sesion!.copropiedadId,
          personaId: sesion!.personaId,
          activa: nuevaActiva,
          concepto,
          valorPorPunto: Number(valor),
          dia: Number(dia),
        }),
      nuevaActiva ? 'Cuota automática guardada.' : 'Cuota automática apagada: se vuelve a generar a mano.',
    )
    if (hecho) setEditando(false)
  }

  return (
    <div className="tarjeta">
      <div className="fila">
        <strong>Cuota mensual automática</strong>
        <span className={activa ? 'chip chip--exito' : 'chip'}>{activa ? 'Activa' : 'Apagada'}</span>
      </div>
      <p className="subtitulo">
        {activa && config
          ? `Cada mes, el día ${config.dia}, Idiky genera «${config.concepto}» para todas las unidades: ${formatearDinero(config.valorPorPunto)} por punto de coeficiente.${proxima ? ` Próxima: ${formatearFecha(proxima)}.` : ''}`
          : 'Hoy la cuota ordinaria se genera a mano cada mes. Actívala para que Idiky la genere sola. Las extraordinarias siguen siendo a mano: cada una necesita su acta.'}
      </p>

      {editando ? (
        <div className="columna" style={{ gap: 'var(--e2)' }}>
          <div className="campo">
            <label htmlFor="auto-concepto">Concepto</label>
            <input id="auto-concepto" value={concepto} onChange={(e) => setConcepto(e.target.value)} />
          </div>
          <div className="campo">
            <label htmlFor="auto-valor">Valor por punto de coeficiente</label>
            <input id="auto-valor" inputMode="numeric" value={valor} onChange={(e) => setValor(e.target.value)} />
          </div>
          <div className="campo">
            <label htmlFor="auto-dia">Día del mes en que se genera (1 a 28)</label>
            <input id="auto-dia" type="number" min={1} max={28} value={dia} onChange={(e) => setDia(e.target.value)} />
          </div>
          <div className="grupo-botones">
            <button className="boton boton--primario" disabled={cargando} onClick={() => void guardar(true)}>
              {activa ? 'Guardar cambios' : 'Activar'}
            </button>
            <button className="boton" disabled={cargando} onClick={() => setEditando(false)}>
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <div className="grupo-botones">
          <button className="boton" onClick={() => setEditando(true)}>
            {activa ? 'Cambiar' : 'Configurar'}
          </button>
          {activa && (
            <button className="boton" disabled={cargando} onClick={() => void guardar(false)}>
              Apagar
            </button>
          )}
        </div>
      )}

      {ultimas.length > 0 && (
        <p className="tenue" style={{ fontSize: 'var(--texto-xs)', marginTop: 'var(--e2)' }}>
          Generadas solas:{' '}
          {ultimas.map((g) => `${formatearPeriodo(g.periodo)} (${g.cuotas} cuotas)`).join(' · ')}
        </p>
      )}
    </div>
  )
}

/** RN-226 — Mensajes de pago: un recordatorio amable antes de vencer, y las gracias al pagar. */
function RecordatoriosPago() {
  const { bd, ejecutar, cargando } = useDatos()
  const { sesion } = useSesion()
  const config = sesion ? sel.copropiedad(bd, sesion.copropiedadId)?.recordatorioPago : undefined
  const [diasAntes, setDiasAntes] = useState(String(config?.diasAntes ?? DIAS_RECORDATORIO_PAGO))
  if (!sesion) return null
  const activo = !!config?.activo
  const deEsteEdificio = bd.mensajes.filter((m) => m.copropiedadId === sesion.copropiedadId)
  const recordatorios = deEsteEdificio.filter((m) => m.motivo === 'recordatorio_pago')
  const gracias = deEsteEdificio.filter((m) => m.motivo === 'agradecimiento_pago')

  function guardar(nuevoActivo: boolean) {
    void ejecutar(
      (base) =>
        configurarRecordatorioPago(base, {
          copropiedadId: sesion!.copropiedadId,
          personaId: sesion!.personaId,
          activo: nuevoActivo,
          diasAntes: Number(diasAntes),
        }),
      nuevoActivo ? 'Mensajes de pago activos.' : 'Mensajes de pago apagados.',
    )
  }

  return (
    <div className="tarjeta">
      <div className="fila">
        <strong>Recordatorios de pago</strong>
        <span className={activo ? 'chip chip--exito' : 'chip'}>{activo ? 'Activos' : 'Apagados'}</span>
      </div>
      <p className="subtitulo">
        Un solo mensaje amable a los propietarios, un par de días antes de que venza una cuota con
        saldo, y las <strong>gracias</strong> cuando pagan. No se mandan mensajes de cuota vencida.
      </p>
      <label className="fila" style={{ gap: 'var(--e1)', justifyContent: 'flex-start' }}>
        <input
          type="number"
          min={1}
          max={5}
          aria-label="Días antes del vencimiento"
          value={diasAntes}
          onChange={(e) => setDiasAntes(e.target.value)}
          style={{ width: '5rem' }}
        />
        <span className="subtitulo">días antes del vencimiento</span>
      </label>
      <div className="grupo-botones" style={{ marginTop: 'var(--e2)' }}>
        <button className="boton boton--primario" disabled={cargando} onClick={() => guardar(true)}>
          {activo ? 'Guardar cambios' : 'Activar'}
        </button>
        {activo && (
          <button className="boton" disabled={cargando} onClick={() => guardar(false)}>
            Apagar
          </button>
        )}
      </div>
      {(recordatorios.length > 0 || gracias.length > 0) && (
        <p className="tenue" style={{ fontSize: 'var(--texto-xs)', marginTop: 'var(--e2)' }}>
          Enviados: {recordatorios.length} recordatorios · {gracias.length} agradecimientos.
          {recordatorios[0] ? ` Así se ven: «${recordatorios[0].texto}»` : ''}
        </p>
      )}
    </div>
  )
}
