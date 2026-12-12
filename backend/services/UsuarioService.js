
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usuarioRepository = require('../repositories/UsuarioRepository');

class UsuarioService {

    async cadastrar(dados) {
        const { nome, email, senha } = dados;

        // Validar os campos obrigatórios
        if (!nome || !email || !senha) {
            throw new Error('Preencha todos os campos obrigatórios.');
        }

        // Verificar se o e-mail já está cadastrado
        const usuarioExistente = await usuarioRepository.buscarPorEmail(
            email.trim().toLowerCase()
        );

        if (usuarioExistente) {
            throw new Error('Este e-mail já está cadastrado.');
        }

        // Proteger a senha com hash
        const senhaHash = await bcrypt.hash(senha, 10);

        // Criar o usuário como estudante
        const usuario = await usuarioRepository.criar({
            nome: nome.trim(),
            email: email.trim().toLowerCase(),
            senha: senhaHash,
            tipo: 'estudante'
        });

        // Não retornar a senha
        const resultado = usuario.toJSON();
        delete resultado.senha;

        return resultado;
    }

    async autenticar(email, senha) {

        // Buscar usuário pelo e-mail
        const usuario = await usuarioRepository.buscarPorEmail(
            email.trim().toLowerCase()
        );

        if (!usuario) {
            throw new Error('E-mail ou senha incorretos.');
        }

        // Verificar a senha
        const senhaValida = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaValida) {
            throw new Error('E-mail ou senha incorretos.');
        }

        // Gerar token JWT
        const token = jwt.sign(
            {
                id: usuario.id,
                tipo: usuario.tipo
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        // Retornar os dados sem a senha
        return {
            mensagem: 'Login realizado com sucesso!',
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                tipo: usuario.tipo
            }
        };
    }
}

module.exports = new UsuarioService();
