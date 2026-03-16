# API de Gestão de Produtos

## 1. Descrição geral
A API de Gestão de Produtos é uma aplicação RESTful em Node.js + Express para manipular um catálogo de produtos de forma simples. Ela permite operações CRUD (criar, ler, atualizar e deletar) e é ideal para aprendizado, protótipo ou testes locais com Insomnia.

## 2. Objetivos
- Criar uma API de produtos leve e didática.
- Validar entradas no backend para evitar dados inválidos.
- Fornecer respostas JSON padronizadas para clientes.
- Ser fácil de testar localmente com Insomnia/Postman.

## 3. Funcionalidades
- Listar todos os produtos (`GET /produtos`)
- Buscar produto por ID (`GET /produtos/:id`)
- Criar produto com validação (`POST /produtos`)
- Atualizar produto com validação (`PATCH /produtos/:id`)
- Deletar produto (`DELETE /produtos/:id`)

## 4. Tecnologias utilizadas
- Node.js
- Express
- JSON no corpo das requisições

## 5. Instruções de instalação
1. Clone o projeto:
   ```bash
   git clone <seu-repositorio>
   cd boas-praticas-para-ia
   ```
2. Instale dependências:
   ```bash
   npm install
   ```
3. Inicie a API:
   ```bash
   npm start
   ```
4. Acesse a API em:
   ```
   http://localhost:3000
   ```

## 6. Estrutura do produto
Um produto possui:
- `id`: número (gerado automaticamente)
- `nome`: string (mínimo 3 caracteres)
- `preco`: número (> 0)
- `quantidade`: inteiro (>= 0)
- `descricao`: string (opcional)
- `criadoEm`: data ISO
- `atualizadoEm`: data ISO

---

## 7. Endpoints

### 7.1 Listar produtos
- Método: `GET`
- URL: `/produtos`
- Sucesso: `200`
- Exemplo de resposta:
  ```json
  {
    "sucesso": true,
    "data": []
  }
  ```

### 7.2 Buscar produto por ID
- Método: `GET`
- URL: `/produtos/:id`
- Sucesso: `200`
- Erro: `404` se não encontrado
- Exemplo de resposta sucesso:
  ```json
  {
    "sucesso": true,
    "data": {
      "id": 1,
      "nome": "Camiseta",
      "preco": 89.9,
      "quantidade": 10,
      "descricao": "Camiseta 100% algodão",
      "criadoEm": "2026-03-16T...",
      "atualizadoEm": "2026-03-16T..."
    }
  }
  ```

### 7.3 Criar produto
- Método: `POST`
- URL: `/produtos`
- Body JSON:
  ```json
  {
    "nome": "Camiseta",
    "preco": 89.9,
    "quantidade": 10,
    "descricao": "Camiseta 100% algodão"
  }
  ```
- Validações:
  - `nome` string com pelo menos 3 caracteres
  - `preco` número maior que 0
  - `quantidade` inteiro >= 0
  - `descricao` string opcional
- Exemplos de respostas:
  - Sucesso `201`:
    ```json
    {
      "sucesso": true,
      "mensagem": "Produto criado com sucesso.",
      "data": { ... }
    }
    ```
  - Erro `400`:
    ```json
    {
      "sucesso": false,
      "mensagem": "Validação falhou. Corrija os campos e tente novamente.",
      "erros": [
        { "campo": "preco", "mensagem": "Preço deve ser número maior que zero." }
      ]
    }
    ```

### 7.4 Atualizar produto
- Método: `PATCH`
- URL: `/produtos/:id`
- Body JSON igual ao de criação.
- Sucesso: `200`
- Erro: `404` se não existir
- Exemplo de resposta sucesso:
  ```json
  {
    "sucesso": true,
    "mensagem": "Produto atualizado.",
    "data": { ... }
  }
  ```

### 7.5 Deletar produto
- Método: `DELETE`
- URL: `/produtos/:id`
- Sucesso: `200`
- Erro: `404` se não existir
- Exemplo de resposta sucesso:
  ```json
  {
    "sucesso": true,
    "mensagem": "Produto deletado com sucesso.",
    "data": { ... }
  }
  ```

---

## 8. Validações de entrada
- `nome`: obrigatório, string, mínimo 3 caracteres
- `preco`: obrigatório, número > 0
- `quantidade`: obrigatório, inteiro >= 0
- `descricao`: opcional, string se fornecida

---

## 9. Teste rápido com Insomnia
1. Crie requisição `POST http://localhost:3000/produtos` com JSON válido.
2. Verifique `GET http://localhost:3000/produtos`.
3. Atualize com `PATCH http://localhost:3000/produtos/1`.
4. Delete com `DELETE http://localhost:3000/produtos/1`.

---

## 10. Boas práticas adotadas
- API RESTful clara e endpoints previsíveis.
- Validação no servidor para segurança de dados.
- Respostas consistentes com `sucesso` e `mensagem`.
- Uso de JSON e status HTTP apropriados.

---

## Observações sobre persistência
Este projeto usa memória local (`array`) e não guarda dados entre reinícios. Para versão de produção, substitua por banco de dados (MongoDB, PostgreSQL, etc.).

Um produto possui:
- `id`: número (gerado automaticamente)
- `nome`: string (mínimo 3 caracteres)
- `preco`: número (> 0)
- `quantidade`: inteiro (>= 0)
- `descricao`: string (opcional)
- `criadoEm`: data ISO
- `atualizadoEm`: data ISO

---

## Endpoints

### 1) Listar produtos
- Método: `GET`
- URL: `/produtos`
- Retorna todos os produtos cadastrados.
- Exemplo de resposta:
  ```json
  {
    "sucesso": true,
    "data": []
  }
  ```

### 2) Buscar produto por ID
- Método: `GET`
- URL: `/produtos/:id`
- `:id` é o ID do produto
- Respostas:
  - `200` com o produto
  - `404` se não encontrar

### 3) Criar produto
- Método: `POST`
- URL: `/produtos`
- Body JSON obrigatório:
  ```json
  {
    "nome": "Camiseta",
    "preco": 89.9,
    "quantidade": 10,
    "descricao": "Camiseta 100% algodão"
  }
  ```
- Validações:
  - `nome` string com pelo menos 3 caracteres
  - `preco` número maior que 0
  - `quantidade` inteiro >= 0
  - `descricao` string opcional
- Resposta de sucesso: `201` com produto criado
- Em caso de erro: `400` com lista de erros

### 4) Atualizar produto
- Método: `PATCH`
- URL: `/produtos/:id`
- Body JSON igual ao corpo de criação
- Retorna `404` se não encontrar, ou `200` com produto atualizado.

### 5) Deletar produto
- Método: `DELETE`
- URL: `/produtos/:id`
- Retorna `200` com produto deletado ou `404` se não existir.

---

## Fluxo de uso recomendado
1. `POST /produtos` para criar.
2. `GET /produtos` para listar.
3. `GET /produtos/:id` para detalhes.
4. `PATCH /produtos/:id` para atualizar.
5. `DELETE /produtos/:id` para remover.

## Boas práticas adotadas
- Respostas JSON consistentes com campo `sucesso` e `mensagem`.
- Validação de esquema de dados antes de persistir.
- Mensagens de erro de validação úteis para cliente.
- Rota 404 para endpoints não definidos.

---

## Observações
- Este projeto usa armazenamento em memória (não persistente). Se o servidor reiniciar, os produtos são perdidos.
- Para produção, adicione banco de dados (MongoDB, PostgreSQL, etc.) e camadas de autenticação.
