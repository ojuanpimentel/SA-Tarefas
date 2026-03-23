# SA Tarefas - Node.Js + Express
API REST simples para gerenciar tarefas

## Pré-requisitos
- Node.js instalado

## Como rodar

### Instalar dependências
```bash
npm i
```

### Iniciar o servidor
```bash
npm index.js
```

### Acessar
Abra o navegador em `http://localhost:3001`

## Endpoints

### Alunos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/tarefas` | Lista todos as tarefas |
| GET | `/tarefas/:id` | Buscar uma tarefa específica |
| POST | `/tarefas` | Cria uma nova tarefa |
| PUT | `/tarefas` | Atualiza uma tarefa |
| DELETE | `/tarefas` | Deleta uma tarefa |

## Tecnologias
- Node.js
- Express
- Os dados são armazenados em memória (reinicar o servidor apaga tudo)
