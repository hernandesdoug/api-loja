const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const express = require("express");
const cors = require("cors");
const usersRoutes = require("./routes/userRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const ordersRoutes = require("./routes/ordersRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(usersRoutes);
app.use(paymentRoutes);
app.use(ordersRoutes);

app.listen(3333, () => {
    console.log("Servidor executando na porta 3333");
})