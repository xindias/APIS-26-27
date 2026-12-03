const express = require('express');
const router = express.Router();

const maquina = require('../maquinaExpendedora.json');

router.get("/nombre", f_nombre);

function f_nombre(req, res) {
    res.status(200).json({"Nombre": maquina.Nombre});
}

router.get("/inventario", f_inventario);

function f_inventario(req, res) {
    res.status(200).json({"inventario": maquina.inventario});
}

router.get("/pagos", f_pagos);

function f_pagos(req, res) {
    let pagos = maquina.pagos;
    let pagosH = {};
    for (let p in pagos) {
        if (pagos[p].habilitado) {
            pagosH[p] = pagos[p];
        }
    }
    res.status(200).json({"pagos": pagosH});
}

router.get("/monedas", f_monedas);
function f_monedas(req, res){
    res.status(200).json({"Monedas": maquina.pagos.efectivo.monedas_aceptadas});
}

router.post("/inventario", f_nuevoProducto);
function f_nuevoProducto(req, res){
    let nuevoProducto = req.body;
    console.log(nuevoProducto);

    maquina.inventario.push(nuevoProducto);
    res.status(200).json({mensaje: "Producto agregado"});
}

router.post("/pagos/:mPago", f_modifHabilidato);
function f_modifHabilidato(req, res){
    let p  = req.params.mPago;
    let estado = req.body.habilitado;
    console.log(p + ":" + estado);

    maquina.pagos[p].habilitado = estado;
    res.status(200).json({mensaje: "Estado modificado"});
}

router.post("/inventario/eliminar", f_eliminarProducto);
function f_eliminarProducto(req, res){
    let p = req.params.prod;
    for (i in maquina.inventario){
        if (maquina.inventario[i].codigo === p){
            maquina.inventario.splice(i , 1)
        }
    }
    res.status(200).json({mensaje: "Producto eliminado"});
}


module.exports = router;
