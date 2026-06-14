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

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cadastrar usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               usuario:
 *                 type: string
 *               senha:
 *                 type: string
 *               perfil:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuário cadastrado com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post(
    '/cadastro',
    controllerUsuarios.cadastro
);

/**
 * @swagger
 * /usuarios/login:
 *   post:
 *     summary: Login do usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               usuario:
 *                 type: string
 *               senha:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login realizado com sucesso
 *       401:
 *         description: Usuário ou senha inválidos
 */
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