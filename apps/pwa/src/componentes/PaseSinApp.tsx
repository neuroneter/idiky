/**
 * RN-491 — El pase sin app de la visita ocasional (CU-R-10; Mary, 2026-12-02; decisión 22).
 * Doc: docs/casos-de-uso/residente.md#cu-r-10
 *
 * El pase le llega a la visita **por WhatsApp**, con un enlace (RN-418 de BLOKY; Mary, 2026-12-04): al abrirlo
 * escribe su documento y ve el QR, sin instalar nada. Sin el celular de la visita no hay pase sin app.
 * Como en BLOKY (RN-409): el QR no cambia, **vale solo el día de la visita y sirve para una sola entrada**.
 * Desde su entrada número 10 ya **no se genera**: a quien invita se le dice que la invite con su celular,
 * para que entre con su cuenta de ALICE. En el producto lo firma el middleware.
 */

import { useState } from 'react'
import { useDatos } from '../estado/DatosContext'
import * as sel from '../datos/selectores'
import { CodigoVisual } from './CodigoVisual'
import { INTENTOS_PASE_WEB, celularOculto, codigoPaseSinApp, diaDelPaseSinApp, documentoCoincide, motivoPideApp } from '../dominio/reglas'
import { formatearFecha } from '../utilidades/formato'
import type { Visitante } from '../dominio/tipos'

export function PaseSinApp({ visitante }: { visitante: Visitante }) {
  const { bd, mostrarAviso } = useDatos()
  const [viendo, setViendo] = useState(false)
  const dia = diaDelPaseSinApp(visitante)
  const copropiedadId = sel.unidad(bd, visitante.unidadId)?.copropiedadId ?? ''
  const celular = sel.celularDeVisita(bd, visitante)
  // RN-491 — Desde la entrada 10 ya no se genera el QR: el aviso le sale a quien invita (como RN-409).
  const pideApp = motivoPideApp(sel.entradasDeDocumento(bd, copropiedadId, visitante.documento), 'invita')
  const usado = sel.paseSinAppUsado(bd, visitante.id)

  if (pideApp) {
    return (
      <div className="tarjeta tarjeta--alerta">
        <strong>Ya no se le genera el pase sin app</strong>
        <p className="subtitulo">{pideApp}</p>
      </div>
    )
  }
  if (usado) {
    return (
      <div className="tarjeta">
        <strong>El pase ya se usó</strong>
        <p className="subtitulo">Sirve para una sola entrada. Si vuelve otro día, créale otra visita.</p>
      </div>
    )
  }
  // RN-418 — Sin celular no hay pase sin app (Mary, 2026-12-04: «sí»).
  if (!celular) {
    return (
      <div className="tarjeta tarjeta--alerta">
        <strong>Sin celular no hay pase sin app</strong>
        <p className="subtitulo">El pase le llega a la visita por WhatsApp. Invítala con su celular.</p>
      </div>
    )
  }

  return (
    <div className="columna" style={{ gap: 'var(--e2)' }}>
      <p className="subtitulo">
        IDIKY le envió un WhatsApp al <strong>{celularOculto(celular)}</strong> con el enlace a su pase. Al abrirlo
        escribe su documento y ve el QR, sin instalar nada. Vale solo el {formatearFecha(dia)} y para una sola entrada.
      </p>
      <div className="grupo-botones">
        <button
          className="boton boton--pequeno"
          onClick={() => mostrarAviso('Se volvió a enviar el enlace. El anterior ya no sirve.', 'exito')}
        >
          Volver a enviar el enlace
        </button>
        <button className="boton boton--pequeno" onClick={() => setViendo((v) => !v)}>
          {viendo ? 'Ocultar' : 'Ver lo que recibe la visita'}
        </button>
      </div>
      {viendo && <PaginaDelPase visitante={visitante} dia={dia} edificio={sel.copropiedad(bd, copropiedadId)?.nombre ?? ''} />}
    </div>
  )
}

/**
 * RN-418 — La página del enlace, como la ve la visita: el edificio y el día; para ver el QR, su documento. A los
 * 5 documentos equivocados se bloquea. En el demo se muestra aquí; en el producto es una página web.
 */
function PaginaDelPase({ visitante, dia, edificio }: { visitante: Visitante; dia: string; edificio: string }) {
  const [documento, setDocumento] = useState('')
  const [errados, setErrados] = useState(0)
  const [abierto, setAbierto] = useState(false)
  const bloqueado = errados >= INTENTOS_PASE_WEB
  return (
    <div className="tarjeta tarjeta--plana columna" style={{ gap: 'var(--e2)', alignItems: 'center' }}>
      <strong>Tu pase para {edificio}</strong>
      <span className="subtitulo">{formatearFecha(dia)} · una sola entrada</span>
      {abierto ? (
        <CodigoVisual codigo={codigoPaseSinApp(visitante.id, dia)} tamano={200} />
      ) : bloqueado ? (
        <p className="acceso__error">El enlace se bloqueó. Pídele a quien te invitó que te lo envíe de nuevo.</p>
      ) : (
        <form
          className="columna"
          style={{ gap: 'var(--e2)', width: '100%' }}
          onSubmit={(e) => {
            e.preventDefault()
            if (documentoCoincide(documento, visitante.documento)) setAbierto(true)
            else setErrados((n) => n + 1)
          }}
        >
          <div className="campo" style={{ marginBottom: 0 }}>
            <label htmlFor="documento-pase">Tu número de documento</label>
            <input id="documento-pase" value={documento} onChange={(e) => setDocumento(e.target.value)} inputMode="numeric" />
            {errados > 0 && <span className="acceso__error">Ese no es el documento de la invitación.</span>}
          </div>
          <button className="boton boton--primario boton--bloque" type="submit">Ver mi pase</button>
        </form>
      )}
    </div>
  )
}
