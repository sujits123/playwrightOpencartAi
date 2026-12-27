import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config({ override: true });

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

test.describe('FakeStore Products API Tests', () => {

  // ---------------------------------------------------------
  // Configuration
  // ---------------------------------------------------------

  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
  const LIMIT = Number(process.env.LIMIT ?? 3);
  const CATEGORY = 'electronics';

  // ---------------------------------------------------------
  // GET - All Products
  // ---------------------------------------------------------

  test('GET - All Products @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);

    expect(response.status(), 'Expected status 200 when retrieving all products').toBe(200);

    const products = (await response.json()) as Product[];

    expect(Array.isArray(products), 'Expected products response to be an array').toBeTruthy();
    expect(products.length, 'Expected at least one product').toBeGreaterThan(0);

    products.forEach((product, index) => {
      expect(product.id, `Product at index ${index} should have an id`).toBeTruthy();
      expect(typeof product.title, `Product ${product.id} title should be a string`).toBe('string');
      expect(product.title.trim().length, `Product ${product.id} title should not be empty`).toBeGreaterThan(0);
      expect(typeof product.price, `Product ${product.id} price should be a number`).toBe('number');
      expect(product.category, `Product ${product.id} should have a category`).toBeTruthy();
      expect(product.image, `Product ${product.id} should have an image`).toBeTruthy();
    });

    console.log('✅ Retrieved all products with expected structure!');
  });

  // ---------------------------------------------------------
  // GET - Product by ID
  // ---------------------------------------------------------

  test('GET - Product by ID @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when retrieving product ${PRODUCT_ID}`).toBe(200);

    const product = (await response.json()) as Product;

    expect(product.id, 'Returned product ID should match the requested ID').toBe(PRODUCT_ID);
    expect(product.title, 'Expected product title to be present').toBeTruthy();
    expect(typeof product.price, 'Expected product price to be a number').toBe('number');
    expect(product.category, 'Expected product category to be present').toBeTruthy();
    expect(product.image, 'Expected product image to be present').toBeTruthy();

    console.log(`✅ Retrieved product ${PRODUCT_ID} with matching ID and properties!`);
  });

  // ---------------------------------------------------------
  // GET - Products with Limit
  // ---------------------------------------------------------

  test('GET - Products with Limit @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when requesting ${LIMIT} products`).toBe(200);

    const products = (await response.json()) as Product[];

    expect(Array.isArray(products), 'Expected limited products response to be an array').toBeTruthy();
    expect(products.length, `Expected exactly ${LIMIT} products`).toBe(LIMIT);

    console.log(`✅ Retrieved exactly ${LIMIT} products!`);
  });

  // ---------------------------------------------------------
  // GET - Products Sorted Ascending
  // ---------------------------------------------------------

  test('GET - Products Sorted Ascending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Expected status 200 for ascending product sort').toBe(200);

    const products = (await response.json()) as Product[];
    const ids = products.map((product) => product.id);
    const sortedIds = [...ids].sort((a, b) => a - b);

    expect(ids.length, 'Expected at least one product ID').toBeGreaterThan(0);
    expect(ids, 'Expected product IDs in ascending order').toEqual(sortedIds);

    console.log('✅ Product IDs are sorted in ascending order!');
  });

  // ---------------------------------------------------------
  // GET - Products Sorted Descending
  // ---------------------------------------------------------

  test('GET - Products Sorted Descending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Expected status 200 for descending product sort').toBe(200);

    const products = (await response.json()) as Product[];
    const ids = products.map((product) => product.id);
    const sortedIds = [...ids].sort((a, b) => b - a);

    expect(ids.length, 'Expected at least one product ID').toBeGreaterThan(0);
    expect(ids, 'Expected product IDs in descending order').toEqual(sortedIds);

    console.log('✅ Product IDs are sorted in descending order!');
  });

  // ---------------------------------------------------------
  // GET - All Product Categories
  // ---------------------------------------------------------

  test('GET - All Product Categories @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);

    expect(response.status(), 'Expected status 200 when retrieving product categories').toBe(200);

    const categories = (await response.json()) as string[];

    expect(Array.isArray(categories), 'Expected categories response to be an array').toBeTruthy();
    expect(categories.length, 'Expected at least one product category').toBeGreaterThan(0);
    categories.forEach((category, index) => {
      expect(typeof category, `Category at index ${index} should be a string`).toBe('string');
      expect(category.trim().length, `Category at index ${index} should not be empty`).toBeGreaterThan(0);
    });

    console.log('✅ Retrieved all product categories!');
  });

  // ---------------------------------------------------------
  // GET - Products by Category
  // ---------------------------------------------------------

  test('GET - Products by Category @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', CATEGORY);
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when retrieving "${CATEGORY}" products`).toBe(200);

    const products = (await response.json()) as Product[];

    expect(Array.isArray(products), 'Expected category products response to be an array').toBeTruthy();
    expect(products.length, `Expected at least one product in category "${CATEGORY}"`).toBeGreaterThan(0);
    products.forEach((product) => {
      expect(product.category, `Product ${product.id} should belong to category "${CATEGORY}"`).toBe(CATEGORY);
    });

    console.log(`✅ Retrieved products belonging to category "${CATEGORY}"!`);
  });

  // ---------------------------------------------------------
  // POST - Create Product
  // ---------------------------------------------------------

  test('POST - Create Product @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateProductPayload();

    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
      data: payload,
    });

    expect(createResponse.status(), 'Expected status 201 when creating a product').toBe(201);

    const createdProduct = (await createResponse.json()) as Product;

    expect(createdProduct.id, 'Expected created product to have an ID').toBeTruthy();
    expect(createdProduct.title, 'Expected created product title to match submitted value').toBe(payload.title);
    expect(createdProduct.price, 'Expected created product price to match submitted value').toBe(payload.price);
    expect(createdProduct.description, 'Expected created product description to match submitted value').toBe(payload.description);
    expect(createdProduct.image, 'Expected created product image to match submitted value').toBe(payload.image);
    expect(createdProduct.category, 'Expected created product category to match submitted value').toBe(payload.category);

    // DELETE - Cleanup Created Product
    const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(createdProduct.id));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
    expect(deleteResponse.status(), 'Expected status 200 when cleaning up created product').toBe(200);

    console.log(`✅ Created product ${createdProduct.id} with submitted data!`);
  });

  // ---------------------------------------------------------
  // PUT - Update Product
  // ---------------------------------------------------------

  test('PUT - Update Product @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateUpdatedProductPayload();
    const route = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));

    const updateResponse = await request.put(`${BASE_URL}${route}`, {
      data: payload,
    });

    expect(updateResponse.status(), `Expected status 200 when updating product ${PRODUCT_ID}`).toBe(200);

    const updatedProduct = (await updateResponse.json()) as Product;

    expect(updatedProduct.id, 'Returned product ID should match the requested ID').toBe(PRODUCT_ID);
    expect(updatedProduct.title, 'Expected updated title to match submitted value').toBe(payload.title);
    expect(updatedProduct.price, 'Expected updated price to match submitted value').toBe(payload.price);
    expect(updatedProduct.description, 'Expected updated description to match submitted value').toBe(payload.description);
    expect(updatedProduct.image, 'Expected updated image to match submitted value').toBe(payload.image);
    expect(updatedProduct.category, 'Expected updated category to match submitted value').toBe(payload.category);

    console.log(`✅ Updated product ${PRODUCT_ID} with submitted values!`);
  });

  // ---------------------------------------------------------
  // DELETE - Delete Product
  // ---------------------------------------------------------

  test('DELETE - Delete Product @master @regression @api', async ({ request }) => {
    const route = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));

    const deleteResponse = await request.delete(`${BASE_URL}${route}`);

    expect(deleteResponse.status(), `Expected status 200 when deleting product ${PRODUCT_ID}`).toBe(200);

    const deletedProduct = (await deleteResponse.json()) as Product;

    expect(deletedProduct, 'Expected DELETE product response to return a product object').toBeTruthy();
    expect(deletedProduct.id, 'Expected deleted product ID to match the requested ID').toBe(PRODUCT_ID);
    expect(deletedProduct.title, 'Expected deleted product title to be present').toBeTruthy();

    console.log(`✅ Deleted product ${PRODUCT_ID}!`);
  });
});
