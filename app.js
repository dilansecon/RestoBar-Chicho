const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'restaurante_secret',
  resave: false,
  saveUninitialized: false
}));
const cajaRoutes = require('./routes/caja');

app.use('/caja', cajaRoutes);


// 🔐 LOGIN
app.use('/', require('./routes/auth'));

// 🧑‍🍳 MESERO (⬅️ AQUÍ, FUERA DE app.get)
app.use('/mesero', require('./routes/mesero'));

// POS
app.use('/pos', require('./routes/pos'));

// REPORTES
app.use('/reportes', require('./routes/reportes'));

// API
app.use('/api', require('./routes/api'));

// ROOT
app.get('/', (req, res) => {
  res.redirect('/login');
});

app.listen(3000, () => {
  console.log('Servidor PRO en http://localhost:3000');
});
