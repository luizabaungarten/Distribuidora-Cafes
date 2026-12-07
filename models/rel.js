const Cliente = require('./Cliente')
const Cafe = require('./Cafe')

Cliente.hasMany(Cafe, {
    foreignKey: 'idCliente',
    as: 'clienteCafe',
    onDelete: 'CASCADE'
})

Cafe.belongsTo(Cliente, {
    foreignKey: 'idCliente',
    as: 'cafeCliente'
})

module.exports = { Cliente, Cafe }