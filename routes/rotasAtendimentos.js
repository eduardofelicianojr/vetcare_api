const express = require('express');
const router = express.Router();

const validarId =
    require('../middleware/validarId');

const autenticacao =
    require('../middleware/autenticacao');

const autorizacao =
    require('../middleware/autorizacao');

const controllerAtendimentos =
    require('../controller/controllerAtendimentos');

const cache =
    require('../middleware/cache');

    /**
 * @swagger
 * /atendimentos:
 *   post:
 *     summary: Cadastrar atendimento
 *     tags: [Atendimentos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               data_hora:
 *                 type: string
 *               motivo:
 *                 type: string
 *               pet_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Atendimento cadastrado
 */
router.post(
    '/',
    autenticacao,
    controllerAtendimentos.cadastrar
);

router.get(
    '/',
    autenticacao,
    cache(60),
    controllerAtendimentos.listar
);

router.get(
    '/:id',
    autenticacao,
    cache(60),
    validarId,
    controllerAtendimentos.buscarPorId
);

/**
 * @swagger
 * /atendimentos/iniciar/{id}:
 *   put:
 *     summary: Iniciar atendimento
 *     tags: [Atendimentos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Atendimento iniciado com sucesso
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Sem permissão
 *       404:
 *         description: Atendimento não encontrado
 */


router.put(
    '/iniciar/:id',
    autenticacao,
    autorizacao(['veterinario']),
    controllerAtendimentos.iniciarAtendimento
);


/**
 * @swagger
 * /atendimentos/finalizar/{id}:
 *   put:
 *     summary: Finalizar atendimento
 *     tags: [Atendimentos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Atendimento finalizado com sucesso
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Sem permissão
 *       404:
 *         description: Atendimento não encontrado
 */

router.put(
    '/finalizar/:id',
    autenticacao,
    autorizacao(['veterinario']),
    controllerAtendimentos.finalizarAtendimento
);

module.exports = router;