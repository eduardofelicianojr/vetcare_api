const { Model, DataTypes } = require('sequelize');
const sequelize = require('./server');

class Pet extends Model { }

Pet.init({

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },

    especie: {
        type: DataTypes.STRING,
        allowNull: false
    }

}, {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
});

module.exports = Pet;