let produtos = [];

module.exports = {
    listar: () => produtos,

    adicionar: (produto) => {
        produtos.push(produto);
    },

    buscar: (id) => produtos[id],

    atualizar: (id, novo) => {
        produtos[id] = novo;
    },

    deletar: (id) => {
        produtos.splice(id, 1);
    }
};