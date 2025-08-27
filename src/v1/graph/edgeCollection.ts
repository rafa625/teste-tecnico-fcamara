import Edge from './edge'
import Knot from './knot'

class EdgeCollection {

    private _list: Array<Edge> = []
    private _directional: boolean = false

    public set add(edge: Edge){
        let n = edge.from + edge.to 
        this._list[n] = edge
        
        if(!this._directional && !edge.directional){
            let n = edge.to + edge.from 
            this._list[n] = edge
        }
    }

    public get list(): Array<Edge> {
        return this._list
    }

    public get matrix(): Object {
        let matrix = []
        for(let i in this._list){
            let it = this._list[i]

            let from = it.from
            let to = it.to
            
            matrix[from] = matrix[from] == undefined ? new Knot(from) : matrix[from]
            matrix[to] = matrix[to] == undefined ? new Knot(to) : matrix[to]

            matrix[from].setAdjacenty(matrix[to])

            if (!this._directional && !it.directional) {
                matrix[to].setAdjacenty(matrix[from])
            }
        }

        return matrix
    }

    public get directional(): boolean {
        return this._directional
    }

    public set directional(value: boolean) {
        this._directional = value
    }

}

export default EdgeCollection