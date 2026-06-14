const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = function (req, res, next) {

    const authHeader =
        req.headers.authorization;

    if (!authHeader) {

        return res.status(401).json({
            erro: 'Token não informado'
        });

    }

    const partes = authHeader.split(' ');

    if (partes.length !== 2) {

        return res.status(401).json({
            erro: 'Token inválido'
        });

    }

    const [scheme, token] = partes;

    if (!/^Bearer$/i.test(scheme)) {

        return res.status(401).json({
            erro: 'Token mal formatado'
        });

    }

    try {

        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        req.usuario = decoded;

        return next();

    } catch (error) {

        return res.status(401).json({
            erro: 'Token inválido ou expirado'
        });

    }

};