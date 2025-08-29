import { test, expect } from '@playwright/test';
import { TEST_CONFIG } from '../test.data';

test.describe('2. Проверка запроса баланса QIWI кошелька', () => {
  test('Баланс должен быть больше 0', async ({ request }) => {
    const response = await request.get(
      `funding-sources/v2/persons/${TEST_CONFIG.WALLET_ID}/accounts`,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${TEST_CONFIG.API_KEY}`,
        },
      }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('accounts');
    expect(Array.isArray(responseBody.accounts)).toBe(true);

    expect(responseBody.accounts.length).toBeGreaterThan(0);

    const account = responseBody.accounts[0];
    expect(account).toHaveProperty('alias');
    expect(account).toHaveProperty('balance');
    expect(account.balance).toHaveProperty('amount');
    expect(account.balance).toHaveProperty('currency');

    const balanceAmount = parseFloat(account.balance.amount);
    expect(balanceAmount).toBeGreaterThan(0);

    console.log(`Текущий баланс: ${balanceAmount} ${account.balance.currency}`);
  });

  test('Проверка структуры данных баланса', async ({ request }) => {
    const response = await request.get(
      `funding-sources/v2/persons/${TEST_CONFIG.WALLET_ID}/accounts`,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${TEST_CONFIG.API_KEY}`,
        },
      }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const account = responseBody.accounts[0];

    expect(account).toHaveProperty('fsAlias');
    expect(account).toHaveProperty('bankAlias');
    expect(account).toHaveProperty('title');
    expect(account).toHaveProperty('type');
    expect(account.type).toHaveProperty('id');
    expect(account.type).toHaveProperty('title');
    expect(account).toHaveProperty('hasBalance');
    expect(account).toHaveProperty('currency');

    expect(account.currency).toBe(643);
  });
});
