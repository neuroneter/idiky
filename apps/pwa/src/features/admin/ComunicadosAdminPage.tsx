/**
 * CU-A-08 — Publicar un comunicado.
 * Doc: docs/casos-de-uso/administrador.md#cu-a-08
 */

import { InfoNorma } from '../../componentes/InfoNorma'
import { useState } from 'react'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import * as sel from '../../datos/selectores'
import { publicarComunicado } from '../../datos/repositorio'
import { pisoDeUnidad, pisosDeUnidad, textoDestino } from '../../dominio/reglas'
import { formatearFecha } from '../../utilidades/formato'
import type { CategoriaComunicado } from '../../dominio/tipos'
import { Modal } from '../../componentes/Modal'
import { Icono } from '../../componentes/Icono'
import { EstadoVacio } from '../../componentes/EstadoVacio'
import { ChipComunicado } from '../../componentes/Etiquetas'

export function ComunicadosAdminPage() {
  const { bd, ejecutar, cargando, mostrarAviso } = useDatos()
  const { sesion } = useSesion()
  const [creando, setCreando] = useState(false)
  const [titulo, setTitulo] = useState('')
  const [cuerpo, setCuerpo] = useState('')
  const [categoria, setCategoria] = useState<CategoriaComunicado>('general')
  const [fijado, setFijado] = useState(false)
  const [vigenteHasta, setVigenteHasta] = useState('')
  // RN-493 — Para quién: todo el edificio, una torre o un piso (con o sin sus dúplex).
  const [alcance, setAlcance] = useState<'edificio' | 'torre' | 'piso'>('edificio')
  const [torre, setTorre] = useState('')
  const [piso, setPiso] = useState('')
  const [incluirDuplex, setIncluirDuplex] = useState(true)

  if (!sesion) return null

  const comunicados = sel.comunicadosVigentes(bd, sesion.copropiedadId)
  const lasUnidades = sel.unidadesDe(bd, sesion.copropiedadId)
  const unidades = lasUnidades.length
  const torres = [...new Set(lasUnidades.map((u) => u.torre))]
  const torreEscogida = torre || torres[0] || ''
  const pisosDeLaTorre = [...new Set(lasUnidades.filter((u) => u.torre === torreEscogida).flatMap(pisosDeUnidad))].sort((a, b) => a - b)
  const pisoEscogido = Number(piso) || pisosDeLaTorre[0] || 1
  // Los dúplex que ocupan ese piso sin tener la entrada en él: a ellos se refiere la casilla.
  const duplexDelPiso = lasUnidades.filter((u) => u.torre === torreEscogida && pisoDeUnidad(u) !== pisoEscogido && (u.otrosPisos ?? []).includes(pisoEscogido))

  async function publicar() {
    if (titulo.trim().length < 5 || cuerpo.trim().length < 15) {
      mostrarAviso('El comunicado necesita un título y un cuerpo con contenido.', 'error')
      return
    }
    const creado = await ejecutar(
      (base) =>
        publicarComunicado(base, {
          copropiedadId: sesion!.copropiedadId,
          titulo: titulo.trim(),
          cuerpo: cuerpo.trim(),
          categoria,
          fijado,
          vigenteHasta: vigenteHasta || undefined,
          autor: 'Administración',
          destino:
            alcance === 'torre'
              ? { alcance: 'torre', torre: torreEscogida }
              : alcance === 'piso'
                ? { alcance: 'piso', torre: torreEscogida, piso: pisoEscogido, incluirDuplex }
                : undefined,
        }),
      'Comunicado publicado.',
    )
    if (creado) {
      setCreando(false)
      setTitulo('')
      setCuerpo('')
      setFijado(false)
      setVigenteHasta('')
      setCategoria('general')
      setAlcance('edificio')
      setIncluirDuplex(true)
    }
  }

  return (
    <>
      <div className="fila">
        <span className="subtitulo">
          Los comunicados se ven de inmediato en la cartelera de las {unidades} unidades.
          <InfoNorma clave="datos_personales" />
        </span>
        <button className="boton boton--primario" onClick={() => setCreando(true)}>
          <Icono nombre="mas" tamano={15} />
          Nuevo comunicado
        </button>
      </div>

      {comunicados.length === 0 ? (
        <EstadoVacio titulo="Sin comunicados vigentes" detalle="Publica el primero." />
      ) : (
        <div className="lista">
          {comunicados.map((comunicado) => (
            <div key={comunicado.id} className="tarjeta">
              <div className="fila" style={{ marginBottom: 'var(--e2)' }}>
                <div className="grupo-botones">
                  <ChipComunicado categoria={comunicado.categoria} />
                  {comunicado.fijado && <span className="chip">Fijado</span>}
                  {comunicado.destino && <span className="chip chip--info">Para: {textoDestino(comunicado.destino)}</span>}
                </div>
                <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                  {formatearFecha(comunicado.fechaPublicacion)} · {comunicado.leidoPor.length}{' '}
                  lecturas
                </span>
              </div>
              <strong>{comunicado.titulo}</strong>
              <p className="subtitulo" style={{ marginTop: 'var(--e1)' }}>
                {comunicado.cuerpo}
              </p>
            </div>
          ))}
        </div>
      )}

      {creando && (
        <Modal
          titulo="Nuevo comunicado"
          descripcion="Se publica de inmediato en la app de todos los residentes."
          onCerrar={() => setCreando(false)}
        >
          <div className="campo">
            <label htmlFor="titulo-comunicado">Título</label>
            <input
              id="titulo-comunicado"
              value={titulo}
              onChange={(evento) => setTitulo(evento.target.value)}
              placeholder="Ej: corte programado de agua"
            />
          </div>
          <div className="campo">
            <label htmlFor="cuerpo-comunicado">Contenido</label>
            <textarea
              id="cuerpo-comunicado"
              value={cuerpo}
              onChange={(evento) => setCuerpo(evento.target.value)}
              placeholder="Detalle del comunicado…"
            />
          </div>
          {/* RN-493 — Para quién (Mary, 2026-12-02). */}
          <div className="fila-campos">
            <div className="campo">
              <label htmlFor="alcance-comunicado">Para quién</label>
              <select id="alcance-comunicado" value={alcance} onChange={(e) => setAlcance(e.target.value as typeof alcance)}>
                <option value="edificio">Todo el edificio</option>
                <option value="torre">Una torre</option>
                <option value="piso">Un piso</option>
              </select>
            </div>
            {alcance !== 'edificio' && (
              <div className="campo">
                <label htmlFor="torre-comunicado">Torre</label>
                <select id="torre-comunicado" value={torreEscogida} onChange={(e) => { setTorre(e.target.value); setPiso('') }}>
                  {torres.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
          {alcance === 'piso' && (
            <div className="pila" style={{ marginBottom: 'var(--e3)' }}>
              <div className="campo" style={{ marginBottom: 0 }}>
                <label htmlFor="piso-comunicado">Piso</label>
                <select id="piso-comunicado" value={pisoEscogido} onChange={(e) => setPiso(e.target.value)}>
                  {pisosDeLaTorre.map((p) => (
                    <option key={p} value={p}>Piso {p}</option>
                  ))}
                </select>
              </div>
              <label className="fila" style={{ justifyContent: 'flex-start', gap: 'var(--e2)' }}>
                <input type="checkbox" checked={incluirDuplex} style={{ width: 'auto' }} onChange={(e) => setIncluirDuplex(e.target.checked)} />
                <span className="subtitulo">Incluir los dúplex que también ocupan este piso</span>
              </label>
              <span className="ayuda-campo">
                {duplexDelPiso.length > 0
                  ? `En este piso también vive ${duplexDelPiso.map((u) => `el ${u.numero}`).join(', ')} (dúplex). Desmárcala si el aviso es solo para los que entran por este piso, como una puerta o un pasillo.`
                  : 'Ningún dúplex ocupa este piso.'}
              </span>
            </div>
          )}
          <div className="fila-campos">
            <div className="campo">
              <label htmlFor="categoria-comunicado">Categoría</label>
              <select
                id="categoria-comunicado"
                value={categoria}
                onChange={(evento) => setCategoria(evento.target.value as CategoriaComunicado)}
              >
                <option value="general">General</option>
                <option value="urgente">Urgente</option>
                <option value="mantenimiento">Mantenimiento</option>
                <option value="asamblea">Asamblea</option>
                <option value="proyecto">Proyecto</option>
              </select>
            </div>
            <div className="campo">
              <label htmlFor="vigencia-comunicado">Vigente hasta (opcional)</label>
              <input
                id="vigencia-comunicado"
                type="date"
                value={vigenteHasta}
                onChange={(evento) => setVigenteHasta(evento.target.value)}
              />
            </div>
          </div>
          <label className="fila" style={{ justifyContent: 'flex-start', gap: 'var(--e2)', marginBottom: 'var(--e4)' }}>
            <input
              type="checkbox"
              checked={fijado}
              style={{ width: 'auto' }}
              onChange={(evento) => setFijado(evento.target.checked)}
            />
            <span className="subtitulo">Fijar al inicio de la cartelera</span>
          </label>
          <button className="boton boton--primario boton--bloque" disabled={cargando} onClick={publicar}>
            Publicar comunicado
          </button>
        </Modal>
      )}
    </>
  )
}
