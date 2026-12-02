/**
 * Cascaron de la app movil del residente.
 * CU-R-01 (unidad activa) · CU-R-02 … CU-R-11 y CU-R-24 se renderizan dentro del <Outlet>.
 */

import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useDatos } from '../estado/DatosContext'
import { useSesion } from '../estado/SesionContext'
import * as sel from '../datos/selectores'
import { nombreCompleto } from '../datos/selectores'
import { etiquetaUnidad } from '../dominio/reglas'
import { iniciales } from '../utilidades/formato'
import { Icono, type NombreIcono } from './Icono'
import { Logotipo } from './Logotipo'
import { SiluetaTorres } from './SiluetaTorres'
import { Modal } from './Modal'
import { OpcionesTamanoTexto } from './ControlTamanoTexto'
import { AvisoGlobal } from './Aviso'
import { biometria } from '../servicios/plataforma'
import { NOMBRE_USUARIO, moduloDeRutaApp, veModulo, veMultasImpuestas, veSolicitudes } from '../dominio/permisos'

/**
 * Cinco pestanas, que es el maximo que caben sin que el texto se parta.
 *
 * Reservas y PQRS se unificaron en "Solicitudes" el 2026-08-27 para hacerle sitio
 * a Asambleas (Mary). Es mejor reparto que el anterior: reservar el salon y
 * radicar una queja son la misma accion —pedirle algo a la administracion— y no
 * merecian dos pestanas, mientras que la asamblea, que es donde el copropietario
 * decide, no tenia ninguna.
 */
const PESTANAS: Array<{ ruta: string; texto: string; icono: NombreIcono; exacta?: boolean }> = [
  { ruta: '/app', texto: 'Inicio', icono: 'inicio', exacta: true },
  { ruta: '/app/cuenta', texto: 'Cuenta', icono: 'cuenta' },
  { ruta: '/app/solicitudes', texto: 'Solicitudes', icono: 'solicitudes' },
  { ruta: '/app/asambleas', texto: 'Asambleas', icono: 'asambleas' },
  { ruta: '/app/comunicados', texto: 'Cartelera', icono: 'comunicados' },
]

/**
 * Titulo de cada pantalla. `/app` no esta aqui a proposito: en el inicio la barra
 * muestra el logotipo en vez del titulo, porque decir "Inicio" cuando ya estas en
 * el inicio no informa nada, y esa es la unica cara de la app del residente donde
 * la marca alcanza a verse.
 */
const TITULOS: Record<string, string> = {
  '/app/cuenta': 'Estado de cuenta',
  '/app/cuenta/pagar': 'Pagar',
  '/app/solicitudes/reservas': 'Zonas comunes',
  '/app/solicitudes/pqrs': 'Peticiones y quejas',
  '/app/solicitudes/paz-y-salvo': 'Paz y salvo',
  '/app/asambleas': 'Asambleas',
  '/app/comunicados': 'Cartelera',
  '/app/visitantes': 'Visitantes',
  '/app/correspondencia': 'Correspondencia',
  '/app/procesos': 'Procesos sancionatorios',
  '/app/unidad': 'Mi unidad',
  '/app/unidad/vehiculos-mascotas': 'Vehículos y mascotas',
  '/app/unidad/permisos': 'Trasteos y obras',
  '/app/avisos': 'Mis avisos',
  '/app/propiedades': 'Mis propiedades',
  '/app/directorio': 'Teléfonos útiles',
  '/app/edificio': 'Tu edificio',
  '/app/edificio/cuentas': 'Cuentas claras',
  '/app/edificio/documentos': 'Documentos',
  '/app/edificio/encuestas': 'Encuestas',
  '/app/edificio/calendario': 'Calendario',
  '/app/edificio/clasificados': 'Clasificados',
  '/app/edificio/objetos': 'Objetos perdidos',
}

/**
 * El titulo de la barra para una ruta.
 *
 * El detalle de una asamblea lleva id en la ruta, asi que no puede salir de una
 * tabla fija. Antes de esto la barra decia "Idiky" en cualquier pantalla que no
 * estuviera en la lista, que es como no decir nada.
 */
function tituloDe(pathname: string): string {
  if (TITULOS[pathname]) return TITULOS[pathname]
  if (pathname.startsWith('/app/asambleas/')) return 'Asamblea'
  if (pathname.startsWith('/app/solicitudes')) return 'Solicitudes'
  return 'Idiky'
}

