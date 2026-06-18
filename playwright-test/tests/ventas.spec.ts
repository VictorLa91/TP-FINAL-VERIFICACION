import { test, expect } from '@playwright/test';

test.describe('HU-FE003: Terminal de Ventas y Monitor', () => {

  test('CP-06: Error por falta de stock', async ({ page }) => {

  await page.goto('http://localhost:4200/sales/new');

  await page
    .getByPlaceholder('Escriba el nombre del producto...')
    .fill('Auriculares Inalámbricos');

  await page
    .getByText('Auriculares Inalámbricos')
    .first()
    .click();

  // Intentamos vender más unidades que el stock disponible
  for (let i = 0; i < 20; i++) {
    await page.locator('text="+"').first().click();
  }

  await page
    .getByRole('button', {
      name: 'Finalizar pedido'
    })
    .click();

  await page.waitForTimeout(2000);

  await page.goto('http://localhost:4200/sales/board');

  // Tomar la última venta pendiente creada
const ventasPendientes = page.getByRole('button', {
  name: /Marcar como pagada/i
});

  const cantidadVentas =
    await ventasPendientes.count();

  expect(cantidadVentas).toBeGreaterThan(0);

  const btnPagar =
    ventasPendientes.nth(cantidadVentas - 1);

  const responsePromise = page.waitForResponse(
    response =>
      response.url().includes('/sales') &&
      response.status() === 400
  );

  await btnPagar.click();

  const response = await responsePromise;

  expect(response.status()).toBe(400);

  await expect(
    page.getByText(/stock insuficiente/i)
  ).toBeVisible();

});


  test('CP-05: Carrito Dinámico y bloqueo por falta de items', async ({ page }) => {

    await page.goto('http://localhost:4200/sales/new');

    // Aserción 1: Botón inactivo si no hay items
    const btnFinalizar = page.getByRole('button', {
      name: 'Finalizar pedido'
    });

    await expect(btnFinalizar).toBeDisabled();

    // Agregar producto
    await page
      .getByPlaceholder('Escriba el nombre del producto...')
      .fill('Auriculares Inalámbricos');

    await page
      .getByText('Auriculares Inalámbricos')
      .first()
      .click();

    // En lugar de escribir, hacemos clic en el botón "+"
    await page.locator('text="+"').first().click();

    // Si el precio es 10000, dos unidades son 20.000
    const totalGeneral = page.locator('text="20,000.00"').first();

    await expect(totalGeneral).toBeVisible();

  });

  test('CP-02: Marcar venta como pagada', async ({ page }) => {

  await page.goto('http://localhost:4200/sales/new');

  await page
    .getByPlaceholder('Escriba el nombre del producto...')
    .fill('Auriculares Inalámbricos');

  await page
    .getByText('Auriculares Inalámbricos')
    .first()
    .click();

  await page
    .getByRole('button', { name: 'Finalizar pedido' })
    .click();

  await page.waitForTimeout(2000);

  await page.goto('http://localhost:4200/sales/board');

  const btnPagar = page
    .locator('button', { hasText: /Marcar como pagada/i })
    .first();

  await btnPagar.click();

  // Acá validás el comportamiento esperado
  // por ejemplo que desaparezca de Pendientes
});

test('CP-07: Cancelación de venta pendiente', async ({ page }) => {

  // Crear venta
  await page.goto('http://localhost:4200/sales/new');

  await page
    .getByPlaceholder('Escriba el nombre del producto...')
    .fill('Auriculares Inalámbricos');

  await page
    .getByText('Auriculares Inalámbricos')
    .first()
    .click();

  await page
    .getByRole('button', { name: 'Finalizar pedido' })
    .click();

  // Esperar que la venta se registre
  await page.waitForTimeout(2000);

  // Ir al monitor
  await page.goto('http://localhost:4200/sales/board');

  // Cancelar venta
  const btnCancelar = page
    .locator('button', { hasText: /Cancelar/i })
    .first();

  await btnCancelar.click();

  // Confirmar popup
  await page
    .locator('button', { hasText: /Sí, cancelar/i })
    .click();

  await page.waitForTimeout(2000);

  // Verificar reintegro de stock
  await page.goto('http://localhost:4200/inventory');

  const filaProducto = page.locator('table tr', {
    hasText: 'Auriculares Inalámbricos'
  });

  await expect(filaProducto).toContainText('10');

});

test('CP-02: Venta pagada descuenta stock', async ({ page }) => {

  // ===== PASO 1: Obtener stock inicial =====
  await page.goto('http://localhost:4200/inventory');

  const filaInicial = page.locator('table tr', {
    hasText: 'Auriculares Inalámbricos'
  });

  const textoInicial = await filaInicial.textContent();

  const matchInicial = textoInicial?.match(/(\d+)\s*Unid/i);

  expect(matchInicial).not.toBeNull();

  const stockInicial = Number(matchInicial![1]);

  console.log('Stock inicial:', stockInicial);

  // ===== PASO 2: Crear venta =====
  await page.goto('http://localhost:4200/sales/new');

  await page
    .getByPlaceholder('Escriba el nombre del producto...')
    .fill('Auriculares Inalámbricos');

  await page
    .getByText('Auriculares Inalámbricos')
    .first()
    .click();

  await page
    .getByRole('button', {
      name: 'Finalizar pedido'
    })
    .click();

  await page.waitForTimeout(2000);

  // ===== PASO 3: Ir al monitor =====
  await page.goto('http://localhost:4200/sales/board');

  await page.waitForTimeout(1000);

  // Tomamos la última venta pendiente (la recién creada)
  const ventasPendientes = page.locator(
    'button:has-text("Marcar como pagada")'
  );

  const cantidadVentas =
    await ventasPendientes.count();

  expect(cantidadVentas).toBeGreaterThan(0);

  const btnPagar =
    ventasPendientes.nth(cantidadVentas - 1);

  await btnPagar.click();

  await page.waitForTimeout(2000);

  // ===== PASO 4: Verificar stock final =====
  await page.goto('http://localhost:4200/inventory');

  const filaFinal = page.locator('table tr', {
    hasText: 'Auriculares Inalámbricos'
  });

  const textoFinal = await filaFinal.textContent();

  const matchFinal = textoFinal?.match(
    /(\d+)\s*Unid/i
  );

  expect(matchFinal).not.toBeNull();

  const stockFinal = Number(matchFinal![1]);

  console.log('Stock final:', stockFinal);

  expect(stockFinal).toBe(
    stockInicial - 1
  );

});

});