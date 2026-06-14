const sequelize = require('./server');
require('./modelos');

sequelize.sync({ alter: true })
    .then(() => {
        console.log('Modelos sincronizados');
    })
    .catch((erro) => {
        console.log(erro);
    });