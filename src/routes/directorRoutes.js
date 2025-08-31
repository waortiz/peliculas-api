const express = require('express');
const DirectorController = require('../controllers/directorController');
const directorModel = require('../models/director');
const router = express.Router();
const directorController = new DirectorController(directorModel);

/**
 * @swagger
 * /api/directores:
 *   post:
 *     summary: Crea un nuevo director
 *     tags: [Directores]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombres:
 *                 type: string
 *               estado:
 *                 type: string
 *     responses:
 *       201:
 *         description: Director creado exitosamente
 */
router.post('/', directorController.createDirector.bind(directorController));

/**
 * @swagger
 * /api/directores:
 *   get:
 *     summary: Obtiene todos los directores
 *     tags: [Directores]
 *     responses:
 *       200:
 *         description: Lista de directores
 */
router.get('/', directorController.getDirectores.bind(directorController));

/**
 * @swagger
 * /api/directores/{id}:
 *   get:
 *     summary: Obtiene un director por ID
 *     tags: [Directores]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Información del director
 */
router.get('/:id', directorController.getDirector.bind(directorController));

/**
 * @swagger
 * /api/directores/{id}:
 *   put:
 *     summary: Actualiza un director por ID
 *     tags: [Directores]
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
 *         description: Director actualizado exitosamente
 */
router.put('/:id', directorController.updateDirector.bind(directorController));

/**
 * @swagger
 * /api/directores/{id}:
 *   delete:
 *     summary: Elimina un director por ID
 *     tags: [Directores]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Director eliminado exitosamente
 */
router.delete('/:id', directorController.deleteDirector.bind(directorController));

module.exports = router;