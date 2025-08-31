const producerModel = require('../models/productora');

class ProductoraController {
    constructor(producerModel) {
        this.producerModel = producerModel;
    }

    async createProductora(req, res) {
        try {
            const producer = await this.producerModel.create(req.body);
            res.status(201).json(producer);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getProductoras(req, res) {
        try {
            const productoras = await this.producerModel.find();
            res.status(200).json(productoras);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getProductora(req, res) {
        try {
            const producer = await this.producerModel.findById(req.params.id);
            if (!producer) {
                return res.status(404).json({ message: 'Productora no encontrada' });
            }
            res.status(200).json(producer);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async updateProductora(req, res) {
        try {
            const producer = await this.producerModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!producer) {
                return res.status(404).json({ message: 'Productora no encontrada' });
            }
            res.status(200).json(producer);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async deleteProductora(req, res) {
        try {
            const producer = await this.producerModel.findByIdAndDelete(req.params.id);
            if (!producer) {
                return res.status(404).json({ message: 'Productora no encontrada' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

module.exports = ProductoraController;