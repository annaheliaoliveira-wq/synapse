const express = require('express');
const router = express.Router();

const monitoriaController = require('../controllers/MonitoriaController');
const autenticar = require('../middlewares/auth');

// Cadastrar monitoria: exige autenticação
router.post('/cadastro', autenticar, (req, res) =>
    monitoriaController.cadastrar(req, res)
);

// Listar monitorias
router.get('/', (req, res) =>
    monitoriaController.listarTodas(req, res)
);

module.exports = router;