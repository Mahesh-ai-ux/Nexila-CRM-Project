require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const leadRoutes = require('./routes/leads');
const leadStatusRoutes = require('./routes/leadstatus');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

connectDB(process.env.MONGO_URI);

app.use(cors({
  origin: 'http://3.138.136.160.115:5173', // your frontend public IP
  credentials: true
}));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/leadstatus', leadStatusRoutes);

app.get('/', (req, res) => res.send('Leads backend running'));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} - server.js:32`);
  console.log(`Mongo URI: ${process.env.MONGO_URI} - server.js:33`);
});

