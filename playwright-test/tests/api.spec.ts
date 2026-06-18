import { test, expect } from '@playwright/test';

const API_URL = 'http://localhost:9191';

test.describe('Pruebas API - Swagger REST Endpoints', () => {

  test('API-01: GET /products devuelve 200', async ({ request }) => {

    const response = await request.get(
      `${API_URL}/products`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toBeTruthy();

  });

  test('API-02: GET /suppliers devuelve 200', async ({ request }) => {

    const response = await request.get(
      `${API_URL}/suppliers`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toBeTruthy();

  });

  test('API-03: GET /sales devuelve 200', async ({ request }) => {

    const response = await request.get(
      `${API_URL}/sales`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toBeTruthy();

  });

  test('API-04: POST /suppliers crea un proveedor', async ({ request }) => {

    const response = await request.post(
      `${API_URL}/suppliers`,
      {
        data: {
          name: `Proveedor API ${Date.now()}`,
          contact: 'api@test.com',
          address: 'Dirección API'
        }
      }
    );

    expect([200, 201]).toContain(
      response.status()
    );

  });

  test('API-05: POST /products crea un producto', async ({ request }) => {

  const suppliersResponse = await request.get(
    `${API_URL}/suppliers`
  );

  expect(suppliersResponse.status()).toBe(200);

  const suppliers = await suppliersResponse.json();

  expect(suppliers.length).toBeGreaterThan(0);

  const supplier = suppliers[0];

  const response = await request.post(
    `${API_URL}/products`,
    {
      data: {
        id: 0,
        name: `Producto API ${Date.now()}`,
        quantity: 5,
        price: 10000,
        supplier: {
          id: supplier.id,
          name: supplier.name,
          contact: supplier.contact,
          address: supplier.address
        }
      }
    }
  );

  console.log('STATUS:', response.status());
  console.log(await response.text());

  expect([200, 201]).toContain(
    response.status()
  );

});

  test('API-06: POST /sales crea una venta', async ({ request }) => {

  // Obtener un producto existente
  const productsResponse = await request.get(
    `${API_URL}/products`
  );

  expect(productsResponse.status()).toBe(200);

  const products = await productsResponse.json();

  expect(products.length).toBeGreaterThan(0);

  const product = products[0];

  const response = await request.post(
    `${API_URL}/sales`,
    {
      data: {
        id: 0,
        saleDate: new Date().toISOString(),
        status: 'PENDIENTE',
        items: [
          {
            id: 0,
            product: {
              id: product.id,
              name: product.name,
              quantity: product.quantity,
              price: product.price,
              supplier: {
                id: product.supplier.id,
                name: product.supplier.name,
                contact: product.supplier.contact,
                address: product.supplier.address
              }
            },
            quantity: 1,
            unitPrice: product.price
          }
        ],
        totalAmount: product.price
      }
    }
  );

  console.log('STATUS:', response.status());
  console.log(await response.text());

  expect([200, 201]).toContain(
    response.status()
  );

});
});