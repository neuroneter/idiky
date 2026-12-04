/**
 * RN-419 y RN-420 de Daniel, adoptadas por Mary el 2026-12-04 («de acuerdo con Daniel»): la portería corrige la
 * unidad, quien recibe dice cómo llegó, y el paquete que no aparece.
 */

import { entrarComo, expect, test } from './base'

test('la portería corrige la unidad, el residente dice cómo llegó y el que no aparece sigue a PQRS (RN-419, RN-420)', async ({ page }) => {
  await page.goto('/')
  const r = await page.evaluate(async () => {
    const repo = await import('/src/datos/repositorio.ts')
    let bd = await repo.cargar()
    const intento = (f: () => Promise<unknown>) => f().then(() => 'ok', (e) => e.message as string)
    const pendiente = bd.correspondencia.find((c) => c.estado === 'en_porteria' && c.unidadId === 'uni-torre1-402')!
    // La portería la tenía en otra unidad: la cambia y queda el rastro.
    bd = (await repo.cambiarUnidadCorrespondencia(bd, { correspondenciaId: pendiente.id, unidadId: 'uni-torre1-301', personaId: 'per-porteria' })).bd
    bd = (await repo.cambiarUnidadCorrespondencia(bd, { correspondenciaId: pendiente.id, unidadId: 'uni-torre1-402', personaId: 'per-porteria' })).bd
    const cambios = bd.correspondencia.find((c) => c.id === pendiente.id)!.cambiosUnidad!.length
    // No aparece: la unidad deja la novedad y la portería la cierra.
    bd = (await repo.dejarNovedadCorrespondencia(bd, { correspondenciaId: pendiente.id, personaId: 'per-1', autor: 'unidad', texto: 'Fui a portería y no estaba.' })).bd
    bd = (await repo.cerrarNovedadCorrespondencia(bd, { correspondenciaId: pendiente.id, personaId: 'per-porteria', aparecio: false })).bd
    const despues = await intento(() => repo.dejarNovedadCorrespondencia(bd, { correspondenciaId: pendiente.id, personaId: 'per-1', autor: 'unidad', texto: 'Sigue sin aparecer.' }))
    // Otro: llega con un problema, y la nota es obligatoria.
    const otro = bd.correspondencia.find((c) => c.estado === 'en_porteria' && c.id !== pendiente.id && c.unidadId === 'uni-torre1-402')
    let sinNota = 'sin paquete', nota = ''
    if (otro) {
      sinNota = await intento(() => repo.confirmarRecepcionCorrespondencia(bd, { correspondenciaId: otro.id, personaId: 'per-1', recepcion: 'con_problema' }))
      bd = (await repo.confirmarRecepcionCorrespondencia(bd, { correspondenciaId: otro.id, personaId: 'per-1', recepcion: 'con_problema', nota: 'La caja llegó abierta.' })).bd
      nota = bd.correspondencia.find((c) => c.id === otro.id)!.notaRecepcion ?? ''
    }
    return { cambios, estado: bd.correspondencia.find((c) => c.id === pendiente.id)!.novedadEstado, despues, sinNota, nota, hayOtro: !!otro }
  })
  expect(r).toMatchObject({ cambios: 2, estado: 'no_aparecio' })
  expect(r.despues).toMatch(/PQRS/)
  if (r.hayOtro) {
    expect(r.sinNota).toMatch(/Cuenta qué encontraste/)
    expect(r.nota).toBe('La caja llegó abierta.')
  }

  await entrarComo(page, /Maria Camila Restrepo/)
  await page.goto('/#/app/correspondencia')
  await expect(page.getByRole('button', { name: 'No aparece' }).first()).toBeVisible()
})
