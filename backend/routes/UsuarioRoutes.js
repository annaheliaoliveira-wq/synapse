const express = require('express');
const router = express.Router();

const usuarioController = require('../controllers/UsuarioController');

// Rota para cadastrar um novo usuário
router.post('/cadastro', (req, res) =>
    usuarioController.cadastrar(req, res)
);

// Rota para realizar login
router.post('/login', (req, res) =>
    usuarioController.autenticar(req, res)
);

module.exports = router;