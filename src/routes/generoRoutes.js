const express = require('express');
const GeneroController = require('../controllers/generoController');
const generoModel = require('../models/genero');
const router = express.Router();
const generoController = new GeneroController(generoModel);

/**
 * @swagger
 * /api/generos:
 *   post:
 *     summary: Crea un nuevo género
 *     tags: [Géneros]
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
 *               descripcion:
 *                 type: string
 *     responses:
 *       201:
 *         description: Género creado exitosamente
 */
router.post('/', generoController.createGenero.bind(generoController));


/**
 * @swagger
 * /api/generos:
 *   get:
 *     summary: Obtiene todos los géneros
 *     tags: [Géneros]
 *     responses:
 *       200:
 *         description: Información de los géneros
 */
router.get('/', generoController.getGeneros.bind(generoController));

/**
 * @swagger
 * /api/generos/{id}:
 *   get:
 *     summary: Obtiene un género por ID
 *     tags: [Géneros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Información del género
 */
router.get('/:id', generoController.getGenero.bind(generoController));

/**
 * @swagger
 * /api/generos/{id}:
 *   put:
 *     summary: Actualiza un género por ID
 *     tags: [Géneros]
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
 *         description: Género actualizado exitosamente
 */
router.put('/:id', generoController.updateGenero.bind(generoController));

/**
 * @swagger
 * /api/generos/{id}:
 *   delete:
 *     summary: Elimina un género por ID
 *     tags: [Géneros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Género eliminado exitosamente
 */
router.delete('/:id', generoController.deleteGenero.bind(generoController));

module.exports = router;