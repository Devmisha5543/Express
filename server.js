const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const students = [
  { id: 1, name: 'Abel' }
];

app.get('/', (req, res) => {
  res.send('Wamisha');
});

app.get('/api/bootcamp', (req, res) => {
  res.json({
    bootcamp: 'ASTU CSEC Development Division',
    topic: 'Express 1'
  });
});

app.get('/api/students', (req, res) => {
  res.json(students);
});

app.post('/api/students', (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';

  if (!name) {
    return res.status(400).json({ error: 'name is required' });
  }

  const student = {
    id: students.length + 1,
    name
  };

  students.push(student);
  res.status(201).json(student);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});