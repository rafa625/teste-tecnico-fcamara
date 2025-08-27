import { expect } from 'chai'
import Graph from '../../../../src/v1/graph/graph'
import Vertex from '../../../../src/v1/vertex/vertex'
import Edge from '../../../../src/v1/edge/edge'
import Dijkstra from '../../../../src/v1/dijkstra/dijkstra'

describe('Dijkstra:class, ', () => {
    it('should return 200 OK', async (done) => {
        let graph = new Graph
        let vertex1 = new Vertex('GRU')
        let vertex2 = new Vertex('BRC')
        let vertex3 = new Vertex('SCL')

        let edge1 = new Edge(vertex1, vertex2, 1)
        let edge2 = new Edge(vertex1, vertex3, 2)

        graph.adjacency = edge1
        graph.adjacency = edge2

        let dijkstra = new Dijkstra(graph, edge1, edge2)
        let result = dijkstra.dijkstra()
        console.log(result)
        done()
    })
})