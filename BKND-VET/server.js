import app from './src/app.js';
import dotenv from 'dotenv';
import { conectDB }from './src/config/database.js';

dotenv.config();

const PORT = process.env.PORT;

conectDB();

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});