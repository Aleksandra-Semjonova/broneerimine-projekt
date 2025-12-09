const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Salon Booking API',
      version: '1.0.0',
      description: 'API dokumentatsioon juuksuri ja kosmeetikasalongi broneerimissüsteemile',
      contact: {
        name: 'Aleksandra',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          required: ['nimi', 'email', 'parool', 'telefon'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated user ID',
            },
            nimi: {
              type: 'string',
              description: 'User name',
            },
            email: {
              type: 'string',
              description: 'User email',
            },
            telefon: {
              type: 'string',
              description: 'User phone number',
            },
            roll: {
              type: 'string',
              enum: ['klient', 'admin'],
              description: 'User role',
            },
          },
        },
        Teenus: {
          type: 'object',
          required: ['nimi', 'kirjeldus', 'kestus', 'hind', 'kategooria'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated service ID',
            },
            nimi: {
              type: 'string',
              description: 'Service name',
            },
            kirjeldus: {
              type: 'string',
              description: 'Service description',
            },
            kestus: {
              type: 'number',
              description: 'Duration in minutes',
            },
            hind: {
              type: 'number',
              description: 'Price',
            },
            kategooria: {
              type: 'string',
              enum: ['juuksur', 'kosmeetika', 'maniküür', 'pediküür', 'massaaž', 'muu'],
              description: 'Service category',
            },
            aktiivne: {
              type: 'boolean',
              description: 'Is service active',
            },
          },
        },
        Broneering: {
          type: 'object',
          required: ['kasutaja', 'teenus', 'kuupäev', 'algusaeg'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated booking ID',
            },
            kasutaja: {
              type: 'string',
              description: 'User ID',
            },
            teenus: {
              type: 'string',
              description: 'Service ID',
            },
            kuupäev: {
              type: 'string',
              format: 'date',
              description: 'Booking date',
            },
            algusaeg: {
              type: 'string',
              pattern: '^([01]\\d|2[0-3]):([0-5]\\d)$',
              description: 'Start time (HH:MM)',
            },
            lõppaeg: {
              type: 'string',
              description: 'End time (HH:MM)',
            },
            staatus: {
              type: 'string',
              enum: ['ootel', 'kinnitatud', 'tühistatud', 'lõpetatud'],
              description: 'Booking status',
            },
            märkused: {
              type: 'string',
              description: 'Additional notes',
            },
          },
        },
      },
    },
  },
  apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
