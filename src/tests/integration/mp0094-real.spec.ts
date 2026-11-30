import { expect, test, type Page } from '@playwright/test'

const MP_0094 =
  'Diez escritorios en ele, de un metro sesenta por un metro sesenta de largo, ' +
  'sesenta centímetros de profundidad y dos metros de alto. Melamina de quince milímetros, ' +
  'mesón engrosado a treinta y tapacantos de PVC. Bandeja para teclado con rieles telescópicos, ' +
  'porta CPU móvil, estante de cuatro puertas y espacios para documentos. ' +
  'Cajonería móvil con dos cajones papeleros y uno archivador, rieles telescópicos, ' +
  'jaladores metálicos y chapa de seguridad. Color a elección. ' +
  'Precio unitario de cuatro mil seiscientos bolivianos.'

async function login(page: Page) {
  const consoleErrors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  page.on('pageerror', (error) => consoleErrors.push(error.message))
  await page.goto('/login')
  await page.getByLabel('Usuario').fill('fe08-admin')
  await page.getByLabel('Contraseña').fill('fe08-integration-only')
  await page.getByRole('button', { name: 'Ingresar' }).click()
  await expect(page).toHaveURL(/\/resumen$/)
  return consoleErrors
}

async function createDraft(page: Page, title: string) {
  await page.goto('/proformas/nueva')
  await page.getByRole('button', { name: /Cliente$/ }).click()
  await page.getByRole('radio', { name: /Existente/ }).check()
  await page.getByRole('combobox', { name: 'Cliente existente' }).focus()
  await page.getByRole('option', { name: /Cliente Integración FE08/ }).click()
  await page.getByRole('button', { name: /Condiciones$/ }).click()
  await page.getByLabel('Título').fill(title)
  await page.getByLabel('Adelanto (%)').fill('50')
  await page.getByLabel('Plazo de entrega').fill('15 días hábiles')
  await page.getByLabel('Validez de la oferta (días)').fill('30')
  await page.getByRole('button', { name: 'Guardar borrador' }).click()
  await expect(page).toHaveURL(/\/proformas\/\d+\/editar$/)
  const segments = new URL(page.url()).pathname.split('/').filter(Boolean)
  return Number(segments[segments.length - 2])
}

test('MP-0094 full semantic extraction, HITL confirmation, API save, and reopen', async ({
  page,
}) => {
  const errors = await login(page)
  const quote = await createDraft(page, 'MP-0094 real integration')

  await page.goto('/capturas/nueva')
  await page.getByLabel('Proforma').fill(String(quote))
  await page.getByLabel('Texto', { exact: true }).check()
  await page.getByLabel('Texto dictado o escrito').fill(MP_0094)
  await page.getByRole('button', { name: 'Enviar a procesamiento' }).click()

  await expect(page).toHaveURL(/\/capturas\/\d+$/)
  await expect(page.getByText('Propuesta IA · requiere revisión')).toBeVisible()
  await expect(page.getByRole('spinbutton', { name: 'Cantidad', exact: true })).toHaveValue('10')
  await expect(page.getByRole('spinbutton', { name: 'Precio unitario' })).toHaveValue('4600.00')

  const technicalInput = page.locator('textarea[aria-describedby="datos-tecnicos-ayuda"]')
  const technical = JSON.parse(await technicalInput.inputValue())
  expect(technical.caracteristicas_generales.dimensiones).toMatchObject({
    lado_1: '160 cm',
    lado_2: '160 cm',
    alto: '2 m',
    profundidad: '60 cm',
  })
  expect(technical.caracteristicas_generales.atributos).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ nombre: 'Material', valor: 'Melamina' }),
      expect.objectContaining({ nombre: 'Espesor', valor: '15 mm' }),
    ]),
  )
  const compNames = technical.componentes.map((c: { nombre: string }) => c.nombre)
  expect(compNames).toEqual(expect.arrayContaining(['mesón', 'estante', 'Cajonería móvil']))
  const compJson = JSON.stringify(technical.componentes)
  expect(compJson).toContain('2 cajones papeleros')
  expect(compJson).toContain('1 cajón archivador')
  expect(compJson).toContain('4 puertas')
  expect(compJson).toContain('espacios para documentos')

  // Confirm review and persist line item to proforma
  const confirmReq = page.waitForResponse(
    (r) => /\/capturas\/\d+\/confirmar\/$/.test(new URL(r.url()).pathname) && r.status() === 200,
  )
  await page.getByRole('button', { name: 'Revisar y confirmar' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Confirmar revisión' }).click()
  await confirmReq
  await expect(page.getByText(/Corrección incorporada.*permanece BORRADOR/)).toBeVisible()

  // Reopen proforma and verify persisted furniture
  await page.goto(`/proformas/${quote}`)
  await expect(page.locator('.line-card').getByText(/escritorios? en L/i)).toBeVisible()
  expect(errors).toEqual([])
})
