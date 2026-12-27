import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

const parsedEnv = dotenv.config().parsed ?? {};

test.describe('FakeStore Authentication API Tests', () => {

  // ---------------------------------------------------------
  // Configuration
  // ---------------------------------------------------------

  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const USERNAME = process.env.API_USERNAME || parsedEnv.USERNAME || '';
  const PASSWORD = process.env.API_PASSWORD || parsedEnv.PASSWORD || '';

  // ---------------------------------------------------------
  // POST - Successful Login
  // ---------------------------------------------------------

  test('POST - Successful Login @master @sanity @api', async ({ request }) => {
    const loginResponse = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
      data: {
        username: USERNAME,
        password: PASSWORD,
      },
    });

    expect(loginResponse.status(), 'Expected status 201 for valid credentials').toBe(201);

    const responseBody = (await loginResponse.json()) as { token?: string };

    expect(responseBody.token, 'Expected login response to contain a token').toBeTruthy();
    expect(typeof responseBody.token, 'Expected token to be a string').toBe('string');
    expect(responseBody.token!.trim().length, 'Expected token to be a non-empty string').toBeGreaterThan(0);

    console.log('✅ Successful login returned a non-empty authentication token!');
  });

  // ---------------------------------------------------------
  // POST - Invalid Login
  // ---------------------------------------------------------

  test('POST - Invalid Login @master @sanity @api', async ({ request }) => {
    const invalidCredentials = RandomDataUtil.generateInvalidLoginPayload();

    const loginResponse = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
      data: invalidCredentials,
    });

    expect(loginResponse.status(), 'Expected status 401 for invalid credentials').toBe(401);

    const responseBody = (await loginResponse.text()).trim();

    expect(responseBody, 'Expected authentication error message')
      .toBe('username or password is incorrect');

    console.log('✅ Invalid login returned the expected 401 error message!');
  });
});
