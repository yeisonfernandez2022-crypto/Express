const http = require("http");

const servidor = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        mensaje: "Servidor funcionando correctamente"
    }));
});

const PUERTO = 3000;

servidor.listen(PUERTO, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PUERTO}`);
});