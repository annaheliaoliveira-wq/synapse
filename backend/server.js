
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/database');
const Usuario = require('./models/Usuario');
const Monitoria = require('./models/Monitoria');
Usuario.hasMany(Monitoria, {
    foreignKey: 'usuarioId'
});

Monitoria.belongsTo(Usuario, {
    foreignKey: 'usuarioId'
});
const usuarioRoutes = require('./routes/UsuarioRoutes');
const monitoriaRoutes = require('./routes/MonitoriaRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensagem: 'Bem-vindo à API do Synapse!',
        status: 'Servidor funcionando'
    });
});

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/monitorias', monitoriaRoutes);

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        await sequelize.authenticate();
        console.log('Conexao com MySQL realizada com sucesso');

        await sequelize.sync();
        console.log('Tabelas do Synapse sincronizadas');

        app.listen(PORT, () => {
            console.log(`Servidor Synapse rodando na porta ${PORT}`);
        });

    } catch (erro) {
        console.error('Erro ao iniciar o servidor:', erro.message);
    }
}

iniciarServidor();
