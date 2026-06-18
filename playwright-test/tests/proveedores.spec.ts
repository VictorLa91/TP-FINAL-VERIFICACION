import { test, expect } from '@playwright/test';

test.describe('HU-FE002: Catálogo Visual de Proveedores', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/suppliers');
  });

  test('CP-03: Validación obligatoria del Nombre del Proveedor', async ({ page }) => {

    // 1. Abrir formulario
    await page.locator('text="Nuevo Proveedor"').click();

    // 2. Completar únicamente contacto y dirección
    await page
      .locator('[formControlName="contact"]')
      .fill('contacto@empresa.com');

    await page
      .locator('[formControlName="address"]')
      .fill('Calle Falsa 123');

    // 3. Marcar controles como tocados
    await page.locator('text="Alta en el directorio"').click();

    // 4. Intentar registrar
    await page
      .locator('app-button')
      .filter({ hasText: 'Registrar' })
      .click();

    // 5. Verificar mensaje de error
    const mensajeError = page.getByText(
      'El nombre es obligatorio'
    );

    await expect(mensajeError).toBeVisible();

  });

  test('CP-08: Alta exitosa de Proveedor', async ({ page }) => {

    // 1. Abrir formulario
    await page.locator('text="Nuevo Proveedor"').click();

    // 2. Completar todos los datos
    await page
      .locator('[formControlName="name"]')
      .fill('Sony Argentina');

    await page
      .locator('[formControlName="contact"]')
      .fill('0800-SONY');

    await page
      .locator('[formControlName="address"]')
      .fill('Av. Libertador 5000');

    // 3. Registrar proveedor
    await page
      .locator('app-button')
      .filter({ hasText: 'Registrar' })
      .click();

    // 4. Verificar que aparece en la tabla
    const tabla = page.locator('table');

    await expect(tabla).toContainText(
      'Sony Argentina'
    );

  });

});