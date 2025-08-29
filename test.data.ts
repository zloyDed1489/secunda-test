export const TEST_CONFIG = {
  BASE_URL: 'https://api.qiwi.com/partner/payout/v1/',
  API_KEY: 'fake_api_key_12345', // Заглушка для тестов
  WALLET_ID: '79991112233', // Тестовый номер кошелька
  RECIPIENT_ID: '79994445566', // Тестовый номер получателя
  TEST_AMOUNT: 1.0, // Тестовая сумма платежа
  TEST_COMMISSION: 0.0, // Тестовая комиссия
};

export const PAYMENT_DATA = {
  id: 'test_payment_' + Date.now(),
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
};
