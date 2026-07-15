require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const cookieParser = require('cookie-parser')
const comentarioRouter = require('./routes/comments.route');
const { crearTokenCsrf } = require('./middlewares/csrf-demo')

const app = express();

const PORT = process.env.PORT ||3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(helmet());

app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.get('/api/helth', (req, res) => {
    res.json({
        estado: 'OK',
        mensaje: 'Backend en express esta funcionando correctamente',
        seguridad: ['Helmet activo', 'Validacion activa', 'CSRF demo disponible']
    })
});


app.get('/api/csrf-token', crearTokenCsrf);
app.use('/api/comentario', comentarioRouter);

app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada'
    })
})

app.listen(PORT, () => {
    console.log('Servidor express activo');
    
})