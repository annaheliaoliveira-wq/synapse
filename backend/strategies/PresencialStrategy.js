class PresencialStrategy {

    executar(dados) {
        return {
            modalidade: 'presencial',
            local: dados.local,
            orientacao: 'A monitoria será realizada presencialmente no local combinado entre os estudantes.'
        };
    }
}

module.exports = PresencialStrategy;