const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {

    definition: {

        openapi: '3.0.0',

        info: {

            title: 'VetCare API',
            version: '1.0.0',
            description: 'API do sistema veterinário'

        },

        servers: [

            {
                url: 'http://localhost:3000'
            }

        ]
        ,
        components: {

            securitySchemes: {

                bearerAuth: {

                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'

                }

            },

            schemas: {

                UsuarioCriado: {

                    type: 'object',

                    properties: {

                        id: {
                            type: 'integer'
                        },

                        nome: {
                            type: 'string'
                        },

                        usuario: {
                            type: 'string'
                        },

                        perfil: {
                            type: 'string'
                        }

                    }

                },

                NovoUsuario: {

                    type: 'object',

                    required: [
                        'nome',
                        'usuario',
                        'senha',
                        'perfil'
                    ],

                    properties: {

                        nome: {
                            type: 'string'
                        },

                        usuario: {
                            type: 'string'
                        },

                        senha: {
                            type: 'string'
                        },

                        perfil: {
                            type: 'string',
                            example: 'veterinario'
                        }

                    }

                },

                LoginUsuario: {

                    type: 'object',

                    required: [
                        'usuario',
                        'senha'
                    ],

                    properties: {

                        usuario: {
                            type: 'string'
                        },

                        senha: {
                            type: 'string'
                        }

                    }

                },

                LoginResposta: {

                    type: 'object',

                    properties: {

                        token: {
                            type: 'string'
                        },

                        usuario: {

                            type: 'object',

                            properties: {

                                id: {
                                    type: 'integer'
                                },

                                nome: {
                                    type: 'string'
                                },

                                perfil: {
                                    type: 'string'
                                }

                            }

                        }

                    }

                },

                Pet: {

                    type: 'object',

                    properties: {

                        id: {
                            type: 'integer'
                        },

                        nome: {
                            type: 'string'
                        },

                        especie: {
                            type: 'string'
                        },

                        raca: {
                            type: 'string'
                        },

                        idade: {
                            type: 'integer'
                        }

                    }

                },

                NovoPet: {

                    type: 'object',

                    required: [
                        'nome',
                        'especie',
                        'raca',
                        'idade'
                    ],

                    properties: {

                        nome: {
                            type: 'string'
                        },

                        especie: {
                            type: 'string'
                        },

                        raca: {
                            type: 'string'
                        },

                        idade: {
                            type: 'integer'
                        }

                    }

                },

                Atendimento: {

                    type: 'object',

                    properties: {

                        id: {
                            type: 'integer'
                        },

                        data_hora: {
                            type: 'string',
                            format: 'date-time'
                        },

                        motivo: {
                            type: 'string'
                        },

                        status: {
                            type: 'string'
                        },

                        pet_id: {
                            type: 'integer'
                        },

                        usuario_id: {
                            type: 'integer'
                        }

                    }

                },

                NovoAtendimento: {

                    type: 'object',

                    required: [
                        'data_hora',
                        'motivo',
                        'pet_id'
                    ],

                    properties: {

                        data_hora: {
                            type: 'string',
                            format: 'date-time'
                        },

                        motivo: {
                            type: 'string'
                        },

                        pet_id: {
                            type: 'integer'
                        }

                    }

                }

            }

        },

    },

    apis: [

        './routes/*.js'

    ]

};

const specs = swaggerJsdoc(options);

module.exports = {

    swaggerUi,
    specs

};