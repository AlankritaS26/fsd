const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const Student = require('./models/Student');

const app = express();
app.use(require('cors')(), express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/students', async (req, res) => {
  console.log('POST /api/students -> CREATE');
  try {
    const student = await Student.create(req.body);
    console.log('> ' + JSON.stringify(student));
    res.status(201).json(student);
  } catch (e) {
    console.log(`x ${e.name}: ${e.message} (400 Bad Request)`);
    res.status(400).json({ error: e.message });
  }
});

app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    console.log(`GET /api/students -> READ (${students.length} documents returned)`);
    res.json(students);
  } catch (e) {
    console.error('GET /api/students failed:', e.message);
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/students/:id', async (req, res) => {
  console.log(`GET /api/students/${req.params.id} -> READ`);
  try {
    const s = await Student.findById(req.params.id);
    if (s) console.log('> ' + JSON.stringify(s));
    s ? res.json(s) : res.status(404).json({ error: 'Not found' });
  } catch (e) {
    console.log(`x ${e.name}: ${e.message} (400 Bad Request)`);
    res.status(400).json({ error: e.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  console.log(`PUT /api/students/${req.params.id} -> UPDATE ${JSON.stringify(req.body)}`);
  try {
    const s = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    console.log(`> modified: ${s ? 1 : 0}`);
    s ? res.json(s) : res.status(404).json({ error: 'Not found' });
  } catch (e) {
    console.log(`x ${e.name}: ${e.message} (400 Bad Request)`);
    res.status(400).json({ error: e.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  console.log(`DELETE /api/students/${req.params.id} -> DELETE`);
  try {
    const s = await Student.findByIdAndDelete(req.params.id);
    console.log(`> deleted: ${s ? 1 : 0}`);
    s ? res.json({ ok: true }) : res.status(404).json({ error: 'Not found' });
  } catch (e) {
    console.log(`x ${e.name}: ${e.message} (400 Bad Request)`);
    res.status(400).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/collegeDB';

async function connectDatabase() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 2000 });
    console.log(`Connected to MongoDB at ${MONGO_URI}`);
  } catch (err) {
    console.warn('Local MongoDB not reachable, starting in-memory MongoDB server...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create({
      binary: {
        downloadDir: path.join(__dirname, '.mongodb-binaries'),
      },
    });
    const uri = mongod.getUri('collegeDB');
    await mongoose.connect(uri);
    console.log(`Connected to in-memory MongoDB at ${uri}`);
  }
}

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Express API listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
