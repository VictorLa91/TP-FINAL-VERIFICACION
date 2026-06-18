import { test, expect } from '@playwright/test';

test.describe('HU-FE001: Gestión de Inventario', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200/inventory');
  });

  test('CP-01: Creación de Producto sin Proveedor', async ({ page }) => {

  await page.locator('text="Añadir Producto"').click();

  await page.locator('input[formControlName="name"]').fill('Mouse Gamer');
  await page.locator('input[formControlName="quantity"]').fill('5');
  await page.locator('input[formControlName="price"]').fill('25000');

  await page
    .locator('app-button')
    .filter({ hasText: 'Guardar Producto' })
    .click();

  await expect(
    page.getByText('Debe seleccionar un proveedor de la lista.')
  ).toBeVisible();

});

  test('CP-04: Rechazo de Stock Negativo', async ({ page }) => {

    await page.goto('http://localhost:4200/inventory/new');

    await page.locator('input[formControlName="name"]').fill('Sillon');
    await page.locator('input[formControlName="quantity"]').fill('-10');
    await page.locator('input[formControlName="price"]').fill('150000');

    // Seleccionamos proveedor
    await page
      .locator('select[formControlName="supplierId"]')
      .selectOption({ index: 1 });

    // Disparamos validación
    await page.locator('input[formControlName="price"]').click();

    await expect(
      page.getByText(/stock no puede ser negativo/i)
    ).toBeVisible();

  });

  test('CP-05: Creación de Producto Exitosa', async ({ page }) => {

  await page.locator('text="Añadir Producto"').click();

  await page.locator('input[formControlName="name"]').fill('Sillon gamer');
  await page.locator('input[formControlName="quantity"]').fill('10');
  await page.locator('input[formControlName="price"]').fill('85000');

  await page
    .locator('select[formControlName="supplierId"]')
    .selectOption({ index: 1 });

  await page
    .locator('app-button')
    .filter({ hasText: 'Guardar Producto' })
    .click();

  const tabla = page.locator('table');

  await expect(tabla).toContainText('Sillon gamer');

});

});