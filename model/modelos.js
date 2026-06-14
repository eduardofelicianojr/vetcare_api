const Usuario = require('./Usuario');
const Pet = require('./Pet');
const Atendimento = require('./Atendimento');

/*
    Relacionamentos
*/

Pet.hasMany(Atendimento, {
    foreignKey: {
        name: 'pet_id',
        allowNull: false
    }
});

Atendimento.belongsTo(Pet, {
    foreignKey: {
        name: 'pet_id',
        allowNull: false
    }
});

Usuario.hasMany(Atendimento, {
    foreignKey: {
        name: 'usuario_id',
        allowNull: false
    }
});

Atendimento.belongsTo(Usuario, {
    foreignKey: {
        name: 'usuario_id',
        allowNull: false
    }
});

module.exports = {
    Usuario,
    Pet,
    Atendimento
};