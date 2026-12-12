
const Monitoria = require('../models/Monitoria');

class MonitoriaRepository {

    async criar(dados) {
        return await Monitoria.create(dados);
    }

    async buscarPorId(id) {
        return await Monitoria.findByPk(id);
    }

    async listarTodas() {
        return await Monitoria.findAll();
    }

    async listarPorUsuario(usuarioId) {
        return await Monitoria.findAll({
            where: { usuarioId }
        });
    }

    async atualizar(id, dados) {
        const monitoria = await Monitoria.findByPk(id);

        if (!monitoria) {
            return null;
        }

        return await monitoria.update(dados);
    }

    async excluir(id) {
        const monitoria = await Monitoria.findByPk(id);

        if (!monitoria) {
            return false;
        }

        await monitoria.destroy();
        return true;
    }
}

module.exports = new MonitoriaRepository();
