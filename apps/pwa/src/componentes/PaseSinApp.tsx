/**
 * RN-491 — El pase sin app de la visita ocasional (CU-R-10; Mary, 2026-12-02; decisión 22).
 * Doc: docs/casos-de-uso/residente.md#cu-r-10
 *
 * Quien invita le comparte a la visita un QR, como la entrada a un concierto: entra con él sin bajar la app.
 * Desde su entrada número 10 se le pide su cuenta de ALICE. El QR no cambia y vale mientras la autorización
 * esté vigente; en el producto lo firma el middleware.
 */

import { useDatos } from '../estado/DatosContext'
import { CodigoVisual, svgDelQr } from './CodigoVisual'
import { ENTRADAS_SIN_APP, codigoPaseSinApp } from '../dominio/reglas'
import type { Visitante } from '../dominio/tipos'

/** La imagen del QR en PNG, con el nombre debajo: lo que se manda por WhatsApp. */
async function imagenDelPase(visitante: Visitante): Promise<Blob | null> {
  const svg = svgDelQr(codigoPaseSinApp(visitante.id), 10)
  const imagen = new Image()
  imagen.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  await new Promise((listo) => {
    imagen.onload = listo
    imagen.onerror = listo
  })
  const lienzo = document.createElement('canvas')
  lienzo.width = imagen.width + 80
  lienzo.height = imagen.height + 140
  const ctx = lienzo.getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, lienzo.width, lienzo.height)
  ctx.drawImage(imagen, 40, 40)
  ctx.fillStyle = '#171935'
  ctx.font = 'bold 22px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(visitante.nombre, lienzo.width / 2, imagen.height + 85)
  ctx.font = '16px sans-serif'
  ctx.fillText('Pase de entrada · IDIKY', lienzo.width / 2, imagen.height + 115)
  return new Promise((listo) => lienzo.toBlob((b) => listo(b), 'image/png'))
}

export function PaseSinApp({ visitante }: { visitante: Visitante }) {
  const { mostrarAviso } = useDatos()
  const archivo = `pase-${visitante.nombre.toLowerCase().replace(/\s+/g, '-')}.png`

  async function compartir() {
    const blob = await imagenDelPase(visitante)
    if (!blob) return
    const file = new File([blob], archivo, { type: 'image/png' })
    const datos = { files: [file], title: 'Pase de entrada', text: `${visitante.nombre}: muestra este QR en la portería.` }
    if (navigator.canShare?.(datos)) {
      try {
        await navigator.share(datos)
        return
      } catch {
        // Si la persona cancela, no pasa nada.
        return
      }
    }
    // Sin «compartir» del teléfono, se descarga la imagen para mandarla.
    const enlace = document.createElement('a')
    enlace.href = URL.createObjectURL(blob)
    enlace.download = archivo
    enlace.click()
    URL.revokeObjectURL(enlace.href)
    mostrarAviso('Imagen del pase descargada: mándasela por WhatsApp.', 'exito')
  }

  return (
    <div className="columna" style={{ alignItems: 'center', gap: 'var(--e2)' }}>
      <CodigoVisual codigo={codigoPaseSinApp(visitante.id)} tamano={200} />
      <p className="subtitulo">
        Compártele este pase: entra con él sin bajar la app, como la entrada a un concierto. Desde su entrada{' '}
        {ENTRADAS_SIN_APP} se le pide su app de IDIKY.
      </p>
      <button className="boton boton--primario boton--bloque" onClick={() => void compartir()}>
        Compartir el pase
      </button>
    </div>
  )
}
