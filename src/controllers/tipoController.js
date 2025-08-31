const tipoModel = require('../models/tipo');

class TipoController {
    constructor(tipoModel) {
        this.tipoModel = tipoModel;
    }

    async createTipo(req, res) {
        try {
            const tipo = await this.tipoModel.create(req.body);
            res.status(201).json(tipo);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getTipos(req, res) {
        try {
            const tipos = await this.tipoModel.find();
            res.status(200).json(tipos);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getTipo(req, res) {
        try {
            const tipo = await this.tipoModel.findById(req.params.id);
            if (!tipo) {
                return res.status(404).json({ message: 'Tipo no encontrado' });
            }
            res.status(200).json(tipo);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async updateTipo(req, res) {
        try {
            const tipo = await this.tipoModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!tipo) {
                return res.status(404).json({ message: 'Tipo no encontrado' });
            }
            res.status(200).json(tipo);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async deleteTipo(req, res) {
        try {
            const tipo = await this.tipoModel.findByIdAndDelete(req.params.id);
            if (!tipo) {
                return res.status(404).json({ message: 'Tipo no encontrado' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

module.exports = TipoController;