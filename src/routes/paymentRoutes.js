const express = require("express");
const Stripe = require("stripe");
const verifyToken = require("../utils/verifyToken");
const paymentRoutes = express.Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

paymentRoutes.post("/payment",  verifyToken, async (request, response) => {
    const produtos = request.body;
  
    const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"], 
        line_items: produtos.map(produto => ({
                price_data: {
                currency: "brl",
                product_data: {
                    name: produto.title,
                },
                unit_amount: produto.price * 100,
            },
            quantity: produto.quantidade ?? 1
        })),
        mode: "payment", 
            success_url: "http://localhost:5173/success",
            cancel_url: "http://localhost:5173/cancel",
    })
    response.json({url: session.url});
})

module.exports = paymentRoutes;