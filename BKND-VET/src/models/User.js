import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({

    nombre: {
        type: String,
        require: true,
    },
    email: {
        type: String,
        require: true,
        unique: true, //Unico, no puede haber dos registros iguales en la BD
    },
    password: {
        type: String,
        required: true,
    },
    //perfil: {
      //  type: String,
        //enum: ['user', 'admin'], //Pueden ir varios campos aqui
        //default: 'user'
    //},
},
    {tymestamps: true});

    export const User = mongoose.model('User', userSchema);