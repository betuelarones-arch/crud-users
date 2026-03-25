const Usuario = require('../models/usuarios.model');

const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll();
        res.json(usuarios);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener los usuarios' });
    }
};

const crearUsuario = async (req, res) => {
    try {
        const { nombre, email, rol, sueldo, estado } = req.body;
        
        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            rol,
            sueldo,
            estado
        });
        
        res.status(201).json(nuevoUsuario);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'No se pudo crear el usuario' });
    }
};

const actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, rol, sueldo, estado } = req.body;
        
        await Usuario.update(
            { nombre, email, rol, sueldo, estado },
            { where: { id } }
        );
        
        const usuarioActualizado = await Usuario.findByPk(id);
        res.json(usuarioActualizado);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'No se pudo actualizar al usuario' });
    }
};

const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        
        await Usuario.destroy({
            where: { id }
        });
        
        res.json({ mensaje: 'Usuario eliminado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'El usuario no se ha podido eliminar' });
    }
};

module.exports = {
    obtenerUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
};