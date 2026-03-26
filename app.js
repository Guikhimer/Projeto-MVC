const express = require('express');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.render('home'));
app.get('/sobre', (req, res) => res.render('sobre'));
app.get('/contato', (req, res) => res.render('contato'));

const produtoRoutes = require('./routes/produtoRoutes');
app.use('/produtos', produtoRoutes);

app.listen(8080, () => {
    console.log('Rodando em http://localhost:8080');
});