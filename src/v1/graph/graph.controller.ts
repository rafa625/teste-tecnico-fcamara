import Graph from "./graph"
import Edge from "./edge"

let edges = [
    ['v0', 'v1', 10],
    ['v0', 'v2', 5],
    ['v1', 'v2', 3],
    ['v1', 'v3', 1],
    ['v2', 'v3', 8],
    ['v2', 'v4', 2],
    ['v3', 'v4', 4],
    ['v3', 'v5', 5],
    ['v4', 'v5', 6]
]

let graph = new Graph(edges)

graph.dijkstra('v0','v5') 
let result = graph.route

console.log(result)

