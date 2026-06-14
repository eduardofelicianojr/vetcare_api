const { Model, DataTypes } = require('sequelize');
const sequelize = require('./server');

class Atendimento extends Model { }

Atendimento.init({

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    data_hora: {
        type: DataTypes.DATE,
        allowNull: false
    },

    motivo: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM(
            'agendado',
            'em_atendimento',
            'finalizado',
            'cancelado'
        ),
        allowNull: false,
        defaultValue: 'agendado'
    }

}, {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
});

module.exports = Atendimento;