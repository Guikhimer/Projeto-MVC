const express = require('express');
const router = express.Router();
const controller = require('../controllers/produtoControllers');

router.get('/', controller.listar);
router.get('/novo', controller.novo);
router.post('/novo', controller.criar);

router.get('/editar/:id', controller.editar);
router.post('/editar/:id', controller.atualizar);

router.get('/deletar/:id', controller.excluir);

module.exports = router;