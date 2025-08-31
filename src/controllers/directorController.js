const directorModel = require('../models/director');

class DirectorController {
    constructor(directorModel) {
        this.directorModel = directorModel;
    }

    async createDirector(req, res) {
        try {
            const director = await this.directorModel.create(req.body);
            res.status(201).json(director);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getDirectores(req, res) {
        try {
            const directores = await this.directorModel.find();
            res.status(200).json(directores);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getDirector(req, res) {
        try {
            const director = await this.directorModel.findById(req.params.id);
            if (!director) {
                return res.status(404).json({ message: 'Director no encontrado' });
            }
            res.status(200).json(director);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async updateDirector(req, res) {
        try {
            const director = await this.directorModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!director) {
                return res.status(404).json({ message: 'Director no encontrado' });
            }
            res.status(200).json(director);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async deleteDirector(req, res) {
        try {
            const director = await this.directorModel.findByIdAndDelete(req.params.id);
            if (!director) {
                return res.status(404).json({ message: 'Director no encontrado' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

module.exports = DirectorController;