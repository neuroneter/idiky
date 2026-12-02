/**
 * La consola del administrador en el celular (Mary, 2026-12-01): el botón «Menú» con todas las secciones,
 * los ajustes de la cartera plegados y las tablas como tarjetas.
 */

import { entrarComo, expect, test } from './base'

test.describe('en el celular', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('el menú muestra todas las secciones y se cierra al escoger una', async ({ page }) => {
    await entrarComo(page, /Olga Lucia Henao/)
    await page.goto('/#/admin/cartera')
    const boton = page.getByRole('button', { name: /Menú · Cartera/ })
    await expect(boton).toBeVisible()
    await expect(page.locator('#menu-consola')).toBeHidden()
    await boton.click()
    for (const nombre of ['Tablero', 'Unidades', 'Asambleas', 'Reservas', 'PQRS', 'Correspondencia', 'Edificio']) {
      await expect(page.locator('#menu-consola').getByRole('link', { name: nombre, exact: true })).toBeInViewport()
    }
    await page.locator('#menu-consola').getByRole('link', { name: 'PQRS', exact: true }).click()
    await expect(page.locator('#menu-consola')).toBeHidden()
    await expect(page.getByRole('button', { name: /Menú · PQRS/ })).toBeVisible()
  })

  test('la cartera empieza por quién debe: los ajustes, plegados; la tabla, en tarjetas', async ({ page }) => {
    await entrarComo(page, /Olga Lucia Henao/)
    await page.goto('/#/admin/cartera')
    const ajustes = page.locator('details.ajustes-cartera')
    await expect(ajustes).not.toHaveAttribute('open')
    await expect(page.getByText('Interés de mora', { exact: true })).toBeHidden()
    await ajustes.locator('summary').click()
    await expect(ajustes).toHaveAttribute('open')
    // Cada celda dice su columna y nada se sale de la pantalla.
    await expect(page.locator('table.tabla--apilable td[data-etiqueta="Saldo"]').first()).toBeVisible()
    for (const ruta of ['/#/admin/cartera', '/#/admin/unidades', '/#/admin/pqrs', '/#/admin/sanciones', '/#/admin/reservas/informe']) {
      await page.goto(ruta)
      await page.waitForTimeout(300)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    }
  })
})

test('en el escritorio no cambia: menú a la izquierda y ajustes abiertos', async ({ page }) => {
  await entrarComo(page, /Olga Lucia Henao/)
  await page.goto('/#/admin/cartera')
  await expect(page.getByRole('button', { name: /Menú ·/ })).toBeHidden()
  await expect(page.locator('#menu-consola').getByRole('link', { name: 'Unidades', exact: true })).toBeVisible()
  await expect(page.locator('details.ajustes-cartera')).toHaveAttribute('open')
})
