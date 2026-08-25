import { test, expect } from '@playwright/test';

test('API Login Test for Panda Payroll v2', async ({ request }) => {
  // 1. Define the API endpoint for login. 
  // NOTE: If the API endpoint is different, please update this URL.
  const apiLoginUrl = 'https://jayani.edusl.net/panda_payroll_v2/backend/public/api/login';

  // 2. Send the POST request with the credentials
  const response = await request.post(apiLoginUrl, {
    data: {
      email: 'admin@suswebapp.com',
      password: 'Admin@1234'
    },
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  });

  // 3. Verify that the response status is 201 (Created)
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(201);

  // 4. Parse the JSON body
  const responseBody = await response.json();
  console.log('API Login Response:', responseBody);

  // 5. (Optional) Validate specific fields in the response, such as an authorization token
  // expect(responseBody).toHaveProperty('token');
  // expect(responseBody).toHaveProperty('user');
});
