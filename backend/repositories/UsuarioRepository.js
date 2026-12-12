
const Usuario = require('../models/Usuario');

class UsuarioRepository {

    async criar(dados) {
        return await Usuario.create(dados);
    }

    async buscarPorId(id) {
        return await Usuario.findByPk(id);
    }

    async buscarPorEmail(email) {
        return await Usuario.findOne({
            where: { email }
        });
    }

    async listarTodos() {
        return await Usuario.findAll({
            attributes: { exclude: ['senha'] }
        });
    }

    async atualizar(id, dados) {
        const usuario = await Usuario.findByPk(id);

        if (!usuario) {
            return null;
        }

        return await usuario.update(dados);
    }

    async excluir(id) {
        const usuario = await Usuario.findByPk(id);

        if (!usuario) {
            return false;
        }

        await usuario.destroy();
        return true;
    }
}

module.exports = new UsuarioRepository();
