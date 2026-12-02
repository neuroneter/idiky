/**
 * RN-403 — Los pisos de una unidad: si es dúplex, qué otros pisos ocupa y si tiene otra entrada (CU-A-02;
 * Daniel, 2026-12-01; Mary, 2026-12-02). El número sigue siendo el del piso de su entrada principal.
 * Es información: no cambia coeficiente, cartera ni voto.
 */

import { useState } from 'react'
import { useDatos } from '../../estado/DatosContext'
import { useSesion } from '../../estado/SesionContext'
import { configurarPisosDeUnidad } from '../../datos/repositorio'
import { pisoDeUnidad, textoDuplex } from '../../dominio/reglas'
import type { Unidad } from '../../dominio/tipos'

export function PisosDeUnidad({ unidad }: { unidad: Unidad }) {
  const { ejecutar, cargando } = useDatos()
  const { sesion } = useSesion()
  const [editando, setEditando] = useState(false)
  const [otros, setOtros] = useState((unidad.otrosPisos ?? []).join(', '))
  const [otraEntrada, setOtraEntrada] = useState(unidad.otraEntrada ? String(unidad.otraEntrada) : '')
  if (!sesion) return null
  const duplex = textoDuplex(unidad)

  return (
    <div className="tarjeta tarjeta--plana">
      <div className="fila">
        <span>
          <strong>Piso {pisoDeUnidad(unidad)}</strong>
          <span className="subtitulo"> · {duplex ?? 'Un solo piso'}</span>
        </span>
        {!editando && (
          <button className="boton boton--pequeno" onClick={() => setEditando(true)}>
            {duplex ? 'Cambiar' : 'Es un dúplex'}
          </button>
        )}
      </div>
      {editando && (
        <div className="pila" style={{ marginTop: 'var(--e2)' }}>
          <div className="fila-campos">
            <div className="campo">
              <label htmlFor="otros-pisos">Otros pisos que ocupa</label>
              <input id="otros-pisos" inputMode="numeric" placeholder="Ej: 6" value={otros} onChange={(e) => setOtros(e.target.value)} />
            </div>
            <div className="campo">
              <label htmlFor="otra-entrada">Otra entrada por el piso (opcional)</label>
              <input id="otra-entrada" inputMode="numeric" value={otraEntrada} onChange={(e) => setOtraEntrada(e.target.value)} />
            </div>
          </div>
          <span className="ayuda-campo">
            El número de la unidad sale del piso de su entrada principal. Para volverla de un solo piso, deja vacíos los otros pisos.
          </span>
          <div className="grupo-botones">
            <button
              className="boton boton--primario boton--pequeno"
              disabled={cargando}
              onClick={async () => {
                const hecho = await ejecutar(
                  (base) =>
                    configurarPisosDeUnidad(base, {
                      unidadId: unidad.id,
                      personaId: sesion.personaId,
                      otrosPisos: otros.split(/[,\s]+/).filter(Boolean).map(Number),
                      otraEntrada: otraEntrada ? Number(otraEntrada) : undefined,
                    }),
                  'Pisos de la unidad guardados.',
                )
                if (hecho) setEditando(false)
              }}
            >
              Guardar
            </button>
            <button className="boton boton--pequeno" onClick={() => setEditando(false)}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
