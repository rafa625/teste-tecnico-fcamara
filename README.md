# Teste Técnico - Dijkstra API

Este projeto é uma API desenvolvida em Node.js com TypeScript para cálculo de rotas mínimas entre aeroportos/cidades utilizando o algoritmo de Dijkstra. O objetivo é atender a um teste técnico, possivelmente para a FCamara.

## Funcionalidades

- Cálculo do caminho mais curto entre dois pontos em um grafo direcionado ou não direcionado.
- Leitura de rotas a partir de um arquivo CSV.
- Estrutura modular e orientada a objetos.
- Testes unitários cobrindo as principais funcionalidades do grafo, arestas e vértices.

## Estrutura do Projeto

```
src/
  app.ts              # Inicialização do Fastify
  config.ts           # Configurações da aplicação
  server.ts           # Inicialização do servidor
  v1/
    graph/
      edge.ts
      edgeCollection.ts
      graph.ts
      knot.ts
      graph.controller.ts
data/
  routes.csv          # Rotas de exemplo para o grafo
test/
  v1/
    unity/            # Testes unitários
    behaviour/        # Testes de comportamento
```

## Como Executar

1. **Instale as dependências**

```bash
npm install
```

2. **Configure as variáveis de ambiente**

Crie um arquivo `.env` na raiz do projeto, se necessário, seguindo o exemplo das variáveis usadas em `src/config.ts`.

3. **Compile o projeto**

```bash
npm run build
```

4. **Execute o servidor**

```bash
npm run serve
```

5. **Executar os testes**

```bash
npm test
```

## Exemplo de Uso

O arquivo [`src/v1/graph/graph.controller.ts`](src/v1/graph/graph.controller.ts) mostra um exemplo de uso do grafo e do algoritmo de Dijkstra:

```typescript
import Graph from "./graph"

let edges = [
    ['v0', 'v1', 10],
    ['v0', 'v2', 5],
    // ...
]

let graph = new Graph(edges)
graph.dijkstra('v0','v5') 
let result = graph.route
console.log(result) // Exemplo de saída: [ 'v0', 'v2', 'v4', 'v5' ]
```

## Testes

Os testes unitários estão localizados em [`test/v1/unity`](test/v1/unity) e cobrem as classes principais do projeto, como Graph, Edge e Knot.

Execute todos os testes com:

```bash
npm test
```

## Observações

- O projeto utiliza Fastify para a API, mas a lógica principal está desacoplada e pode ser usada em outros contextos.
- O arquivo [`data/routes.csv`](data/routes.csv) pode ser usado para alimentar o grafo com rotas reais.

---

Desenvolvido como parte de um teste técnico.  
Autor: Rafael Oliveira  