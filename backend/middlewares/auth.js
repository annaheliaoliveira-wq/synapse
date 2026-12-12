const jwt = require('jsonwebtoken');

function autenticar(req, res, next) {

    const cabecalho = req.headers.authorization;

    if (!cabecalho) {
        return res.status(401).json({
            mensagem: 'Acesso não autorizado. Faça login.'
        });
    }

    const token = cabecalho.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            mensagem: 'Token não informado.'
        });
    }

    try {
        const dados = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = dados;

        next();

    } catch (erro) {
        return res.status(401).json({
            mensagem: 'Token inválido ou expirado.'
        });
    }
}

module.exports = autenticar;