module.exports = function (duracao) {

    return function (req, res, next) {

        res.set(
            'Cache-Control',
            `public, max-age=${duracao}`
        );

        next();

    };

};