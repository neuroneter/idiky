/**
 * El ícono de información de una configuración con respaldo legal (Daniel, 2026-12-02; Mary, 2026-12-10).
 * Al tocarlo muestra qué hace, la norma que la respalda, con su cita y su enlace, y cuándo se verificó. Los
 * textos salen del catálogo `dominio/normas.ts`, nunca de la pantalla.
 */

import { useState } from 'react'
import { NORMAS, type ClaveNorma } from '../dominio/normas'
import { formatearFecha } from '../utilidades/formato'

export function InfoNorma({ clave }: { clave: ClaveNorma }) {
  const [abierta, setAbierta] = useState(false)
  const entrada = NORMAS[clave]
  return (
    <span className="info-norma">
      <button
        type="button"
        className="info-norma__boton"
        aria-label={`Qué dice la norma: ${entrada.titulo}`}
        aria-expanded={abierta}
        onClick={() => setAbierta((a) => !a)}
      >
        i
      </button>
      {abierta && (
        <span className="info-norma__ventana" role="note">
          <strong>{entrada.titulo}</strong>
          <span>{entrada.explicacion}</span>
          {entrada.citas.map((c) => (
            <span key={c.norma} className="info-norma__cita">
              <strong>{c.norma}</strong>
              <span>«{c.dice}»</span>
              {c.enlace && (
                <a href={c.enlace} target="_blank" rel="noreferrer">
                  Ver la fuente
                </a>
              )}
            </span>
          ))}
          <span className="tenue">Verificado el {formatearFecha(entrada.verificada)}</span>
        </span>
      )}
    </span>
  )
}
