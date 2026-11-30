const express = require('express');
const router = express.Router();


router.get('/', async (req, res) => {
    try {
        const resultado = await Evento.find();

        if (!resultado || resultado.length === 0) {
            res.status(404).json({
                error: 'No se han encontrado eventos.'
            })
        }
        else {
            res.status(200).json(resultado);
        }
    }
    catch (error) {
        res.status(500).json({
            error: 'Error al buscar eventos.'
        })
    }
});

router.get('/:id', async (req, res) => {
    try {
        const resultado = await Evento.findById(req.params.id);

        if (!resultado) {
            res.status(404).json({
                error: `Evento ${req.params.id} no encontrado.`
            })
        }
        else {
            res.status(200).json(resultado);
        }
    }
    catch (error) {
        res.status(500).json({
            error: 'Error al buscar eventos por id.'
        })
    }
});

router.get('/localidad/:nombre', async (req, res) => {
    try {
        const resultado = await Evento.findById({
            localidad: req.params.nombre
        });

        if (!resultado || resultado.length === 0) {
            res.status(404).json({
                error: 'No se han encontrado eventos de esa localidad.'
            })
        }
        else {
            res.status(200).json(resultado);
        }
    }
    catch (error) {
        res.status(500).json({
            error: 'Error buscando eventos por localidad.'
        })
    }
});

router.post('/', async (req, res) => {
    try {
        const evento = new Evento({
            nombre: req.body.nombre,
            fecha: req.body.fecha
        });

        const resultado = await evento.save();
        res.status(201).json(resultado);
    }
    catch (error) {
        res.status(500).json({
            error: 'Error añadiendo evento.'
        })
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const resultado = await Evento.findByIdAndDelete(req.params.id);

        if (!resultado) {
            res.status(404).json({
                error: `No se ha encontrado el evento ${req.params.id}.`
            })
        }
        else {
            res.status(200).json(resultado);
        }
    }
    catch (error) {
        res.status(500).json({
            error: `Error eliminando evento.`
        })
    }
});

router.get('/entradas/:idEvento/:tipoEntrada', async (req, res) => {
    try {
        const evento = await Evento.findById(req.params.idEvento);
        const entrada = evento.entradas.find(entrada => entrada.tipo === req.params.tipoEntrada);
        const precioEntrada = entrada.precio;
        const numeroEntradasDisponibles = entrada.disponibles;

        resultado = res.json({
            precio: precioEntrada,
            disponibles: numeroEntradasDisponibles
        })

        if (!evento || !entrada) {
            res.status(404).json({
                error: `No se han encontrado entradas para el evento ${req.params.idEvento}.`
            })
        }
        else {
            res.status(200).json(resultado);
        }
    }
    catch (error) {
        res.status(500).json({
            error: `Error obteniendo datos de entrada para evento ${req.params.idEvento}.`
        })
    }
});

router.put(
    '/eventos/entradas/:idEvento/:tipoEntrada/:cantidad',
    async (req, res) => {
        try {
            const idEvento = req.params.idEvento;
            const tipoEntrada = req.params.tipoEntrada;
            const cantidad = Number(req.params.cantidad);

            if (!Number.isInteger(cantidad) || cantidad <= 0) {
                return res.status(400).json({
                    message: 'La cantidad debe ser un entero positivo.'
                });
            }

            const evento = await Evento.findById(idEvento);

            if (!evento) {
                return res.status(404).json({
                    message: `No se ha encontrado el evento ${idEvento}.`
                });
            }

            const entrada = evento.entradas.find(
                entrada => entrada.tipo === tipoEntrada
            );

            if (!entrada) {
                return res.status(404).json({
                    message:
                        `No se ha encontrado el tipo de entrada ` +
                        `${tipoEntrada} para el evento ${idEvento}.`
                });
            }

            const disponibles = Number(entrada.disponibles);

            if (disponibles < cantidad) {
                return res.status(400).json({
                    message:
                        `No hay suficientes entradas disponibles para el tipo ` +
                        `${tipoEntrada}.`
                });
            }

            entrada.disponibles = disponibles - cantidad;

            await evento.save();

            return res.status(200).json({
                message:
                    `Se han actualizado las entradas del evento ${idEvento}.`,
                resultado: evento
            });
        } catch (error) {
            return res.status(500).json({
                error:
                    `Error actualizando entradas del evento ` +
                    `${req.params.idEvento}`
            });
        }
    }
);