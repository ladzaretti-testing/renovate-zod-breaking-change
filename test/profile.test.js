import assert from 'node:assert/strict';
import test from 'node:test';
import { validateProfile } from '../src/profile.js';

test('accepts a valid profile', () => {
  assert.deepEqual(validateProfile({ name: 'Ada', age: 30 }), {
    ok: true,
    data: { name: 'Ada', age: 30 },
  });
});

test('returns an error for an empty name', () => {
  assert.deepEqual(validateProfile({ name: '', age: 30 }), {
    ok: false,
    errors: [{ field: 'name', message: 'Name is required' }],
  });
});

test('returns an error for an underage profile', () => {
  assert.deepEqual(validateProfile({ name: 'Ada', age: 17 }), {
    ok: false,
    errors: [{ field: 'age', message: 'Must be at least 18' }],
  });
});

test('returns all validation errors together', () => {
  assert.deepEqual(validateProfile({ name: '', age: 17 }), {
    ok: false,
    errors: [
      { field: 'name', message: 'Name is required' },
      { field: 'age', message: 'Must be at least 18' },
    ],
  });
});

test('strips unknown fields from a valid profile', () => {
  assert.deepEqual(validateProfile({ name: 'Ada', age: 30, admin: true }), {
    ok: true,
    data: { name: 'Ada', age: 30 },
  });
});
