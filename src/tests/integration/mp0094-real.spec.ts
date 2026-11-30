import { expect, test, type Locator, type Page } from '@playwright/test'

const MP_0094 =
  'Diez escritorios en ele, de un metro sesenta por un metro sesenta de largo, sesenta centímetros de profundidad y dos metros de alto. Melamina de quince milímetros, mesón engrosado a treinta y tapacantos de PVC. Bandeja para teclado con rieles telescópicos, porta CPU móvil, estante de cuatro puertas y espacios para documentos. Cajonería móvil con dos cajones papeleros y uno archivador, rieles telescópicos, jaladores metálicos y chapa de seguridad. Color a elección. Precio unitario de cuatro mil seiscientos bolivianos.'

async function step(page: Page, name: string | RegExp) {
  await page
    .getByRole('navigation', { name: 'Apartados del mueble a pedido' })
    .getByRole('button', { name })
    .click()
}

test('MP-0094 full semantic extraction, Confirmar 30 mm, API save, and reopen', async ({
  page,
}) => {
  test.setTimeout(300_000)
  if (!process.env.HOMEX_PRF04_AUDIO)
    throw new Error('Falta HOMEX_PRF04_AUDIO para integración real.')

  const errors: string[] = []
  let authHeader = ''
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('request', (r) => {
    const auth = r.headers()['authorization']
    if (auth) authHeader = auth
  })

  await page.goto('/login')
  await page.getByLabel('Usuario').fill('fe08-admin')
  await page.getByLabel('Contraseña').fill('fe08-integration-only')
  await page.getByRole('button', { name: 'Ingresar' }).click()
  await expect(page).toHaveURL(/\/resumen$/)

  await page.goto('/proformas/nueva')
  await page.getByRole('button', { name: 'Añadir ítem' }).click()
  await page.getByRole('button', { name: 'Mueble a pedido' }).click()
  await page.getByRole('button', { name: 'Completar por voz' }).click()

  const assistant = page.getByRole('dialog', { name: 'Completar mueble por voz' })
  await expect(assistant).toBeVisible()
  await assistant
    .getByLabel('Archivo de audio para transcribir')
    .setInputFiles(process.env.HOMEX_PRF04_AUDIO)

  const transcript = assistant.getByLabel('Revisar y corregir transcripción')
  await expect(transcript).toBeVisible({ timeout: 240_000 })
  await transcript.fill(MP_0094)
  await assistant.getByRole('button', { name: 'Procesar y aplicar', exact: true }).click()
  await expect(assistant.locator('textarea')).toHaveCount(0, { timeout: 60_000 })

  const studio = page.locator('.furniture-studio')
  await step(page, /General/)
  await expect(studio.getByLabel('Nombre comercial del mueble')).toHaveValue(/escritorios? en L/i)
  await expect(studio.locator('input[name="lado_1"]')).toHaveValue('160')
  await expect(studio.locator('input[name="lado_2"]')).toHaveValue('160')
  await expect(studio.locator('input[name="profundidad"]')).toHaveValue('60')
  await expect(studio.locator('input[name="alto"]')).toHaveValue('2')

  // Resolve TIPO_NO_RESUELTO by selecting or creating Escritorio
  const typeInput = studio.locator('#tipo-mueble-buscador')
  await typeInput.click()
  await typeInput.fill('Escritorio')
  const existingOption = page.getByRole('option', { name: /^Escritorio$/i }).first()
  if ((await existingOption.count()) > 0) {
    await existingOption.click()
  } else {
    const createBtn = page.getByRole('button', { name: /Crear/i }).first()
    await expect(createBtn).toBeVisible()
    await createBtn.click()
  }

  // Navigate to Estructura and click Confirmar 30 mm on mesón
  await step(page, /Estructura/)
  const structureValues = await studio
    .locator('input')
    .evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value))
  expect(structureValues.join(' | ')).toContain('mesón')
  expect(structureValues.join(' | ')).toContain('estante')
  expect(structureValues.join(' | ')).toContain('Cajonería móvil')

  const confirm30Btn: Locator = studio.getByRole('button', { name: 'Confirmar 30 mm' })
  await expect(confirm30Btn).toBeVisible()
  await confirm30Btn.click()
  await expect(confirm30Btn).toHaveCount(0)

  // Verify commercial values in Precio
  await step(page, /Precio/)
  await expect(studio.getByLabel('Cantidad cotizada')).toHaveValue('10')
  await expect(studio.getByLabel('Precio unitario negociado (BOB)')).toHaveValue(/^4600(\.00)?$/)

  // Add furniture to proforma and save draft
  await step(page, /Revisar/)
  await studio.getByRole('button', { name: 'Agregar mueble a la proforma' }).click()
  await expect(page.getByRole('heading', { name: 'Nueva proforma' })).toBeVisible()

  await page.getByRole('button', { name: 'Guardar borrador' }).click()
  await expect(page).toHaveURL(/\/proformas\/\d+\/editar$/)
  const quoteId = page.url().match(/\/proformas\/(\d+)\/editar$/)?.[1]
  expect(quoteId).toBeTruthy()

  // Verify persisted payload via backend API
  const apiBase = process.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
  const apiRes = await page.request.get(`${apiBase}/api/v1/proformas/${quoteId}/`, {
    headers: { authorization: authHeader },
  })
  expect(apiRes.status()).toBe(200)
  const quoteData = await apiRes.json()
  const savedLine = quoteData.detalles[0]
  expect(Number(savedLine.cantidad)).toBe(10)
  expect(Number(savedLine.precio_unitario)).toBe(4600)
  const techJson = JSON.stringify(savedLine.especificacion.datos_tecnicos)
  expect(techJson).toContain('30 mm')
  expect(techJson).toContain('Cajonería móvil')
  expect(techJson).toContain('2 cajones papeleros')
  expect(techJson).toContain('1 cajón archivador')
  expect(techJson).toContain('4 puertas')
  expect(techJson).toContain('espacios para documentos')

  // Reload and reopen the furniture in editor
  await page.reload()
  await page.getByRole('button', { name: /Productos$/ }).click()
  await expect(page.getByText(/escritorios? en L/i).first()).toBeVisible()
  await page
    .getByRole('button', { name: /Acciones de .*escritorios? en L/i })
    .first()
    .click()
  await page.getByRole('menuitem', { name: /Revisar/i }).click()
  await expect(studio).toBeVisible()
  await step(page, /Estructura/)
  const reopenedValues = await studio
    .locator('input')
    .evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value))
  expect(reopenedValues.join(' | ')).toContain('Cajonería móvil')
  expect(reopenedValues.join(' | ')).toContain('30 mm')
  expect(errors).toEqual([])
})
