/**
 * RN-486 — La pantalla para proyectar la asamblea en el salón (CU-A-18; Mary, 2026-12-01).
 * Doc: docs/casos-de-uso/administrador.md#cu-a-18
 *
 * Lo que se ve en el video beam mientras la administración lleva la asamblea desde la consola, en otra
 * ventana: **el quórum en vivo**, **el punto que se está votando** y, al cerrar cada votación, **el
 * resultado**. Se actualiza sola: cada llegada o voto que registra la consola aparece aquí (RN-486).
 *
 * - Mientras se vota, solo cuántos han votado; **nunca cómo va cada opción** (CU-A-18, paso 4).
 * - Nada personal: ni deudas, ni quién votó qué. Lo que se proyecta lo ve todo el salón.
 * - Letra grande y alto contraste: se lee desde el fondo del salón.
 */

import { Link, useParams } from 'react-router-dom'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import * as sel from '../../datos/selectores'
import { veModulo } from '../../dominio/permisos'
import {
  CARGOS_ELECCION,
  baseDeVoto,
  contarVotacion,
  definicionMayoria,
  faltaParaQuorum,
  mayoriaDelPunto,
  puntoEnPantalla,
  quorumDeLaSesion,
  resultadoVotacion,
  resumenAsistencia,
  sumaCoeficientes,
  unidadesNecesarias,
  votacionVigente,
} from '../../dominio/reglas'
import { formatearFechaHora } from '../../utilidades/formato'

function porcentaje(valor: number): string {
  return `${valor.toLocaleString('es-CO', { maximumFractionDigits: 2 })} %`
}

