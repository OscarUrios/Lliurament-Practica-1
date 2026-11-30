const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const RouteRecintos = require('./routes/recintos');
const RouteEventos = require('./routes/eventos');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/recintos', RouteRecintos);
app.use('/eventos', RouteEventos);

// Sirve la página desde el mismo servidor.
app.get('/', async (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

async function startServer() {
    try {
        await mongoose.connect('mongodb://100.89.79.68:4000/')
        console.log('Conectado a MongoDB');

        app.listen(8080, () => {
            console.log('Servidor escuchando en el puerto 8080');
        });
    }
    catch (error) {
        console.error("Could not start application:", error);
    }
}

startServer();