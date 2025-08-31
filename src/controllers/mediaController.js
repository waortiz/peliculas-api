const mediaModel = require('../models/media');

class MediaController {
    constructor(mediaModel) {
        this.mediaModel = mediaModel;
    }

    async createMedia(req, res) {
        try {
            const media = await this.mediaModel.create(req.body);
            res.status(201).json(media);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getMedias(req, res) {
        try {
             const medias = await this.mediaModel.find()
            .populate('genero', 'nombre')
            .populate('tipo', 'nombre')
            .populate('director', 'nombres')
            .populate('productora', 'nombre');

            res.status(200).json(medias);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getMedia(req, res) {
        try {
            const media = await this.mediaModel.findById(req.params.id);
            if (!media) {
                return res.status(404).json({ message: 'Media no encontrada' });
            }
            res.status(200).json(media);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async updateMedia(req, res) {
        try {
            const media = await this.mediaModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!media) {
                return res.status(404).json({ message: 'Media no encontrada' });
            }
            res.status(200).json(media);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async deleteMedia(req, res) {
        try {
            const media = await this.mediaModel.findByIdAndDelete(req.params.id);
            if (!media) {
                return res.status(404).json({ message: 'Media no encontrada' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = MediaController;