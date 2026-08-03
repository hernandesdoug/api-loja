const express = require("express");
const Orders = require("../models/orders");
const verifyToken = require("../utils/verifyToken");
const ordersRoutes = express.Router();

ordersRoutes.get("/orders/:id", verifyToken, async (request, response) => {
  const orderId = request.params.id;
  const result = await Orders.findOne({
    where: { orderId }
  });
  response.json(result);
});

ordersRoutes.get("/orders",  async (request, response) => {
  const {idUser} = request.query;
  const result = await Orders.findAll({
    where: { idUser: idUser }
  });
  response.json(result);
});

ordersRoutes.put("/orders/:id", verifyToken, async(request, response) => {
    const id = request.params.id;
    const body = request.body;
    const result = await Orders.update(body, {
        where: { id }
    });
    console.log(result);
    response.json(result);
});


ordersRoutes.post("/orders",  verifyToken, async (request, response) => {
  try {
    const {idUser, totalAmount, status} = request.body;
    const newOrder = new Orders({idUser, totalAmount, status})
    await newOrder.save();
    
    response.status(201).json({
      message: "Pedido criado",
      type: "sucesso",
      id: newOrder.id,
    });
  } catch (error) {
    response.status(500).json({
      message: "Failed to insert data!",
      type: "error",
    });
  }
});
module.exports = ordersRoutes;