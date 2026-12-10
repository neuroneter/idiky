/**
 * CU-A-23 — Imponer una multa y llevar el proceso.
 * Doc: docs/casos-de-uso/administrador.md#cu-a-23
 *
 * **Una multa no se impone: se tramita.** La Ley 675 de 2001 exige debido
 * proceso antes de sancionar, y esta pantalla existe para que el administrador
 * no pueda saltárselo aunque quiera: no hay ningún camino de aquí a la cartera
 * que no pase por notificar, oír y dejar impugnar.
 *
 * De ahí la decisión que la ordena: **lo primero es de quién es el turno.**
 * Arriba van los expedientes que esperan a la administración; abajo, los que
 * esperan al copropietario. Un proceso en el que los dos creen que espera al
 * otro es un proceso que se vence solo, y un plazo vencido es una multa que se
 * cae.
 *
 * **La cuota nace en un solo sitio** (RN-39): al dar firmeza. Ni al imponer, ni
 * al resolver. Es lo que separa una sanción de un cobro.
 */

import { InfoNorma } from '../../componentes/InfoNorma'
import { useState } from 'react'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import * as sel from '../../datos/selectores'
import { agregarPruebaSancion, configurarOrganoSancionador, configurarPasoPrevioSancion, registrarPasoPrevioSancion, darFirmezaSancion, imponerSancion, resolverRecusacion, resolverSancion } from '../../datos/repositorio'
import {
  conceptosActivos,
  etiquetaUnidad,
  motivoOrganoSancionadorInvalido,
  motivoPasoPrevioInvalido,
  faltaPasoPrevio,
  NOMBRE_PASO_PREVIO,
  MAXIMO_ARCHIVO_DOCUMENTO_KB,
  hoyISO,
  puedeAgregarPrueba,
  recusacionPendiente,
  TIPOS_PRUEBA,
  NOMBRE_ORGANO_SANCIONADOR,
  organoSancionador,
  puedeQuedarEnFirme,
  multaAplicable,
  sancionEnCurso,
  vecesSancionada,
} from '../../dominio/reglas'
import { formatearDinero } from '../../utilidades/formato'
import type { OrganoSancionador, PasoPrevioSancion, PruebaSancion, Sancion } from '../../dominio/tipos'
import {
  CabeceraSancion,
  EstadoSancionChip,
  HechosSancion,
  LineaDeTiempo,
  PlazoSancion,
  PruebasSancion,
  RecusacionDeSancion,
} from '../../componentes/Expediente'
import { Modal } from '../../componentes/Modal'
import { Icono } from '../../componentes/Icono'
import { EstadoVacio } from '../../componentes/EstadoVacio'

