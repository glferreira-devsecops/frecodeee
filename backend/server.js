require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const barRoutes = require('./routes/bar');
const yelpRoutes = require('./routes/yelp');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Conexão com MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB conectado');
}).catch((err) => {
  console.error('Erro ao conectar ao MongoDB:', err);
});

// Rota básica de teste
app.get('/', (req, res) => {
  res.send('API Nightlife Coordination App funcionando!');
});

app.use('/api/auth', authRoutes);
app.use('/api/bar', barRoutes);
app.use('/api/yelp', yelpRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});