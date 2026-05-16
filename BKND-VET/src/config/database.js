import mongoose from "mongoose";

export const conectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Conectado a la BD');
    }catch (error){
        console.error('Error al conectar a la BD', error);
        process.exit(1);
    }
}

//export default conectDB;