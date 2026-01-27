import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url';
import hbs from 'hbs'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 8000;

// Vista
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'views','partials'));

app.use(express.static('public'));

// Controlador
app.get('/', (request, response) => {
    response.render('home', {
        nombre: 'Roberto Salazar',
        titulo: 'Curso node'
    });
});

app.get("/index", (request, response) => {
    response.sendFile(path.resolve(__dirname, 'public/index.html'));
});

app.get("/elements", (request, response) => {
    response.sendFile(path.resolve(__dirname, 'public/elements.html'));
});

app.get("/generic", (request, response) => {
    response.sendFile(path.resolve(__dirname, 'public/generic.html'));
});

app.get(/.*/, (request, response) => {
    response.sendFile(path.resolve(__dirname, 'public/404.html'));
});

app.listen(port, () => {
    console.log("Escuchando ahora el puerto ", port);
    
});
