/**
 * La app del residente en el celular (Mary, 2026-12-01): «Ahora se vota» después de la llegada, la
 * explicación legal plegada, nada se sale de la pantalla y lo que se toca mide al menos 40 px.
 */

import { entrarComo, expect, test } from './base'

test.use({ viewport: { width: 390, height: 844 } })

test('en la asamblea, lo que se vota va en «Ahora se vota», con la explicación legal plegada', async ({ page }) => {
  await entrarComo(page, /Maria Camila Restrepo/)
  await page.goto('/#/app/asambleas/asa-extra-cubierta')
  const ahora = page.getByLabel('Ahora se vota').first()
  await expect(ahora).toContainText('Ahora se vota · punto')
  await expect(ahora).toContainText('Se aprueba con')
  // La explicación de la ley está, pero plegada.
  await expect(ahora.getByText(/Ley 675 de 2001, art\. 37|Corte Constitucional/)).toBeHidden()
  await ahora.getByText('¿Por qué?').click()
  await expect(ahora.getByText(/Ley 675 de 2001, art\. 37|Corte Constitucional/)).toBeVisible()
  // En el orden del día, ese punto remite arriba en vez de repetir la votación.
  await expect(page.getByText('Se está votando: está arriba, en «Ahora se vota».').first()).toBeVisible()
  // Ya no se ve el código interno de la regla.
  await expect(page.locator('body')).not.toContainText('(RN-92)')
})

test('nada se sale de la pantalla y lo que se toca se puede atinar con el dedo', async ({ page }) => {
  await entrarComo(page, /Maria Camila Restrepo/)
  for (const ruta of ['/#/app/cuenta/estado', '/#/app', '/#/app/edificio/clasificados']) {
    await page.goto(ruta)
    await page.waitForTimeout(300)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  }
  await page.goto('/#/app/edificio/clasificados')
  const filtro = await page.locator('.filtro').first().boundingBox()
  expect(filtro!.height).toBeGreaterThanOrEqual(40)
  await page.goto('/#/app')
  const ver = await page.getByRole('link', { name: 'Ver cartelera' }).boundingBox()
  expect(ver!.height).toBeGreaterThanOrEqual(40)
})
