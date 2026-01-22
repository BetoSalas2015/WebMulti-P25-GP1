import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 8000;

app.use(express.static('public'));

app.get('/', (request, response) => {
    response.send("Saludos Programas!!!!")
});

app.get(/.*/, (request, response) => {
    response.sendFile(path.resolve(__dirname, 'public/404.html'));
});

app.listen(port, () => {
    console.log("Escuchando ahora el puerto ", port);
    
});
