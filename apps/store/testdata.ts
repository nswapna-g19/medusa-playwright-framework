export type Address = {
  firstName: string;
  lastName: string;
  address: string;
  postalCode: string;
  city: string;
  countryCode: string;
  phone: string;
  shipEmail: string;
};

export const guestCustomer: Address = {
  firstName: 'Test',
  lastName: 'Shopper',
  address: '1 Test Street',
  postalCode: '00100',
  city: 'Rome',
  countryCode: 'it',
  phone: '9999999999',
  shipEmail: 'test@example.com',
};