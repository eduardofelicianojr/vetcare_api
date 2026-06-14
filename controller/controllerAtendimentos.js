const {
    Atendimento,
    Pet,
    Usuario
} = require('../model/modelos');

exports.cadastrar = async function (req, res) {

    const novo_atendimento = {
        data_hora: req.body.data_hora,
        motivo: req.body.motivo,
        pet_id: req.body.pet_id,
        usuario_id: req.usuario.id
    };

    const erros = [];

    if (!novo_atendimento.data_hora) {
        erros.push({
            msg: 'Data/Hora é obrigatória'
        });
    }

    if (!novo_atendimento.motivo) {
        erros.push({
            msg: 'Motivo é obrigatório'
        });
    }

    if (!novo_atendimento.pet_id) {
        erros.push({
            msg: 'Pet é obrigatório'
        });
    }

    if (erros.length > 0) {
        return res.status(400).json(erros);
    }

    try {

        const atendimento =
            await Atendimento.create(
                novo_atendimento
            );

        return res.status(201).json(
            atendimento
        );

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao cadastrar atendimento'
        });

    }

};

exports.listar = async function (req, res) {

    try {

        const atendimentos =
            await Atendimento.findAll({

                include: [
                    {
                        model: Pet
                    },
                    {
                        model: Usuario,
                        attributes: [
                            'id',
                            'nome',
                            'usuario',
                            'perfil'
                        ]
                    }
                ]

            });

        return res.status(200).json(
            atendimentos
        );

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao listar atendimentos'
        });

    }

};

exports.buscarPorId = async function (req, res) {

    try {

        const atendimento =
            await Atendimento.findByPk(
                req.params.id,
                {
                    include: [
                        {
                            model: Pet
                        },
                        {
                            model: Usuario,
                            attributes: [
                                'id',
                                'nome',
                                'usuario',
                                'perfil'
                            ]
                        }
                    ]
                }
            );

        if (!atendimento) {

            return res.status(404).json({
                erro: 'Atendimento não encontrado'
            });

        }

        return res.status(200).json(
            atendimento
        );

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao buscar atendimento'
        });

    }

};

exports.iniciarAtendimento = async function (req, res) {

    try {

        const id = req.params.id;

        const atendimento =
            await Atendimento.findByPk(id);

        if (!atendimento) {

            return res.status(404).json({
                erro: 'Atendimento não encontrado'
            });

        }

        if (atendimento.status === 'em_atendimento') {

            return res.status(400).json({
                erro: 'Atendimento já iniciado'
            });

        }

        atendimento.status = 'em_atendimento';

        await atendimento.save();

        return res.status(200).json({
            mensagem: 'Atendimento iniciado com sucesso',
            atendimento
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao iniciar atendimento'
        });

    }

};


exports.finalizarAtendimento = async function (req, res) {

    try {

        const id = req.params.id;

        const atendimento =
            await Atendimento.findByPk(id);

        if (!atendimento) {

            return res.status(404).json({
                erro: 'Atendimento não encontrado'
            });

        }

        if (atendimento.status === 'finalizado') {

            return res.status(400).json({
                erro: 'Atendimento já finalizado'
            });

        }

        atendimento.status = 'finalizado';

        await atendimento.save();

        return res.status(200).json({
            mensagem: 'Atendimento finalizado com sucesso',
            atendimento
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao finalizar atendimento'
        });

    }

};