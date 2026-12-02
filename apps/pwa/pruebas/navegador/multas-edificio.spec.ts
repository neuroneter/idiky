/**
 * RN-494 — Las multas del edificio (Mary, 2026-12-02, decisión 29): la lista la ven todos, junto al manual de
 * convivencia; las impuestas a una unidad, solo el propietario.
 */

import { entrarComo, expect, test } from './base'

test('la lista de multas va junto al manual de convivencia; las impuestas, solo el propietario (RN-494)', async ({ page }) => {
  await page.goto('/')
  const r = await page.evaluate(async () => {
    const permisos = await import('/src/dominio/permisos.ts')
    return (['propietario', 'arrendatario', 'inmobiliaria', 'familiar', 'empleado_hogar'] as const).map((u) => permisos.veMultasImpuestas(u))
  })
  expect(r).toEqual([true, false, false, false, false])

  await entrarComo(page, /Maria Camila Restrepo/)
  await page.goto('/#/app/edificio/documentos')
  await expect(page.getByText('Multas del edificio')).toBeVisible()
  // Justo después del manual de convivencia.
  const titulos = await page.locator('.titulo-seccion').allTextContents()
  expect(titulos[titulos.indexOf('Manual de convivencia') + 1]).toBe('Multas del edificio')
  await expect(page.getByText(/Lo autoriza:/).first()).toBeVisible()
})
