const generoModel = require('../models/genero');

class GeneroController {
    constructor() {
        this.generoModel = generoModel;
    }

    async createGenero(req, res) {
        try {
            const genero = await this.generoModel.create(req.body);
            res.status(201).json(genero);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getGeneros(req, res) {
        try {
            const generos = await this.generoModel.find();
            res.status(200).json(generos);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getGenero(req, res) {
        try {
            const genero = await this.generoModel.findById(req.params.id);
            if (!genero) {
                return res.status(404).json({ message: 'Género no encontrado' });
            }
            res.status(200).json(genero);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async updateGenero(req, res) {
        try {
            const genero = await this.generoModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!genero) {
                return res.status(404).json({ message: 'Género no encontrado' });
            }
            res.status(200).json(genero);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async deleteGenero(req, res) {
        try {
            const genero = await this.generoModel.findByIdAndDelete(req.params.id);
            if (!genero) {
                return res.status(404).json({ message: 'Género no encontrado' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

module.exports = GeneroController;