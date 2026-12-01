/**
 * Rutas de la aplicacion.
 * El mapa completo ruta -> caso de uso esta en docs/06-arquitectura.md (seccion 4).
 */

import { Navigate, Route, Routes } from 'react-router-dom'
import { useSesion } from './estado/SesionContext'
import { rutaInicial } from './dominio/reglas'
import { LayoutResidente } from './componentes/LayoutResidente'
import { LayoutAdmin } from './componentes/LayoutAdmin'
import { LayoutPorteria } from './componentes/LayoutPorteria'
import { AccesoPage } from './features/auth/AccesoPage'
import { AdjuntarPage } from './features/auth/AdjuntarPage'
import { InicioPage } from './features/residente/InicioPage'
import { MiUnidadPage } from './features/residente/MiUnidadPage'
import { ProcesosPage } from './features/residente/ProcesosPage'
import { PersonasPage } from './features/residente/PersonasPage'
import { CuentaPage } from './features/residente/CuentaPage'
import { PagoPage } from './features/residente/PagoPage'
import { InformarAbonoPage } from './features/residente/InformarAbonoPage'
import { MinutasPage } from './features/admin/MinutasPage'
import { DirectorioAdminPage } from './features/admin/DirectorioAdminPage'
import { DirectorioPage } from './features/residente/DirectorioPage'
import { VehiculosMascotasPage } from './features/residente/VehiculosMascotasPage'
import { ComprobantesPage } from './features/residente/ComprobantesPage'
import { EstadoCuentaPage } from './features/residente/EstadoCuentaPage'
import { ReservasPage } from './features/residente/ReservasPage'
import { PqrsPage } from './features/residente/PqrsPage'
import { ComunicadosPage } from './features/residente/ComunicadosPage'
import { ProyectosPage } from './features/residente/ProyectosPage'
import { SolicitudesPage } from './features/residente/SolicitudesPage'
import { PazYSalvoPage } from './features/residente/PazYSalvoPage'
import { AsambleasPage } from './features/residente/AsambleasPage'
import { AsambleaDetallePage } from './features/residente/AsambleaDetallePage'
import { VisitantesPage } from './features/residente/VisitantesPage'
import { CorrespondenciaPage } from './features/residente/CorrespondenciaPage'
import { TableroPage } from './features/admin/TableroPage'
import { UnidadesPage } from './features/admin/UnidadesPage'
import { RegistrosPage } from './features/admin/RegistrosPage'
import { CarteraPage, CarteraSeccionAdmin } from './features/admin/CarteraPage'
import { PazYSalvoAdminPage } from './features/admin/PazYSalvoAdminPage'
import { CatalogoMultasPage } from './features/admin/CatalogoMultasPage'
import { SancionesPage } from './features/admin/SancionesPage'
import { AsambleasAdminPage } from './features/admin/AsambleasAdminPage'
import { PagosPage } from './features/admin/PagosPage'
import { ReservasAdminPage, ReservasSeccionAdmin } from './features/admin/ReservasAdminPage'
import { ZonasAdminPage } from './features/admin/ZonasAdminPage'
import { CalendarioZonasPage } from './features/admin/CalendarioZonasPage'
import { InformeZonasPage } from './features/admin/InformeZonasPage'
import { PqrsAdminPage } from './features/admin/PqrsAdminPage'
import { ComunicadosAdminPage } from './features/admin/ComunicadosAdminPage'
import { ProyectosAdminPage } from './features/admin/ProyectosAdminPage'
import { CorrespondenciaPage as CorrespondenciaGestionPage } from './features/porteria/CorrespondenciaPage'
import { TurnoPage } from './features/porteria/TurnoPage'
import { ProyectarAsamblea } from './features/admin/ProyectarAsamblea'
import { ValidarVisitantePage } from './features/porteria/ValidarVisitantePage'
import { ResidentesPage } from './features/porteria/ResidentesPage'
import { AvisoVersionNueva } from './componentes/AvisoVersionNueva'
import { PermisosPage } from './features/residente/PermisosPage'
import { AvisosPage } from './features/residente/AvisosPage'
import { PropiedadesPage } from './features/residente/PropiedadesPage'
import { CertificadosAdminPage } from './features/admin/CertificadosAdminPage'
import { ObjetosPage } from './features/residente/edificio/ObjetosPage'
import { GestionObjetos } from './componentes/GestionObjetos'
import { EdificioPage } from './features/residente/edificio/EdificioPage'
import { CuentasClarasPage } from './features/residente/edificio/CuentasClarasPage'
import { DocumentosPage } from './features/residente/edificio/DocumentosPage'
import { EncuestasPage } from './features/residente/edificio/EncuestasPage'
import { CalendarioPage } from './features/residente/edificio/CalendarioPage'
import { ClasificadosPage } from './features/residente/edificio/ClasificadosPage'
import { EdificioAdminPage } from './features/admin/edificio/EdificioAdminPage'