export function LayoutResidente() {
  const { bd } = useDatos()
  const { sesion, cerrar, cambiarUnidadActiva } = useSesion()
  const { pathname } = useLocation()
  const navegarA = useNavigate()
  const [eligiendoUnidad, setEligiendoUnidad] = useState(false)
  const [viendoPerfil, setViendoPerfil] = useState(false)
  /** `null` mientras se averigua si el aparato tiene lector (ADR-0002). */
  const [huella, setHuella] = useState<boolean | null>(null)

  useEffect(() => {
    let vigente = true
    biometria.disponible().then((hay) => {
      if (!vigente || !hay || !sesion) return
      setHuella(biometria.registrada(sesion.personaId))
    })
    return () => {
      vigente = false
    }
  }, [sesion])

  if (!sesion) return null

  const persona = sel.persona(bd, sesion.personaId)
  const unidadActiva = sel.unidad(bd, sesion.unidadActivaId)
  const misResidencias = sel.residenciasDePersona(bd, sesion.personaId)
  const miRol = misResidencias.find((r) => r.unidadId === sesion.unidadActivaId)?.rol
  // RN-478 — Solo las pestañas y pantallas que le tocan a este perfil (tabla de Mary).
  const usuario = sel.usuarioDeSesion(bd, sesion)
  const pestanas = PESTANAS.filter((p) =>
    p.ruta === '/app/solicitudes' ? veSolicitudes(usuario) : !moduloDeRutaApp(p.ruta) || veModulo(usuario, moduloDeRutaApp(p.ruta)!),
  )
  const moduloActual = moduloDeRutaApp(pathname)
  const permitida =
    (!moduloActual || veModulo(usuario, moduloActual)) &&
    // RN-494 — Los procesos sancionatorios (las multas impuestas), solo el propietario.
    (!pathname.startsWith('/app/procesos') || veMultasImpuestas(usuario))


  return (
    <div className="app-movil app-movil--marca">
      {/* Zona de marca: el degradado es el fondo de toda la app del residente, fijo
          a la pantalla. La silueta de torres es la copropiedad misma, dibujada
          con el mismo trazo del logotipo. */}
      <div className="zona-marca" aria-hidden="true">
        <SiluetaTorres className="zona-marca__siluetas" />
      </div>

      <header className="barra-superior">
        <div className="barra-superior__fila">
          {/* La marca encabeza la barra y debajo va donde estas. Queda en el
              mismo sitio en todas las pantallas: una marca que cambia de lado
              segun la vista no se memoriza, y la esquina derecha es la zona de
              controles (unidad y avatar), que no es donde va un logotipo. */}
          <div className="columna">
            <Logotipo inverso tamano="var(--texto-sm)" />
            <span className="barra-superior__titulo">
              {pathname === '/app'
                ? `Hola, ${persona?.nombres.split(' ')[0] ?? 'residente'}`
                : tituloDe(pathname)}
            </span>
          </div>
          <div className="fila" style={{ gap: 'var(--e2)' }}>
            <button
              className="selector-unidad"
              onClick={() => misResidencias.length > 1 && setEligiendoUnidad(true)}
              title={
                misResidencias.length > 1 ? 'Cambiar de unidad' : 'Tu unidad en la copropiedad'
              }
            >
              {unidadActiva ? etiquetaUnidad(unidadActiva) : 'Sin unidad'}
              {misResidencias.length > 1 && <Icono nombre="chevron" tamano={12} />}
            </button>
            {/* El circulo abre el perfil, no cierra la sesion. Antes cerraba de
                un toque y sin preguntar, y al leerse como un avatar la gente
                esperaba justo lo contrario: ver quien es. La salida esta dentro,
                que es un paso deliberado para algo irreversible. */}
            <button
              className="avatar"
              onClick={() => setViendoPerfil(true)}
              aria-label="Tu perfil"
            >
              {persona ? iniciales(persona.nombres, persona.apellidos) : '··'}
            </button>
          </div>
        </div>
      </header>

      <main className="contenido-movil">
        {permitida ? (
          <Outlet />
        ) : (
          <div className="tarjeta">
            <strong>Esto no es para tu perfil</strong>
            <p className="subtitulo">Como {NOMBRE_USUARIO[usuario]}, aquí no tienes nada que hacer. Vuelve al inicio.</p>
          </div>
        )}
      </main>

      <nav className="nav-inferior">
        {pestanas.map((pestana) => (
          <NavLink
            key={pestana.ruta}
            to={pestana.ruta}
            end={pestana.exacta}
            className={({ isActive }) =>
              `nav-inferior__enlace${isActive ? ' activo' : ''}`
            }
          >
            <Icono nombre={pestana.icono} />
            <span>{pestana.texto}</span>
          </NavLink>
        ))}
      </nav>

      <AvisoGlobal />

      {viendoPerfil && (
        <Modal titulo="Tu perfil" onCerrar={() => setViendoPerfil(false)}>
          <div className="fila fila-inicio" style={{ gap: 'var(--e3)' }}>
            <span className="avatar avatar--perfil">
              {persona ? iniciales(persona.nombres, persona.apellidos) : '··'}
            </span>
            <div className="columna" style={{ flex: 1 }}>
              <strong>{nombreCompleto(persona)}</strong>
              <span className="subtitulo">
                {miRol ? `${NOMBRE_USUARIO[usuario]} · ` : ''}
                {unidadActiva ? etiquetaUnidad(unidadActiva) : 'Sin unidad'}
              </span>
              {persona?.email && <span className="subtitulo">{persona.email}</span>}
            </div>
          </div>

          <div className="separador" />

          {/* Los ajustes **de este telefono**, no de la copropiedad: el tamano de
              la letra y la huella. Van juntos porque son la misma clase de cosa —
              no viajan al backend de la fase 2 ni acompanan a la persona a otro
              aparato. */}
          {/* CU-R-48 — Por dónde y de qué le avisamos. */}
          <button
            className="boton boton--bloque"
            style={{ marginBottom: 'var(--e3)' }}
            onClick={() => {
              setViendoPerfil(false)
              navegarA('/app/avisos')
            }}
          >
            <Icono nombre="comunicados" tamano={16} />
            Mis avisos: por dónde y de qué te avisamos
          </button>

          <div className="columna" style={{ gap: 'var(--e1)', marginBottom: 'var(--e3)' }}>
            <strong>Tamaño de la letra</strong>
            <span className="subtitulo">Aplica a toda la app, en este teléfono.</span>
          </div>
          <OpcionesTamanoTexto />

          <div className="separador" />

          {/* Solo aparece si el aparato tiene lector: ofrecer una huella donde no
              hay lector es prometer algo que no va a pasar (RN-55). */}
          {huella !== null && (
            <label className="opcion-huella">
              <input
                type="checkbox"
                checked={huella}
                onChange={async (evento) => {
                  if (!evento.target.checked) {
                    biometria.olvidar(sesion.personaId)
                    setHuella(false)
                    return
                  }
                  const listo = await biometria.registrar(
                    sesion.personaId,
                    nombreCompleto(persona),
                  )
                  setHuella(listo)
                }}
              />
              <span>
                <strong>Entrar con huella en este teléfono</strong>
                <span className="subtitulo">
                  Así no tienes que escribir tu clave cada vez.
                </span>
              </span>
            </label>
          )}

          {/* Azul suave, no rojo: el rojo esta reservado para la plata (mora, cuota
              vencida) y pintar aqui de rojo le quita fuerza a la senal que si tiene
              que alarmar. Tampoco el violeta, que es el color de la accion
              principal. El azul suave es el del avatar de esta misma hoja
              (docs/08-convenciones.md). */}
          <button
            className="boton boton--salida boton--bloque"
            onClick={cerrar}
            style={{ minHeight: 44 }}
          >
            <Icono nombre="salir" tamano={16} />
            Cerrar sesión
          </button>
        </Modal>
      )}

      {eligiendoUnidad && (
        <Modal
          titulo="Cambiar de unidad"
          descripcion="Todo lo que veas corresponde a la unidad activa."
          onCerrar={() => setEligiendoUnidad(false)}
        >
          <div className="lista">
            {/* RN-467 — Todas, con lo que se debe en cada una. */}
            <button
              className="boton boton--bloque"
              onClick={() => {
                setEligiendoUnidad(false)
                navegarA('/app/propiedades')
              }}
            >
              Ver todas mis propiedades
            </button>
            {misResidencias.map((residencia) => {
              const unidad = sel.unidad(bd, residencia.unidadId)
              if (!unidad) return null
              const activa = unidad.id === sesion.unidadActivaId
              return (
                <button
                  key={residencia.id}
                  className="tarjeta tarjeta--accion"
                  onClick={() => {
                    cambiarUnidadActiva(unidad.id)
                    setEligiendoUnidad(false)
                  }}
                >
                  <div className="fila">
                    <div className="columna">
                      <strong>{etiquetaUnidad(unidad)}</strong>
                      <span className="subtitulo">Como {residencia.rol}</span>
                    </div>
                    {activa && <span className="chip chip--marca">Activa</span>}
                  </div>
                </button>
              )
            })}
          </div>
        </Modal>
      )}
    </div>
  )
}
