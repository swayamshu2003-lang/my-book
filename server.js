
const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const cors = require('cors');

const app = express();
const PORT = 1000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
app.use('/uploads', express.static('uploads'));

// Setup for File Uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = './uploads';
        if (!fs.existsSync(dir)) fs.mkdirSync(dir);
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

const DB_FILES = ['./users.json', './books.json', './files.json'];
DB_FILES.forEach(f => { if (!fs.existsSync(f)) fs.writeFileSync(f, '[]'); });

// Routes
app.post('/api/signup', (req, res) => {
    const users = JSON.parse(fs.readFileSync('./users.json'));
    users.push(req.body);
    fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));
    res.json({ success: true });
});

app.post('/api/login', (req, res) => {
    const users = JSON.parse(fs.readFileSync('./users.json'));
    const user = users.find(u => u.username === req.body.username && u.password === req.body.password);
    user ? res.json({ success: true }) : res.status(401).send();
});

app.post('/api/publish', (req, res) => {
    const books = JSON.parse(fs.readFileSync('./books.json'));
    books.push({ id: Date.now(), ...req.body, comments: [] });
    fs.writeFileSync('./books.json', JSON.stringify(books, null, 2));
    res.json({ success: true });
});

app.post('/api/comment', (req, res) => {
    const { bookId, reviewer, rating, feedback } = req.body;
    const books = JSON.parse(fs.readFileSync('./books.json'));
    const index = books.findIndex(b => b.id == bookId);
    if (index !== -1) {
        books[index].comments.push({ reviewer, rating, feedback });
        fs.writeFileSync('./books.json', JSON.stringify(books, null, 2));
        res.json({ success: true });
    } else res.status(404).send();
});

app.post('/api/upload-scroll', upload.single('scrollFile'), (req, res) => {
    const files = JSON.parse(fs.readFileSync('./files.json'));
    files.push({ id: Date.now(), title: req.body.title, uploader: req.body.uploader, fileName: req.file.filename });
    fs.writeFileSync('./files.json', JSON.stringify(files, null, 2));
    res.json({ success: true });
});

app.get('/api/books', (req, res) => res.json(JSON.parse(fs.readFileSync('./books.json'))));
app.get('/api/files', (req, res) => res.json(JSON.parse(fs.readFileSync('./files.json'))));

app.listen(PORT, () => console.log(`✨ Realm active on http://localhost:${PORT}`));