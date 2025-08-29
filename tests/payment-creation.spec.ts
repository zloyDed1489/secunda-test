import { test, expect } from '@playwright/test';
import { TEST_CONFIG } from '../test.data';

test.describe('3. Создание платежа на 1 рубль', () => {
  test('Успешное создание платежа', async ({ request }) => {
    const paymentId = `test_payment_${Date.now()}`;

    const response = await request.post(`sinap/terms/99/payments`, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${TEST_CONFIG.API_KEY}`,
      },
      data: {
        id: paymentId,
        sum: {
          amount: TEST_CONFIG.TEST_AMOUNT,
          currency: 'RUB',
        },
        paymentMethod: {
          type: 'Account',
          accountId: '643',
        },
        fields: {
          account: TEST_CONFIG.RECIPIENT_ID,
        },
      },
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('id');
    expect(responseBody.id).toBe(paymentId);
    expect(responseBody).toHaveProperty('transaction');
    expect(responseBody.transaction).toHaveProperty('id');
    expect(responseBody.transaction).toHaveProperty('state');
    expect(responseBody.transaction.state).toHaveProperty('code');

    expect(responseBody).toHaveProperty('sum');
    expect(responseBody.sum.amount).toBe(TEST_CONFIG.TEST_AMOUNT);
    expect(responseBody.sum.currency).toBe('RUB');

    expect(responseBody).toHaveProperty('commission');
    expect(responseBody).toHaveProperty('total');
    expect(responseBody.total.amount).toBe(TEST_CONFIG.TEST_AMOUNT);

    test.info().annotations.push({
      type: 'payment_id',
      description: `Создан платеж ID: ${paymentId}`,
    });
  });

  test('Проверка всех полей ответа создания платежа', async ({ request }) => {
    const paymentId = `test_payment_${Date.now()}`;

    const response = await request.post(`sinap/terms/99/payments`, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${TEST_CONFIG.API_KEY}`,
      },
      data: {
        id: paymentId,
        sum: {
          amount: TEST_CONFIG.TEST_AMOUNT,
          currency: 'RUB',
        },
        paymentMethod: {
          type: 'Account',
          accountId: '643',
        },
        fields: {
          account: TEST_CONFIG.RECIPIENT_ID,
        },
      },
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('terms');
    expect(responseBody).toHaveProperty('fields');
    expect(responseBody.fields).toHaveProperty('account');
    expect(responseBody.fields.account).toBe(TEST_CONFIG.RECIPIENT_ID);
    expect(responseBody).toHaveProperty('source');

    const statusCode = responseBody.transaction.state.code;
    expect(['Accepted', 'Processing']).toContain(statusCode);
  });
});
