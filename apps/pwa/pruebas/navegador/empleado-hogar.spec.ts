/**
 * RN-492 — El empleado del hogar (Mary, 2026-12-02; decisión 20 de roles-de-alice.md).
 */

import { entrarComo, expect, test } from './base'

test('lo crean el propietario o el arrendatario; residente recurrente, con o sin fecha de fin (RN-492)', async ({ page }) => {
  await page.goto('/')
  const r = await page.evaluate(async () => {
    const repo = await import('/src/datos/repositorio.ts')
    const reglas = await import('/src/dominio/reglas.ts')
    let bd = await repo.cargar()
    const hoy = new Date().toISOString().slice(0, 10)
    const empleado = (creadoPor: string, unidadId: string, documento: string, extra: Record<string, unknown> = {}) =>
      repo.crearRegistroPersona(bd, {
        copropiedadId: 'cop-1', unidadId, creadoPor, nombres: 'Empleada', apellidos: 'Prueba', email: '', telefono: '3001234567',
        categoria: 'empleado', condicion: 'frecuente', documento, vigenciaDesde: hoy, horaDesde: '07:00', horaHasta: '17:00', ...extra,
      } as never)
    const intento = (f: () => Promise<{ bd: typeof bd; datos: { id: string } }>) => f().then((x) => { bd = x.bd; return x.datos }, (e) => `ERR: ${e.message}`)
    const deMaria = await intento(() => empleado('per-1', 'uni-torre1-402', '61000001'))
    const deSandra = await intento(() => empleado('per-5', 'uni-torre1-301', '61000002', { vigenciaHasta: '2027-06-30' }))
    const deTomas = await intento(() => empleado('per-15', 'uni-torre1-402', '61000003'))
    const residente = await intento(() => empleado('per-1', 'uni-torre1-402', '61000004', { condicion: 'residente' }))
    // Autorizar el de Maria: queda vinculado a la unidad y con su pase.
    let res = await repo.adjuntarSoportes(bd, { registroId: (deMaria as { id: string }).id, fotoDocumento: 'x', fotoPersona: 'x', consentimiento: 'v1' }); bd = res.bd
    res = await repo.autorizarRegistro(bd, { registroId: (deMaria as { id: string }).id, personaId: 'per-1' }); bd = res.bd
    const vinculo = bd.residencias.find((x) => x.id === res.datos.residenciaId)
    const pase = bd.visitantes.find((v) => v.id === res.datos.visitanteId)
    return {
      deMaria: typeof deMaria, deSandra: typeof deSandra, deTomas, residente,
      rol: vinculo?.rol, sinFin: !vinculo?.hasta, pase: pase ? `${pase.recurrente}/${pase.horaDesde}-${pase.horaHasta}` : null,
      condiciones: reglas.condicionesPosibles('empleado'),
    }
  })
  expect(r.deMaria).toBe('object')
  expect(r.deSandra).toBe('object')
  expect(r.deTomas).toMatch(/^ERR/)
  expect(r.residente).toMatch(/^ERR/)
  expect(r).toMatchObject({ rol: 'empleado', sinFin: true, pase: 'true/07:00-17:00', condiciones: ['frecuente'] })
})

test('en su app ve su pase, los paquetes, la ayuda, los teléfonos, la cartelera y el calendario (RN-492)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await entrarComo(page, /Rosa Elena Quintero/)
  await expect(page.getByText('Tu pase para entrar')).toBeVisible()
  await expect(page.getByText(/sin fecha de fin/)).toBeVisible()
  await expect(page.locator('.acceso-directo', { hasText: 'Paquetes' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Pedir ayuda a portería/ })).toBeVisible()
  await expect(page.getByText('Teléfonos útiles y emergencias')).toBeVisible()
  await expect(page.getByText('Calendario del edificio')).toBeVisible()
  await expect(page.getByText('Tu edificio', { exact: true })).toHaveCount(0)
  await expect(page.getByText(/Coeficiente/)).toHaveCount(0)
  await expect(page.locator('.nav-inferior')).not.toContainText('Cuenta')
  await expect(page.locator('.nav-inferior')).not.toContainText('Asambleas')
  await page.goto('/#/app/cuenta')
  await expect(page.getByText('Esto no es para tu perfil')).toBeVisible()
  await page.goto('/#/app/visitantes')
  await expect(page.getByText('Esto no es para tu perfil')).toBeVisible()
})
