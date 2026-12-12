const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Monitoria = sequelize.define('Monitoria', {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    titulo: {
        type: DataTypes.STRING(150),
        allowNull: false
    },

    descricao: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    modalidade: {
        type: DataTypes.ENUM('presencial', 'online'),
        allowNull: false
    },

    local: {
        type: DataTypes.STRING(255),
        allowNull: true
    },

    link: {
        type: DataTypes.STRING(500),
        allowNull: true
    },

    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Monitoria;