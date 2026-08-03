const sequelize = require("./sequelize");
const { DataTypes } = require("sequelize");

const Orders = sequelize.define("orders", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    totalAmount: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false, 
    }, 
    idUser: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
 }, {
        timestamps: false,
});

module.exports = Orders;