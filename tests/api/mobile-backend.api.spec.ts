import { describe, it, expect } from 'vitest';
import { z } from 'zod';

const BASE_URL = process.env.API_BASE_URL || 'https://dummyjson.com';

const ProductSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  price: z.number().nonnegative(),
  category: z.string().min(1),
});

const ProductsResponseSchema = z.object({
  products: z.array(ProductSchema).min(1),
  total: z.number().int().positive(),
  limit: z.number().int().positive(),
});

const UserListSchema = z.object({
  users: z
    .array(
      z.object({
        id: z.number().int().positive(),
        firstName: z.string().min(1),
        email: z.string().email(),
      })
    )
    .min(1),
});

describe('@api Mobile Backend Contract Tests', () => {
  it('GET /products?limit=5 matches mobile catalog contract', async () => {
    const res = await fetch(`${BASE_URL}/products?limit=5`);
    expect(res.status).toBe(200);
    const parsed = ProductsResponseSchema.parse(await res.json());
    expect(parsed.products).toHaveLength(5);
  });

  it('GET /products/1 returns valid product detail contract', async () => {
    const res = await fetch(`${BASE_URL}/products/1`);
    expect(res.status).toBe(200);
    const product = ProductSchema.parse(await res.json());
    expect(product.id).toBe(1);
  });

  it('GET /users?limit=3 returns valid mobile user profile contract', async () => {
    const res = await fetch(`${BASE_URL}/users?limit=3`);
    expect(res.status).toBe(200);
    const data = UserListSchema.parse(await res.json());
    expect(data.users).toHaveLength(3);
  });
});
