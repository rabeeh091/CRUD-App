const Joi = require('joi');

const createProductSchema = Joi.object({
  name: Joi.string().min(1).max(200).required(),
  description: Joi.string().allow('').max(1000),
  price: Joi.number().min(0).required(),
  qty: Joi.number().integer().min(0).default(0)
});

const updateProductSchema = Joi.object({
  name: Joi.string().min(1).max(200),
  description: Joi.string().allow('').max(1000),
  price: Joi.number().min(0),
  qty: Joi.number().integer().min(0)
}).min(1);

module.exports = { createProductSchema, updateProductSchema };
