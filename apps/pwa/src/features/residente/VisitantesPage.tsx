/**
 * CU-R-10 — Autorizar un visitante y generar su codigo.
 * Doc: docs/casos-de-uso/residente.md#cu-r-10
 *
 * El codigo se muestra como QR real y escaneable (ADR-0005, actualizado el 2026-11-20).
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import * as sel from '../../datos/selectores'
import { crearRegistroPersona, crearVisitante, revocarVisitante } from '../../datos/repositorio'
import { FormularioRegistro } from '../../componentes/Registro'
import { PaseSinApp } from '../../componentes/PaseSinApp'
import { NOMBRES_DIAS, TEXTO_VISITANTES_DEL_ARRENDATARIO, estadoRealVisitante, hoyISO, propietarioCedeVisitantes, puedeInhabilitar, sumarDias, unidadArrendada } from '../../dominio/reglas'
import { formatearFecha } from '../../utilidades/formato'
import { Modal } from '../../componentes/Modal'
import { Icono } from '../../componentes/Icono'
import { BotonVolver } from '../../componentes/BotonVolver'
import { EstadoVacio } from '../../componentes/EstadoVacio'
import { ChipVisitante } from '../../componentes/Etiquetas'

export function VisitantesPage() {
  const { bd, ejecutar, cargando, mostrarAviso } = useDatos()
  const { sesion } = useSesion()
  const [creando, setCreando] = useState(false)
  const [verCodigo, setVerCodigo] = useState<string | null>(null)
  const [nombre, setNombre] = useState('')
  const [documento, setDocumento] = useState('')
  const [placa, setPlaca] = useState('')
  const [desde, setDesde] = useState(hoyISO())
  const [hasta, setHasta] = useState(sumarDias(hoyISO(), 1))
  // RN-489 — El familiar o acompañante invita visitas de un día desde aquí: «Personas de la unidad»
  // no es de su perfil (Mary, 2026-12-01).
  const [invitando, setInvitando] = useState(false)

  if (!sesion) return null

  const visitantes = sel.visitantesDeUnidad(bd, sesion.unidadActivaId)
  const miRol = sel.rolEnUnidad(bd, sesion.personaId, sesion.unidadActivaId)
  const esFamiliar = miRol === 'familiar'
  // RN-490 — Con arriendo vigente, el propietario no crea ni ve los visitantes.
  if (propietarioCedeVisitantes(miRol, unidadArrendada(bd.residencias, sesion.unidadActivaId))) {
    return (
      <>
        <div className="encabezado-pagina">
          <BotonVolver />
        </div>
        <EstadoVacio titulo="Los visitantes los maneja quien vive ahí" detalle={TEXTO_VISITANTES_DEL_ARRENDATARIO} />
      </>
    )
  }
  const visitanteEnDetalle = visitantes.find((visitante) => visitante.id === verCodigo)

  async function autorizar() {
    if (nombre.trim().length < 4) {
      mostrarAviso('Escribe el nombre completo del visitante.', 'error')
      return
    }
    if (hasta < desde) {
      mostrarAviso('La vigencia final no puede ser anterior a la inicial.', 'error')
      return
    }
    const creado = await ejecutar(
      (base) =>
        crearVisitante(base, {
          unidadId: sesion!.unidadActivaId!,
          personaId: sesion!.personaId,
          nombre: nombre.trim(),
          documento: documento.trim(),
          placa: placa.trim() || undefined,
          vigenciaDesde: desde,
          vigenciaHasta: hasta,
          recurrente: false,
        }),
      'Visitante autorizado.',
    )
    if (creado) {
      setCreando(false)
      setNombre('')
      setDocumento('')
      setPlaca('')
      setVerCodigo(creado.id)
    }
  }

  return (
    <>
      <div className="encabezado-pagina">
        <BotonVolver />
      </div>

      {/* Ya no se autoriza aqui de un toque: desde el 2026-09-07 un visitante
          tambien necesita sus dos fotos y la autorizacion de quien lo registro
          (RN-57, RN-59), y eso es el mismo tramite que el de cualquier persona.
          Tener dos formas de meter gente a la unidad era tener una con soportes y
          otra sin ellos. */}
      {esFamiliar ? (
        <button className="boton boton--primario boton--bloque" onClick={() => setInvitando(true)}>
          <Icono nombre="mas" tamano={16} />
          Autorizar visitante
        </button>
      ) : (
        <Link
          to="/app/unidad/personas?nuevo=visitante"
          className="boton boton--primario boton--bloque"
        >
          <Icono nombre="mas" tamano={16} />
          Autorizar visitante
        </Link>
      )}

      {invitando && (
        <FormularioRegistro
          categorias={['visitante']}
          categoriaInicial="visitante"
          soloDeUnDia
          alCerrar={() => setInvitando(false)}
          alCrear={async (datos) => {
            const creado = await ejecutar(
              (base) =>
                crearRegistroPersona(base, {
                  ...datos,
                  copropiedadId: sesion.copropiedadId,
                  unidadId: sesion.unidadActivaId!,
                  creadoPor: sesion.personaId,
                }),
              'Listo: ábrela en la lista y compártele su pase.',
            )
            if (creado) setInvitando(false)
          }}
        />
      )}

      {visitantes.length === 0 ? (
        <EstadoVacio
          titulo="Sin visitantes autorizados"
          detalle="Autoriza a tus visitas para que portería las deje entrar sin llamarte."
        />
      ) : (
        <div className="lista lista--compacta">
          {visitantes.map((visitante) => {
            const estado = estadoRealVisitante(visitante)
            return (
              <div key={visitante.id} className="tarjeta tarjeta--plana">
                <div className="fila fila-inicio">
                  <div className="columna" style={{ flex: 1 }}>
                    <strong>{visitante.nombre}</strong>
                    <span className="subtitulo">
                      Documento {visitante.documento || 'no registrado'}
                      {visitante.placa && ` · placa ${visitante.placa}`}
                    </span>
                    <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                      {visitante.vigenciaDesde === visitante.vigenciaHasta
                        ? formatearFecha(visitante.vigenciaDesde)
                        : `${formatearFecha(visitante.vigenciaDesde)} a ${formatearFecha(visitante.vigenciaHasta)}`}
                      {visitante.horaDesde ? ` · de ${visitante.horaDesde} a ${visitante.horaHasta}` : ''}
                      {visitante.dias?.length ? ` · ${visitante.dias.map((d) => NOMBRES_DIAS[d]).join(', ')}` : ''}
                    </span>
                  </div>
                  <div className="columna" style={{ alignItems: 'flex-end', gap: 'var(--e2)' }}>
                    <ChipVisitante estado={estado} />
                    {estado === 'activo' && (
                      <button
                        className="boton boton--pequeno"
                        onClick={() => setVerCodigo(visitante.id)}
                      >
                        Ver
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {creando && (
        <Modal
          titulo="Autorizar visitante"
          descripcion="Portería validara el código que generes."
          onCerrar={() => setCreando(false)}
        >
          <div className="campo">
            <label htmlFor="nombre-visitante">Nombre completo</label>
            <input
              id="nombre-visitante"
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              placeholder="Ej: Juan Sebastian Restrepo"
            />
          </div>
          <div className="fila-campos">
            <div className="campo">
              <label htmlFor="documento-visitante">Documento</label>
              <input
                id="documento-visitante"
                value={documento}
                onChange={(evento) => setDocumento(evento.target.value)}
                inputMode="numeric"
              />
            </div>
            <div className="campo">
              <label htmlFor="placa-visitante">Placa (opcional)</label>
              <input
                id="placa-visitante"
                value={placa}
                onChange={(evento) => setPlaca(evento.target.value.toUpperCase())}
                placeholder="ABC123"
              />
            </div>
          </div>
          <div className="fila-campos">
            <div className="campo">
              <label htmlFor="desde-visitante">Vigente desde</label>
              <input
                id="desde-visitante"
                type="date"
                value={desde}
                min={hoyISO()}
                onChange={(evento) => setDesde(evento.target.value)}
              />
            </div>
            <div className="campo">
              <label htmlFor="hasta-visitante">Hasta</label>
              <input
                id="hasta-visitante"
                type="date"
                value={hasta}
                min={desde}
                onChange={(evento) => setHasta(evento.target.value)}
              />
            </div>
          </div>
          <button className="boton boton--primario boton--bloque" disabled={cargando} onClick={autorizar}>
            Autorizar
          </button>
        </Modal>
      )}

      {visitanteEnDetalle && (
        <Modal
          titulo={visitanteEnDetalle.nombre}
          descripcion={sel.visitanteTieneApp(bd, visitanteEnDetalle) ? 'Entra con su propia app de IDIKY.' : 'Entra con el pase que le compartas.'}
          onCerrar={() => setVerCodigo(null)}
        >
          <div style={{ textAlign: 'center' }}>
            {sel.visitanteTieneApp(bd, visitanteEnDetalle) ? (
              /* RN-367, RN-371 — Con su cuenta: le llega la invitación al celular, entra a su ALICE y muestra
                 su pase, un QR que cambia cada dos minutos. */
              <p className="subtitulo">
                Le llegó la invitación a su celular. Entra a su app de IDIKY y muestra en portería su pase: un QR
                que cambia cada dos minutos.
              </p>
            ) : (
              /* RN-491 — La visita ocasional: un QR para compartir, sin bajar la app. */
              ['activo', 'programado'].includes(estadoRealVisitante(visitanteEnDetalle)) && <PaseSinApp visitante={visitanteEnDetalle} />
            )}
            <p className="subtitulo" style={{ marginTop: 'var(--e2)' }}>
              Válido hasta el {formatearFecha(visitanteEnDetalle.vigenciaHasta)}
              {visitanteEnDetalle.horaDesde ? `, de ${visitanteEnDetalle.horaDesde} a ${visitanteEnDetalle.horaHasta}` : ''}
            </p>
            {estadoRealVisitante(visitanteEnDetalle) === 'activo' &&
              puedeInhabilitar({
                ...sel.responsablesDeVisita(bd, visitanteEnDetalle),
                personaId: sesion.personaId,
                rol: sesion.rol,
              }) && (
              <button
                className="boton boton--peligro boton--bloque"
                style={{ marginTop: 'var(--e4)' }}
                disabled={cargando}
                onClick={async () => {
                  await ejecutar(
                    (base) => revocarVisitante(base, { visitanteId: visitanteEnDetalle.id, personaId: sesion.personaId }),
                    'Autorización revocada.',
                  )
                  setVerCodigo(null)
                }}
              >
                Revocar autorización
              </button>
            )}
          </div>
        </Modal>
      )}
    </>
  )
}
