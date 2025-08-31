const express = require('express');
const TipoController = require('../controllers/tipoController');
const tipoModel = require('../models/tipo');
const router = express.Router();
const tipoController = new TipoController(tipoModel);

/**
 * @swagger
 * /api/tipos:
 *   post:
 *     summary: Crea un nuevo tipo de multimedia
 *     tags: [Tipos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tipo creado exitosamente
 */
router.post('/', tipoController.createTipo.bind(tipoController));

/**
 * @swagger
 * /api/tipos:
 *   get:
 *     summary: Obtiene todos los tipos
 *     tags: [Tipos]
 *     responses:
 *       200:
 *         description: Lista de tipos
 */
router.get('/', tipoController.getTipos.bind(tipoController));

/**
 * @swagger
 * /api/tipos/{id}:
 *   get:
 *     summary: Obtiene todos los tipos
 *     tags: [Tipos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Información del tipo
 */
router.get('/:id', tipoController.getTipo.bind(tipoController));

/**
 * @swagger
 * /api/tipos/{id}:
 *   put:
 *     summary: Actualiza un tipo por ID
 *     tags: [Tipos]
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
 *         description: Tipo actualizado exitosamente
 */
router.put('/:id', tipoController.updateTipo.bind(tipoController));

/**
 * @swagger
 * /api/tipos/{id}:
 *   delete:
 *     summary: Elimina un tipo por ID
 *     tags: [Tipos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tipo eliminado exitosamente
 */
router.delete('/:id', tipoController.deleteTipo.bind(tipoController));

module.exports = router;