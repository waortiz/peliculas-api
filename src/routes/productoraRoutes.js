const express = require('express');
const ProductoraController = require('../controllers/productoraController');
const producerModel = require('../models/productora');
const router = express.Router();
const productoraController = new ProductoraController(producerModel);

/**
 * @swagger
 * /api/productoras:
 *   post:
 *     summary: Crea una nueva productora
 *     tags: [Productoras]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               estado:
 *                 type: string
 *               slogan:
 *                 type: string
 *               descripcion:
 *                 type: string
 *     responses:
 *       201:
 *         description: Productora creada exitosamente
 */
router.post('/', productoraController.createProductora.bind(productoraController));

/**
 * @swagger
 * /api/productoras:
 *   get:
 *     summary: Obtiene todas las productoras
 *     tags: [Productoras]
 *     responses:
 *       200:
 *         description: Lista de productoras
 */
router.get('/', productoraController.getProductoras.bind(productoraController));

/**
 * @swagger
 * /api/productoras/{id}:
 *   get:
 *     summary: Obtiene una productora por ID
 *     tags: [Productoras]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Información de la productora
 */
router.get('/:id', productoraController.getProductora.bind(productoraController));

/**
 * @swagger
 * /api/productoras/{id}:
 *   get:
 *     summary: Obtiene una productora por ID
 *     tags: [Productoras]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Información de la productora
 */
router.get('/:id', productoraController.getProductora.bind(productoraController));

/**
 * @swagger
 * /api/productoras/{id}:
 *   put:
 *     summary: Actualiza una productora por ID
 *     tags: [Productoras]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Productora actualizada exitosamente
 */
router.put('/:id', productoraController.updateProductora.bind(productoraController));

/**
 * @swagger
 * /api/productoras/{id}:
 *   delete:
 *     summary: Elimina una productora por ID
 *     tags: [Productoras]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Productora eliminada exitosamente
 */
router.delete('/:id', productoraController.deleteProductora.bind(productoraController));

module.exports = router;