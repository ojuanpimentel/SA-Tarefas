const express = require('express')
const app = express()

app.use(express.json())

const tarefas = [
    {
        id: 1,
        titulo: "Introdução da Startup",
        descricao: "Apresentar a empresa para os novos recrutas e funcionários",
        status: "CONCLUÍDA",
    },
]

app.get('/tarefas', function (req, res) {
    return res.json(tarefas)
})

app.get("/tarefas/:id", function (req, res) {
    const id = parseInt(req.params.id) // O query aprameter volta como texto

    const tarefa = tarefas.find(a => a.id == id)

    //Se a variável for nula é igual a falso, caso tenha algo, caso exista, é verdadeira
    if (tarefa) {
        return res.json(tarefa)
    } else {
        res.status(404).json("Tarefa não encontrada!")
    }
})

app.post("/tarefas", function (req, res) {
    const tituloCliente = req.body.titulo
    const descricaoCliente = req.body.descricao
    const statusCliente = req.body.status

    if (!tituloCliente) {
        return res.status(400).json({ erro: "A tarefa deve ter um título!" })
    }

    const novaTarefa = {
        id: tarefas.length + 1,
        titulo: tituloCliente,
        descricao: descricaoCliente,
        status: statusCliente,
    }

    // Adicionar novo professor no final da lista
    tarefas.push(novaTarefa)
    res.status(201).send()

})

app.put("/tarefas/:id", function (req, res) {
    const id = parseInt(req.params.id)

    // Desestruturação do objeto
    const { titulo, descricao, status } = req.body

    // A EXCLAMAÇÃO (!) MOSTRA QUE É NULO
    if (!titulo || !descricao || !status) {
        return res.status(400).json("Título, descrição e status são obrigatórios!")
    }

    //Descobrir em qual posição do array/lista a está pelo id

    const indexDaTarefa = tarefas.findIndex(a => a.id == id)

    if (indexDaTarefa === -1) {
        return res.status(404).json("Tarefa não Encontrada")
    }

    // Substituir os dados da tarefa pelos novos da requisição

    tarefas[indexDaTarefa].titulo = titulo
    tarefas[indexDaTarefa].descricao = descricao
    tarefas[indexDaTarefa].status = status

    return res.json(tarefas[indexDaTarefa])

})

app.put("/tarefas/:id", function (req, res) {

    const id = parseInt(req.params.id)

    const tarefa = tarefas.find(function (t) {
        return t.id === id
    })

    if (!tarefa) {
        return res.status(404).json("Tarefa não encontrada!")
    }

    if (tarefa.status === "CONCLUÍDA") {
        return res.status(400).json("A tarefa já foi concluída e não pode ser alterada!")
    }

    const { titulo, descricao, status } = req.body

    if (!titulo || !descricao || !status) {
        return res.status(400).json("Título, descrição e status são obrigatórios!")
    }

    tarefa.titulo = titulo
    tarefa.descricao = descricao
    tarefa.status = status

    return res.json(tarefa)
})


app.delete("/tarefas/:id", function (req, res) {
    const id = parseInt(req.params.id)
    const index = tarefas.findIndex(a => a.id === id)

    if (index === -1) {
        return res.status(404).json("Tarefa não encontrado")
    }

    // Remove elementos a partir de um index
    // Nesse caso ele remove um elemento a partir do index que foi informado
    // Exemplo: Frutas = ["Maçã", "Banana", "Uva", "Abacaxi"]
    // frutas.splice(1, 2) essa função vai retornar o que foi removido no caso Banana e Uva
    // No caso da banana e da uva foram removidos 2 elementos após o index 1
    // E a lista de frutas ficará apenas ["Maçã", "Banana"]
    const tarefaRemovida = tarefas.splice(index, 1)
    return res.status(204).json("Tarefa deletada com sucesso!")
})

app.listen(3001, () => {
    console.log("O servidor está rodando na porta 3001!")
})