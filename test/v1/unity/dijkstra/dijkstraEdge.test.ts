import { expect } from 'chai'
import DijkstraEdge from '../../../../src/v1/dijkstra/dijkstraEdge'
import Vertex from '../../../../src/v1/vertex/vertex'


describe('DijkstraEdge:class', () => {

    let getDEdge = () => {
        let vertex1 = new Vertex('GRU')
        let vertex2 = new Vertex('BRC')
        let dEdge = new DijkstraEdge(vertex1, vertex2, 20)
        dEdge.precedent = new Vertex('SCL')
        dEdge.routeWeight = 47
        return dEdge
    }

    it('Expects to create a valid dijkstraEdge.', async (done) => {
        let dEdge = getDEdge()
        expect(dEdge).to.be.instanceOf(DijkstraEdge)
        expect(dEdge).to.have.own.property('_vertex')
        expect(dEdge).to.have.own.property('_adjacenty')
        expect(dEdge).to.have.own.property('_weight')
        expect(dEdge).to.have.own.property('_precedent')
        expect(dEdge).to.have.own.property('_routeWeight')
        expect(dEdge.vertex.name).to.be.equal('GRU')
        expect(dEdge.adjacenty.name).to.be.equal('BRC')
        done()
    })

    it('Expect to get the precedent.', async (done) => {
        let dEdge = getDEdge()
        expect(dEdge.precedent).to.be.instanceOf(Vertex)
        expect(dEdge.precedent.name).to.equal('SCL')
        done()
    })

    it('Expect to redefine the precedent.', async (done) => {
        let vertex = new Vertex('ORL')
        let dEdge = getDEdge()
        dEdge.precedent = vertex
        expect(dEdge.precedent.name).to.equal('ORL')
        done()
    })

    it('Expects to obtain the routeWeight.', async (done) => {
        let dEdge = getDEdge()
        expect(dEdge.routeWeight).to.equal(47)
        done()
    })

    it('Expects to redefine the routWeight.', async (done) => {
        let dEdge = getDEdge()
        dEdge.routeWeight = 23
        expect(dEdge.routeWeight).to.equal(23)
        done()
    })

})