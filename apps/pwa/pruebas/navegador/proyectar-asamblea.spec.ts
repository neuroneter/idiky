/**
 * RN-486 — La pantalla para proyectar la asamblea en el salón (CU-A-18; Mary, 2026-12-01).
 */

import { entrarComo, expect, test } from './base'

test('qué se proyecta: lo último que pasó, abierta o cerrada (RN-486)', async ({ page }) => {
  await page.goto('/')
  const r = await page.evaluate(async () => {
    const { puntoEnPantalla } = await import('/src/dominio/reglas.ts')
    const v = (id: string, estado: string, abiertaEn?: string, cerradaEn?: string) => ({ id, asambleaId: 'a', puntoId: id, estado, abiertaEn, cerradaEn })
    return {
      nada: puntoEnPantalla([v('p', 'preparada')] as never, 'a'),
      abierta: (puntoEnPantalla([v('1', 'cerrada', '10:00', '10:10'), v('2', 'abierta', '10:15')] as never, 'a') as { id: string }).id,
      recienCerrada: (puntoEnPantalla([v('1', 'abierta', '10:00'), v('2', 'cerrada', '10:05', '10:20')] as never, 'a') as { id: string }).id,
      sinAnuladas: puntoEnPantalla([v('1', 'anulada', '10:00', '10:30')] as never, 'a'),
    }
  })
  expect(r).toEqual({ nada: undefined, abierta: '2', recienCerrada: '2', sinAnuladas: undefined })
})

test('la proyección muestra el quórum y la votación, y se actualiza sola (RN-486)', async ({ page, context }) => {
  await entrarComo(page, /Olga Lucia Henao/)
  await page.goto('/#/admin/asambleas')
  const id = await page.evaluate(async () => {
    const r = await import('/src/datos/repositorio.ts')
    return (await r.cargar()).asambleas.find((a) => a.estado === 'instalada')!.id
  })
  await page.goto(`/#/proyectar/${id}`)
  const pantalla = page.getByTestId('proyeccion')
  await expect(pantalla).toContainText('Quórum')
  await expect(pantalla).toContainText('Hay quórum')
  await expect(pantalla).toContainText('Se está votando')
  await expect(pantalla).toContainText('El resultado se muestra al cerrar')
  // Mientras se vota, no se ve cómo va cada opción.
  await expect(pantalla).not.toContainText('A favor')
  await expect(pantalla).not.toContainText('Salir de la consola')

  // La administradora cierra las votaciones desde otra ventana: la proyección cambia sola.
  const consola = await context.newPage()
  await consola.goto('/')
  await consola.evaluate(async (asambleaId) => {
    const r = await import('/src/datos/repositorio.ts')
    let bd = await r.cargar()
    for (const v of bd.votaciones.filter((x) => x.asambleaId === asambleaId && x.estado === 'abierta')) {
      bd = (await r.cerrarVotacion(bd, { votacionId: v.id, personaId: 'per-admin' })).bd
    }
  }, id)
  await expect(pantalla).toContainText('Resultado')
  await expect(pantalla).toContainText(/Se necesitaba/)
  await expect(pantalla).toContainText('Votado')
})

test('desde la asamblea se abre la proyección en otra ventana (RN-486)', async ({ page }) => {
  await entrarComo(page, /Olga Lucia Henao/)
  await page.goto('/#/admin/asambleas')
  await page.locator('tr', { hasText: 'Asamblea extraordinaria — obras de la cubierta' }).getByRole('button', { name: 'Abrir' }).click()
  const enlace = page.getByRole('link', { name: 'Proyectar en el salón' })
  await expect(enlace).toHaveAttribute('target', '_blank')
  await expect(enlace).toHaveAttribute('href', /#\/proyectar\//)
})
