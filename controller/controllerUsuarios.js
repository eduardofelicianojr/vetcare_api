const bcrypt = require('bcrypt');


const jwt = require('jsonwebtoken');
require('dotenv').config();

const { Usuario } = require('../model/modelos');

exports.cadastro = async function (req, res) {

    /*console.log('ENTROU NA ROTA CADASTRO');
    console.log(req.body);*/

    const novo_usuario = {
        nome: req.body.nome,
        usuario: req.body.usuario,
        senha: req.body.senha,
        perfil: req.body.perfil || 'recepcao'
    };

    const erros = [];

    if (!novo_usuario.nome || novo_usuario.nome.trim() === '') {
        erros.push({ msg: 'Nome é obrigatório' });
    }

    if (!novo_usuario.usuario || novo_usuario.usuario.trim() === '') {
        erros.push({ msg: 'Usuário é obrigatório' });
    }

    if (!novo_usuario.senha || novo_usuario.senha.trim() === '') {
        erros.push({ msg: 'Senha é obrigatória' });
    }

    if (novo_usuario.senha && novo_usuario.senha.length < 6) {
        erros.push({ msg: 'Senha deve possuir pelo menos 6 caracteres' });
    }

    if (erros.length > 0) {
        return res.status(400).json(erros);
    }

    try {

        const usuario_existente = await Usuario.findOne({
            where: {
                usuario: novo_usuario.usuario
            }
        });

        if (usuario_existente) {
            return res.status(409).json({
                erro: 'Usuário já cadastrado'
            });
        }

        const senha_hash = await bcrypt.hash(
            novo_usuario.senha,
            10
        );

        const usuario = await Usuario.create({
            nome: novo_usuario.nome,
            usuario: novo_usuario.usuario,
            senha_hash: senha_hash,
            perfil: novo_usuario.perfil
        });

        return res.status(201).json(usuario);

    } catch (error) {

        console.error('Erro ao cadastrar usuário:', error);

        return res.status(500).json({
            erro: 'Erro ao cadastrar usuário'
        });

    }

};

exports.login = async function (req, res) {

    const dados_login = {
        usuario: req.body.usuario,
        senha: req.body.senha
    };

    const erros = [];

    if (!dados_login.usuario) {
        erros.push({
            msg: 'Usuário é obrigatório'
        });
    }

    if (!dados_login.senha) {
        erros.push({
            msg: 'Senha é obrigatória'
        });
    }

    if (erros.length > 0) {
        return res.status(400).json(erros);
    }

    try {

        const usuario = await Usuario.findOne({
            where: {
                usuario: dados_login.usuario
            }
        });

        if (!usuario) {
            return res.status(404).json({
                erro: 'Usuário não encontrado'
            });
        }

        const senha_valida =
            await bcrypt.compare(
                dados_login.senha,
                usuario.senha_hash
            );

        if (!senha_valida) {

            return res.status(401).json({
                erro: 'Senha inválida'
            });

        }

        const token = jwt.sign(
            {
                id: usuario.id,
                perfil: usuario.perfil
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        return res.status(200).json({
            token
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro ao realizar login'
        });

    }

};