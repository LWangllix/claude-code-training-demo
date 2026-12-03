import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getInspection, listInspections, type Page } from '../src/api.ts';
import { findUser, type User } from '../src/users.ts';

const as = (name: string): User => {
  const user = findUser(name);
  assert.ok(user, `unknown test user ${name}`);
  return user;
};

const list = (name: string, query = ''): Page => {
  const reply = listInspections(as(name), new URLSearchParams(query));
  assert.equal(reply.status, 200);
  return reply.body as Page;
};

test('admin sees all inspections', () => {
  assert.equal(list('vadove').total, 318);
});

test('an inspector sees only their own inspections', () => {
  const page = list('ona');
  assert.equal(page.total, 159);
  assert.ok(page.items.every((inspection) => inspection.inspector === 'ona'));
});

test('returns 20 inspections per page', () => {
  assert.equal(list('vadove', 'page=2').items.length, 20);
});

test('an inspector opens their own inspection', () => {
  assert.equal(getInspection(as('ona'), 'P-001').status, 200);
});

test('an unknown user is not found', () => {
  assert.equal(findUser('constructor'), undefined);
  assert.equal(findUser(undefined), undefined);
});

test('a month filter includes both bounds', () => {
  assert.equal(list('vadove', 'from=2026-03-01&to=2026-03-31').total, 42);
});

test('from after to answers 400', () => {
  const reply = listInspections(as('vadove'), new URLSearchParams('from=2026-04-01&to=2026-03-01'));
  assert.equal(reply.status, 400);
});
