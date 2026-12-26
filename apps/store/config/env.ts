// Loads .env from the folder you run the tests from, if there is one.
try {
  process.loadEnvFile('.env');
} catch {
  // No .env file, for example in CI where variables are set directly.
}

export const env = {
  storefrontUrl: process.env.STOREFRONT_URL ?? 'http://localhost:8000',
  backendUrl: process.env.BACKEND_URL ?? 'http://localhost:9000',
  country: process.env.COUNTRY ?? 'it',
  publishableKey: process.env.PUBLISHABLE_KEY ?? '',

  shopperEmail : process.env.EMAIL ?? '',
  shopperPassword : process.env.PASSWORD ?? '',
};
