/**
 * RN-403 — Los dúplex (Daniel, 2026-12-01) y RN-493 — los avisos por piso con sus dúplex (Mary, 2026-12-02).
 */

import { entrarComo, expect, test } from './base'

test('el dúplex: su número es el del piso de entrada y los pisos van seguidos (RN-403)', async ({ page }) => {
  await page.goto('/')
  const r = await page.evaluate(async () => {
    const reglas = await import('/src/dominio/reglas.ts')
    const repo = await import('/src/datos/repositorio.ts')
    const m = (otros: number[], otraEntrada?: number) => reglas.motivoPisosDeUnidadInvalidos({ pisoEntrada: 5, otrosPisos: otros, otraEntrada, pisoMaximo: 9 })
    const bd = await repo.cargar()
    const u501 = bd.unidades.find((u) => u.id === 'uni-torre2-501')!
    return {
      piso: reglas.pisoDeUnidad(u501), texto: reglas.textoDuplex(u501),
      bien: m([6]), bajando: m([4]), dosArriba: m([6, 7], 7), salteado: m([7]), mismo: m([5]), noExiste: m([10]), entradaMala: m([6], 7),
      propietaria: await repo.configurarPisosDeUnidad(bd, { unidadId: 'uni-torre2-501', personaId: 'per-1', otrosPisos: [] }).then(() => 'ok', (e) => e.message),
    }
  })
  expect(r).toMatchObject({ piso: 5, texto: 'Dúplex · también piso 6', bien: null, bajando: null, dosArriba: null })
  expect(r.salteado).toMatch(/seguidos/)
  expect(r.mismo).toMatch(/entrada/)
  expect(r.noExiste).toMatch(/no existe/)
  expect(r.entradaMala).toMatch(/otra entrada/)
  expect(r.propietaria).toMatch(/administración/)
})

test('el aviso al piso 6 le llega al dúplex que sube al 6, si se deja la casilla marcada (RN-493)', async ({ page }) => {
  await page.goto('/')
  const r = await page.evaluate(async () => {
    const reglas = await import('/src/dominio/reglas.ts')
    const sel = await import('/src/datos/selectores.ts')
    const repo = await import('/src/datos/repositorio.ts')
    const bd = await repo.cargar()
    const ve = (unidadId: string, id: string) => sel.comunicadosParaUnidad(bd, 'cop-1', unidadId).some((c) => c.id === id)
    const u501 = bd.unidades.find((u) => u.id === 'uni-torre2-501')!
    return {
      a601: ve('uni-torre2-601', 'com-piso-6'), al501: ve('uni-torre2-501', 'com-piso-6'), al402: ve('uni-torre1-402', 'com-piso-6'),
      alEdificio: ve('uni-torre1-402', 'com-1'),
      sinDuplex: reglas.unidadRecibeComunicado(u501, { alcance: 'piso', torre: 'Torre 2', piso: 6, incluirDuplex: false }),
      torre: reglas.unidadRecibeComunicado(u501, { alcance: 'torre', torre: 'Torre 2' }),
    }
  })
  expect(r).toEqual({ a601: true, al501: true, al402: false, alEdificio: true, sinDuplex: false, torre: true })
})

test('la administradora ve el dúplex y manda un aviso a un piso con la casilla marcada (RN-403, RN-493)', async ({ page }) => {
  await entrarComo(page, /Olga Lucia Henao/)
  await page.goto('/#/admin/unidades')
  await expect(page.getByText('Dúplex · también piso 6')).toBeVisible()
  await page.goto('/#/admin/comunicados')
  await page.getByRole('button', { name: 'Nuevo comunicado' }).click()
  await page.getByLabel('Titulo').fill('Fumigación del pasillo del piso 6')
  await page.getByLabel('Contenido').fill('El viernes se fumiga el pasillo del piso 6 de la Torre 2. Cierren las puertas.')
  await page.getByLabel('Para quién').selectOption('piso')
  await page.getByLabel('Torre').selectOption('Torre 2')
  await page.getByLabel('Piso', { exact: true }).selectOption('6')
  const casilla = page.getByLabel('Incluir los dúplex que también ocupan este piso')
  await expect(casilla).toBeChecked()
  await expect(page.getByText(/También vive el 501|también vive el 501/)).toBeVisible()
  await casilla.uncheck()
  await page.getByRole('button', { name: 'Publicar comunicado' }).click()
  await expect(page.getByText('Para: Torre 2 · piso 6 (solo los que entran por ese piso)')).toBeVisible()
})
