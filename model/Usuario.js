const { Model, DataTypes } = require('sequelize');
const sequelize = require('./server');

class Usuario extends Model { }

Usuario.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },

    usuario: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    senha_hash: {
        type: DataTypes.STRING,
        allowNull: false
    },

    perfil: {
        type: DataTypes.ENUM(
            'recepcao',
            'admin',
            'veterinario'
        ),
        defaultValue: 'recepcao'
    }

}, {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
});

module.exports = Usuario;