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
  const tarea = { id: tareas.length + 1, titulo: req.body.titulo, hecha: false };
  tareas.push(tarea);
  console.log('tarea agregada');
  res.json(tarea);
});

app.listen(3000, () => console.log('servidor corriendo'));