const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    ############### ATHLAS SERVER CONECTED ###############
    BIENVENIDO A ATHLAS SERVER, SI ESTAS VIENDO ESTE MENSAJE ES PORQUE EL SERVIDOR ESTA FUNCIONANDO CORRECTAMENTE
    `);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});