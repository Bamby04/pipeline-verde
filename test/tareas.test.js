const request = require('supertest');
const app = require('../app');

describe('API de tareas', () => {
  test('GET /tareas devuelve la lista', async () => {
    const res = await request(app).get('/tareas');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /tareas crea una tarea valida', async () => {
    const res = await request(app).post('/tareas').send({ titulo: 'Grabar el video' });
    expect(res.status).toBe(201);
    expect(res.body.titulo).toBe('Grabar el video');
  });

  test('POST /tareas rechaza un titulo vacio', async () => {
    const res = await request(app).post('/tareas').send({ titulo: '' });
    expect(res.status).toBe(400);
  });

  test('GET /health responde ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /metrics devuelve contadores', async () => {
    const res = await request(app).get('/metrics');
    expect(res.status).toBe(200);
    expect(typeof res.body.peticiones).toBe('number');
  });
});
