/**
 * La portería del demo, mejorada con Mary (2026-12-01): el turno en el orden en que se usa,
 * los trabajadores de obra que entran y salen (RN-484), a quién se le entrega el paquete (RN-485)
 * y las tablas que en el celular se vuelven tarjetas.
 */

import { entrarComo, expect, test } from './base'

test('el turno empieza por lo que más se hace: visitante, paquete y placa (Mary, 2026-12-01)', async ({ page }) => {
  await entrarComo(page, /Jairo Alberto Pineda/)
  await page.goto('/#/porteria')
  await page.getByRole('button', { name: 'Abrir mi turno' }).click()
  await expect(page.getByText('Turno de Jairo Alberto Pineda Cortes').first()).toBeVisible()
  const visitante = page.getByRole('link', { name: /Llegó un visitante/ })
  const paquete = page.getByRole('link', { name: /Llegó un paquete/ })
  // Juan Sebastian (visitante) y Rosa Elena (la empleada del hogar, RN-492).
  await expect(visitante).toContainText('2 autorizados hoy')
  await expect(paquete).toContainText('3 sin entregar')
  // Los botones van antes que la minuta y que lo pendiente.
  const yBotones = (await visitante.boundingBox())!.y
  const yMinuta = (await page.getByText('Minuta de este turno').boundingBox())!.y
  const ySinEntregar = (await page.getByText(/Sin entregar \(3\)/).boundingBox())!.y
  expect(yBotones).toBeLessThan(ySinEntregar)
  expect(ySinEntregar).toBeLessThan(yMinuta)
})

test('los trabajadores de la obra entran y salen, y queda en la minuta (RN-484)', async ({ page }) => {
  await entrarComo(page, /Jairo Alberto Pineda/)
  await page.goto('/#/porteria')
  const sinTurno = await page.evaluate(async () => {
    const repo = await import('/src/datos/repositorio.ts')
    const bd = await repo.cargar()
    return repo.registrarEntradaTrabajador(bd, { copropiedadId: 'cop-1', personaId: 'per-porteria', permisoObraId: 'obr-1', documento: '80123456' }).then(() => 'ok', (e) => e.message)
  })
  expect(sinTurno).toMatch(/turno/i)
  await page.getByRole('button', { name: 'Abrir mi turno' }).click()
  const fila = page.locator('.tarjeta', { hasText: 'Hoy en el edificio' }).locator('.fila', { hasText: 'Wilson Andrés Cárdenas' })
  await fila.getByRole('button', { name: 'Entró' }).click()
  await expect(page.getByText('Entrada de Wilson Andrés Cárdenas registrada.')).toBeVisible()
  await expect(fila).toContainText('Adentro desde las')
  await expect(page.getByText(/Adentro ahora \(1\)/)).toBeVisible()
  await expect(page.locator('.tarjeta', { hasText: 'Minuta de este turno' })).toContainText('Entró Wilson Andrés Cárdenas (80123456), trabajador de la obra')
  const r = await page.evaluate(async () => {
    const repo = await import('/src/datos/repositorio.ts')
    const bd = await repo.cargar()
    const portero = 'per-porteria'
    const intento = (p: Record<string, string>) =>
      repo.registrarEntradaTrabajador(bd, { copropiedadId: 'cop-1', personaId: portero, permisoObraId: 'obr-1', documento: '', ...p }).then(() => 'ok', (e) => e.message)
    return { otraVez: await intento({ documento: '80123456' }), ajeno: await intento({ documento: '999' }) }
  })
  expect(r.otraVez).toMatch(/ya está adentro/)
  expect(r.ajeno).toMatch(/no está en la lista/)
  await fila.getByRole('button', { name: 'Salió' }).click()
  await expect(page.locator('.tarjeta', { hasText: 'Minuta de este turno' })).toContainText('Salió Wilson Andrés Cárdenas')
})

