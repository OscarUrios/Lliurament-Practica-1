const express = require('express');
const router = express.Router();


router.get('/', async (req, res) => {
    try {
        const resultado = await Recinto.find();

        if (!resultado || resultado.length === 0) {
            res.status(404).json({
                error: 'No se han encontrado recintos.'
            })
        }
        else {
            res.status(200).json(resultado);
        }
    }
    catch (error) {
        res.status(500).json({
            error: 'Error al buscar recintos.'
        })
    }
});

router.get('/:id', async (req, res) => {
    try {
        const resultado = await Recinto.findById(req.params.id);

        if (!resultado) {
            res.status(404).json({
                error: `Recinto ${req.params.id} no encontrado.`
            })
        }
        else {
            res.status(200).json(resultado);
        }
    }
    catch (error) {
        res.status(500).json({
            error: 'Error al buscar recintos por id.'
        })
    }
});

router.get('/localidad/:nombre', async (req, res) => {
    try {
        const resultado = await Recinto.findById({
            localidad: req.params.nombre
        });

        if (!resultado || resultado.length === 0) {
            res.status(404).json({
                error: 'No se han encontrado recintos de esa localidad.'
            })
        }
        else {
            res.status(200).json(resultado);
        }
    }
    catch (error) {
        res.status(500).json({
            error: 'Error buscando recintos por localidad.'
        })
    }
});

router.post('/', async (req, res) => {
    try {
        const recinto = new Recinto({
            nombre: req.body.nombre.trim(),
            direccion: req.body.direccion.trim(),
            localidad: req.body.localidad.trim(),
            aforoMaximo: req.body.aforoMaximo
        })

        const resultado = await recinto.save();
        res.status(201).json(resultado);
    }
    catch (error) {
        res.status(500).json({
            error: 'Error añadiendo recinto.'
        })
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const resultado = await Recinto.findByIdAndDelete(req.params.id);

        if (!resultado) {
            res.status(404).json({
                error: `No se ha encontrado el recinto ${req.params.id}.`
            })
        }
        else {
            res.status(200).json(resultado);
        }
    }
    catch (error) {
        res.status(500).json({
            error: `Error eliminando recinto.`
        })
    }
});