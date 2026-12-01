/**
 * CU-R-13 — Votar los puntos del orden del dia de una asamblea.
 * CU-R-20 — Ver la citacion y el orden del dia.
 * Doc: docs/casos-de-uso/residente.md#cu-r-13
 *
 * Vale para la ordinaria y para la extraordinaria: en las dos se vota (Mary,
 * 2026-08-27).
 *
 * **Lo que esta pantalla no dice, a proposito: si el punto se aprobo.** Para eso
 * hacen falta la mayoria exigida y el quorum con que se instalo la asamblea, que
 * son las reglas que el equipo tiene pendientes (RN-28, T-10). Contar votos es
 * aritmetica y se puede hacer hoy; declarar aprobado es derecho, y eso no se
 * escribe de memoria. Por eso se muestra el conteo por coeficiente y nada mas.
 */

import { useState } from 'react'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import { useParams, useSearchParams } from 'react-router-dom'
import * as sel from '../../datos/selectores'
import { nombreCompleto } from '../../datos/selectores'
import {
  emitirVoto,
  enviarPoderEnPapel,
  marcarAsistencia,
  otorgarPoder,
  noUsarApoderadoEnAsamblea,
  revocarPoder,
} from '../../datos/repositorio'
import {
  admiteAsistencia,
  asistenciaDeUnidad,
  actaCongelada,
  actaDeAsamblea,
  contarVotacion,
  definicionModalidad,
  decisionAdmisibleEnLaSesion,
  mayoriaDelPunto,
  resultadoVotacion,
  baseDeVoto,
  unidadesNecesarias,
  sumaCoeficientes,
  etiquetaUnidad,
  formasDeAsistir,
  pesoDelVoto,
  poderEnCursoDeUnidad,
  herramientaDeEnlace,
  poderEsperandoValidacion,
  faltaAlPoder,
  motivoNoVotaPorMora,
  definicionMayoria,
  poderVigente,
  ultimoPoderRechazadoDeUnidad,
  puedeVotar,
  resumenAsistencia,
  yaVoto,
  quorumDeLaSesion,
} from '../../dominio/reglas'
import { formatearFechaHora } from '../../utilidades/formato'
import { BotonVolver } from '../../componentes/BotonVolver'
import { EstadoVacio } from '../../componentes/EstadoVacio'
import { Icono } from '../../componentes/Icono'
import { ChipAsamblea } from '../../componentes/Etiquetas'
import { Modal } from '../../componentes/Modal'
import { HojaCitacion } from '../../componentes/HojaCitacion'
import { HojaPoder } from '../../componentes/HojaPoder'
import { CapturaFoto } from '../../componentes/CapturaFoto'
import { HojaActa } from '../../componentes/HojaActa'
import type { FormaAsistencia, PuntoOrdenDelDia, Votacion } from '../../dominio/tipos'
import { Postulaciones } from '../../componentes/Postulaciones'
import { AntesDeLaAsamblea } from '../../componentes/AntesDeLaAsamblea'
import { ElegidosDelPunto } from '../../componentes/CargosDelEdificio'
import { MiCodigoDeEntrada } from '../../componentes/EntradaConQr'
import { motivoFueraDePlazoPoder, textoPlazoPoderes } from '../../dominio/reglas'

function formatearCoeficiente(coeficiente: number): string {
  return `${coeficiente.toFixed(4).replace(/0+$/, '').replace(/\.$/, '')} %`
}

