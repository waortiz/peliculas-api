const express = require('express');
const MediaController = require('../controllers/mediaController');
const mediaModel = require('../models/media'); 
const router = express.Router();
const mediaController = new MediaController(mediaModel); 

/**
 * @swagger
 * /api/medias:
 *   post:
 *     summary: Crea una nueva producción (película o serie)
 *     tags: [Medias]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               serial:
 *                 type: string
 *               titulo:
 *                 type: string
 *               sinopsis:
 *                 type: string
 *               url:
 *                 type: string
 *               imagen:
 *                 type: string
 *               anioEstreno:
 *                 type: number
 *               genero:
 *                 type: string
 *               director:
 *                 type: string
 *               productora:
 *                 type: string
 *               tipo:
 *                 type: string
 *     responses:
 *       201:
 *         description: Producción creada exitosamente
 */
router.post('/', mediaController.createMedia.bind(mediaController));

/**
 * @swagger
 * /api/medias:
 *   get:
 *     summary: Obtiene todas las producciones
 *     tags: [Medias]
 *     responses:
 *       200:
 *         description: Lista de producciones
 */
router.get('/', mediaController.getMedias.bind(mediaController));

/**
 * @swagger
 * /api/medias/{id}:
 *   get:
 *     summary: Obtiene una producción por ID
 *     tags: [Medias]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Información de la producción
 */
router.get('/:id', mediaController.getMedia.bind(mediaController));

/**
 * @swagger
 * /api/medias/{id}:
 *   get:
 *     summary: Obtiene una producción por ID
 *     tags: [Medias]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Información de la producción
 */
router.get('/:id', mediaController.getMedia.bind(mediaController));

/**
 * @swagger
 * /api/medias/{id}:
 *   put:
 *     summary: Actualiza una producción por ID
 *     tags: [Medias]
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
 *         description: Producción actualizada exitosamente
 */
router.put('/:id', mediaController.updateMedia.bind(mediaController));

/**
 * @swagger
 * /api/medias/{id}:
 *   delete:
 *     summary: Elimina una producción por ID
 *     tags: [Medias]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Producción eliminada exitosamente
 */
router.delete('/:id', mediaController.deleteMedia.bind(mediaController));

module.exports = router;