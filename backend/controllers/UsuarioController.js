const usuarioService = require('../services/UsuarioService');

class UsuarioController {

    async cadastrar(req, res) {
        try {
            const usuario = await usuarioService.cadastrar(req.body);

            return res.status(201).json({
                mensagem: 'Usuário cadastrado com sucesso!',
                usuario
            });

        } catch (erro) {
            return res.status(400).json({
                mensagem: erro.message
            });
        }
    }

    async autenticar(req, res) {
        try {
            const { email, senha } = req.body;

            if (!email || !senha) {
                return res.status(400).json({
                    mensagem: 'Informe o e-mail e a senha.'
                });
            }

            const resultado = await usuarioService.autenticar(
                email,
                senha
            );

            return res.status(200).json(resultado);

        } catch (erro) {
            return res.status(401).json({
                mensagem: erro.message
            });
        }
    }
}

module.exports = new UsuarioController();