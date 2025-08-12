
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();
const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;

mongoose.connect(MONGO_URL)
    .then(() => {console.log('Mongo conectado');
    })
    .catch(err => {console.error('Error conectando a Mongo:', err);
    });

app.listen(PORT, () => {console.log(`Server en http://localhost:${PORT}`)});