test('al entregar un paquete se escoge quién de la unidad se lo lleva (RN-485)', async ({ page }) => {
  await entrarComo(page, /Jairo Alberto Pineda/)
  await page.goto('/#/porteria/correspondencia')
  const fila = page.locator('tr', { hasText: 'Mercado en linea' })
  await fila.getByRole('button', { name: 'Marcar entregado' }).click()
  const dialogo = page.getByRole('dialog')
  await expect(dialogo.getByRole('radio', { name: 'Otra persona' })).toBeVisible()
  await dialogo.getByRole('radio', { name: /Tomas Restrepo Ossa/ }).click()
  await dialogo.getByRole('button', { name: 'Confirmar entrega' }).click()
  await expect(page.getByText('Entrega registrada.')).toBeVisible()
  await expect(page.locator('tr', { hasText: 'Mercado en linea' })).toContainText('a Tomas Restrepo Ossa')
  const r = await page.evaluate(async () => {
    const repo = await import('/src/datos/repositorio.ts')
    const bd = await repo.cargar()
    const entregado = bd.correspondencia.find((c) => c.remitente === 'Mercado en linea')
    const otro = bd.correspondencia.find((c) => c.remitente === 'Farmacia del barrio')!
    const ajeno = await repo.entregarCorrespondencia(bd, otro.id, 'Maria', 'per-1').then(() => 'ok', (e) => e.message)
    const sinNombre = await repo.entregarCorrespondencia(bd, otro.id, ' ').then(() => 'ok', (e) => e.message)
    return { persona: entregado?.recibidoPorPersonaId, ajeno, sinNombre }
  })
  expect(r.persona).toBeTruthy()
  expect(r.ajeno).toMatch(/no está en la unidad/)
  expect(r.sinNombre).toMatch(/nombre y el documento/)
})

test('en el celular, las tablas de la portería se vuelven tarjetas (Mary, 2026-12-01)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 })
  await entrarComo(page, /Jairo Alberto Pineda/)
  await page.goto('/#/porteria/correspondencia')
  const boton = page.getByRole('button', { name: 'Marcar entregado' }).first()
  await expect(boton).toBeInViewport()
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(ancho).toBeLessThanOrEqual(390)
})

test('el objeto perdido se entrega a quien lo reclama en persona (RN-487)', async ({ page }) => {
  await entrarComo(page, /Jairo Alberto Pineda/)
  await page.goto('/#/porteria/objetos')
  const tarjeta = page.locator('.tarjeta', { hasText: 'Llaves con llavero de Totoro' })
  await tarjeta.getByRole('button', { name: 'Lo reclaman en persona' }).click()
  await tarjeta.getByLabel('¿A quién se lo entregas?').selectOption({ label: 'Otra persona (no vive aquí)' })
  await tarjeta.getByLabel('Nombre').fill('Pedro Gómez')
  await tarjeta.getByLabel('Documento').fill('80123456')
  await tarjeta.getByRole('button', { name: 'Entregar' }).click()
  await expect(page.getByText('Objeto entregado. Queda en la minuta.')).toBeVisible()
  await expect(page.getByText(/Entregado a Pedro Gómez \(80123456\)/)).toBeVisible()

  const r = await page.evaluate(async () => {
    const repo = await import('/src/datos/repositorio.ts')
    const bd = await repo.cargar()
    const objeto = bd.objetosEncontrados.find((o) => o.descripcion.startsWith('Chaqueta'))!
    const sinDocumento = await repo.entregarObjeto(bd, { objetoId: objeto.id, personaId: 'per-porteria', otraPersona: { nombre: 'Ana', documento: '' } }).then(() => 'ok', (e) => e.message)
    const aVecina = await repo.entregarObjeto(bd, { objetoId: objeto.id, personaId: 'per-porteria', entregadoA: 'per-1' }).then((x) => x.datos.entrega?.personaId, (e) => e.message)
    return { sinDocumento, aVecina }
  })
  expect(r.sinDocumento).toMatch(/nombre y el documento/)
  expect(r.aVecina).toBe('per-1')
})

test('en Residentes se ve quién es cada uno, su carro y su mascota, y se busca por placa (RN-488)', async ({ page }) => {
  await entrarComo(page, /Jairo Alberto Pineda/)
  await page.goto('/#/porteria/residentes')
  const tomas = page.locator('.tarjeta', { hasText: 'Tomas Restrepo Ossa' })
  await expect(tomas).toContainText('Familiar o acompañante · Residente')
  await expect(tomas).toContainText('Carro KHT482')
  await expect(tomas).toContainText('Perro Lupe')
  await page.getByLabel('Busca por nombre, unidad o placa').fill('kht 482')
  // Maria Camila, Tomás y Rosa Elena (la empleada del hogar) viven en la 402.
  await expect(page.locator('.rejilla-rostros .tarjeta')).toHaveCount(3)
})

test('en el celular, el menú de la portería muestra las cinco secciones (RN-488)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 })
  await entrarComo(page, /Jairo Alberto Pineda/)
  await page.goto('/#/porteria')
  // Las cinco caben a lo ancho: ninguna queda escondida a la derecha.
  for (const nombre of ['Turno', 'Visitantes', 'Residentes', 'Paquetes', 'Objetos']) {
    const caja = await page.locator('.lateral__nav').getByRole('link', { name: nombre }).boundingBox()
    expect(caja!.x).toBeGreaterThanOrEqual(0)
    expect(caja!.x + caja!.width).toBeLessThanOrEqual(390)
  }
})
