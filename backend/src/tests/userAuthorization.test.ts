import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import app from '../app';
import { UserRole } from '../types/enums';
import User from '../models/User';

const password = 'password123';
const nonAdminRoles = Object.values(UserRole).filter((role) => role !== UserRole.ADMIN);

let mongoServer: MongoMemoryServer;
let adminId: string;
const tokens = new Map<UserRole, string>();

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());

  for (const role of Object.values(UserRole)) {
    const email = `${role}@test.com`;
    const user = await User.create({ name: role, email, password, role, organization: 'Test Org' });
    if (role === UserRole.ADMIN) adminId = user._id.toString();

    const login = await request(app).post('/api/users/login').send({ email, password });
    tokens.set(role, login.body.token);
  }
  // Same allowance as the integration tests for a first-run MongoDB download.
}, 1_800_000);

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer?.stop();
});

const managementRequests: [string, () => request.Test][] = [
  ['list users', () => request(app).get('/api/users')],
  [
    'create an admin',
    () =>
      request(app).post('/api/users').send({
        name: 'Intruder',
        email: 'intruder@test.com',
        password,
        organization: 'Test Org',
        role: UserRole.ADMIN,
      }),
  ],
  ['read a user', () => request(app).get(`/api/users/${adminId}`)],
  [
    'change a user',
    () => request(app).put(`/api/users/${adminId}`).send({ name: 'Changed', password: 'changed123' }),
  ],
  ['delete a user', () => request(app).delete(`/api/users/${adminId}`)],
];

describe.each(nonAdminRoles)('user management as %s', (role) => {
  it.each(managementRequests)('cannot %s', async (_action, send) => {
    const response = await send().set('Authorization', `Bearer ${tokens.get(role)}`);

    expect(response.status).toBe(403);
  });

  it('cannot promote itself', async () => {
    const own = await User.findOne({ role });

    const response = await request(app)
      .put(`/api/users/${own!.id}`)
      .set('Authorization', `Bearer ${tokens.get(role)}`)
      .send({ role: UserRole.ADMIN });

    expect(response.status).toBe(403);
    expect((await User.findById(own!.id))!.role).toBe(role);
  });

  it('can read its own profile', async () => {
    const response = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${tokens.get(role)}`);

    expect(response.status).toBe(200);
    expect(response.body.role).toBe(role);
  });
});

describe('user management without a token', () => {
  it.each(managementRequests)('cannot %s', async (_action, send) => {
    const response = await send();

    expect(response.status).toBe(401);
  });
});

it('leaves existing accounts untouched after the refused requests', async () => {
  const admin = await User.findById(adminId).select('+password');

  expect(admin!.name).toBe(UserRole.ADMIN);
  expect(await admin!.comparePassword(password)).toBe(true);
  expect(await User.countDocuments()).toBe(Object.values(UserRole).length);
});