export function ProyectarAsamblea() {
  const { asambleaId } = useParams()
  const { bd } = useDatos()
  const { sesion } = useSesion()
  if (!sesion) return null
  const asamblea = sel.asambleasDe(bd, sesion.copropiedadId).find((a) => a.id === asambleaId)
  if (!veModulo(sel.usuarioDeSesion(bd, sesion), 'asambleas') || !asamblea) {
    return (
      <div className="proyeccion proyeccion--vacia">
        <p>Esta asamblea no se puede proyectar desde tu perfil.</p>
        <Link to="/admin/asambleas" className="boton">Volver a Asambleas</Link>
      </div>
    )
  }

  const copropiedad = sel.copropiedad(bd, asamblea.copropiedadId)
  const unidades = sel.unidadesDe(bd, asamblea.copropiedadId)
  const resumen = resumenAsistencia(bd.asistencias, asamblea.id)
  const quorumMinimo = copropiedad?.quorumMinimo ?? 50
  const hayQuorum = quorumDeLaSesion(asamblea, resumen, quorumMinimo)
  const falta = faltaParaQuorum(asamblea, resumen, quorumMinimo)
  // La barra va de 0 a 100 % del coeficiente, con una marca donde empieza el quórum.
  const avance = Math.min(100, resumen.coeficiente)

  const votacion = puntoEnPantalla(bd.votaciones, asamblea.id)
  const punto = votacion ? asamblea.ordenDelDia.find((p) => p.id === votacion.puntoId) : undefined

  return (
    <div className="proyeccion" data-testid="proyeccion">
      <header className="proyeccion__encabezado">
        <div>
          <span className="proyeccion__edificio">{copropiedad?.nombre}</span>
          <h1>{asamblea.titulo}</h1>
          <span className="proyeccion__tenue">{formatearFechaHora(asamblea.fechaHora)}</span>
        </div>
        <Link to="/admin/asambleas" className="proyeccion__salir">Salir de la proyección</Link>
      </header>

      <div className="proyeccion__cuerpo">
        {/* El quórum en vivo (RN-28, RN-215). */}
        <section className="proyeccion__bloque" aria-label="Quórum">
          <span className="proyeccion__etiqueta">Quórum</span>
          <span className="proyeccion__cifra">{porcentaje(resumen.coeficiente)}</span>
          <span className="proyeccion__tenue">
            del coeficiente · {resumen.unidades} de {unidades.length} unidades presentes o representadas
          </span>
          <div className="proyeccion__barra proyeccion__barra--quorum" role="progressbar" aria-label="Coeficiente presente" aria-valuenow={Math.round(avance)} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${avance}%` }} />
            {asamblea.numeroConvocatoria !== 2 && <i className="proyeccion__marca" style={{ left: `${quorumMinimo}%` }} title={`Quórum: más del ${quorumMinimo} %`} />}
          </div>
          <span className={hayQuorum ? 'proyeccion__veredicto proyeccion__veredicto--si' : 'proyeccion__veredicto'}>
            {hayQuorum
              ? asamblea.numeroConvocatoria === 2
                ? 'Hay quórum (segunda convocatoria)'
                : 'Hay quórum'
              : falta > 0
                ? `Falta ${porcentaje(falta)} para el quórum (más del ${quorumMinimo} %)`
                : 'Todavía no hay quórum'}
          </span>
          <span className="proyeccion__tenue">
            {resumen.presenciales} en el salón · {resumen.virtuales} conectadas
          </span>
        </section>

        {/* El punto que se vota, o el último resultado. */}
        <section className="proyeccion__bloque proyeccion__bloque--ancho" aria-label="Votación">
          {!votacion || !punto ? (
            <>
              <span className="proyeccion__etiqueta">Votación</span>
              <p className="proyeccion__pregunta">Todavía no se ha votado ningún punto.</p>
            </>
          ) : (
            <Votacion asambleaId={asamblea.id} votacionId={votacion.id} hayQuorum={hayQuorum} />
          )}
        </section>

        {/* El orden del día: dónde va la asamblea. */}
        <section className="proyeccion__bloque proyeccion__bloque--ancho" aria-label="Orden del día">
          <span className="proyeccion__etiqueta">Orden del día</span>
          <ol className="proyeccion__orden">
            {asamblea.ordenDelDia.map((p) => {
              const v = votacionVigente(bd.votaciones, p.id)
              const estado = v?.estado === 'abierta' ? 'En votación' : v?.estado === 'cerrada' ? 'Votado' : p.seVota ? '' : 'Informativo'
              return (
                <li key={p.id} className={v?.estado === 'abierta' ? 'proyeccion__orden-actual' : undefined}>
                  <span>{p.titulo}</span>
                  {estado && <span className="proyeccion__tenue"> · {estado}</span>}
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    </div>
  )
}

function Votacion({ asambleaId, votacionId, hayQuorum }: { asambleaId: string; votacionId: string; hayQuorum: boolean }) {
  const { bd } = useDatos()
  const votacion = bd.votaciones.find((v) => v.id === votacionId)!
  const asamblea = bd.asambleas.find((a) => a.id === asambleaId)!
  const punto = asamblea.ordenDelDia.find((p) => p.id === votacion.puntoId)!
  const copropiedad = sel.copropiedad(bd, asamblea.copropiedadId)
  const unidades = sel.unidadesDe(bd, asamblea.copropiedadId)
  const resumen = resumenAsistencia(bd.asistencias, asamblea.id)
  const conteo = contarVotacion(votacion, sel.votosDe(bd, votacion.id))
  const mayoria = mayoriaDelPunto(punto)
  const porUnidad = baseDeVoto(copropiedad, votacion) === 'unidad'
  const resultado = resultadoVotacion({
    conteo,
    mayoria,
    coeficienteRepresentado: resumen.coeficiente,
    coeficienteEdificio: sumaCoeficientes(unidades),
    baseDeVoto: porUnidad ? 'unidad' : 'coeficiente',
    unidadesRepresentadas: resumen.unidades,
    unidadesEdificio: unidades.length,
  })
  const abierta = votacion.estado === 'abierta'
  const elegidos = punto.eleccion ? (bd.cargosElegidos ?? []).filter((c) => c.votacionId === votacion.id) : []
  const total = Math.max(1, porUnidad ? conteo.unidadesVotantes : conteo.coeficienteVotante)

  return (
    <>
      <span className="proyeccion__etiqueta">{abierta ? 'Se está votando' : 'Resultado'}</span>
      <p className="proyeccion__pregunta">{votacion.pregunta}</p>
      <span className="proyeccion__tenue">
        {punto.titulo} · mayoría {definicionMayoria(mayoria).corto} · {porUnidad ? 'una unidad, un voto' : 'por coeficiente'}
      </span>

      {abierta ? (
        <>
          <span className="proyeccion__cifra">
            {conteo.unidadesVotantes} <span className="proyeccion__cifra-de">de {resumen.unidades}</span>
          </span>
          <span className="proyeccion__tenue">unidades presentes ya votaron. El resultado se muestra al cerrar.</span>
          <div className="proyeccion__barra">
            <span style={{ width: `${Math.min(100, (conteo.unidadesVotantes / Math.max(1, resumen.unidades)) * 100)}%` }} />
          </div>
        </>
      ) : (
        <>
          <ul className="proyeccion__opciones">
            {conteo.porOpcion.map((o) => {
              const valor = porUnidad ? o.unidades : o.coeficiente
              return (
                <li key={o.opcionId}>
                  <div className="proyeccion__opcion">
                    <span>{o.texto}</span>
                    <strong>{porUnidad ? `${o.unidades} ${o.unidades === 1 ? 'voto' : 'votos'}` : porcentaje(o.coeficiente)}</strong>
                  </div>
                  <div className="proyeccion__barra proyeccion__barra--opcion">
                    <span style={{ width: `${(valor / total) * 100}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
          <span className={hayQuorum && resultado.aprobada ? 'proyeccion__veredicto proyeccion__veredicto--si' : 'proyeccion__veredicto'}>
            {!hayQuorum
              ? 'Sin efectos: la asamblea no tiene quórum'
              : punto.eleccion
                ? `${CARGOS_ELECCION[punto.eleccion].nombre}: ${elegidos.length === 0 ? 'nadie quedó elegido' : elegidos.map((c) => c.nombre).join(', ')}`
                : resultado.aprobada
                  ? `Aprobado: ${resultado.aprobada.texto}`
                  : 'No alcanzó la mayoría exigida'}
          </span>
          <span className="proyeccion__tenue">
            Se necesitaba{' '}
            {porUnidad
              ? `al menos ${unidadesNecesarias(resultado.umbral, mayoria)} ${resultado.baseTexto}`
              : `${mayoria === 'simple' ? 'más de ' : ''}${porcentaje(resultado.umbral)} ${resultado.baseTexto}`}
            .
          </span>
        </>
      )}
    </>
  )
}
