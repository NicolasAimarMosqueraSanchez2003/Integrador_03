const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UsuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' } // nuevo campo
});

// Antes de guardar, hasheamos la contraseña
UsuarioSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

// Método para comparar contraseñas
UsuarioSchema.methods.compararPassword = function(password) {
    return bcrypt.compare(password, this.password);
}

module.exports = mongoose.model('Usuario', UsuarioSchema);
