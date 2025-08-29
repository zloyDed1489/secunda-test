import { test, expect } from '@playwright/test';
import { TEST_CONFIG } from '../test.data';

test.describe('4. Проверка исполнения платежа', () => {
  test('Проверка статуса исполнения платежа', async ({ request }) => {
    const testPaymentId = `test_payment_${Date.now()}`;

    const response = await request.get(`sinap/payments/${testPaymentId}`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${TEST_CONFIG.API_KEY}`,
      },
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('id');
    expect(responseBody.id).toBe(testPaymentId);
    expect(responseBody).toHaveProperty('transaction');
    expect(responseBody.transaction).toHaveProperty('state');
    expect(responseBody.transaction.state).toHaveProperty('code');

    const statusCode = responseBody.transaction.state.code;
    expect(['Accepted', 'Processing', 'Success']).toContain(statusCode);

    if (statusCode === 'Success') {
      expect(responseBody).toHaveProperty('status');
      expect(responseBody).toHaveProperty('errorCode');
      expect(responseBody.errorCode).toBe('0');
    }
  });

  test('Детальная проверка данных исполненного платежа', async ({
    request,
  }) => {
    const testPaymentId = `test_payment_${Date.now()}`;

    const response = await request.get(`sinap/payments/${testPaymentId}`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${TEST_CONFIG.API_KEY}`,
      },
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('terms');
    expect(responseBody).toHaveProperty('sum');
    expect(responseBody.sum.amount).toBe(TEST_CONFIG.TEST_AMOUNT);
    expect(responseBody.sum.currency).toBe('RUB');

    expect(responseBody).toHaveProperty('fields');
    expect(responseBody.fields).toHaveProperty('account');
    expect(responseBody.fields.account).toBe(TEST_CONFIG.RECIPIENT_ID);

    expect(responseBody).toHaveProperty('commission');
    expect(responseBody).toHaveProperty('total');
    expect(responseBody.total.amount).toBe(TEST_CONFIG.TEST_AMOUNT);

    expect(responseBody).toHaveProperty('source');

    console.log(
      `Статус платежа ${testPaymentId}: ${responseBody.transaction.state.code}`
    );
  });

  test('Проверка ошибок при несуществующем платеже', async ({ request }) => {
    const nonExistentPaymentId = 'non_existent_payment_12345';

    const response = await request.get(
      `sinap/payments/${nonExistentPaymentId}`,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${TEST_CONFIG.API_KEY}`,
        },
      }
    );

    expect([200, 404]).toContain(response.status());

    if (response.status() === 200) {
      const responseBody = await response.json();

      expect(responseBody).toHaveProperty('transaction');
      expect(responseBody.transaction.state.code).not.toBe('Success');
    }
  });
});
