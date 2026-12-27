import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config({ override: true });

type UserDetails = {
  email: string;
  username: string;
  password: string;
  name: {
    firstname: string;
    lastname: string;
  };
  address: {
    city: string;
    street: string;
    number: number;
    zipcode: string;
    geolocation: {
      lat: string;
      long: string;
    };
  };
  phone: string;
};

type User = UserDetails & { id: number };

test.describe('FakeStore Users API Tests', () => {

  // ---------------------------------------------------------
  // Configuration
  // ---------------------------------------------------------

  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const USER_ID = Number(process.env.USER_ID ?? 1);
  const LIMIT = Number(process.env.LIMIT ?? 3);

  // ---------------------------------------------------------
  // GET - All Users
  // ---------------------------------------------------------

  test('GET - All Users @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

    expect(response.status(), 'Expected status 200 when retrieving all users').toBe(200);

    const users = (await response.json()) as User[];

    expect(Array.isArray(users), 'Expected users response to be an array').toBeTruthy();
    expect(users.length, 'Expected at least one user').toBeGreaterThan(0);

    users.forEach((user, index) => {
      expect(user.id, `User at index ${index} should have an id`).toBeTruthy();
      expect(user.email, `User ${user.id} should have an email`).toBeTruthy();
      expect(user.username, `User ${user.id} should have a username`).toBeTruthy();
    });

    console.log('✅ Retrieved all users!');
  });

  // ---------------------------------------------------------
  // GET - User by ID
  // ---------------------------------------------------------

  test('GET - User by ID @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when retrieving user ${USER_ID}`).toBe(200);

    const user = (await response.json()) as User;

    expect(user.id, 'Returned user ID should match the requested ID').toBe(USER_ID);
    expect(user.email, 'Expected user email to be present').toBeTruthy();
    expect(user.username, 'Expected user username to be present').toBeTruthy();

    console.log(`✅ Retrieved user ${USER_ID} with matching ID!`);
  });

  // ---------------------------------------------------------
  // GET - Users with Limit
  // ---------------------------------------------------------

  test('GET - Users with Limit @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), `Expected status 200 when requesting ${LIMIT} users`).toBe(200);

    const users = (await response.json()) as User[];

    expect(Array.isArray(users), 'Expected limited users response to be an array').toBeTruthy();
    expect(users.length, `Expected exactly ${LIMIT} users`).toBe(LIMIT);

    console.log(`✅ Retrieved exactly ${LIMIT} users!`);
  });

  // ---------------------------------------------------------
  // GET - Users Sorted Ascending
  // ---------------------------------------------------------

  test('GET - Users Sorted Ascending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_USERS_SORTED.replace('{order}', 'asc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Expected status 200 for ascending user sort').toBe(200);

    const users = (await response.json()) as User[];
    const ids = users.map((user) => user.id);
    const sortedIds = [...ids].sort((a, b) => a - b);

    expect(ids.length, 'Expected at least one user ID').toBeGreaterThan(0);
    expect(ids, 'Expected user IDs in ascending order').toEqual(sortedIds);

    console.log('✅ User IDs are sorted in ascending order!');
  });

  // ---------------------------------------------------------
  // GET - Users Sorted Descending
  // ---------------------------------------------------------

  test('GET - Users Sorted Descending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_USERS_SORTED.replace('{order}', 'desc');
    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), 'Expected status 200 for descending user sort').toBe(200);

    const users = (await response.json()) as User[];
    const ids = users.map((user) => user.id);
    const sortedIds = [...ids].sort((a, b) => b - a);

    expect(ids.length, 'Expected at least one user ID').toBeGreaterThan(0);
    expect(ids, 'Expected user IDs in descending order').toEqual(sortedIds);

    console.log('✅ User IDs are sorted in descending order!');
  });

  // ---------------------------------------------------------
  // POST - Create User
  // ---------------------------------------------------------

  test('POST - Create User @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateUserPayload();

    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
      data: payload,
    });

    expect(createResponse.status(), 'Expected status 201 when creating a user').toBe(201);

    const createdUser = (await createResponse.json()) as { id: number };

    expect(createdUser.id, 'Expected created user response to contain an ID').toBeTruthy();
    expect(typeof createdUser.id, 'Expected created user ID to be a number').toBe('number');
    expect(createdUser.id, 'Expected created user ID to be a positive number').toBeGreaterThan(0);

    // DELETE - Cleanup Created User
    const deleteRoute = Routes.DELETE_USER.replace('{id}', String(createdUser.id));
    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
    expect(deleteResponse.status(), 'Expected status 200 when cleaning up created user').toBe(200);

    console.log(`✅ Created user ${createdUser.id}!`);
  });

  // ---------------------------------------------------------
  // PUT - Update User
  // ---------------------------------------------------------

  test('PUT - Update User @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateUserUpdatePayload();
    const route = Routes.UPDATE_USER.replace('{id}', String(USER_ID));

    const updateResponse = await request.put(`${BASE_URL}${route}`, {
      data: payload,
    });

    expect(updateResponse.status(), `Expected status 200 when updating user ${USER_ID}`).toBe(200);

    const updatedUser = (await updateResponse.json()) as UserDetails;

    expect(updatedUser.email, 'Expected updated email to match submitted value').toBe(payload.email);
    expect(updatedUser.username, 'Expected updated username to match submitted value').toBe(payload.username);
    expect(updatedUser.password, 'Expected updated password to match submitted value').toBe(payload.password);
    expect(updatedUser.name, 'Expected updated name to match submitted value').toEqual(payload.name);
    expect(updatedUser.address, 'Expected updated address to match submitted value').toEqual(payload.address);
    expect(updatedUser.phone, 'Expected updated phone to match submitted value').toBe(payload.phone);

    console.log(`✅ Updated user ${USER_ID} with submitted values!`);
  });

  // ---------------------------------------------------------
  // DELETE - Delete User
  // ---------------------------------------------------------

  test('DELETE - Delete User @master @regression @api', async ({ request }) => {
    const route = Routes.DELETE_USER.replace('{id}', String(USER_ID));

    const deleteResponse = await request.delete(`${BASE_URL}${route}`);

    expect(deleteResponse.status(), `Expected status 200 when deleting user ${USER_ID}`).toBe(200);

    const deletedUser = (await deleteResponse.json()) as User;

    expect(deletedUser, 'Expected DELETE user response to return a user object').toBeTruthy();
    expect(deletedUser.id, 'Expected deleted user ID to match the requested ID').toBe(USER_ID);

    console.log(`✅ Deleted user ${USER_ID}!`);
  });
});
