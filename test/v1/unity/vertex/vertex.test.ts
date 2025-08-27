import { expect } from 'chai'
import Vertex from '../../../../src/v1/vertex/vertex'

describe('Vertex:class', () => {

    it('Expects to create a vertex with a valid name', async (done) => {
        let vertex = new Vertex('AAA')
        expect(vertex.name).to.equal('AAA')
        done();
    })

    it('Expects to define a valid name.', async (done) => {
        let vertex = new Vertex('AAA')
        vertex.name = 'BBB'
        expect(vertex.name).to.equal('BBB')
        done();
    })

})