export function SancionesPage() {
  const { bd, ejecutar, mostrarAviso } = useDatos()
  const { sesion } = useSesion()
  const [imponiendo, setImponiendo] = useState(false)
  const [viendo, setViendo] = useState<string | null>(null)
  const [cambiandoOrgano, setCambiandoOrgano] = useState(false)
  const [cambiandoPaso, setCambiandoPaso] = useState(false)

  if (!sesion) return null
  // RN-495 — Quién decide las sanciones en este edificio.
  const organo = organoSancionador(sel.copropiedad(bd, sesion.copropiedadId))
  // RN-500 — El paso previo que piden el reglamento o el manual (sin dato: ninguno).
  const pasoPrevio = sel.copropiedad(bd, sesion.copropiedadId)?.pasoPrevioSancion ?? { paso: 'ninguno' as const, respaldo: '' }

  const unidades = sel.unidadesDe(bd, sesion.copropiedadId)
  const sanciones = bd.sanciones.filter((s) => s.copropiedadId === sesion.copropiedadId)
  const mias = sanciones.filter((s) => s.estado === 'en_estudio' || s.estado === 'impugnada' || recusacionPendiente(s))
  const esperando = sanciones.filter((s) => (s.estado === 'notificada' || s.estado === 'resuelta') && !recusacionPendiente(s))
  const cerradas = sanciones.filter((s) => !sancionEnCurso(s))
  const enDetalle = sanciones.find((s) => s.id === viendo)

  return (
    <div className="pila">
      <div className="fila">
        <div className="columna">
          <span className="subtitulo">
            Ninguna multa llega a la cartera sin haber sido notificada, oída e impugnable (Ley 675
            de 2001). La cuota nace solo al quedar en firme.
          </span>
        </div>
        <button className="boton boton--primario" onClick={() => setImponiendo(true)}>
          <Icono nombre="mas" tamano={16} />
          Abrir proceso
        </button>
      </div>

      {/* RN-495 — La administración abre el proceso y notifica; decide el consejo o la asamblea. */}
      <div className="tarjeta tarjeta--plana">
        <div className="fila">
          <div className="columna">
            <strong>Decide: {NOMBRE_ORGANO_SANCIONADOR[organo.organo].toLowerCase()}<InfoNorma clave="quien_sanciona" /></strong>
            <span className="subtitulo">
              {organo.respaldo
                ? `Lo autoriza: ${organo.respaldo}.`
                : 'Falta decir qué norma o qué acta le da esta facultad.'}{' '}
              La administración abre el proceso, notifica y registra la decisión, pero no sanciona sola (Ley 675, art. 60).
            </span>
          </div>
          <button className="boton boton--pequeno" onClick={() => setCambiandoOrgano(true)}>
            Cambiar
          </button>
        </div>
        <div className="separador" />
        <div className="fila">
          <div className="columna">
            <strong>Antes de decidir: {NOMBRE_PASO_PREVIO[pasoPrevio.paso].toLowerCase()}<InfoNorma clave="paso_previo" /></strong>
            <span className="subtitulo">
              {pasoPrevio.paso === 'ninguno'
                ? 'Como lo dicen el reglamento, el manual de convivencia o la norma de este edificio.'
                : `Lo pide: ${pasoPrevio.respaldo}.`}
            </span>
          </div>
          <button className="boton boton--pequeno" onClick={() => setCambiandoPaso(true)}>
            Cambiar
          </button>
        </div>
      </div>

      {cambiandoPaso && (
        <FormularioPasoPrevio
          actual={pasoPrevio}
          alCerrar={() => setCambiandoPaso(false)}
          alGuardar={async (datos) => {
            const hecho = await ejecutar(
              (base) => configurarPasoPrevioSancion(base, { copropiedadId: sesion.copropiedadId, ...datos }),
              'Quedó guardado el paso antes de decidir.',
            )
            if (hecho) setCambiandoPaso(false)
          }}
        />
      )}

      {cambiandoOrgano && (
        <FormularioOrgano
          actual={organo}
          alCerrar={() => setCambiandoOrgano(false)}
          alGuardar={async (datos) => {
            const hecho = await ejecutar(
              (base) => configurarOrganoSancionador(base, { copropiedadId: sesion.copropiedadId, personaId: sesion.personaId, ...datos }),
              'Quedó guardado quién decide las sanciones.',
            )
            if (hecho) setCambiandoOrgano(false)
          }}
        />
      )}

      {sanciones.length === 0 ? (
        <EstadoVacio
          titulo="No hay procesos abiertos"
          detalle="Cuando se abra uno, aquí se ve en qué etapa está y de quién es el turno."
        />
      ) : (
        <>
          {/* Lo que espera a la administración, primero: es lo único que ella
              puede mover hoy. */}
          <div className="pila">
            <span className="titulo-seccion">Te toca resolver ({mias.length})</span>
            {mias.length === 0 ? (
              <p className="subtitulo">Nada pendiente de tu parte.</p>
            ) : (
              <ListaSanciones sanciones={mias} bd={bd} alAbrir={setViendo} />
            )}
          </div>

          <div className="pila">
            <span className="titulo-seccion">Esperando al copropietario ({esperando.length})</span>
            {esperando.length === 0 ? (
              <p className="subtitulo">Ninguno en plazo del copropietario.</p>
            ) : (
              <ListaSanciones sanciones={esperando} bd={bd} alAbrir={setViendo} />
            )}
          </div>

          {cerradas.length > 0 && (
            <details className="historial">
              <summary>Procesos cerrados ({cerradas.length})</summary>
              <div style={{ marginTop: 'var(--e3)' }}>
                <ListaSanciones sanciones={cerradas} bd={bd} alAbrir={setViendo} />
              </div>
            </details>
          )}
        </>
      )}

      {imponiendo && (
        <FormularioSancion
          unidades={unidades}
          conceptos={conceptosActivos(sel.conceptosSancionDe(bd, sesion.copropiedadId))}
          sanciones={sanciones}
          mesesReincidencia={sel.copropiedad(bd, sesion.copropiedadId)?.mesesReincidencia ?? 12}
          alCerrar={() => setImponiendo(false)}
          alImponer={async (datos) => {
            const creada = await ejecutar(
              (base) =>
                imponerSancion(base, {
                  copropiedadId: sesion.copropiedadId,
                  impuestaPor: sesion.personaId,
                  ...datos,
                }),
              'Proceso abierto y notificado al copropietario.',
            )
            if (creada) {
              setImponiendo(false)
              setViendo(creada.id)
            }
          }}
        />
      )}

      {enDetalle && (
        <DetalleSancion
          sancion={enDetalle}
          unidad={sel.unidad(bd, enDetalle.unidadId)}
          alCerrar={() => setViendo(null)}
          organo={organo.organo}
          faltaPaso={faltaPasoPrevio(pasoPrevio, enDetalle)}
          pasoPrevio={pasoPrevio.paso}
          alRegistrarPaso={async (datos) => {
            await ejecutar(
              (base) => registrarPasoPrevioSancion(base, { sancionId: enDetalle.id, personaId: sesion.personaId, ...datos }),
              datos.acuerdo ? 'Hubo acuerdo: el proceso se archivó.' : 'Quedó registrado. Ahora se puede decidir.',
            )
          }}
          alAgregarPrueba={async (prueba) => {
            await ejecutar(
              (base) => agregarPruebaSancion(base, { sancionId: enDetalle.id, personaId: sesion.personaId, ...prueba }),
              'Prueba agregada. El propietario ya la ve y tiene plazo para pronunciarse.',
            )
          }}
          alResolverRecusacion={async (datos) => {
            await ejecutar(
              (base) => resolverRecusacion(base, { sancionId: enDetalle.id, personaId: sesion.personaId, ...datos }),
              'Quedó decidida la solicitud.',
            )
          }}
          alFallarDescarga={() => mostrarAviso('Este archivo no se puede descargar desde aquí.', 'error')}
          alResolver={async (sanciona, motivo, acta) => {
            if (motivo.trim().length < 10) {
              mostrarAviso(
                'Escribe la motivación: sin ella la decisión no se puede controvertir.',
                'error',
              )
              return
            }
            const hecho = await ejecutar(
              (base) =>
                resolverSancion(base, {
                  sancionId: enDetalle.id,
                  personaId: sesion.personaId,
                  sanciona,
                  motivo,
                  acta,
                }),
              sanciona
                ? 'Decisión registrada. El copropietario puede impugnar.'
                : 'Proceso archivado.',
            )
            if (hecho) setViendo(null)
          }}
          alDarFirmeza={async (motivo) => {
            const hecho = await ejecutar(
              (base) =>
                darFirmezaSancion(base, {
                  sancionId: enDetalle.id,
                  personaId: sesion.personaId,
                  motivo: motivo || undefined,
                }),
              'La sanción quedó en firme y se cargó a la cartera de la unidad.',
            )
            if (hecho) setViendo(null)
          }}
        />
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------

function ListaSanciones({
  sanciones,
  bd,
  alAbrir,
}: {
  sanciones: Sancion[]
  bd: ReturnType<typeof useDatos>['bd']
  alAbrir: (id: string) => void
}) {
  return (
    <div className="tarjeta" style={{ padding: 0 }}>
      <div className="contenedor-tabla">
        <table className="tabla">
          <thead>
            <tr>
              <th>Unidad</th>
              <th>Conducta</th>
              <th>Etapa</th>
              <th className="numerico">Valor</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {sanciones.map((sancion) => {
              const unidad = sel.unidad(bd, sancion.unidadId)
              return (
                <tr key={sancion.id}>
                  <td>
                    <strong>{unidad ? etiquetaUnidad(unidad) : '—'}</strong>
                    <div className="subtitulo numerico">{sancion.radicado}</div>
                  </td>
                  <td className="suave">{sancion.concepto}</td>
                  <td>
                    <EstadoSancionChip sancion={sancion} />
                    <div>
                      <PlazoSancion sancion={sancion} />
                    </div>
                  </td>
                  <td className="numerico">{sancion.llamadoAtencion ? 'Llamado de atención' : formatearDinero(sancion.valor)}</td>
                  <td>
                    <button className="boton boton--pequeno" onClick={() => alAbrir(sancion.id)}>
                      Abrir
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------

function FormularioSancion({
  unidades,
  conceptos,
  sanciones,
  mesesReincidencia,
  alImponer,
  alCerrar,
}: {
  unidades: ReturnType<typeof sel.unidadesDe>
  conceptos: ReturnType<typeof conceptosActivos>
  sanciones: Sancion[]
  mesesReincidencia: number
  alImponer: (datos: { unidadId: string; conceptoId: string; hechos: string; fechaHechos: string }) => Promise<void>
  alCerrar: () => void
}) {
  const [unidadId, setUnidadId] = useState(unidades[0]?.id ?? '')
  const [conceptoId, setConceptoId] = useState(conceptos[0]?.id ?? '')
  const [hechos, setHechos] = useState('')
  const [fechaHechos, setFechaHechos] = useState('')
  const [error, setError] = useState<string | null>(null)

  const concepto = conceptos.find((c) => c.id === conceptoId)
  // Lo que se va a imponer de verdad, contando la reincidencia (RN-72). Se
  // calcula aqui y no se adivina: el administrador tiene que ver el valor antes
  // de abrir el proceso, no enterarse despues.
  const vecesPrevias = concepto
    ? vecesSancionada(sanciones, unidadId, concepto.id, mesesReincidencia)
    : 0
  const aplicable = concepto ? multaAplicable(concepto, vecesPrevias) : null
  // «Ya fue sancionada una vez» a secas invita a pensar que cuenta cualquier
  // antecedente. La ventana se dice, porque es la mitad de la regla (RN-72).
  const ventana =
    mesesReincidencia === 12 ? 'el último año' : `los últimos ${mesesReincidencia} meses`

  if (conceptos.length === 0) {
    return (
      <Modal titulo="No hay multas en el catálogo" onCerrar={alCerrar}>
        <p className="subtitulo">
          Antes de abrir un proceso hay que tener en el catálogo la multa que lo respalda.
          Agrégala en <strong>Multas</strong>.
        </p>
      </Modal>
    )
  }

  return (
    <Modal
      titulo="Abrir un proceso sancionatorio"
      descripcion="Se le notifica al copropietario y empieza su plazo para presentar descargos. Todavía no se cobra nada."
      onCerrar={alCerrar}
    >
      <form
        onSubmit={(evento) => {
          evento.preventDefault()
          setError(null)
          if (hechos.trim().length < 20) {
            setError(
              'Describe los hechos: qué pasó, cuándo y dónde. Es lo que el copropietario puede controvertir.',
            )
            return
          }
          if (!fechaHechos) {
            setError('Escribe la fecha en que ocurrieron los hechos.')
            return
          }
          void alImponer({ unidadId, conceptoId, hechos: hechos.trim(), fechaHechos })
        }}
      >
        <div className="campo">
          <label htmlFor="unidad">¿A qué unidad?</label>
          <select id="unidad" value={unidadId} onChange={(e) => setUnidadId(e.target.value)}>
            {unidades.map((unidad) => (
              <option key={unidad.id} value={unidad.id}>
                {etiquetaUnidad(unidad)}
              </option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="concepto">¿Qué conducta?</label>
          <select id="concepto" value={conceptoId} onChange={(e) => setConceptoId(e.target.value)}>
            {conceptos.map((concepto) => (
              <option key={concepto.id} value={concepto.id}>
                {concepto.nombre}
              </option>
            ))}
          </select>
          {/* El valor y el respaldo no se escriben: salen del catálogo, que es
              lo que los hace comprobables (RN-38, RN-49). */}
          {concepto && aplicable && (
            <span className="ayuda-campo">
              {aplicable.llamadoAtencion ? 'La primera vez: solo llamado de atención, sin multa' : formatearDinero(aplicable.valor)} · {concepto.descripcion}
              {/* La norma, antes de imponer: el administrador aplica lo que
                  aprobó la asamblea o ya dice el reglamento, y tiene que verlo
                  para saber qué está aplicando (Mary, 2026-09-09). */}
              <br />
              <strong>{aplicable.respaldo}</strong>
            </span>
          )}
        </div>

        {/* Las dos caras de RN-72, y la segunda importa tanto como la primera:
            que la unidad haya reincidido **no** sube la multa por sí solo. Si
            ningún documento lo agrava, se dice — para que nadie crea que el
            sistema se olvidó de aplicarlo. */}
        {vecesPrevias > 0 && aplicable && (
          <p className="acceso__nota" style={{ marginBottom: 'var(--e3)' }}>
            {aplicable.reincidencia ? (
              <>
                Esta unidad ya fue sancionada{' '}
                {vecesPrevias === 1 ? 'una vez' : `${vecesPrevias} veces`} por esta conducta en{' '}
                {ventana}, así que aplica el valor agravado:{' '}
                <strong>{formatearDinero(aplicable.valor)}</strong>, según {aplicable.respaldo}.
              </>
            ) : (
              <>
                Esta unidad ya fue sancionada{' '}
                {vecesPrevias === 1 ? 'una vez' : `${vecesPrevias} veces`} por esta conducta en{' '}
                {ventana}, pero <strong>el valor no cambia</strong>: ningún documento dice que esta
                multa suba al repetirse. Para que suba hay que parametrizarlo en el catálogo, con la
                norma que lo respalde.
              </>
            )}
          </p>
        )}

        {/* RN-498 — Con la fecha, lo que ya se decidió no se vuelve a abrir. */}
        <div className="campo">
          <label htmlFor="fecha-hechos">¿Cuándo ocurrió?</label>
          <input id="fecha-hechos" type="date" max={hoyISO()} value={fechaHechos} onChange={(e) => setFechaHechos(e.target.value)} />
        </div>

        <div className="campo">
          <label htmlFor="hechos">¿Qué pasó?</label>
          <textarea
            id="hechos"
            value={hechos}
            onChange={(e) => setHechos(e.target.value)}
            placeholder="El sábado 5 a la 1:30 a. m. se recibieron tres llamadas de vecinos por música a alto volumen…"
            style={{ minHeight: 120 }}
          />
          <span className="ayuda-campo">
            Qué, cuándo y dónde. Es lo que se le notifica y lo único que puede controvertir: unos
            hechos vagos hacen que la multa se caiga. Las pruebas se agregan en el expediente, y el
            propietario las ve desde ese momento.
          </span>
        </div>

        {error && <p className="acceso__error">{error}</p>}

        <button className="boton boton--primario boton--bloque" type="submit">
          Abrir y notificar
        </button>
      </form>
    </Modal>
  )
}

// ---------------------------------------------------------------------------

function DetalleSancion({
  sancion,
  unidad,
  organo,
  faltaPaso,
  pasoPrevio,
  alRegistrarPaso,
  alAgregarPrueba,
  alResolverRecusacion,
  alFallarDescarga,
  alResolver,
  alDarFirmeza,
  alCerrar,
}: {
  sancion: Sancion
  unidad?: ReturnType<typeof sel.unidad>
  organo: OrganoSancionador['organo']
  faltaPaso: string | null
  pasoPrevio: PasoPrevioSancion
  alRegistrarPaso: (datos: { acta: string; acuerdo: boolean; texto: string }) => Promise<void>
  alAgregarPrueba: (prueba: NuevaPruebaDatos) => Promise<void>
  alResolverRecusacion: (datos: { acepta: boolean; motivo: string; acta: string; quienLleva?: string }) => Promise<void>
  alFallarDescarga: () => void
  alResolver: (sanciona: boolean, motivo: string, acta: string) => Promise<void>
  alDarFirmeza: (motivo: string) => Promise<void>
  alCerrar: () => void
}) {
  const [motivo, setMotivo] = useState('')
  const [acta, setActa] = useState('')
  const pendienteRecusacion = recusacionPendiente(sancion)
  const porResolver = (sancion.estado === 'notificada' || sancion.estado === 'en_estudio') && !pendienteRecusacion && !faltaPaso
  const enFirmeza = puedeQuedarEnFirme(sancion)

  return (
    <Modal
      titulo={unidad ? etiquetaUnidad(unidad) : 'Proceso sancionatorio'}
      descripcion={sancion.radicado}
      onCerrar={alCerrar}
    >
      <CabeceraSancion sancion={sancion} />
      <PlazoSancion sancion={sancion} />

      <div className="separador" />
      <HechosSancion sancion={sancion} />

      <div className="separador" />
      <PruebasSancion sancion={sancion} alFallarDescarga={alFallarDescarga} />
      {puedeAgregarPrueba(sancion) && <NuevaPrueba alAgregar={alAgregarPrueba} />}

      {sancion.recusacion && (
        <>
          <div className="separador" />
          <RecusacionDeSancion sancion={sancion} />
          {pendienteRecusacion && <DecidirRecusacion organo={organo} alDecidir={alResolverRecusacion} />}
        </>
      )}

      {/* RN-500 — El paso que piden el reglamento o el manual, antes de decidir. */}
      {faltaPaso && (sancion.estado === 'notificada' || sancion.estado === 'en_estudio') && (
        <>
          <div className="separador" />
          <p className="acceso__nota">{faltaPaso}</p>
          <PasoPrevio paso={pasoPrevio} alRegistrar={alRegistrarPaso} />
        </>
      )}

      <div className="separador" />
      <LineaDeTiempo sancion={sancion} />

      {(porResolver || enFirmeza) && (
        <>
          <div className="separador" />
          <div className="campo">
            <label htmlFor="motivo">
              {enFirmeza && sancion.estado === 'impugnada'
                ? 'Cómo se resuelve la impugnación'
                : 'Motivación de la decisión'}
            </label>
            <textarea
              id="motivo"
              value={motivo}
              onChange={(evento) => setMotivo(evento.target.value)}
              placeholder="Por qué se sanciona, o por qué se archiva."
            />
            <span className="ayuda-campo">
              Queda en el expediente y es lo que el copropietario puede controvertir.
            </span>
          </div>
          {porResolver && (
            <div className="campo">
              <label htmlFor="acta-decision">{organo === 'consejo' ? 'Acta del consejo que lo decidió' : 'Acta de la asamblea que lo decidió'}</label>
              <input id="acta-decision" value={acta} onChange={(e) => setActa(e.target.value)} placeholder="Acta 12 del 4 de diciembre de 2026" />
              <span className="ayuda-campo">
                Decide {organo === 'consejo' ? 'el consejo' : 'la asamblea'}; aquí se registra lo que decidió.
              </span>
            </div>
          )}
        </>
      )}

      {/* Resolver ANTES de que venza el plazo de descargos es posible pero se
          advierte: si todavía puede hablar, decidir sin oírlo es lo que anula
          una sanción. */}
      {porResolver && sancion.estado === 'notificada' && (
        <p className="acceso__nota" style={{ marginBottom: 'var(--e3)' }}>
          Todavía está dentro del plazo para presentar descargos. Decidir ahora, sin haberlo oído,
          es lo que hace que una sanción se caiga.
        </p>
      )}

      {porResolver && (
        <div className="grupo-botones">
          <button className="boton boton--primario" onClick={() => void alResolver(true, motivo, acta)}>
            {sancion.llamadoAtencion ? 'Hacer el llamado de atención' : 'Sancionar'}
          </button>
          <button className="boton" onClick={() => void alResolver(false, motivo, acta)}>
            Archivar
          </button>
        </div>
      )}

      {enFirmeza && (
        <button
          className="boton boton--peligro boton--bloque"
          onClick={() => void alDarFirmeza(motivo)}
        >
          <Icono nombre="cartera" tamano={16} />
          {sancion.llamadoAtencion ? 'Dar firmeza (sin cobro)' : 'Dar firmeza y cargar a la cartera'}
        </button>
      )}

      {sancion.estado === 'resuelta' && !enFirmeza && (
        <p className="subtitulo">
          Hay que esperar a que venza el plazo de impugnación antes de cargarla a la cartera.
        </p>
      )}
    </Modal>
  )
}

// ---------------------------------------------------------------------------

/** RN-495 — Quién decide las sanciones y qué se lo autoriza. */
function FormularioOrgano({
  actual,
  alGuardar,
  alCerrar,
}: {
  actual: OrganoSancionador
  alGuardar: (datos: { organo: OrganoSancionador['organo']; respaldo: string }) => Promise<void>
  alCerrar: () => void
}) {
  const [organo, setOrgano] = useState(actual.organo)
  const [respaldo, setRespaldo] = useState(actual.respaldo)
  const [error, setError] = useState<string | null>(null)
  return (
    <Modal titulo="¿Quién decide las sanciones?" descripcion="Lo dice el reglamento o lo decidió la asamblea (Ley 675, art. 60)." onCerrar={alCerrar}>
      <form
        onSubmit={(evento) => {
          evento.preventDefault()
          const motivo = motivoOrganoSancionadorInvalido({ organo, respaldo })
          if (motivo) return setError(motivo)
          void alGuardar({ organo, respaldo })
        }}
      >
        <div className="campo">
          <label htmlFor="organo">Decide</label>
          <select id="organo" value={organo} onChange={(e) => setOrgano(e.target.value as OrganoSancionador['organo'])}>
            <option value="consejo">El consejo de administración</option>
            <option value="asamblea">La asamblea de propietarios</option>
          </select>
        </div>
        <div className="campo">
          <label htmlFor="respaldo-organo">{organo === 'consejo' ? '¿Qué le da al consejo esta facultad?' : 'Respaldo (opcional)'}</label>
          <input id="respaldo-organo" value={respaldo} onChange={(e) => setRespaldo(e.target.value)} placeholder="Reglamento, artículo 62 · o · Asamblea del 26 de marzo de 2024, acta 2402" />
          <span className="ayuda-campo">
            {organo === 'consejo'
              ? 'El consejo solo sanciona si el reglamento o la asamblea se lo permiten: di dónde.'
              : 'Si el reglamento no le da la facultad al consejo, la decide la asamblea.'}
          </span>
        </div>
        {error && <p className="acceso__error">{error}</p>}
        <button className="boton boton--primario boton--bloque" type="submit">Guardar</button>
      </form>
    </Modal>
  )
}

// ---------------------------------------------------------------------------

type NuevaPruebaDatos = Pick<PruebaSancion, 'tipo' | 'descripcion' | 'archivo'>

/** RN-497 — Agregar una prueba: se le traslada al propietario de inmediato. */
function NuevaPrueba({ alAgregar }: { alAgregar: (prueba: NuevaPruebaDatos) => Promise<void> }) {
  const [abierta, setAbierta] = useState(false)
  const [tipo, setTipo] = useState<PruebaSancion['tipo']>('foto')
  const [descripcion, setDescripcion] = useState('')
  const [archivo, setArchivo] = useState<PruebaSancion['archivo']>()
  const [error, setError] = useState<string | null>(null)
  if (!abierta) {
    return (
      <button className="boton boton--pequeno" style={{ alignSelf: 'flex-start', marginTop: 'var(--e2)' }} onClick={() => setAbierta(true)}>
        Agregar una prueba
      </button>
    )
  }
  return (
    <div className="tarjeta tarjeta--plana" style={{ marginTop: 'var(--e2)' }}>
      <div className="campo">
        <label htmlFor="tipo-prueba">Tipo de prueba</label>
        <select id="tipo-prueba" value={tipo} onChange={(e) => setTipo(e.target.value as PruebaSancion['tipo'])}>
          {(Object.keys(TIPOS_PRUEBA) as PruebaSancion['tipo'][]).map((t) => (
            <option key={t} value={t}>{TIPOS_PRUEBA[t]}</option>
          ))}
        </select>
      </div>
      <div className="campo">
        <label htmlFor="descripcion-prueba">Qué muestra</label>
        <textarea id="descripcion-prueba" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Video de la cámara del pasillo del piso 3, lunes 5 de octubre a las 6:10 p. m." />
      </div>
      <div className="campo">
        <label htmlFor="archivo-prueba">Archivo (opcional)</label>
        <input
          id="archivo-prueba"
          type="file"
          accept="application/pdf,image/*,text/plain"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (!f) return setArchivo(undefined)
            if (f.size > MAXIMO_ARCHIVO_DOCUMENTO_KB * 1024) {
              setError(`En el demo el archivo puede pesar hasta ${MAXIMO_ARCHIVO_DOCUMENTO_KB} KB.`)
              e.target.value = ''
              return
            }
            const lector = new FileReader()
            lector.onload = () => setArchivo({ nombre: f.name, tipo: f.type, datos: String(lector.result) })
            lector.readAsDataURL(f)
          }}
        />
        <span className="ayuda-campo">El propietario la ve en su app desde que la agregas, y tiene el plazo de descargos para pronunciarse.</span>
      </div>
      {error && <p className="acceso__error">{error}</p>}
      <button
        className="boton boton--primario boton--bloque"
        onClick={async () => {
          if (descripcion.trim().length < 10) return setError('Describe la prueba: qué muestra, de cuándo es y de dónde sale.')
          await alAgregar({ tipo, descripcion: descripcion.trim(), archivo })
          setAbierta(false)
          setDescripcion('')
          setArchivo(undefined)
        }}
      >
        Agregar y trasladar al propietario
      </button>
    </div>
  )
}

/** RN-499 — El órgano que decide las sanciones resuelve la solicitud, con su acta. */
function DecidirRecusacion({
  organo,
  alDecidir,
}: {
  organo: OrganoSancionador['organo']
  alDecidir: (datos: { acepta: boolean; motivo: string; acta: string; quienLleva?: string }) => Promise<void>
}) {
  const [motivo, setMotivo] = useState('')
  const [acta, setActa] = useState('')
  const [quienLleva, setQuienLleva] = useState('')
  return (
    <div className="tarjeta tarjeta--plana" style={{ marginTop: 'var(--e2)' }}>
      <span className="subtitulo">La decide {organo === 'consejo' ? 'el consejo' : 'la asamblea'}, antes de resolver el proceso.</span>
      <div className="campo">
        <label htmlFor="motivo-recusacion">Por qué se acepta o se niega</label>
        <textarea id="motivo-recusacion" value={motivo} onChange={(e) => setMotivo(e.target.value)} />
      </div>
      <div className="campo">
        <label htmlFor="acta-recusacion">Acta</label>
        <input id="acta-recusacion" value={acta} onChange={(e) => setActa(e.target.value)} placeholder="Acta 13 del 6 de diciembre de 2026" />
      </div>
      <div className="campo">
        <label htmlFor="quien-lleva">Si se acepta: quién lleva el caso desde ahora</label>
        <input id="quien-lleva" value={quienLleva} onChange={(e) => setQuienLleva(e.target.value)} placeholder="Un miembro del consejo" />
      </div>
      <div className="grupo-botones">
        <button className="boton boton--primario" onClick={() => void alDecidir({ acepta: true, motivo, acta, quienLleva })}>Aceptar</button>
        <button className="boton" onClick={() => void alDecidir({ acepta: false, motivo, acta })}>Negar</button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------

/** RN-500 — El paso que piden el reglamento o el manual antes de decidir, y qué artículo lo pide. */
function FormularioPasoPrevio({
  actual,
  alGuardar,
  alCerrar,
}: {
  actual: { paso: PasoPrevioSancion; respaldo: string }
  alGuardar: (datos: { paso: PasoPrevioSancion; respaldo: string }) => Promise<void>
  alCerrar: () => void
}) {
  const [paso, setPaso] = useState(actual.paso)
  const [respaldo, setRespaldo] = useState(actual.respaldo)
  const [error, setError] = useState<string | null>(null)
  return (
    <Modal titulo="¿Qué se hace antes de decidir?" descripcion="Lo que digan el reglamento, el manual de convivencia o la norma de este edificio." onCerrar={alCerrar}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const motivo = motivoPasoPrevioInvalido({ paso, respaldo })
          if (motivo) return setError(motivo)
          void alGuardar({ paso, respaldo })
        }}
      >
        <div className="campo">
          <label htmlFor="paso-previo">Antes de decidir</label>
          <select id="paso-previo" value={paso} onChange={(e) => setPaso(e.target.value as PasoPrevioSancion)}>
            {(Object.keys(NOMBRE_PASO_PREVIO) as PasoPrevioSancion[]).map((p) => (
              <option key={p} value={p}>{NOMBRE_PASO_PREVIO[p]}</option>
            ))}
          </select>
        </div>
        {paso !== 'ninguno' && (
          <div className="campo">
            <label htmlFor="respaldo-paso">¿Qué artículo lo pide?</label>
            <input id="respaldo-paso" value={respaldo} onChange={(e) => setRespaldo(e.target.value)} placeholder="Manual de convivencia, capítulo IX, artículo 2" />
          </div>
        )}
        {error && <p className="acceso__error">{error}</p>}
        <button className="boton boton--primario boton--bloque" type="submit">Guardar</button>
      </form>
    </Modal>
  )
}

/** RN-500 — Registrar el comité de convivencia o la conciliación, con su acta. Con acuerdo, se archiva. */
function PasoPrevio({
  paso,
  alRegistrar,
}: {
  paso: PasoPrevioSancion
  alRegistrar: (datos: { acta: string; acuerdo: boolean; texto: string }) => Promise<void>
}) {
  const [acta, setActa] = useState('')
  const [texto, setTexto] = useState('')
  return (
    <div className="tarjeta tarjeta--plana">
      <div className="campo">
        <label htmlFor="texto-paso">{paso === 'comite_convivencia' ? 'Qué se habló en el comité' : 'Qué se habló en la conciliación'}</label>
        <textarea id="texto-paso" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Se reunieron las partes y acordaron…" />
      </div>
      <div className="campo">
        <label htmlFor="acta-paso">Acta</label>
        <input id="acta-paso" value={acta} onChange={(e) => setActa(e.target.value)} placeholder="Acta del comité 2 del 3 de diciembre de 2026" />
      </div>
      <div className="grupo-botones">
        <button className="boton boton--primario" onClick={() => void alRegistrar({ acta, acuerdo: true, texto })}>Hubo acuerdo (se archiva)</button>
        <button className="boton" onClick={() => void alRegistrar({ acta, acuerdo: false, texto })}>No hubo acuerdo</button>
      </div>
    </div>
  )
}
