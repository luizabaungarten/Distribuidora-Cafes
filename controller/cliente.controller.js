const Cliente = require('../models/Cliente')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log(valores)

    if ( !valores.nome || !valores.email || !valores.cpf || !valores.telefone ) {
        return res.status(400).json({ message: 'Todos os campos são obrigatórios.' })
    }
    try {
        await Cliente.create(valores)
        res.status(201).json({ message: 'Cliente cadastrado com sucesso'})
    } catch (err) {
        console.error('Não foi possível cadastrar o cliente', err)
        res.status(500).json({ message: 'Não foi possível cadastrar o cliente.'})
    }
}

const consultar = async (req, res) => {
    const id = req.params.id

    try { 
        const dados = await Cliente.findByPk(id)

        if ( !dados ) {
            return res.status(404).json({ message: 'Cliente não encontrado'})
        }
        res.status(200).json(dados)
    } catch (err) {
        console.error('Não foi possível encontrar o cliente.')
        res.status(500).json({ message: 'Não foi possível encontrar o cliente.'})
    }
}

module.exports = { cadastrar, consultar }