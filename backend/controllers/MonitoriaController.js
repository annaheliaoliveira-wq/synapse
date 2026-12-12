
const monitoriaService = require('../services/MonitoriaService');

class MonitoriaController {

    async cadastrar(req, res) {
        try {
            const monitoria = await monitoriaService.cadastrar({
                ...req.body,
                usuarioId: req.usuario.id
            });

            return res.status(201).json({
                mensagem: 'Monitoria cadastrada com sucesso!',
                monitoria
            });

        } catch (erro) {
            return res.status(400).json({
                mensagem: erro.message
            });
        }
    }

    async listarTodas(req, res) {
        try {
            const monitorias = await monitoriaService.listarTodas();

            return res.status(200).json(monitorias);

        } catch (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao listar monitorias.'
            });
        }
    }
}

module.exports = new MonitoriaController();
