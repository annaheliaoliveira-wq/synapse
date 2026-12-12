
const PresencialStrategy = require('../strategies/PresencialStrategy');
const OnlineStrategy = require('../strategies/OnlineStrategy');
const monitoriaRepository = require('../repositories/MonitoriaRepository');

class MonitoriaService {

    async cadastrar(dados) {

        let estrategia;

        if (!dados.titulo || !dados.descricao || !dados.usuarioId) {
            throw new Error('Preencha todos os campos obrigatórios.');
        }

        if (dados.modalidade === 'presencial') {
            estrategia = new PresencialStrategy();

            if (!dados.local) {
                throw new Error('Informe o local da monitoria presencial.');
            }

        } else if (dados.modalidade === 'online') {
            estrategia = new OnlineStrategy();

            if (!dados.link) {
                throw new Error('Informe o link da monitoria on-line.');
            }

        } else {
            throw new Error('Modalidade de monitoria inválida.');
        }

        const resultado = estrategia.executar(dados);

        const monitoria = await monitoriaRepository.criar({
            titulo: dados.titulo,
            descricao: dados.descricao,
            modalidade: resultado.modalidade,
            local: resultado.local || null,
            link: resultado.link || null,
            usuarioId: dados.usuarioId
        });

        return monitoria;
    }

    async listarTodas() {
        return await monitoriaRepository.listarTodas();
    }
}

module.exports = new MonitoriaService();
