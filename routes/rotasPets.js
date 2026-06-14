const express = require('express');
const router = express.Router();

const controllerPets =
    require('../controller/controllerPets');

const autenticacao =
    require('../middleware/autenticacao');

    /**
 * @swagger
 * /pets:
 *   post:
 *     summary: Cadastrar pet
 *     tags: [Pets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               especie:
 *                 type: string
 *               raca:
 *                 type: string
 *               idade:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Pet cadastrado com sucesso
 */
router.post(
    '/',
    autenticacao,
    controllerPets.cadastrar
);

/**
 * @swagger
 * /pets:
 *   get:
 *     summary: Listar pets
 *     tags: [Pets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de pets
 *       401:
 *         description: Não autenticado
 */
router.get(
    '/',
    autenticacao,
    controllerPets.listar
);

/**
 * @swagger
 * /pets/{id}:
 *   get:
 *     summary: Buscar pet por ID
 *     tags: [Pets]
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
 *         description: Pet encontrado
 *       404:
 *         description: Pet não encontrado
 */
router.get(
    '/:id',
    autenticacao,
    controllerPets.buscarPorId
);

router.put(
    '/:id',
    autenticacao,
    controllerPets.atualizar
);

router.delete(
    '/:id',
    autenticacao,
    controllerPets.excluir
);

module.exports = router;