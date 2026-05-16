import bcrypt from 'bcrypt';
import { User } from '../models/User.js';

//Aqui se crea el usuario en la BD 
export const registro = async (req, res) => {
        
    try{
        //valida que el body contenga un email y un password
        const {nombre, email, password} = req.body;
        if (!email || !password){
            return res.status(400).json({ message: 'Email y password son requeridos'});
        }
        //valida que el email no esté ya en la BD
        const existingUser = await User.findOne({email});
        if (existingUser) {
            return res.status(400).json({ message: 'El email ya está registrado'});
        }
        //encriptar el password, password encriptado
        const hashedPwd = await bcrypt.hash(password, 10);
        const user = new User({
            nombre,
            email, 
            password: hashedPwd
        });
        await user.save();
        res.status(201).json({ message: 'Usuario creado exitosamente'});

    }catch (error){
        res.status(500).json({ message: 'Usuario no registrado'});
    }
}




