import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({ message: 'Hello, World!' });
});

app.post('/', (req, res) => {
    res.json({ message: 'POST request received', data: req.body });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});