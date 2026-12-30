import { test, expect } from '@playwright/test';
import { AuthHelper } from '../../api/AuthHelper';

test('GET request - validate post response', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  const responseBody = await response.json();

  expect(responseBody).toMatchObject({
    userId: 1,
    id: 1
  });

  expect(typeof responseBody.title).toBe('string');
  expect(responseBody.title.length).toBeGreaterThan(0);

  expect(typeof responseBody.body).toBe('string');
  expect(responseBody.body.length).toBeGreaterThan(0);

});

test('POST request - create a new post', async ({ request }) => {

  const response = await request.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      data: {
        title: 'New product',
        body: 'Product description',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.title).toBe('New product');
  expect(responseBody.body).toBe('Product description');
  expect(responseBody.userId).toBe(1);
  expect(responseBody.id).toBeTruthy();

});

test('PUT request - update an existing post', async ({ request }) => {
  const response = await request.put(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      data: {
        id: 1,
        title: 'Updated product',
        body: 'Updated product description',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.title).toBe('Updated product');
  expect(responseBody.body).toBe('Updated product description');
  expect(responseBody.id).toBe(1);
});

test('PATCH request - partially update a post', async ({ request }) => {
  const response = await request.patch(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      data: {
        title: 'Partially updated product'
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.title).toBe('Partially updated product');
  expect(responseBody.id).toBe(1);
});

test('DELETE request - delete an existing post', async ({ request }) => {

  const response = await request.delete(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(response.status()).toBe(200);

});

test('GET request - validate missing post response', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/999999'
  );

  expect(response.status()).toBe(404);

  const responseBody = await response.text();

  expect(responseBody).toBe('{}');

});

test('POST request - submit incomplete data', async ({ request }) => {

  const response = await request.post(
    'https://jsonplaceholder.typicode.com/posts',
    {
      data: {
        body: 'Product description',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.body).toBe('Product description');
  expect(responseBody.userId).toBe(1);
  expect(responseBody.title).toBeUndefined();

});

test('GET request - send custom API headers', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.id).toBe(1);

});

test('GET request - reject unauthorised access', async ({ request }) => {

  const response = await request.get(
    'https://dummyjson.com/auth/me'
  );

  expect(response.status()).toBe(401);

});

test('POST request - authenticate and retrieve access token', async ({ request }) => {

  const response = await request.post(
    'https://dummyjson.com/auth/login',
    {
      data: {
        username: 'emilys',
        password: 'emilyspass',
        expiresInMins: 30
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.username).toBe('emilys');
  expect(responseBody.accessToken).toBeTruthy();
  expect(responseBody.refreshToken).toBeTruthy();

});

test('GET request - access protected user details with token', async ({ request }) => {
  const loginResponse = await request.post('https://dummyjson.com/auth/login', {
    data: {
      username: process.env.DUMMYJSON_USERNAME,
      password: process.env.DUMMYJSON_PASSWORD,
      expiresInMins: 30
    }
  });

  expect(loginResponse.status()).toBe(200);

  const loginData = await loginResponse.json();
  const accessToken = loginData.accessToken;

  const response = await request.get('https://dummyjson.com/auth/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.username).toBe('emilys');
});