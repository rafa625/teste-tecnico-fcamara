/**
 Behaviour features validated with objection, this logical implementation is optionaly.
 For greater rigor in the project this must be considered.

  - 'expect refuse to remove irregular vertex'
  - 'expect refuse to add irregular vertex'
*/

import { expect } from 'chai'
import Graph from '../../../../src/v1/graph/graph'
import Vertex from '../../../../src/v1/vertex/vertex'
import Edge from '../../../../src/v1/edge/edge'
import _ from 'lodash'

describe('Graph:class ', () => {

    let graph = new Graph
    
    let vertex1 = new Vertex('GRU')
    let vertex2 = new Vertex('BRC')
    let vertex3 = new Vertex('SCL')

    
    it('Expects to add a valid vertex.', async (done) => {
        let vertex = graph.addVertex(vertex1)
        expect(vertex).to.be.instanceof(Vertex)
        expect(vertex).to.have.own.property('_name')
        expect(vertex).to.have.own.property('_status')
        expect(graph.getVertexList()[0].name).to.be.equal('GRU')
        done()
    })

    it('Hopes to find a vertex by name.', async (done) => {
        graph.addVertex(vertex2)
        let vertex = graph.findVertexByName('BRC')
        expect(vertex.name).to.be.equal('BRC')
        done()
    })

    it('Hopes not to find a vertex.', async (done) => {
        let vertex = graph.findVertexByName('AAA')
        expect(vertex == null)
        done()
    })

    it('Expects not to insert a redundant vertex.', async (done) => {
        let vertex = graph.addVertex(vertex1)
        expect(vertex).to.be.null
        done()
    })
    
    it('Expects to remove a vertex.', async (done) => {
        let vertex = graph.removeVertex(vertex1)
        expect(vertex[0].name).to.be.equal('GRU')
        done()
    })
    
    it('Expects to return empty when removing a non-existent vertex.', async (done) => {
        let vertex = graph.removeVertex(vertex1)
        expect(vertex).that.is.empty
        done()
    })

    it('Expect to find an edge.', async (done) => {
        let edge = new Edge(vertex1, vertex2, 20)
        graph.adjacency = edge
        let search = graph.findAdjacency(edge)
        expect(search).to.equal(edge)
        done()
    })

    it('Expects to return undefined when looking for a non-existent edge.', async (done) => {
        let edge2 = new Edge(vertex1, vertex3, 5)
        let search = graph.findAdjacency(edge2)
        expect(search).to.be.undefined
        done()
    })

    it('Expects to add and search for an allowed looped adjacency in a directional graph.', async (done) => {
        let loopedGraph = new Graph(true, true)
        let loopedEdge = new Edge(vertex1, vertex1, 1)
        loopedGraph.adjacency = loopedEdge
        let search = loopedGraph.findAdjacency(loopedEdge)
        expect(search).to.equal(loopedEdge)
        done()
    })

    it('Expects to add and search for an allowed looped adjacency in a non-directional graph.', async (done) => {
        let loopedGraph = new Graph(false, true)
        let loopedEdge = new Edge(vertex1, vertex1, 1)
        loopedGraph.adjacency = loopedEdge
        let search = loopedGraph.findAdjacency(loopedEdge)
        expect(search).to.equal(loopedEdge)
        done()
    })

    it('Expects not to add a looped adjacency when it is not defined.', async (done) => {
        let loopedGraph = new Graph(false, false)
        let loopedEdge = new Edge(vertex1, vertex1, 1)
        loopedGraph.adjacency = loopedEdge
        let search = loopedGraph.findAdjacency(loopedEdge)
        expect(search).to.be.undefined
        done()
    })

    it('Expects to add a two-way adjacency in a non-directional graph.', async (done) => {
        let graph = new Graph
        let edge = new Edge(vertex1, vertex2, 1)
        graph.adjacency = edge
        let search = graph.findAdjacency(edge)
        let searchInverse = graph.findAdjacency(edge.inverse)
        expect(_.isEqual(search, edge)).to.be.true
        expect(_.isEqual(searchInverse, edge.inverse)).to.be.true
        done()
    })

    it('Expects to add adjacency in only one direction in a directional graph.', async (done) => {
        let graph = new Graph(true)
        let edge = new Edge(vertex1, vertex2, 1)
        graph.adjacency = edge
        let search = graph.findAdjacency(edge)
        let searchInverse = graph.findAdjacency(edge.inverse)
        expect(_.isEqual(search, edge)).to.be.true
        expect(_.isEqual(searchInverse, edge.inverse)).to.be.false
        done()
    })

    it('Expects not to add a repeated edge in a directional or non-directional graph.', async (done) => {
        let directionalGraph = new Graph(true)
        let nonDirectionalGraph = new Graph
        let edge = new Edge(vertex2, vertex3, 1)
        directionalGraph.adjacency = edge
        directionalGraph.adjacency = edge
        nonDirectionalGraph.adjacency = edge
        nonDirectionalGraph.adjacency = edge
        expect(directionalGraph.adjacencyList.length).to.equal(1)
        expect(nonDirectionalGraph.adjacencyList.length).to.equal(2)
        done()
    })

    it('Expects to remove an adjacency in a directional or non-directional graph.', async (done) => {
        let directionalGraph = new Graph(true)
        let nonDirectionalGraph = new Graph
        let edge = new Edge(vertex2, vertex3, 1)
        directionalGraph.adjacency = edge
        nonDirectionalGraph.adjacency = edge
        directionalGraph.removeAdjacency(edge)
        nonDirectionalGraph.removeAdjacency(edge)
        expect(directionalGraph.adjacencyList.length).to.equal(0)
        expect(nonDirectionalGraph.adjacencyList.length).to.equal(0)
        done()
    })

})