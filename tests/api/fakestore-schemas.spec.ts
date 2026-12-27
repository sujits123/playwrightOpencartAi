import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import * as path from 'path';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';

dotenv.config({ override: true });

test.describe('FakeStore API JSON Schema Validation Tests', () => {

  // ---------------------------------------------------------
  // Configuration
  // ---------------------------------------------------------

  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
  const USER_ID = Number(process.env.USER_ID ?? 1);
  const CART_ID = Number(process.env.CART_ID ?? 1);

  const ajv = new Ajv({ allErrors: true });

  // ---------------------------------------------------------
  // GET - Product Response Schema
  // ---------------------------------------------------------

  test('GET - Product Response Schema @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when retrieving product ${PRODUCT_ID}`).toBe(200);

    const product = await response.json();
    const schemaPath = path.join(__dirname, '../../api/schemas/product_api_schema.json');
    const schema = DataProvider.readJson(schemaPath);
    const validate = ajv.compile(schema);

    const isValid = validate(product);
    expect(isValid, `Product response did not match schema: ${ajv.errorsText(validate.errors)}`).toBeTruthy();

    console.log(`✅ Product ${PRODUCT_ID} response matched the product JSON schema!`);
  });

  // ---------------------------------------------------------
  // GET - User Response Schema
  // ---------------------------------------------------------

  test('GET - User Response Schema @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when retrieving user ${USER_ID}`).toBe(200);

    const user = await response.json();
    const schemaPath = path.join(__dirname, '../../api/schemas/user_api_schema.json');
    const schema = DataProvider.readJson(schemaPath);
    const validate = ajv.compile(schema);

    const isValid = validate(user);
    expect(isValid, `User response did not match schema: ${ajv.errorsText(validate.errors)}`).toBeTruthy();

    console.log(`✅ User ${USER_ID} response matched the user JSON schema!`);
  });

  // ---------------------------------------------------------
  // GET - Cart Response Schema
  // ---------------------------------------------------------

  test('GET - Cart Response Schema @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when retrieving cart ${CART_ID}`).toBe(200);

    const cart = await response.json();
    const schemaPath = path.join(__dirname, '../../api/schemas/cart_api_schema.json');
    const schema = DataProvider.readJson(schemaPath);
    const validate = ajv.compile(schema);

    const isValid = validate(cart);
    expect(isValid, `Cart response did not match schema: ${ajv.errorsText(validate.errors)}`).toBeTruthy();

    console.log(`✅ Cart ${CART_ID} response matched the cart JSON schema!`);
  });
});
