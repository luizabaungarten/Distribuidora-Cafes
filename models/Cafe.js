const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Cafe = db.define('cafe', {
    codCafe: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    tipo: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    peso: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    preco: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    }

},{

    timestamps: false,
    tableName: 'cafes'
})

module.exports = Cafe