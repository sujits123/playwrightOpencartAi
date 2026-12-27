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

test.describe.serial('FakeStore API End-to-End Workflows', () => {

  // ---------------------------------------------------------
  // Configuration
  // ---------------------------------------------------------

  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const USER_ID = Number(process.env.USER_ID ?? 1);

  // ---------------------------------------------------------
  // Product CRUD Workflow
  // ---------------------------------------------------------

  test('POST - PUT - DELETE Product CRUD Workflow @master @regression @end-to-end @api', async ({ request }) => {
    const createPayload = RandomDataUtil.generateProductPayload();

    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
      data: createPayload,
    });

    expect(createResponse.status(), 'Expected status 201 when creating a product').toBe(201);

    const createdProduct = (await createResponse.json()) as Product;
    const productId = createdProduct.id;

    expect(productId, 'Expected product creation to return an ID').toBeTruthy();

    const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
    const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(productId));

    const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatePayload,
    });

    expect(updateResponse.status(), `Expected status 200 when updating product ${productId}`).toBe(200);

    const updatedProduct = (await updateResponse.json()) as Product;

    expect(updatedProduct.id, 'Returned product ID should match the created product ID').toBe(productId);
    expect(updatedProduct.title, 'Expected updated title to match submitted value').toBe(updatePayload.title);
    expect(updatedProduct.price, 'Expected updated price to match submitted value').toBe(updatePayload.price);
    expect(updatedProduct.description, 'Expected updated description to match submitted value').toBe(updatePayload.description);
    expect(updatedProduct.image, 'Expected updated image to match submitted value').toBe(updatePayload.image);
    expect(updatedProduct.category, 'Expected updated category to match submitted value').toBe(updatePayload.category);

    const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(productId));

    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(deleteResponse.status(), `Expected status 200 when deleting product ${productId}`).toBe(200);

    console.log(`✅ Product CRUD workflow completed successfully for product ${productId}!`);
  });

  // ---------------------------------------------------------
  // User CRUD Workflow
  // ---------------------------------------------------------

  test('POST - PUT - DELETE User CRUD Workflow @master @regression @end-to-end @api', async ({ request }) => {
    const createPayload = RandomDataUtil.generateUserPayload();

    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
      data: createPayload,
    });

    expect(createResponse.status(), 'Expected status 201 when creating a user').toBe(201);

    const createdUser = (await createResponse.json()) as { id: number };
    const userId = createdUser.id;

    expect(userId, 'Expected user creation to return an ID').toBeTruthy();

    const updatePayload = RandomDataUtil.generateUserUpdatePayload();
    const updateRoute = Routes.UPDATE_USER.replace('{id}', String(userId));

    const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatePayload,
    });

    expect(updateResponse.status(), `Expected status 200 when updating user ${userId}`).toBe(200);

    const updatedUser = (await updateResponse.json()) as UserDetails;

    expect(updatedUser.email, 'Expected updated email to match submitted value').toBe(updatePayload.email);
    expect(updatedUser.username, 'Expected updated username to match submitted value').toBe(updatePayload.username);
    expect(updatedUser.password, 'Expected updated password to match submitted value').toBe(updatePayload.password);
    expect(updatedUser.name, 'Expected updated name to match submitted value').toEqual(updatePayload.name);
    expect(updatedUser.address, 'Expected updated address to match submitted value').toEqual(updatePayload.address);
    expect(updatedUser.phone, 'Expected updated phone to match submitted value').toBe(updatePayload.phone);

    const deleteRoute = Routes.DELETE_USER.replace('{id}', String(userId));

    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(deleteResponse.status(), `Expected status 200 when deleting user ${userId}`).toBe(200);

    console.log(`✅ User CRUD workflow completed successfully for user ${userId}!`);
  });

  // ---------------------------------------------------------
  // Cart CRUD Workflow
  // ---------------------------------------------------------

  test('POST - PUT - DELETE Cart CRUD Workflow @master @regression @end-to-end @api', async ({ request }) => {
    const createPayload = RandomDataUtil.generateCartPayload(USER_ID);

    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
      data: createPayload,
    });

    expect(createResponse.status(), 'Expected status 201 when creating a cart').toBe(201);

    const createdCart = (await createResponse.json()) as Cart;
    const cartId = createdCart.id;

    expect(cartId, 'Expected cart creation to return an ID').toBeTruthy();
    expect(createdCart.userId, 'Expected created cart userId to match submitted value').toBe(createPayload.userId);
    expect(createdCart.products, 'Expected created cart products to match submitted values').toEqual(createPayload.products);

    const updatedProducts = createPayload.products.map((product, index) => ({
      ...product,
      quantity: index === 0 ? product.quantity + 1 : product.quantity,
    }));
    const updatePayload = { ...createPayload, products: updatedProducts };
    const updateRoute = Routes.UPDATE_CART.replace('{id}', String(cartId));

    const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
      data: updatePayload,
    });

    expect(updateResponse.status(), `Expected status 200 when updating cart ${cartId}`).toBe(200);

    const updatedCart = (await updateResponse.json()) as Cart;

    expect(updatedCart.id, 'Returned cart ID should match the created cart ID').toBe(cartId);
    expect(updatedCart.userId, 'Expected updated cart userId to match submitted value').toBe(updatePayload.userId);
    expect(updatedCart.products, 'Expected updated cart products to match submitted values').toEqual(updatedProducts);
    expect(updatedCart.products[0].quantity, 'Expected updated product quantity to reflect the change').toBe(updatedProducts[0].quantity);

    const deleteRoute = Routes.DELETE_CART.replace('{id}', String(cartId));

    const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

    expect(deleteResponse.status(), `Expected status 200 when deleting cart ${cartId}`).toBe(200);

    console.log(`✅ Cart CRUD workflow completed successfully for cart ${cartId}!`);
  });
});
