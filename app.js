const express = require('express');

const app = express();
app.use(express.json());

const metricas = { peticiones: 0, errores: 0 };

function log(nivel, mensaje, datos = {}) {
  if (process.env.NODE_ENV === 'test') return;
  console.log(JSON.stringify({ fecha: new Date().toISOString(), nivel, mensaje, ...datos }));
}

app.use((req, res, next) => {
  const inicio = Date.now();
  res.on('finish', () => {
    metricas.peticiones++;
    if (res.statusCode >= 400) metricas.errores++;
    log(res.statusCode >= 400 ? 'warn' : 'info', 'peticion', {
      metodo: req.method,
      ruta: req.path,
      status: res.statusCode,
      ms: Date.now() - inicio
    });
  });
  next();
});

let tareas = [
  { id: 1, titulo: 'Estudiar el modulo 8', hecha: false }
];

app.get('/', (req, res) => {
  res.send('<h1>Lista de tareas</h1><p>Ve a /tareas para ver la lista</p>');
});

app.get('/tareas', (req, res) => {
  res.json(tareas);
});

app.post('/tareas', (req, res) => {
  const titulo = String(req.body?.titulo ?? '').trim();

  if (!titulo) {
    return res.status(400).json({ error: 'El titulo es obligatorio' });
  }

  const tarea = { id: tareas.length + 1, titulo, hecha: false };
  tareas.push(tarea);
  log('info', 'tarea creada', { id: tarea.id });
  res.status(201).json(tarea);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/metrics', (req, res) => {
  res.json({
    ...metricas,
    uptime: process.uptime(),
    memoriaMB: Math.round(process.memoryUsage().rss / 1024 / 1024)
  });
});

module.exports = app;
