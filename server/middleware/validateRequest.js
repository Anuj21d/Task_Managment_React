const { body } = require('express-validator');

exports.validateTask = [
  body('title').notEmpty().withMessage('Task title is required'),
];
