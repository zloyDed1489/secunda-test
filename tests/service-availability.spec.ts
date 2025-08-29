import { test, expect } from '@playwright/test';
import { TEST_CONFIG } from '../test.data';

test.describe('1. Проверка доступности сервиса QIWI Payout API', () => {
  test('Проверка формата ответа сервиса', async ({ request }) => {
    const response = await request.get(`sinap/providers`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${TEST_CONFIG.API_KEY}`,
      },
    });

    expect(response.status()).toBe(200);

    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('application/json');

    try {
      const responseBody = await response.json();

      expect(responseBody).toHaveProperty('resultCode');
      expect(responseBody).toHaveProperty('message');
      expect(responseBody).toHaveProperty('data');

      expect(Array.isArray(responseBody.data)).toBe(true);

      if (responseBody.data.length > 0) {
        const provider = responseBody.data[0];
        expect(provider).toHaveProperty('id');
        expect(provider).toHaveProperty('shortName');
        expect(provider).toHaveProperty('longName');
      }
    } catch (error) {
      throw new Error(`Неверный формат JSON ответа: ${error}`);
    }
  });

  test('Проверка доступности endpoint получения провайдера', async ({
    request,
  }) => {
    const response = await request.get(`sinap/providers/99`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${TEST_CONFIG.API_KEY}`,
      },
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('shortName');
    expect(responseBody).toHaveProperty('longName');
    expect(responseBody).toHaveProperty('description');
  });
});
