import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config({ override: true });

type CartProduct = {
  productId: number;
  quantity: number;
};

type Cart = {
  id: number;
  userId: number;
  date: string;
  products: CartProduct[];
};

test.describe('FakeStore Carts API Tests', () => {

  // ---------------------------------------------------------
  // Configuration
  // ---------------------------------------------------------

  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const CART_ID = Number(process.env.CART_ID ?? 1);
  const USER_ID = Number(process.env.USER_ID ?? 1);
  const LIMIT = Number(process.env.LIMIT ?? 3);
  const START_DATE = process.env.START_DATE ?? '2019-12-10';
  const END_DATE = process.env.END_DATE ?? '2020-10-10';

  // ---------------------------------------------------------
  // GET - All Carts
  // ---------------------------------------------------------

  test('GET - All Carts @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);

    expect(response.status(), 'Expected status 200 when retrieving all carts').toBe(200);

    const carts = (await response.json()) as Cart[];

    expect(Array.isArray(carts), 'Expected carts response to be an array').toBeTruthy();
    expect(carts.length, 'Expected at least one cart').toBeGreaterThan(0);

    carts.forEach((cart, index) => {
      expect(cart.id, `Cart at index ${index} should have an id`).toBeTruthy();
      expect(cart.userId, `Cart ${cart.id} should have a userId`).toBeTruthy();
      expect(Array.isArray(cart.products), `Cart ${cart.id} products should be an array`).toBeTruthy();
    });

    console.log('✅ Retrieved all carts!');
  });

  // ---------------------------------------------------------
  // GET - Cart by ID
  // ---------------------------------------------------------

  test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when retrieving cart ${CART_ID}`).toBe(200);

    const cart = (await response.json()) as Cart;

    expect(cart.id, 'Returned cart ID should match the requested ID').toBe(CART_ID);
    expect(cart.userId, 'Expected cart userId to be present').toBeTruthy();
    expect(Array.isArray(cart.products), 'Expected cart products to be an array').toBeTruthy();

    console.log(`✅ Retrieved cart ${CART_ID} with matching ID!`);
  });

  // ---------------------------------------------------------
  // GET - Carts by Date Range
  // ---------------------------------------------------------

  test('GET - Carts by Date Range @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CARTS_BY_DATE_RANGE
      .replace('{startdate}', START_DATE)
      .replace('{enddate}', END_DATE);
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 for carts between ${START_DATE} and ${END_DATE}`).toBe(200);

    const carts = (await response.json()) as Cart[];

    expect(Array.isArray(carts), 'Expected date range carts response to be an array').toBeTruthy();
    expect(carts.length, `Expected at least one cart between ${START_DATE} and ${END_DATE}`).toBeGreaterThan(0);

    const rangeStart = new Date(START_DATE).getTime();
    const rangeEndDate = new Date(END_DATE);
    rangeEndDate.setUTCHours(23, 59, 59, 999);
    const rangeEnd = rangeEndDate.getTime();

    carts.forEach((cart) => {
      const cartDate = new Date(cart.date).getTime();
      expect(cartDate, `Cart ${cart.id} date ${cart.date} should be on or after ${START_DATE}`).toBeGreaterThanOrEqual(rangeStart);
      expect(cartDate, `Cart ${cart.id} date ${cart.date} should be on or before ${END_DATE}`).toBeLessThanOrEqual(rangeEnd);
    });

    console.log(`✅ Retrieved carts within date range ${START_DATE} to ${END_DATE}!`);
  });

  // ---------------------------------------------------------
  // GET - User Cart
  // ---------------------------------------------------------

  test('GET - User Cart @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when retrieving carts for user ${USER_ID}`).toBe(200);

    const carts = (await response.json()) as Cart[];

    expect(Array.isArray(carts), 'Expected user cart response to be an array').toBeTruthy();
    expect(carts.length, `Expected at least one cart for user ${USER_ID}`).toBeGreaterThan(0);
    carts.forEach((cart) => {
      expect(cart.userId, `Cart ${cart.id} should belong to user ${USER_ID}`).toBe(USER_ID);
    });

    console.log(`✅ Retrieved carts belonging to user ${USER_ID}!`);
  });

  // ---------------------------------------------------------
  // GET - Carts with Limit
  // ---------------------------------------------------------

  test('GET - Carts with Limit @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when requesting ${LIMIT} carts`).toBe(200);

    const carts = (await response.json()) as Cart[];

    expect(Array.isArray(carts), 'Expected limited carts response to be an array').toBeTruthy();
    expect(carts.length, `Expected exactly ${LIMIT} carts`).toBe(LIMIT);

    console.log(`✅ Retrieved exactly ${LIMIT} carts!`);
  });

  // ---------------------------------------------------------
  // GET - Carts Sorted Ascending
  // ---------------------------------------------------------

  test('GET - Carts Sorted Ascending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Expected status 200 for ascending cart sort').toBe(200);

    const carts = (await response.json()) as Cart[];
    const ids = carts.map((cart) => cart.id);
    const sortedIds = [...ids].sort((a, b) => a - b);

    expect(ids.length, 'Expected at least one cart ID').toBeGreaterThan(0);
    expect(ids, 'Expected cart IDs in ascending order').toEqual(sortedIds);

    console.log('✅ Cart IDs are sorted in ascending order!');
  });

  // ---------------------------------------------------------
  // GET - Carts Sorted Descending
  // ---------------------------------------------------------

  test('GET - Carts Sorted Descending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Expected status 200 for descending cart sort').toBe(200);

    const carts = (await response.json()) as Cart[];
    const ids = carts.map((cart) => cart.id);
    const sortedIds = [...ids].sort((a, b) => b - a);

    expect(ids.length, 'Expected at least one cart ID').toBeGreaterThan(0);
    expect(ids, 'Expected cart IDs in descending order').toEqual(sortedIds);

    console.log('✅ Cart IDs are sorted in descending order!');
  });

  // ---------------------------------------------------------
  // POST - Create Cart
  // ---------------------------------------------------------

  test('POST - Create Cart @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateCartPayload(USER_ID);

    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
      data: payload,
    });

    expect(createResponse.status(), 'Expected status 201 when creating a cart').toBe(201);

    const createdCart = (await createResponse.json()) as Cart;

    expect(createdCart.id, 'Expected created cart to have an ID').toBeTruthy();
    expect(createdCart.userId, 'Expected created cart userId to match submitted value').toBe(payload.userId);
    expect(createdCart.date, 'Expected created cart date to match submitted value').toBe(payload.date);
    expect(createdCart.products, 'Expected created cart products to match submitted value').toEqual(payload.products);

    // DELETE - Cleanup Created Cart
    const deleteRoute = Routes.DELETE_CART.replace('{id}', String(createdCart.id));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
    expect(deleteResponse.status(), 'Expected status 200 when cleaning up created cart').toBe(200);

    console.log(`✅ Created cart ${createdCart.id} with submitted data!`);
  });

  // ---------------------------------------------------------
  // PUT - Update Cart
  // ---------------------------------------------------------

  test('PUT - Update Cart @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateCartPayload(USER_ID);
    const updatedProducts = payload.products.map((product, index) => ({
      ...product,
      quantity: index === 0 ? product.quantity + 1 : product.quantity,
    }));
    const updatedPayload = { ...payload, products: updatedProducts };

    const route = Routes.UPDATE_CART.replace('{id}', String(CART_ID));

    const updateResponse = await request.put(`${BASE_URL}${route}`, {
      data: updatedPayload,
    });

    expect(updateResponse.status(), `Expected status 200 when updating cart ${CART_ID}`).toBe(200);

    const updatedCart = (await updateResponse.json()) as Cart;

    expect(updatedCart.id, 'Returned cart ID should match the requested ID').toBe(CART_ID);
    expect(updatedCart.userId, 'Expected updated cart userId to match submitted value').toBe(updatedPayload.userId);
    expect(updatedCart.products, 'Expected updated cart products to match submitted values').toEqual(updatedProducts);
    expect(updatedCart.products[0].quantity, 'Expected updated product quantity to reflect the change').toBe(updatedProducts[0].quantity);

    console.log(`✅ Updated cart ${CART_ID} with changed product quantity!`);
  });

  // ---------------------------------------------------------
  // DELETE - Delete Cart
  // ---------------------------------------------------------

  test('DELETE - Delete Cart @master @regression @api', async ({ request }) => {
    const route = Routes.DELETE_CART.replace('{id}', String(CART_ID));

    const deleteResponse = await request.delete(`${BASE_URL}${route}`);

    expect(deleteResponse.status(), `Expected status 200 when deleting cart ${CART_ID}`).toBe(200);

    const deletedCart = (await deleteResponse.json()) as Cart;

    expect(deletedCart, 'Expected DELETE cart response to return a cart object').toBeTruthy();
    expect(deletedCart.id, 'Expected deleted cart ID to match the requested ID').toBe(CART_ID);
    expect(deletedCart.userId, 'Expected deleted cart userId to be present').toBeTruthy();
    expect(Array.isArray(deletedCart.products), 'Expected deleted cart products to be an array').toBeTruthy();

    console.log(`✅ Deleted cart ${CART_ID}!`);
  });
});
