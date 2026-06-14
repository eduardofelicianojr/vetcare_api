var express = require('express');
var router = express.Router();

var controllerUsuarios =
    require('../controller/controllerUsuarios');

const autenticacao =
    require('../middleware/autenticacao');

router.get('/teste', function (req, res) {
    return res.status(200).json({
        mensagem: 'rota funcionando'
    });
});

router.post('/teste-post', function (req, res) {

    console.log(req.body);

    return res.status(200).json({
        recebido: req.body
    });

});

router.post(
    '/cadastro',
    controllerUsuarios.cadastro
);

router.post(
    '/login',
    controllerUsuarios.login
);

router.get(
    '/protegida',
    autenticacao,
    function (req, res) {

        return res.json({
            mensagem: 'Acesso autorizado',
            usuario: req.usuario
        });

    }
);

module.exports = router;