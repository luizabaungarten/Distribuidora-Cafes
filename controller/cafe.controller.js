const Cafe = require('../models/Cafe')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log(valores)

    if ( !valores.nome || !valores.email || !valores.cpf || !valores.telefone ) {
        return res.status(400).json({ message: 'Todos os campos são obrigatórios.' })
    }
    try {
        await Cafe.create(valores)
        res.status(201).json({ message: 'Cafe cadastrado com sucesso'})
    } catch (err) {
        console.error('Não foi possível cadastrar o cafe', err)
        res.status(500).json({ message: 'Não foi possível cadastrar o cafe.'})
    }
}

const consultar = async (req, res) => {
    const id = req.params.id

    try { 
        const dados = await Cafe.findByPk(id)

        if ( !dados ) {
            return res.status(404).json({ message: 'Cafe não encontrado'})
        }
        res.status(200).json(dados)
    } catch (err) {
        console.error('Não foi possível encontrar o cafe.')
        res.status(500).json({ message: 'Não foi possível encontrar o cafe.'})
    }
}

module.exports = { cadastrar, consultar }