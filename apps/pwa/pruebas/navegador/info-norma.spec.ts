/**
 * Los íconos de información (Daniel, 2026-12-02; Mary, 2026-12-10): cada configuración con respaldo legal dice qué
 * hace, qué norma la respalda y cuándo se verificó. Los textos salen de un solo catálogo y nunca citan códigos internos.
 */

import { entrarComo, expect, test } from './base'

test('cada configuración con respaldo legal abre su norma, sin códigos internos', async ({ page }) => {
  await page.goto('/')
  const sinCodigos = await page.evaluate(async () => {
    const { NORMAS } = await import('/src/dominio/normas.ts')
    return Object.values(NORMAS).every((e) => !/\b(RN|CU|ADR|T)-\d/.test(JSON.stringify(e)) && e.citas.length > 0 && /^\d{4}-\d{2}-\d{2}$/.test(e.verificada))
  })
  expect(sinCodigos).toBe(true)

  await entrarComo(page, /Olga Lucia Henao/)
  await page.goto('/#/admin/sanciones')
  await page.getByRole('button', { name: 'Qué dice la norma: Quién decide las sanciones' }).click()
  await expect(page.getByText('Ley 675 de 2001, art. 60')).toBeVisible()
  await expect(page.getByText(/Verificado el/).first()).toBeVisible()
  await page.screenshot({ path: 'pruebas/resultados/info-norma.png' })

  await page.goto('/#/admin/pqrs')
  await page.getByRole('button', { name: 'Qué dice la norma: El plazo para responder una PQRS' }).click()
  await expect(page.getByText('Ley 1755 de 2015, art. 14')).toBeVisible()

  await page.goto('/#/admin/asambleas')
  await expect(page.getByRole('button', { name: 'Qué dice la norma: Cómo se cuentan los votos' })).toBeVisible()
})
