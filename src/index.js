const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors()); 
app.use(express.json()); 
app.get('/api/status', (req, res) => {
    res.json({ 
        estado: 'OK', 
        mensaje: 'La API está lista para recibir endpoints 🚀' 
    });
});


const usuariosRoutes = require('./routes/usuarios.routes');
app.use('/api/usuarios', usuariosRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Servidor listo y escuchando en http://localhost:${PORT}`);
});