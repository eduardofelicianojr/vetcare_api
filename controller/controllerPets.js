const { Pet } = require('../model/modelos');

exports.cadastrar = async function (req, res) {

    console.log(req.body);

    const novo_pet = {
        nome: req.body.nome,
        especie: req.body.especie
    };

    const erros = [];

    if (!novo_pet.nome || novo_pet.nome.trim() === '') {
        erros.push({
            msg: 'Nome é obrigatório'
        });
    }

    if (!novo_pet.especie || novo_pet.especie.trim() === '') {
        erros.push({
            msg: 'Espécie é obrigatória'
        });
    }

    if (erros.length > 0) {
        return res.status(400).json(erros);
    }

    try {

        const pet = await Pet.create({
            nome: novo_pet.nome,
            especie: novo_pet.especie
        });

        return res.status(201).json(pet);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao cadastrar pet'
        });

    }

};

exports.listar = async function (req, res) {

    try {

        const filtro = {};

        if (req.query.especie) {

            filtro.especie =
                req.query.especie;

        }

        const pets =
            await Pet.findAll({
                where: filtro
            });

        return res.status(200).json(
            pets
        );

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao listar pets'
        });

    }

};

exports.buscarPorId = async function (req, res) {

    try {

        const pet = await Pet.findByPk(
            req.params.id
        );

        if (!pet) {

            return res.status(404).json({
                erro: 'Pet não encontrado'
            });

        }

        return res.status(200).json(pet);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao buscar pet'
        });

    }

};

exports.atualizar = async function (req, res) {

    try {

        const pet = await Pet.findByPk(
            req.params.id
        );

        if (!pet) {

            return res.status(404).json({
                erro: 'Pet não encontrado'
            });

        }

        pet.nome = req.body.nome;
        pet.especie = req.body.especie;

        await pet.save();

        return res.status(200).json(pet);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao atualizar pet'
        });

    }

};

exports.excluir = async function (req, res) {

    try {

        const pet = await Pet.findByPk(
            req.params.id
        );

        if (!pet) {

            return res.status(404).json({
                erro: 'Pet não encontrado'
            });

        }

        await pet.destroy();

        return res.status(200).json({
            mensagem: 'Pet removido com sucesso'
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao excluir pet'
        });

    }

};