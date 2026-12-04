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
    const llamado = (await repo.imponerSancion(bd, { copropiedadId: 'cop-1', unidadId: 'uni-torre1-301', conceptoId: 'cs-2', hechos: 'El perro circuló sin correa por el pasillo del piso 3 el lunes en la tarde.', impuestaPor: 'per-admin', fechaHechos: '2026-10-05' }))
    bd = llamado.bd
    const sinActa = await intento(() => repo.resolverSancion(bd, { sancionId: llamado.datos.id, personaId: 'per-admin', sanciona: true, motivo: 'Se comprobó con el video de la cámara.', acta: '' }))
    bd = (await repo.resolverSancion(bd, { sancionId: llamado.datos.id, personaId: 'per-admin', sanciona: true, motivo: 'Se comprobó con el video de la cámara.', acta: 'Acta 3 de 2026' })).bd
    const resuelta = bd.sanciones.find((s) => s.id === llamado.datos.id)!
    const cuotasAntes = bd.cuotas.length
    // Vence la impugnación y queda en firme sin cobro.
    resuelta.limiteImpugnacion = '2000-01-01'
    bd = (await repo.darFirmezaSancion(bd, { sancionId: resuelta.id, personaId: 'per-admin' })).bd
    // La segunda vez, ya es multa.
    const segunda = await repo.imponerSancion(bd, { copropiedadId: 'cop-1', unidadId: 'uni-torre1-301', conceptoId: 'cs-2', hechos: 'Otra vez el perro sin correa en el ascensor, el viernes en la noche.', impuestaPor: 'per-admin', fechaHechos: '2026-10-08' })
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

test('las pruebas se trasladan, lo decidido no se reabre y la recusación se decide antes (RN-497, RN-498, RN-499)', async ({ page }) => {
  await page.goto('/')
  const r = await page.evaluate(async () => {
    const repo = await import('/src/datos/repositorio.ts')
    let bd = await repo.cargar()
    const intento = (f: () => Promise<unknown>) => f().then(() => 'ok', (e) => e.message as string)
    const abrir = (fechaHechos: string) => repo.imponerSancion(bd, { copropiedadId: 'cop-1', unidadId: 'uni-torre1-402', conceptoId: 'cs-1', hechos: 'Música a alto volumen en el apartamento 402 después de la medianoche.', impuestaPor: 'per-admin', fechaHechos })
    const sinFecha = await intento(() => abrir(''))
    const p = await abrir('2026-10-03')
    bd = p.bd
    const id = p.datos.id
    // Una prueba: el propietario la ve y tiene de nuevo su plazo.
    bd = (await repo.agregarPruebaSancion(bd, { sancionId: id, personaId: 'per-admin', tipo: 'video', descripcion: 'Video del pasillo del piso 4 a las 12:30 a. m.' })).bd
    const conPrueba = bd.sanciones.find((s) => s.id === id)!
    // El propietario pide que quien lleva el caso no siga: no se puede resolver hasta decidirlo.
    bd = (await repo.recusarSancion(bd, { sancionId: id, personaId: 'per-1', texto: 'La administradora es testigo de los hechos y presentó la queja.' })).bd
    const bloqueada = await intento(() => repo.resolverSancion(bd, { sancionId: id, personaId: 'per-admin', sanciona: false, motivo: 'No se probó el volumen.', acta: 'Acta 4' }))
    bd = (await repo.resolverRecusacion(bd, { sancionId: id, personaId: 'per-admin', acepta: true, motivo: 'Es testigo directa de los hechos.', acta: 'Acta 4', quienLleva: 'Andrés, del consejo' })).bd
    bd = (await repo.resolverSancion(bd, { sancionId: id, personaId: 'per-admin', sanciona: false, motivo: 'No se probó el volumen.', acta: 'Acta 5' })).bd
    // Archivado: los mismos hechos no se reabren; hechos nuevos, sí.
    const reabrir = await intento(() => abrir('2026-10-03'))
    const nuevo = await intento(() => abrir('2026-10-07'))
    return { sinFecha, pruebas: conPrueba.pruebas!.length, estado: conPrueba.estado, bloqueada, reabrir, nuevo }
  })
  expect(r.sinFecha).toMatch(/fecha/)
  expect(r).toMatchObject({ pruebas: 1, estado: 'notificada', nuevo: 'ok' })
  expect(r.bloqueada).toMatch(/primero hay que decidir/)
  expect(r.reabrir).toMatch(/ya se decidieron/)
})
