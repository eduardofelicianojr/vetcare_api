const express = require('express');
const router = express.Router();

const controllerPets =
    require('../controller/controllerPets');

const autenticacao =
    require('../middleware/autenticacao');

router.post(
    '/',
    autenticacao,
    controllerPets.cadastrar
);

router.get(
    '/',
    autenticacao,
    controllerPets.listar
);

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