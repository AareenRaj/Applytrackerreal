import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';

// Uses a separate database, which is wiped after the run.
const uri = process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/applypilot_test';
const url = '/api/applications';

before(() => mongoose.connect(uri));
after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

test('create, filter, update and delete', async () => {
  const { body } = await request(app).post(url).send({ company: ' Acme ', role: 'Developer' }).expect(201);
  assert.equal(body.company, 'Acme');
  assert.equal(body.status, 'Applied');

  await request(app).patch(`${url}/${body._id}`).send({ status: 'Interview' }).expect(200);
  const found = await request(app).get(`${url}?status=Interview`).expect(200);
  assert.equal(found.body.length, 1);

  await request(app).delete(`${url}/${body._id}`).expect(204);
  await request(app).delete(`${url}/${body._id}`).expect(404);
});

test('rejects bad input', async () => {
  await request(app).post(url).send({ role: 'Developer' }).expect(400);
  await request(app).post(url).send({ company: 'A', role: 'B', status: 'Maybe' }).expect(400);
  await request(app).post(url).send({ company: 'A', role: 'B', appliedOn: 'soon' }).expect(400);
  await request(app).patch(`${url}/123`).send({}).expect(400);
  await request(app).post(url).set('Content-Type', 'application/json').send('{bad').expect(400);
});

test('rejects an empty application date', async () => {
  await request(app).post(url).send({ company: 'A', role: 'B', appliedOn: null }).expect(400);
});
