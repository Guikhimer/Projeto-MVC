const Produto = require('../models/produtoModel');

module.exports = {
    listar: (req, res) => {
        res.render('produtos/index', {
            produtos: Produto.listar()
        });
    },

    novo: (req, res) => {
        res.render('produtos/create');
    },

    criar: (req, res) => {
        const { nome, preco } = req.body;
        Produto.adicionar({ nome, preco });
        res.redirect('/produtos');
    },

    editar: (req, res) => {
        const id = req.params.id;
        res.render('produtos/edit', {
            produto: Produto.buscar(id),
            id
        });
    },

    atualizar: (req, res) => {
        const id = req.params.id;
        const { nome, preco } = req.body;
        Produto.atualizar(id, { nome, preco });
        res.redirect('/produtos');
    },

    excluir: (req, res) => {
        Produto.deletar(req.params.id);
        res.redirect('/produtos');
    }
};