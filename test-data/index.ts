import users from "./users.json";
import products from "./products.json";
import checkout from "./checkout.json";

export type UserKey = keyof typeof users;
export type ProductKey = keyof typeof products;
export type CustomerKey = keyof typeof checkout;

export interface Credentials {
  username: string;
  password: string;
}

/** Reads a required environment variable (set in .env locally, or as a CI secret). */
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing env variable "${name}". Copy .env.example to .env and fill it in.`);
  }
  return value;
}

/** Username comes from users.json, password from the environment. */
export function getUser(key: UserKey): Credentials {
  return { username: users[key].username, password: requireEnv("SAUCE_PASSWORD") };
}

export function getProducts(...keys: ProductKey[]): string[] {
  return keys.map((key) => products[key]);
}

export function getCustomer(key: CustomerKey) {
  return checkout[key];
}

export { products };
