/**
 * Grupo 4 del caso de convivencia (Mary, 2026-12-04): RN-501 las PQRS en 15 días hábiles (Ley 1755, art. 14);
 * RN-502 el apoderado como canal; RN-503 un comunicado no lleva datos personales (Ley 1581 de 2012).
 */

import { entrarComo, expect, test } from './base'

test('PQRS en días hábiles, avisos al apoderado y comunicados sin datos personales (RN-501, RN-502, RN-503)', async ({ page }) => {
  await page.goto('/')
  const r = await page.evaluate(async () => {
    const reglas = await import('/src/dominio/reglas.ts')
    const repo = await import('/src/datos/repositorio.ts')
    let bd = await repo.cargar()
    const intento = (f: () => Promise<unknown>) => f().then(() => 'ok', (e) => e.message as string)
    // Viernes 9 de octubre de 2026 + 15 días hábiles (con el festivo del 12 de octubre).
    const limite = reglas.calcularFechaLimite('2026-10-09')
    const datos = [reglas.datoPersonalEnTexto('Escríbanle a pepe@correo.com'), reglas.datoPersonalEnTexto('Llamen al 300 123 4567'), reglas.datoPersonalEnTexto('La cédula 52.476.293'), reglas.datoPersonalEnTexto('Mañana hay corte de agua de 8 a 12')]
    const comunicado = await intento(() => repo.publicarComunicado(bd, { copropiedadId: 'cop-1', titulo: 'Sobre el 505', cuerpo: 'El propietario puede escribir a alguien@correo.com para aclarar.', categoria: 'general', fijado: false, autor: 'Administración' }))
    const sinNombre = await intento(() => repo.configurarAvisos(bd, { personaId: 'per-1', canal: 'whatsapp', temas: {}, apoderado: { nombre: '', celular: '3001234567' } }))
    bd = (await repo.configurarAvisos(bd, { personaId: 'per-1', canal: 'whatsapp', temas: {}, apoderado: { nombre: 'Hernán Pérez', celular: '3001234567' } })).bd
    return { limite, datos, comunicado, sinNombre, apoderado: bd.personas.find((p) => p.id === 'per-1')!.preferenciasAvisos!.apoderado }
  })
  expect(r.limite > '2026-10-24').toBe(true)
  expect(r.datos).toEqual(['correo', 'celular', 'documento', null])
  expect(r.comunicado).toMatch(/quita el correo/)
  expect(r.sinNombre).toMatch(/nombre de tu apoderado/)
  expect(r.apoderado).toEqual({ nombre: 'Hernán Pérez', celular: '3001234567' })

  await entrarComo(page, /Maria Camila Restrepo/)
  await page.goto('/#/app/avisos')
  await expect(page.getByText('Avisarle también a mi apoderado')).toBeVisible()
})