export function AsambleaDetallePage() {
  const { bd, ejecutar, cargando } = useDatos()
  const { sesion } = useSesion()
  const { asambleaId } = useParams()
  // `null` cerrado; `'app'` lo otorga aqui (CU-R-23); `'foto'` envia el papel
  // firmado (CU-R-31). Un solo formulario, dos respaldos distintos.
  // RN-480 — Desde el inicio («A otra persona») llega con el formulario abierto.
  const [busqueda] = useSearchParams()
  const [dandoPoder, setDandoPoder] = useState<null | 'app' | 'foto'>(busqueda.get('dar-poder') ? 'app' : null)
  const [viendoHoja, setViendoHoja] = useState(false)
  const [viendoCitacion, setViendoCitacion] = useState(false)
  const [viendoActa, setViendoActa] = useState(false)
  if (!sesion) return null

  const asamblea = sel.asamblea(bd, asambleaId)
  if (!asamblea) {
    return (
      <>
        <div className="encabezado-pagina">
          <BotonVolver a="/app/asambleas" texto="Asambleas" />
        </div>
        <EstadoVacio
          titulo="Esa asamblea no existe"
          detalle="Puede que se haya cancelado. Vuelve al listado para ver las vigentes."
        />
      </>
    )
  }

  const unidad = sel.unidad(bd, sesion.unidadActivaId)
  const miRol = sel
    .residenciasDeUnidad(bd, sesion.unidadActivaId ?? '')
    .find((residencia) => residencia.personaId === sesion.personaId)?.rol
  const puedo = puedeVotar(miRol)
  const modalidadSesion = asamblea.modalidad
  const definicion = definicionModalidad(asamblea.modalidad)
  const formas = formasDeAsistir(asamblea.modalidad)
  const miAsistencia = asistenciaDeUnidad(bd.asistencias, asamblea.id, sesion.unidadActivaId ?? '')
  const resumen = resumenAsistencia(bd.asistencias, asamblea.id)
  const quorumMinimo = sel.copropiedad(bd, sesion.copropiedadId)?.quorumMinimo ?? 50
  const quorum = quorumDeLaSesion(asamblea, resumen, quorumMinimo)
  // Solo la aprobada: un borrador no está «a disposición», está a medio hacer.
  const acta = actaDeAsamblea(bd.actas, asamblea.id)
  const actaAprobada = acta && actaCongelada(acta) ? acta : undefined
  const documentoActa = actaAprobada?.documentoId
    ? bd.documentos.find((d) => d.id === actaAprobada.documentoId)
    : undefined
  // En curso: vigente **o por validar** (RN-96). El que espera no representa
  // todavia, pero ocupa el lugar: no se ofrece dar otro mientras tanto.
  // RN-309 — El plazo de los poderes del edificio.
  const plazoPoderes = sel.copropiedad(bd, sesion.copropiedadId)?.plazoPoderes
  const fueraDePlazo = motivoFueraDePlazoPoder(asamblea, plazoPoderes)
  const miPoder = poderEnCursoDeUnidad(bd.poderes, asamblea.id, sesion.unidadActivaId ?? '')
  const miPoderEsperando = !!miPoder && poderEsperandoValidacion(miPoder)
  // RN-217, RN-218 — Dado desde la app y le falta un paso: aceptarlo o recibirlo.
  const faltaMiPoder = miPoder && !miPoderEsperando ? faltaAlPoder(miPoder) : undefined
  const poderRechazado = ultimoPoderRechazadoDeUnidad(
    bd.poderes,
    asamblea.id,
    sesion.unidadActivaId ?? '',
  )
  const documentoCitacion = asamblea.citacionDocumentoId
    ? bd.documentos.find((d) => d.id === asamblea.citacionDocumentoId)
    : undefined
  const apoderado = miPoder ? sel.persona(bd, miPoder.apoderadoId) : undefined
  const documentoPoder = miPoder?.documentoId
    ? bd.documentos.find((d) => d.id === miPoder.documentoId)
    : undefined

  async function marcar(forma: FormaAsistencia) {
    if (!unidad) return
    await ejecutar(
      (base) =>
        marcarAsistencia(base, {
          asambleaId: asamblea!.id,
          unidadId: unidad.id,
          personaId: sesion!.personaId,
          forma,
        }),
      forma === 'presencial'
        ? 'Quedaste registrado en el salón.'
        : 'Quedaste registrado como conectado.',
    )
  }

  // Los puntos con la votación abierta: van de primero, en «Ahora se vota».
  const enVotacion = asamblea.ordenDelDia.filter((p) => p.seVota && sel.votacionDePunto(bd, p.id)?.estado === 'abierta')

  async function votar(votacion: Votacion, opcionId: string) {
    if (!unidad) return
    await ejecutar(
      (base) =>
        emitirVoto(base, {
          votacionId: votacion.id,
          unidadId: unidad.id,
          personaId: sesion!.personaId,
          opcionId,
        }),
      'Tu voto quedó registrado.',
    )
  }

  function bloqueVotacion(punto: PuntoOrdenDelDia) {
    const mayoria = mayoriaDelPunto(punto)
    const votacion = sel.votacionDePunto(bd, punto.id)
    if (!votacion) {
      return (
        <p className="subtitulo">
          La administración abrirá la votación de este punto durante la asamblea.
        </p>
      )
    }

    const votos = sel.votosDe(bd, votacion.id)
    const miVoto = yaVoto(votos, votacion.id, unidad?.id)
    // Si la unidad está representada, el voto es del apoderado (RN-30). Mostrar
    // los botones y rechazarlos después es peor que no mostrarlos: la persona
    // cree que votó. El repositorio lo rechaza igual (T-16).
    // Por validar no cuenta (RN-96): hasta que la administracion lo vea, vota
    // el propietario como si el poder no existiera.
    const representada =
      !!miPoder && poderVigente(miPoder) && miPoder.apoderadoId !== sesion!.personaId
    // RN-221 — Si el reglamento lo dice, la unidad en mora no vota.
    const porMora = unidad
      ? motivoNoVotaPorMora(sel.copropiedad(bd, sesion!.copropiedadId), sel.cuotasDeUnidad(bd, unidad.id))
      : undefined
    const conteo = contarVotacion(votacion, votos)
    // El resultado se calcula sobre la base que exige la ley: lo representado
    // para la simple, el edificio entero para la calificada (arts. 45 y 46).
    // RN-211 — Económica, por coeficiente; si no, en vivienda, una unidad un voto.
    const base = baseDeVoto(sel.copropiedad(bd, sesion!.copropiedadId), votacion)
    const porUnidad = base === 'unidad'
    const resultado = resultadoVotacion({
      conteo,
      mayoria,
      coeficienteRepresentado: resumen.coeficiente,
      coeficienteEdificio: sumaCoeficientes(sel.unidadesDe(bd, sesion!.copropiedadId)),
      baseDeVoto: base,
      unidadesRepresentadas: resumen.unidades,
      unidadesEdificio: sel.unidadesDe(bd, sesion!.copropiedadId).length,
    })
    const umbralTexto = porUnidad
      ? `al menos ${unidadesNecesarias(resultado.umbral, mayoria)} ${resultado.baseTexto}`
      : null
    const abierta = votacion.estado === 'abierta'
    // RN-94 — Si la sesión no puede tomar esta decisión, no hay voto que emitir.
    // Se pasa `{ modalidad }` y no `asamblea` porque esta es una declaración de
    // función —hoisted— y TypeScript no arrastra aquí el estrechamiento del
    // guard de arriba. Es lo que la regla necesita, además.
    const admisible = decisionAdmisibleEnLaSesion({ modalidad: modalidadSesion }, punto)

    return (
      <>
        <p style={{ margin: '0 0 var(--e2)' }}>
          <strong>{votacion.pregunta}</strong>
        </p>

        {/* **Qué mayoría exige, antes de votar y no después.** Saber que este
            punto necesita el 70 % del edificio cambia cómo se lee la papeleta:
            es la diferencia entre «opino» y «esto no va a pasar sin más gente».
            La Ley 675 se verificó el 2026-09-10 (arts. 45 y 46). */}
        {/* Mary, 2026-12-01 — Lo esencial en una línea; la explicación legal, plegada en «¿Por qué?»:
            en el celular, los párrafos de la ley tapaban el botón de votar. */}
        <p className="subtitulo" style={{ margin: '0 0 var(--e2)' }}>
          Se aprueba con{' '}
          <strong>
            {mayoria === 'simple'
              ? 'más de la mitad de lo presente en la asamblea'
              : mayoria === 'calificada'
                ? 'el 70 % de todo el edificio'
                : 'todo el edificio a favor'}
          </strong>
          . {porUnidad ? 'Cada unidad vale un voto.' : 'Cada voto pesa el coeficiente de la unidad.'}
        </p>
        <details className="por-que" style={{ marginBottom: 'var(--e3)' }}>
          <summary>¿Por qué?</summary>
        <div className="fila fila-inicio" style={{ margin: 'var(--e2) 0' }}>
          <span className="subtitulo">
            {definicionMayoria(mayoria).nombre}
          </span>
          {/* Cada mayoría dice su cifra una sola vez, y con la precisión que
              importa: la calificada **se alcanza** (70 %), la simple **se
              supera** (más de la mitad). Con exactamente la mitad, no pasa. */}
          <span className="subtitulo" style={{ textAlign: 'right' }}>
            {umbralTexto
              ? `${umbralTexto} (${definicionMayoria(mayoria).fuente})`
              : mayoria === 'simple'
                ? `más de ${formatearCoeficiente(resultado.umbral)} ${resultado.baseTexto} (art. 45)`
                : `${formatearCoeficiente(resultado.umbral)} ${resultado.baseTexto} (${definicionMayoria(mayoria).fuente})`}
          </span>
        </div>

        {/* RN-211 — Cómo se cuenta este punto, antes de votar: no es lo mismo
            que pese el coeficiente a que cada unidad valga un voto. */}
        <p className="tenue" style={{ fontSize: 'var(--texto-xs)', marginBottom: 'var(--e3)' }}>
          {porUnidad
            ? 'Decisión no económica: cada unidad vale un voto, sin importar su coeficiente (Corte Constitucional, sentencia C-522 de 2002).'
            : votacion.contenidoEconomico
              ? 'Decisión económica: el voto de cada unidad pesa su coeficiente (Ley 675 de 2001, art. 37).'
              : 'Decisión no económica en un edificio que, por su reglamento, vota por coeficiente.'}
        </p>
        </details>

        {/* RN-94 — **Antes que cualquier otra cosa.** Que la decisión no quepa
            en esta reunión no es un detalle del reglamento: lo que se votara
            aquí sería nulo, y quien va a votar tiene derecho a saberlo antes
            de opinar, no después de que alguien impugne. */}
        {!admisible.admisible && (
          <p className="acceso__nota" style={{ marginBottom: 'var(--e3)' }}>
            {admisible.motivo}
          </p>
        )}

        {votacion.estado === 'cerrada' && (
          <p className={resultado.aprobada ? 'chip chip--exito' : 'chip chip--error'}>
            {!admisible.admisible
              ? 'Sin efecto: esta sesión no podía tomar esta decisión'
              : resultado.aprobada
                ? `Aprobado: ${resultado.aprobada.texto}`
                : 'No alcanzó la mayoría exigida'}
          </p>
        )}

        {votacion.estado === 'abierta' && resultado.aprobada && admisible.admisible && (
          <p className="subtitulo" style={{ marginBottom: 'var(--e3)' }}>
            Con los votos de ahora, <strong>{resultado.aprobada.texto}</strong> ya supera el
            umbral. El resultado se fija al cerrar la votación.
          </p>
        )}

        {votacion.estado === 'preparada' && (
          <p className="subtitulo">
            La votación se abre cuando la asamblea se instale y el punto entre a discusión.
          </p>
        )}

        {abierta && !puedo && (
          <p className="subtitulo">
            Vota el propietario de la unidad. Puedes seguir la discusión, pero no votar este
            punto.
          </p>
        )}

        {/* RN-479 — Vota la unidad que está en la asamblea: primero se registra la llegada. */}
        {abierta && puedo && !miVoto && !miAsistencia && !representada && (
          <p className="acceso__nota">
            Para votar, primero registra tu llegada a la asamblea
            {formas.includes('presencial') ? ': muestra tu código en la entrada del salón' : ''}
            {formas.includes('virtual') ? (formas.includes('presencial') ? ', o entra a la reunión virtual' : ': entra a la reunión virtual') : ''}.
          </p>
        )}

        {abierta && puedo && !miVoto && (miAsistencia || representada) && (
          <div className="lista">
            {/* Representada: las opciones **se ven pero no se pulsan** (Mary,
                2026-09-10). Esconderlas dejaría a quien dio poder sin saber qué
                se está decidiendo en su unidad, que es información suya aunque
                no sea su voto. El repositorio lo rechaza igual (T-16). */}
            {votacion.opciones.map((opcion) => (
              <button
                key={opcion.id}
                className="tarjeta tarjeta--accion"
                disabled={cargando || representada || !!porMora || !admisible.admisible}
                onClick={() => void votar(votacion, opcion.id)}
              >
                <div className="fila">
                  <strong>{opcion.texto}</strong>
                  <Icono nombre="voto" tamano={18} />
                </div>
              </button>
            ))}
            {porMora ? (
              <p className="acceso__nota">{porMora}</p>
            ) : representada ? (
              <p className="subtitulo">
                Este punto lo vota{' '}
                <strong>{apoderado ? nombreCompleto(apoderado) : 'tu apoderado'}</strong>, que
                representa tu unidad. Si prefieres votar tú, revoca el poder arriba.
              </p>
            ) : (
              unidad && (
                <p className="subtitulo">
                  {porUnidad
                    ? 'Tu unidad vale un voto, igual que las demás. Una vez emitido no se cambia.'
                    : `Tu voto pesa ${formatearCoeficiente(pesoDelVoto(unidad))}, que es el coeficiente de tu unidad. Una vez emitido no se cambia.`}
                </p>
              )
            )}
          </div>
        )}

        {miVoto && (
          <div className="tarjeta tarjeta--plana tarjeta--exito">
            <div className="tarjeta__cuerpo">
              <Icono nombre="check" tamano={20} />
              <div className="columna">
                <strong>
                  Votaste {votacion.opciones.find((o) => o.id === miVoto.opcionId)?.texto}
                </strong>
                <span className="subtitulo">
                  {formatearFechaHora(miVoto.fecha)} ·{' '}
                  {porUnidad ? 'un voto de tu unidad' : `con un peso de ${formatearCoeficiente(miVoto.coeficiente)}`}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* El conteo se muestra siempre que haya votos: en una asamblea el
            resultado parcial es publico, se canta en voz alta. */}
        {conteo.unidadesVotantes > 0 && (
          <div style={{ marginTop: 'var(--e4)' }}>
            <div className="lista lista--compacta">
              {conteo.porOpcion.map((opcion) => (
                <div key={opcion.opcionId} className="columna" style={{ gap: 'var(--e1)' }}>
                  <div className="fila">
                    <span className="subtitulo">{opcion.texto}</span>
                    <strong className="numerico">
                      {porUnidad
                        ? `${opcion.unidades} ${opcion.unidades === 1 ? 'voto' : 'votos'}`
                        : formatearCoeficiente(opcion.coeficiente)}
                    </strong>
                  </div>
                  <div className="medidor">
                    <div
                      className="medidor__relleno"
                      style={{
                        width: porUnidad
                          ? `${conteo.unidadesVotantes > 0 ? (opcion.unidades / conteo.unidadesVotantes) * 100 : 0}%`
                          : `${conteo.coeficienteVotante > 0 ? (opcion.coeficiente / conteo.coeficienteVotante) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                    {opcion.unidades} {opcion.unidades === 1 ? 'unidad' : 'unidades'}
                  </span>
                </div>
              ))}
            </div>
            <div className="separador" />
            <span className="subtitulo">
              Han votado {conteo.unidadesVotantes}{' '}
              {conteo.unidadesVotantes === 1 ? 'unidad' : 'unidades'}, que suman{' '}
              {formatearCoeficiente(conteo.coeficienteVotante)} de coeficiente.
            </span>


          </div>
        )}
      </>
    )
  }

  return (
    <>
      <div className="encabezado-pagina">
        <BotonVolver a="/app/asambleas" texto="Asambleas" />
      </div>

      <div className="tarjeta tarjeta--marca">
        <div className="fila">
          <span className="subtitulo">
            {asamblea.tipo === 'ordinaria' ? 'Asamblea ordinaria' : 'Asamblea extraordinaria'}
          </span>
          <ChipAsamblea estado={asamblea.estado} />
        </div>
        <div className="columna" style={{ marginTop: 'var(--e2)' }}>
          <strong>{asamblea.titulo}</strong>
          <span className="subtitulo">{formatearFechaHora(asamblea.fechaHora)}</span>
          <span className="subtitulo">
            {definicion.texto}
            {asamblea.lugar ? ` · ${asamblea.lugar}` : ''}
          </span>
          <span className="subtitulo">{asamblea.citacion}</span>
        </div>
        {/* CU-R-20 — La citación que le llegó, la misma que firma la administración (RN-219). */}
        {documentoCitacion && (
          <div className="grupo-botones" style={{ marginTop: 'var(--e2)' }}>
            <button className="boton" onClick={() => setViendoCitacion(!viendoCitacion)}>
              <Icono nombre={viendoCitacion ? 'cerrar' : 'buscar'} tamano={16} />
              {viendoCitacion ? 'Ocultar la citación' : 'Ver la citación'}
            </button>
            {viendoCitacion && (
              <button className="boton boton--primario" onClick={() => window.print()}>
                Descargar PDF
              </button>
            )}
          </div>
        )}
      </div>

      {/* Solo se monta al verla: así no sale impresa junto con otra hoja. */}
      {documentoCitacion && viendoCitacion && (
        <div className="previsualizacion-hoja">
          <HojaCitacion
            asamblea={asamblea}
            documento={documentoCitacion}
            copropiedad={sel.copropiedad(bd, asamblea.copropiedadId)}
            administrador={sel.persona(bd, documentoCitacion.emitidoPor) ?? sel.administradorDe(bd)}
          />
        </div>
      )}

      {/* CU-R-21 — La sala, que cambia con la modalidad (ADR-0007).
          Idiky no transmite: enlaza la reunión que la copropiedad ya hace. Lo que
          sí es de Idiky —y por eso está aquí abajo, no allá— es la asistencia. */}
      {admiteAsistencia(asamblea) && (
        <div className="tarjeta">
          <div className="columna" style={{ gap: 'var(--e1)' }}>
            <strong>{definicion.texto}</strong>
            <span className="subtitulo">{definicion.detalle}</span>
          </div>

          {asamblea.lugar && (
            <div className="fila fila-inicio" style={{ marginTop: 'var(--e3)' }}>
              <span className="subtitulo">Dónde</span>
              <strong style={{ textAlign: 'right' }}>{asamblea.lugar}</strong>
            </div>
          )}

          {/* Se abre fuera de la app a propósito: el video es de un tercero, y
              fingir que es nuestro sería mentir sobre dónde están los datos. */}
          {asamblea.enlaceTransmision && (
            <a
              className="boton boton--primario boton--bloque"
              href={asamblea.enlaceTransmision}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 'var(--e3)' }}
            >
              {/* RN-98 — El botón dice a dónde va: a una reunión o a una
                  transmisión, y de qué herramienta. */}
              {(() => {
                const h = herramientaDeEnlace(asamblea.enlaceTransmision)
                if (!h || h.id === 'otra') return 'Entrar a la reunión'
                return h.unaVia ? `Ver la transmisión en ${h.nombre}` : `Entrar a ${h.nombre}`
              })()}
            </a>
          )}

          <div className="separador" />

          {!puedo ? (
            /* RN-51: vota y hace quórum el propietario. El arrendatario puede
               entrar a oír, pero su asistencia no suma coeficiente — y se le
               dice, en vez de esconderle el botón sin explicación. */
            <p className="subtitulo">
              Puedes entrar a la asamblea, pero la asistencia que cuenta para el quórum es la del
              propietario de la unidad.
            </p>
          ) : miAsistencia ? (
            <div className="columna" style={{ gap: 'var(--e2)' }}>
              <div className="fila">
                <span className="subtitulo">Tu asistencia</span>
                <span className="chip chip--exito">
                  {miAsistencia.forma === 'presencial' ? 'En el salón' : 'Conectado'}
                </span>
              </div>
              {formas.length > 1 && (
                <div className="grupo-botones">
                  {formas
                    .filter((forma) => forma !== miAsistencia!.forma)
                    .map((forma) => (
                      <button
                        key={forma}
                        className="boton boton--pequeno"
                        disabled={cargando}
                        onClick={() => marcar(forma)}
                      >
                        {forma === 'presencial' ? 'Me pasé al salón' : 'Me pasé a la reunión'}
                      </button>
                    ))}
                </div>
              )}
            </div>
          ) : (
            <div className="columna" style={{ gap: 'var(--e2)' }}>
              <span className="subtitulo">
                Marca tu asistencia: es la que cuenta para el quórum, no la lista de la reunión.
              </span>
              <div className="grupo-botones">
                {formas.map((forma) => (
                  <button
                    key={forma}
                    className="boton boton--primario"
                    disabled={cargando}
                    onClick={() => marcar(forma)}
                  >
                    {forma === 'presencial' ? 'Estoy en el salón' : 'Estoy conectado'}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="separador" />

          {/* Ya se dice si hay quórum: la Ley 675 se verificó el 2026-09-10
              (arts. 41 y 45). Va **con el artículo**, porque un veredicto sin
              su regla es un número que nadie puede comprobar. */}
          <div className={`fila ${quorum ? '' : ''}`} style={{ marginBottom: 'var(--e2)' }}>
            <strong>{quorum ? 'Hay quórum' : 'Todavía no hay quórum'}</strong>
            <span className={quorum ? 'chip chip--exito' : 'chip chip--alerta'}>
              {asamblea.numeroConvocatoria === 2 ? 'Segunda convocatoria' : 'Primera'}
            </span>
          </div>
          <span className="subtitulo">
            {asamblea.numeroConvocatoria === 2
              ? 'En segunda convocatoria basta un número plural de propietarios (Ley 675, art. 41).'
              : `Hace falta más del ${quorumMinimo} % de los coeficientes y al menos dos propietarios (Ley 675, art. 45).`}
          </span>

          <div className="lista lista--compacta">
            <div className="fila">
              <span className="subtitulo">Unidades presentes</span>
              <strong className="numerico">{resumen.unidades}</strong>
            </div>
            <div className="fila">
              <span className="subtitulo">Coeficiente reunido</span>
              <strong className="numerico">{formatearCoeficiente(resumen.coeficiente)}</strong>
            </div>
            {asamblea.modalidad === 'mixta' && (
              <div className="fila">
                <span className="subtitulo">Cómo asisten</span>
                <span className="subtitulo">
                  {resumen.presenciales} en el salón · {resumen.virtuales} conectadas
                </span>
              </div>
            )}
          </div>

          {/* RN-92 — Se dice, porque es la duda razonable de quien está
              conectado: si desde el sofá cuenta igual. Cuenta igual. */}
          {asamblea.modalidad !== 'presencial' && (
            <span className="subtitulo">
              Conectado cuentas igual que en el salón: tu unidad pesa lo mismo (Ley 675, art. 42).
            </span>
          )}

          {asamblea.enlaceTransmision && (
            <p className="acceso__nota" style={{ marginTop: 'var(--e3)' }}>
              {/* RN-98 — Cómo intervenir cambia con la herramienta; dónde
                  votar, no. */}
              {herramientaDeEnlace(asamblea.enlaceTransmision)?.comoIntervenir}{' '}
              Las votaciones se hacen <strong>aquí</strong>, no en la{' '}
              {herramientaDeEnlace(asamblea.enlaceTransmision)?.unaVia ? 'transmisión' : 'reunión'}.
              Vuelve a esta pantalla cuando se abra un punto a votación.
            </p>
          )}
        </div>
      )}

      {/* Mary, 2026-12-01 — **Ahora se vota**, justo después de registrar la llegada (sin ella no se vota,
          RN-479): en el celular, el punto abierto quedaba cuatro pantallas más abajo. Aquí va la votación completa; en el orden del día, ese punto lo remite aquí. */}
      {enVotacion.map((punto) => (
        <div key={punto.id} className="tarjeta tarjeta--ahora-se-vota" aria-label="Ahora se vota">
          <span className="ahora-se-vota__titulo">Ahora se vota · punto {punto.orden}</span>
          <strong style={{ display: 'block', margin: 'var(--e1) 0 var(--e2)' }}>{punto.titulo}</strong>
          {bloqueVotacion(punto)}
        </div>
      ))}

      {/* CU-R-23 — Dar poder desde la app. Aparece antes del orden del día
          porque es una decisión sobre **si vas o no vas**: quien la toma, la
          toma antes de leer los puntos, no después. */}
      {puedo && !!unidad && asamblea.estado !== 'cerrada' && asamblea.estado !== 'cancelada' && (
        <div className="tarjeta">
          {miPoder && miPoderEsperando ? (
            /* CU-R-31 — Enviado en foto y todavia sin validar (RN-96). Se dice
               lo que vale hoy —nada aun— y quien lo destraba. */
            <div className="columna" style={{ gap: 'var(--e2)' }}>
              <div className="fila">
                <strong>Poder enviado, por validar</strong>
                <span className="chip chip--info">Por validar</span>
              </div>
              <span className="subtitulo">
                La administración tiene que ver la foto del poder firmado antes de que{' '}
                {apoderado ? nombreCompleto(apoderado) : 'tu apoderado'} pueda votar por{' '}
                {etiquetaUnidad(unidad)}. <strong>Mientras tanto votas tú.</strong>
              </span>
              <button className="boton boton--primario" onClick={() => setViendoHoja(!viendoHoja)}>
                <Icono nombre={viendoHoja ? 'cerrar' : 'buscar'} tamano={16} />
                {viendoHoja ? 'Ocultar el poder' : 'Ver lo que enviaste'}
              </button>
              <button
                className="boton"
                disabled={cargando}
                onClick={() =>
                  void ejecutar(
                    (base) => revocarPoder(base, { poderId: miPoder!.id }),
                    'Poder retirado. Puedes enviar otro.',
                  )
                }
              >
                Retirar el poder
              </button>
            </div>
          ) : miPoder && faltaMiPoder ? (
            /* T-46 — Dado y todavía sin aceptar o sin recibir (RN-217, RN-218). */
            <div className="columna" style={{ gap: 'var(--e2)' }}>
              <div className="fila">
                <strong>Poder dado, en trámite</strong>
                <span className="chip chip--info">
                  {faltaMiPoder === 'aceptacion' ? 'Falta que lo acepte' : 'Falta la administración'}
                </span>
              </div>
              <span className="subtitulo">
                {faltaMiPoder === 'aceptacion'
                  ? <>{apoderado ? nombreCompleto(apoderado) : 'Tu apoderado'} tiene que aceptarlo en su app, y la administración darlo por recibido.</>
                  : <>La administración tiene que darlo por recibido.</>}{' '}
                <strong>Mientras tanto votas tú.</strong>
              </span>
              <button
                className="boton"
                disabled={cargando}
                onClick={() =>
                  void ejecutar(
                    (base) => revocarPoder(base, { poderId: miPoder!.id }),
                    'Poder retirado. Puedes dar otro.',
                  )
                }
              >
                Retirar el poder
              </button>
            </div>
          ) : miPoder ? (
            <div className="columna" style={{ gap: 'var(--e2)' }}>
              <div className="fila">
                <strong>Tu unidad la representa alguien más</strong>
                <span className="chip chip--alerta">Con poder</span>
              </div>
              <span className="subtitulo">
                {apoderado ? nombreCompleto(apoderado) : 'Apoderado'} vota por{' '}
                {etiquetaUnidad(unidad)} en esta asamblea.
              </span>
              {documentoPoder && (
                <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                  {documentoPoder.numero} · código {documentoPoder.codigoVerificacion}
                </span>
              )}
              <button className="boton boton--primario" onClick={() => setViendoHoja(!viendoHoja)}>
                <Icono nombre={viendoHoja ? 'cerrar' : 'buscar'} tamano={16} />
                {viendoHoja ? 'Ocultar el poder' : 'Ver el poder'}
              </button>
              {/* RN-227 — El del apoderado permanente no se revoca aquí: se quita
                  para esta asamblea, y en las demás sigue. */}
              {miPoder.permanente ? (
                <>
                  <span className="subtitulo">
                    {miPoder.porInmobiliaria ? 'Es tu inmobiliaria' : 'Es tu apoderado permanente'}: lo cambias en Mi unidad.
                  </span>
                  <button
                    className="boton"
                    disabled={cargando}
                    onClick={() =>
                      void ejecutar(
                        (base) => noUsarApoderadoEnAsamblea(base, { poderId: miPoder!.id, personaId: sesion!.personaId }),
                        'Listo: en esta asamblea votas tú. En las demás te sigue representando.',
                      )
                    }
                  >
                    Esta vez voy yo
                  </button>
                </>
              ) : (
                // RN-309 — Fuera de plazo no se revoca: el poder queda para esta reunión.
                fueraDePlazo ? (
                  <span className="subtitulo">El plazo para revocar ya se cerró: el poder queda para esta reunión.</span>
                ) : (
                <button
                  className="boton"
                  disabled={cargando}
                  onClick={() =>
                    void ejecutar(
                      (base) => revocarPoder(base, { poderId: miPoder!.id }),
                      'Poder revocado. Vuelves a votar tú.',
                    )
                  }
                >
                  Revocar el poder
                </button>
                )
              )}
            </div>
          ) : (
            <div className="columna" style={{ gap: 'var(--e2)' }}>
              <strong>¿No puedes asistir?</strong>
              <span className="subtitulo">
                Puedes dar poder a alguien para que vote por tu unidad. No tiene que vivir aquí
                ni ser copropietario. Se recibe {textoPlazoPoderes(plazoPoderes)}.
              </span>
              {/* CU-R-31 — El rechazo se muestra con su motivo: es lo que hay
                  que corregir para volver a enviarlo. No se borra (RN-61). */}
              {poderRechazado?.aceptacion?.estado === 'no_aceptado' ? (
                <p className="acceso__nota">
                  {sel.persona(bd, poderRechazado.apoderadoId)
                    ? nombreCompleto(sel.persona(bd, poderRechazado.apoderadoId)!)
                    : 'Tu apoderado'}{' '}
                  <strong>no aceptó</strong> el poder
                  {poderRechazado.aceptacion.motivo ? `: «${poderRechazado.aceptacion.motivo}»` : ''}. Puedes
                  dárselo a otra persona.
                </p>
              ) : poderRechazado && (
                <p className="acceso__nota">
                  La administración <strong>no validó</strong> el poder que enviaste
                  {poderRechazado.validacion?.motivo
                    ? `: «${poderRechazado.validacion.motivo}»`
                    : ''}
                  . Puedes corregirlo y enviarlo de nuevo.
                </p>
              )}
              {/* RN-309 — Fuera de plazo no se ofrece: no se muestra lo que no se puede hacer. */}
              {fueraDePlazo ? (
                <p className="acceso__nota">{fueraDePlazo}</p>
              ) : (
              <div className="grupo-botones">
                <button className="boton boton--primario" onClick={() => setDandoPoder('app')}>
                  Dar poder
                </button>
                {/* La tercera puerta (Mary, 2026-09-17): el papel firmado, en
                    foto, sin llevarlo a la administración. */}
                <button className="boton" onClick={() => setDandoPoder('foto')}>
                  <Icono nombre="camara" tamano={16} />
                  Enviar el poder firmado
                </button>
              </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* La hoja del poder. Fuera de la previsualización no se ve en pantalla:
          es lo que sale al imprimir (ADR-0006). */}
      {miPoder && (
        <div className={viendoHoja ? 'previsualizacion-hoja' : undefined}>
          <HojaPoder
            poder={miPoder}
            documento={documentoPoder}
            copropiedad={sel.copropiedad(bd, sesion.copropiedadId)}
            asamblea={asamblea}
            unidad={unidad}
            otorgante={sel.persona(bd, miPoder.otorgadoPor)}
            apoderado={apoderado}
          />
          {/* La foto que se envio, debajo de la hoja: es lo que la administracion
              va a mirar, y quien la mando tiene que poder verla igual. */}
          {viendoHoja && miPoder.soporte && (
            <img
              src={miPoder.soporte.imagen}
              alt="Poder firmado"
              style={{
                width: '100%',
                borderRadius: 'var(--radio-sm)',
                border: '1px solid var(--color-borde)',
                marginTop: 'var(--e2)',
              }}
            />
          )}
        </div>
      )}

      {dandoPoder && unidad && !miPoder && !fueraDePlazo && (
        <FormularioDarPoder
          modo={dandoPoder}
          unidad={etiquetaUnidad(unidad)}
          alCerrar={() => setDandoPoder(null)}
          alOtorgar={async ({ imagen, ...datos }) => {
            const comunes = {
              asambleaId: asamblea!.id,
              unidadId: unidad.id,
              otorgadoPor: sesion!.personaId,
              ...datos,
            }
            const hecho =
              dandoPoder === 'foto'
                ? await ejecutar(
                    (base) => enviarPoderEnPapel(base, { ...comunes, imagen: imagen ?? '' }),
                    'Poder enviado. La administración lo valida y te avisamos; mientras tanto votas tú.',
                  )
                : await ejecutar(
                    (base) => otorgarPoder(base, comunes),
                    'Poder otorgado. Quien lo recibe ya puede votar por tu unidad.',
                  )
            if (hecho) setDandoPoder(null)
          }}
        />
      )}

      {/* CU-A-20 · Ley 675 art. 47: el administrador debe **poner el acta a
          disposición** de los residentes. Aquí «a disposición» es literal. */}
      {actaAprobada && (
        <div className="tarjeta">
          <div className="columna" style={{ gap: 'var(--e2)' }}>
            <div className="fila">
              <strong>Acta de la asamblea</strong>
              <span className="chip chip--exito">Aprobada</span>
            </div>
            {documentoActa && (
              <span className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
                {documentoActa.numero} · código {documentoActa.codigoVerificacion}
              </span>
            )}
            <button
              className="boton boton--primario"
              onClick={() => setViendoActa(!viendoActa)}
            >
              <Icono nombre={viendoActa ? 'cerrar' : 'buscar'} tamano={16} />
              {viendoActa ? 'Ocultar el acta' : 'Ver el acta'}
            </button>
          </div>
        </div>
      )}

      {actaAprobada && (
        <div className={viendoActa ? 'previsualizacion-hoja' : undefined}>
          <HojaActa
            acta={actaAprobada}
            cargos={bd.cargosElegidos}
            postulaciones={bd.postulaciones}
            documento={documentoActa}
            copropiedad={sel.copropiedad(bd, sesion.copropiedadId)}
            asamblea={asamblea}
            asistencias={bd.asistencias}
            personaDe={(id) => sel.persona(bd, id)}
            unidadDe={(id) => sel.unidad(bd, id)}
            votacionDePunto={(puntoId) => sel.votacionDePunto(bd, puntoId)}
            anuladasDePunto={(puntoId) => sel.votacionesAnuladasDePunto(bd, puntoId)}
            votosDe={(votacionId) => sel.votosDe(bd, votacionId)}
            presidente={sel.persona(bd, actaAprobada.presidenteId ?? '')}
            secretario={sel.persona(bd, actaAprobada.secretarioId ?? '')}
            coeficienteEdificio={sumaCoeficientes(sel.unidadesDe(bd, sesion.copropiedadId))}
            unidadesEdificio={sel.unidadesDe(bd, sesion.copropiedadId).length}
            quorumMinimo={quorumMinimo}
          />
        </div>
      )}

      {/* RN-474 — El código para entrar al salón. */}
      <MiCodigoDeEntrada asamblea={asamblea} esPropietario={puedo} />

      {/* RN-473 — Lo que se lee y se pregunta antes de ir. */}
      <AntesDeLaAsamblea asamblea={asamblea} modo="residente" rol={miRol} />

      <div className="pila">
        <span className="titulo-seccion">Orden del día</span>
        {asamblea.ordenDelDia.map((punto) => (
          <div key={punto.id} className="tarjeta">
            <div className="fila">
              <span className="subtitulo numerico">Punto {punto.orden}</span>
              {punto.seVota ? (
                <span className="chip chip--marca">Se vota</span>
              ) : (
                <span className="chip">Informativo</span>
              )}
            </div>
            <div className="columna" style={{ marginTop: 'var(--e2)' }}>
              <strong>{punto.titulo}</strong>
              <span className="subtitulo">{punto.descripcion}</span>
            </div>
            {/* RN-472 — Si es una elección: quién se postula, y postularse. */}
            <Postulaciones asamblea={asamblea} punto={punto} modo="residente" rol={miRol} />
            {punto.seVota && (
              <>
                <div className="separador" />
                {enVotacion.some((p) => p.id === punto.id) ? (
                  <p className="subtitulo">Se está votando: está arriba, en «Ahora se vota».</p>
                ) : (
                  bloqueVotacion(punto)
                )}
                {/* RN-477 — Si fue una elección: quiénes quedaron. */}
                <ElegidosDelPunto asamblea={asamblea} punto={punto} modo="residente" />
              </>
            )}
          </div>
        ))}
      </div>

      {/* Cómo se cuenta, en una línea: cada punto lo dice arriba, y aquí va la
          regla completa para quien quiera saber de dónde sale (RN-211). */}
      <p className="tenue" style={{ fontSize: 'var(--texto-xs)' }}>
        Las decisiones económicas se cuentan por coeficiente (Ley 675 de 2001, art. 37); en un
        conjunto de vivienda, las demás se cuentan un voto por unidad (Corte Constitucional,
        C-522 de 2002). Un punto se aprueba con la mayoría que exige (arts. 45 y 46) y si la
        asamblea tiene quórum.
      </p>
    </>
  )
}

// ---------------------------------------------------------------------------

/**
 * Dar poder desde la app (CU-R-23).
 *
 * **No pide una foto de nada**, y esa es la diferencia con el camino del papel:
 * aquí lo que respalda el poder es que **quien lo otorga está autenticado** —es
 * su voto y lo está cediendo él—. Idiky emite el documento y le da su número.
 */
/**
 * Un formulario, dos respaldos. En modo `app` el poder lo respalda la sesion
 * (CU-R-23); en modo `foto`, el papel firmado que se adjunta (CU-R-31) y que la
 * administracion tiene que validar (RN-96). Los datos del apoderado son los
 * mismos: lo que cambia es que se le pide a la persona y que se le dice.
 */
function FormularioDarPoder({
  modo,
  unidad,
  alOtorgar,
  alCerrar,
}: {
  modo: 'app' | 'foto'
  unidad: string
  alOtorgar: (datos: {
    nombresApoderado: string
    apellidosApoderado: string
    documentoApoderado: string
    telefonoApoderado?: string
    imagen?: string
  }) => Promise<void>
  alCerrar: () => void
}) {
  const [nombres, setNombres] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [documento, setDocumento] = useState('')
  const [telefono, setTelefono] = useState('')
  const [imagen, setImagen] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const conFoto = modo === 'foto'

  return (
    <Modal
      titulo={conFoto ? 'Enviar el poder firmado' : 'Dar poder'}
      descripcion={`Alguien más votará por ${unidad} en esta asamblea.`}
      onCerrar={alCerrar}
    >
      <form
        onSubmit={(evento) => {
          evento.preventDefault()
          setError(null)
          if (conFoto && !imagen) {
            setError('Falta la foto del poder firmado: es lo que la administración va a validar.')
            return
          }
          if (nombres.trim().length < 2 || apellidos.trim().length < 2) {
            setError('Escribe el nombre completo de quien va a representarte.')
            return
          }
          if (documento.trim().length < 5) {
            setError('Falta su documento de identidad: es con lo que se identifica en la asamblea.')
            return
          }
          void alOtorgar({
            nombresApoderado: nombres.trim(),
            apellidosApoderado: apellidos.trim(),
            documentoApoderado: documento.trim(),
            telefonoApoderado: telefono.trim() || undefined,
            imagen: conFoto ? (imagen ?? undefined) : undefined,
          })
        }}
      >
        {/* La foto va primero, como en la puerta del administrador (CU-A-19):
            es lo que hace válido el poder, y pedirla al final invita a
            escribir de memoria y buscar el papel después. */}
        {conFoto && (
          <CapturaFoto
            etiqueta="Foto del poder firmado"
            ayuda="El documento completo y legible, con la firma. Es lo que la administración va a mirar."
            valor={imagen}
            alCambiar={setImagen}
          />
        )}

        <div className="fila-campos">
          <div className="campo">
            <label htmlFor="nombres-poder">Nombres</label>
            <input
              id="nombres-poder"
              value={nombres}
              onChange={(evento) => setNombres(evento.target.value)}
            />
          </div>
          <div className="campo">
            <label htmlFor="apellidos-poder">Apellidos</label>
            <input
              id="apellidos-poder"
              value={apellidos}
              onChange={(evento) => setApellidos(evento.target.value)}
            />
          </div>
        </div>

        <div className="campo">
          <label htmlFor="documento-poder">Documento de identidad</label>
          <input
            id="documento-poder"
            inputMode="numeric"
            value={documento}
            onChange={(evento) => setDocumento(evento.target.value)}
          />
          <span className="ayuda-campo">
            No tiene que vivir aquí ni ser copropietario. Si no está en Idiky, se le crea una
            cuenta que existe solo para esta asamblea.
          </span>
        </div>

        <div className="campo">
          <label htmlFor="telefono-poder">Su celular (opcional)</label>
          <input
            id="telefono-poder"
            value={telefono}
            onChange={(evento) => setTelefono(evento.target.value)}
            placeholder="+57 300 000 0000"
          />
        </div>

        {/* Se dice qué respalda el poder, porque es lo que la persona se está
            preguntando: «¿y esto vale?». Y se dice lo que todavía no hay. */}
        {conFoto ? (
          <p className="acceso__nota">
            El poder <strong>no vale hasta que la administración lo valide</strong>: tiene que
            ver la foto, como si le hubieras llevado el papel. Mientras tanto votas tú. Si lo
            rechaza, verás el motivo aquí y podrás enviarlo de nuevo.
          </p>
        ) : (
          <p className="acceso__nota">
            El poder queda a tu nombre y con su número, porque lo estás otorgando tú desde tu
            cuenta. <strong>La descarga en PDF llega con la versión real</strong> (ADR-0006).
          </p>
        )}

        {error && <p className="acceso__error">{error}</p>}

        <button className="boton boton--primario boton--bloque" type="submit">
          {conFoto ? 'Enviar a la administración' : 'Dar el poder'}
        </button>
      </form>
    </Modal>
  )
}