/** Deja pasar solo si hay sesion con el rol esperado (ADR-0004). */
function Protegida({
  rol,
  children,
}: {
  rol: 'residente' | 'admin' | 'porteria'
  children: React.ReactNode
}) {
  const { sesion } = useSesion()
  if (!sesion) return <Navigate to="/acceso" replace />
  if (sesion.rol !== rol) return <Navigate to={rutaInicial(sesion.rol)} replace />
  return <>{children}</>
}

export function App() {
  const { sesion } = useSesion()

  return (
    <>
    <AvisoVersionNueva />
    <Routes>
      <Route path="/acceso" element={<AccesoPage />} />
      {/* Activar y recuperar ya no existen: se entra con un codigo al celular o
          al correo, y la primera vez eso activa la cuenta (CU-R-01, 2026-10-01). */}
      <Route path="/acceso/activar" element={<Navigate to="/acceso" replace />} />
      <Route path="/acceso/recuperar" element={<Navigate to="/acceso" replace />} />
      {/* Fuera de la sesion: quien adjunta todavia no tiene cuenta (CU-R-28). */}
      <Route path="/acceso/adjuntar" element={<AdjuntarPage />} />

      {/* App movil del residente — CU-R-xx */}
      <Route
        path="/app"
        element={
          <Protegida rol="residente">
            <LayoutResidente />
          </Protegida>
        }
      >
        <Route index element={<InicioPage />} />
        <Route path="cuenta" element={<CuentaPage />} />
        <Route path="cuenta/pagar" element={<PagoPage />} />
        <Route path="cuenta/informar" element={<InformarAbonoPage />} />
        <Route path="cuenta/estado" element={<EstadoCuentaPage />} />
        <Route path="cuenta/pagos" element={<ComprobantesPage />} />
        {/* Solicitudes: reservar, radicar una PQRS y pedir el paz y salvo viven
            bajo un mismo icono (Mary, 2026-08-27). Cada una conserva su ruta
            propia para poder enlazarla desde el inicio y para que "atras"
            funcione. */}
        <Route path="solicitudes" element={<SolicitudesPage />}>
          <Route index element={<Navigate to="reservas" replace />} />
          <Route path="reservas" element={<ReservasPage />} />
          <Route path="pqrs" element={<PqrsPage />} />
          <Route path="paz-y-salvo" element={<PazYSalvoPage />} />
        </Route>
        {/* Las rutas viejas siguen respondiendo: alguien pudo dejarlas guardadas
            en la pantalla de inicio del telefono. */}
        <Route path="reservas" element={<Navigate to="/app/solicitudes/reservas" replace />} />
        <Route path="pqrs" element={<Navigate to="/app/solicitudes/pqrs" replace />} />
        <Route path="asambleas" element={<AsambleasPage />} />
        <Route path="asambleas/:asambleaId" element={<AsambleaDetallePage />} />
        <Route path="comunicados" element={<ComunicadosPage />} />
        <Route path="proyectos" element={<ProyectosPage />} />
        <Route path="visitantes" element={<VisitantesPage />} />
        <Route path="correspondencia" element={<CorrespondenciaPage />} />
        <Route path="procesos" element={<ProcesosPage />} />
        <Route path="unidad" element={<MiUnidadPage />} />
        <Route path="unidad/personas" element={<PersonasPage />} />
        <Route path="unidad/vehiculos-mascotas" element={<VehiculosMascotasPage />} />
        <Route path="unidad/permisos" element={<PermisosPage />} />
        <Route path="avisos" element={<AvisosPage />} />
        <Route path="propiedades" element={<PropiedadesPage />} />
        <Route path="directorio" element={<DirectorioPage />} />
        {/* Para competir — Mary, 2026-11-20 (CU-R-37 … CU-R-42). */}
        <Route path="edificio" element={<EdificioPage />} />
        <Route path="edificio/cuentas" element={<CuentasClarasPage />} />
        <Route path="edificio/documentos" element={<DocumentosPage />} />
        <Route path="edificio/encuestas" element={<EncuestasPage />} />
        <Route path="edificio/calendario" element={<CalendarioPage />} />
        <Route path="edificio/clasificados" element={<ClasificadosPage />} />
        <Route path="edificio/objetos" element={<ObjetosPage />} />
      </Route>

      {/* RN-486 — La asamblea en el video beam del salón: pantalla completa, sin el menú de la consola. */}
      <Route
        path="/proyectar/:asambleaId"
        element={
          <Protegida rol="admin">
            <ProyectarAsamblea />
          </Protegida>
        }
      />

      {/* Consola de administracion — CU-A-xx */}
      <Route
        path="/admin"
        element={
          <Protegida rol="admin">
            <LayoutAdmin />
          </Protegida>
        }
      >
        <Route index element={<TableroPage />} />
        <Route path="unidades" element={<UnidadesPage />} />
        <Route path="registros" element={<RegistrosPage />} />
        <Route path="cartera" element={<CarteraSeccionAdmin />}>
          <Route index element={<CarteraPage />} />
          <Route path="paz-y-salvo" element={<PazYSalvoAdminPage />} />
          <Route path="certificados" element={<CertificadosAdminPage />} />
        </Route>
        <Route path="multas" element={<CatalogoMultasPage />} />
        <Route path="sanciones" element={<SancionesPage />} />
        <Route path="asambleas" element={<AsambleasAdminPage />} />
        <Route path="pagos" element={<PagosPage />} />
        {/* Reservas y zonas comunes van juntas: lo de reservas va dentro de
            reservas (Mary, 2026-10-01). */}
        <Route path="reservas" element={<ReservasSeccionAdmin />}>
          <Route index element={<ReservasAdminPage />} />
          <Route path="calendario" element={<CalendarioZonasPage />} />
          <Route path="informe" element={<InformeZonasPage />} />
          <Route path="zonas" element={<ZonasAdminPage />} />
        </Route>
        <Route path="pqrs" element={<PqrsAdminPage />} />
        <Route path="comunicados" element={<ComunicadosAdminPage />} />
        <Route path="proyectos" element={<ProyectosAdminPage />} />
        <Route path="correspondencia" element={<CorrespondenciaGestionPage />} />
        <Route path="directorio" element={<DirectorioAdminPage />} />
        <Route path="porteria" element={<MinutasPage />} />
        <Route path="edificio" element={<EdificioAdminPage />} />
      </Route>

      {/* Puesto de porteria — CU-P-xx */}
      <Route
        path="/porteria"
        element={
          <Protegida rol="porteria">
            <LayoutPorteria />
          </Protegida>
        }
      >
        <Route index element={<TurnoPage />} />
        <Route path="visitantes" element={<ValidarVisitantePage />} />
        <Route path="residentes" element={<ResidentesPage />} />
        <Route path="correspondencia" element={<CorrespondenciaGestionPage />} />
        <Route path="objetos" element={<GestionObjetos />} />
      </Route>

      <Route
        path="*"
        element={<Navigate to={sesion ? rutaInicial(sesion.rol) : '/acceso'} replace />}
      />
    </Routes>
    </>
  )
}
