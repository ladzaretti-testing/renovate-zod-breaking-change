import { z } from 'zod/dist';

const profileSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  age: z.number().int().min(18, 'Must be at least 18'),
});

export function validateProfile(input) {
  const result = profileSchema.safeParse(input);

  if (result.success) {
    return { ok: true, data: result.data };
  }

  return {
    ok: false,
    errors: result.error.errors.map((error) => ({
      field: error.path.join('.'),
      message: error.message,
    })),
  };
}
