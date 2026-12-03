const express = require('express');
const router = express.Router();

//GET
router.get('/', f_todosProductos);
function f_todosProductos(req, res) {
    console.log("---Productos ---");
    console.log(req.query); //query es la ruta
    // http://localhost:3000/productos?"" = ""
    res.status(400).json({"mensaje": "Se están devolviendo todos los productos", "query": req.query}); //Código de estado
    //res.status(400).json({"mensaje" : "OK"})
}

router.get('/', f_todosPedidos);
function f_todosPedidos(req, res) {
    console.log("---Pedidos ---");
    // http://localhost:3000/productos?"" = ""
}

router.get('/:nombre', f_datosProductos); //definimos el parámetro
function f_datosProductos(req, res) {
    console.log("---Datos ---");
    console.log(req.params);
    // http://localhost:3000/productos/""
}


//POST
router.post('/', f_nuevoProducto);

function f_nuevoProducto(req, res) {
    console.log("---NuevoProducto ---");
    console.log(req.body);
    /*{
    "nombre": "Polvorón",
    "precio": 2.2,
    "cantidad": 10
    }*/
}

module.exports = router;
