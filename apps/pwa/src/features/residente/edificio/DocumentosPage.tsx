/**
 * CU-R-38 — Consultar los documentos del edificio (RN-453).
 * Doc: docs/casos-de-uso/residente.md#cu-r-38
 *
 * RN-494 — **Las multas del edificio, junto al manual de convivencia** (Mary, 2026-12-02, decisión 29): la lista
 * que la administración trasladó del reglamento (CU-A-22), para que todos sepan qué se multa y cuánto vale. Las
 * multas impuestas a una unidad no van aquí: las ve solo su propietario.
 */

import { Fragment } from 'react'
import { useDatos } from '../../../estado/DatosContext'
import { useSesion } from '../../../estado/SesionContext'
import * as sel from '../../../datos/selectores'
import { TEXTO_CATEGORIA_DOCUMENTO, textoRespaldo } from '../../../dominio/reglas'
import type { CategoriaDocumentoEdificio, ConceptoSancion } from '../../../dominio/tipos'
import { formatearDinero, formatearFecha } from '../../../utilidades/formato'
import { descargarArchivo } from '../../../utilidades/descarga'
import { BotonVolver } from '../../../componentes/BotonVolver'
import { EstadoVacio } from '../../../componentes/EstadoVacio'

export function DocumentosPage() {
  const { bd, mostrarAviso } = useDatos()
  const { sesion } = useSesion()
  if (!sesion) return null
  const documentos = sel.documentosEdificioDe(bd, sesion.copropiedadId)
  const categorias = (Object.keys(TEXTO_CATEGORIA_DOCUMENTO) as CategoriaDocumentoEdificio[]).filter((c) =>
    documentos.some((d) => d.categoria === c),
  )
  const multas = sel.conceptosSancionDe(bd, sesion.copropiedadId).filter((c) => c.activo)
  // Las multas van justo después del manual de convivencia; si no hay manual, al final.
  const multasTrasManual = categorias.includes('manual')

  return (
    <div className="pila">
      <div className="encabezado-pagina">
        <BotonVolver a="/app/edificio" texto="Tu edificio" />
        <h1 className="titulo">Documentos</h1>
      </div>
      {documentos.length === 0 && multas.length === 0 && (
        <EstadoVacio titulo="Todavía no hay documentos" detalle="La administración los publicará aquí." />
      )}
      {categorias.map((categoria) => (
        <Fragment key={categoria}>
        <div className="pila">

          <span className="titulo-seccion">{TEXTO_CATEGORIA_DOCUMENTO[categoria]}</span>
          {documentos
            .filter((d) => d.categoria === categoria)
            .map((d) => (
              <div key={d.id} className="tarjeta tarjeta--plana columna" style={{ gap: 'var(--e1)' }}>
                <strong>{d.titulo}</strong>
                {d.descripcion && <span className="subtitulo">{d.descripcion}</span>}
                <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                  Fecha del documento: {formatearFecha(d.fecha)}
                </span>
                {d.archivo ? (
                  <button
                    className="boton boton--pequeno"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={async () => {
                      const r = await descargarArchivo(d.archivo!.nombre, d.archivo!.datos)
                      if (r === 'no_disponible') mostrarAviso('Este archivo no se puede descargar desde aquí. Pídelo a la administración.', 'error')
                    }}
                  >
                    Descargar
                  </button>
                ) : (
                  <span className="subtitulo">Pídelo a la administración.</span>
                )}
              </div>
            ))}
        </div>
        {categoria === 'manual' && <MultasDelEdificio multas={multas} />}
        </Fragment>
      ))}
      {!multasTrasManual && <MultasDelEdificio multas={multas} />}
    </div>
  )
}

/** RN-494 — La lista de multas del edificio: qué conducta, cuánto vale y de dónde sale. */
function MultasDelEdificio({ multas }: { multas: ConceptoSancion[] }) {
  if (multas.length === 0) return null
  return (
    <div className="pila">
      <span className="titulo-seccion">Multas del edificio</span>
      <span className="subtitulo">
        Lo que dice el reglamento o el manual de convivencia. Antes de imponer una multa, la administración te
        notifica y puedes dar tus descargos.
      </span>
      {multas.map((m) => (
        <div key={m.id} className="tarjeta tarjeta--plana columna" style={{ gap: 'var(--e1)' }}>
          <div className="fila">
            <strong>{m.nombre}</strong>
            <strong>{formatearDinero(m.valor)}</strong>
          </div>
          <span className="subtitulo">{m.descripcion}</span>
          {m.reincidencia && <span className="subtitulo">Si se repite: {formatearDinero(m.reincidencia.valor)}</span>}
          <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
            Lo autoriza: {textoRespaldo(m)}
          </span>
        </div>
      ))}
    </div>
  )
}
