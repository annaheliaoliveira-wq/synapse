class OnlineStrategy {

    executar(dados) {
        return {
            modalidade: 'online',
            link: dados.link,
            orientacao: 'A monitoria será realizada on-line por meio do link de acesso combinado entre os estudantes.'
        };
    }
}

module.exports = OnlineStrategy;