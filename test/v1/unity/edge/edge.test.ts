import { expect, should } from 'chai'
import Edge from '../../../../src/v1/edge/edge'
import Vertex from '../../../../src/v1/vertex/vertex'

describe('Edge:class', () => {

    let getEdge = () => {
        let vertex1 = new Vertex('GRU')
        let vertex2 = new Vertex('BRC')
        return new Edge(vertex1, vertex2, 20)
    }

    it('Expects to create a valid Edge.', async (done) => {
        let edge = getEdge()

        expect(edge).to.be.instanceOf(Edge)
        expect(edge).to.have.own.property('_vertex')
        expect(edge).to.have.own.property('_adjacenty')
        expect(edge).to.have.own.property('_weight')
        expect(edge.vertex.name).to.be.equal('GRU')
        expect(edge.adjacenty.name).to.be.equal('BRC')
        done()
    })

    it('Expect to get the vertex.', async (done) => {
        let edge = getEdge()
        expect(edge.vertex).to.be.instanceOf(Vertex)
        expect(edge.vertex.name).to.equal('GRU')
        done()
    })

    it('Expect to define the vertex.', async (done) => {
        let edge = getEdge()
        edge.vertex = new Vertex('SCL')
        expect(edge.vertex.name).to.equal('SCL')
        done()
    })

    it('Expects to obtain the adjacent vertex.', async (done) => {
        let edge = getEdge()
        expect(edge.adjacenty).to.be.instanceOf(Vertex)
        expect(edge.adjacenty.name).to.equal('BRC')
        done()
    })
    
    it('Expects to define the adjacent vertex.', async (done) => {
        let edge = getEdge()
        edge.adjacenty = new Vertex('ORL')
        expect(edge.adjacenty).to.be.instanceOf(Vertex)
        expect(edge.adjacenty.name).to.equal('ORL')
        done()
    })

    it('Expect to obtain the weight of the Edge path.', async (done) => {
        let edge = getEdge()
        expect(edge.weight).to.equal(20)
        done()
    })

    it('Expects to define the weight of the Edge path.', async (done) => {
        let edge = getEdge()
        edge.weight = 7
        expect(edge.weight).to.equal(7)
        done()
    })

})