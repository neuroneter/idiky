/**
 * RN-495 — Quién decide las sanciones (consejo o asamblea, con su respaldo) y RN-496 — la primera vez, llamado de
 * atención (Mary, 2026-12-04; del caso de un edificio real).
 */

import { entrarComo, expect, test } from './base'

test('decide el consejo con su respaldo; la decisión lleva acta; la primera vez puede ser llamado de atención (RN-495, RN-496)', async ({ page }) => {
  await page.goto('/')
  const r = await page.evaluate(async () => {
    const reglas = await import('/src/dominio/reglas.ts')
    const repo = await import('/src/datos/repositorio.ts')
    let bd = await repo.cargar()
    const intento = (f: () => Promise<unknown>) => f().then(() => 'ok', (e) => e.message as string)
    const base = { copropiedadId: 'cop-1', personaId: 'per-admin' }
    const consejoSinRespaldo = await intento(() => repo.configurarOrganoSancionador(bd, { ...base, organo: 'consejo', respaldo: '' }))
    bd = (await repo.configurarOrganoSancionador(bd, { ...base, organo: 'asamblea', respaldo: '' })).bd
    const organo = reglas.organoSancionador(bd.copropiedades.find((c) => c.id === 'cop-1'))
    // La mascota: la primera vez, llamado de atención.
    const llamado = (await repo.imponerSancion(bd, { copropiedadId: 'cop-1', unidadId: 'uni-torre1-301', conceptoId: 'cs-2', hechos: 'El perro circuló sin correa por el pasillo del piso 3 el lunes en la tarde.', impuestaPor: 'per-admin' }))
    bd = llamado.bd
    const sinActa = await intento(() => repo.resolverSancion(bd, { sancionId: llamado.datos.id, personaId: 'per-admin', sanciona: true, motivo: 'Se comprobó con el video de la cámara.', acta: '' }))
    bd = (await repo.resolverSancion(bd, { sancionId: llamado.datos.id, personaId: 'per-admin', sanciona: true, motivo: 'Se comprobó con el video de la cámara.', acta: 'Acta 3 de 2026' })).bd
    const resuelta = bd.sanciones.find((s) => s.id === llamado.datos.id)!
    const cuotasAntes = bd.cuotas.length
    // Vence la impugnación y queda en firme sin cobro.
    resuelta.limiteImpugnacion = '2000-01-01'
    bd = (await repo.darFirmezaSancion(bd, { sancionId: resuelta.id, personaId: 'per-admin' })).bd
    // La segunda vez, ya es multa.
    const segunda = await repo.imponerSancion(bd, { copropiedadId: 'cop-1', unidadId: 'uni-torre1-301', conceptoId: 'cs-2', hechos: 'Otra vez el perro sin correa en el ascensor, el viernes en la noche.', impuestaPor: 'per-admin' })
    return {
      consejoSinRespaldo, organo: organo.organo, valorPrimera: llamado.datos.valor, llamadoAtencion: llamado.datos.llamadoAtencion,
      sinActa, decision: resuelta.decision, cuotasIgual: bd.cuotas.length === cuotasAntes, valorSegunda: segunda.datos.valor, llamadoSegunda: !!segunda.datos.llamadoAtencion,
    }
  })
  expect(r.consejoSinRespaldo).toMatch(/facultad/)
  expect(r.organo).toBe('asamblea')
  expect(r).toMatchObject({ valorPrimera: 0, llamadoAtencion: true, decision: { organo: 'asamblea', acta: 'Acta 3 de 2026' }, cuotasIgual: true, llamadoSegunda: false })
  expect(r.sinActa).toMatch(/acta de la asamblea/)
  expect(r.valorSegunda).toBeGreaterThan(0)

  // La pantalla dice quién decide y lo deja cambiar.
  await entrarComo(page, /Olga Lucia Henao/)
  await page.goto('/#/admin/sanciones')
  await expect(page.getByText('Decide: el consejo de administración')).toBeVisible()
  await expect(page.getByText(/Reglamento de propiedad horizontal, artículo 62/)).toBeVisible()
})
