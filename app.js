const express = require('express');

const app = express();
app.use(express.json());

let tareas = [
  { id: 1, titulo: 'Estudiar el modulo 8', hecha: false }
];

app.get('/', (req, res) => {
  res.send('<h1>Lista de tareas</h1><p>Ve a /tareas para ver la lista</p>');
});

app.get('/tareas', (req, res) => {
  console.log('alguien pidio las tareas');
  res.json(tareas);
});

app.post('/tareas', (req, res) => {
  const titulo = String(req.body?.titulo ?? '').trim();

  if (!titulo) {
    return res.status(400).json({ error: 'El titulo es obligatorio' });
  }

  const tarea = { id: tareas.length + 1, titulo, hecha: false };
  tareas.push(tarea);
  console.log('tarea agregada');
  res.status(201).json(tarea);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

module.exports = app;
