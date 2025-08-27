import EdgeCollection from './edgeCollection'
import Edge from './edge'
import Knot from './knot'

class Graph {

    private _edgeCollection: EdgeCollection = new EdgeCollection
    private _nodeMatrix: Object
    private _route: Array<string> = []
    private from: Knot
    private to: Knot

    constructor(edges: Array<any>){
        for(let i = 0; i < edges.length; i++){
            let it = new Edge(edges[i])
            this._edgeCollection.add = it
        }
    }

    public get edgeCollection(): Array<Edge> {
        return this._edgeCollection.list
    }

    public get nodeMatrix(): Object {
        return this._nodeMatrix
    }

    private initialize() {
        this._nodeMatrix = this._edgeCollection.matrix
    }

    public dijkstra(from: string, to: string){
        this.initialize()
        let existsFrom = this._nodeMatrix[from] == undefined ? false : true

        if(existsFrom){
            this._nodeMatrix[from].weight = 0
            this.from = this._nodeMatrix[from]
            this.to = this._nodeMatrix[to]
        }
        
        while(this.getMinWieghtOpen()){
            let u = this.getMinWieghtOpen()
            u.status = true
            this.relax(u)
        }
    }

    private getMinWieghtOpen(){
        let menor = Number.MAX_VALUE
        let key = null
        for (let i in this._nodeMatrix) {
            let it = this._nodeMatrix[i]
            if (it.weight < menor && !it.status) {
                menor = it.weight
                key = it.name
            }
        }

        return this._nodeMatrix[key] = this._nodeMatrix[key] == null ? false : this._nodeMatrix[key]
    }

    private relax(closed: Knot){

        for (let i in closed.adjacencyList) {
            let it = closed.adjacencyList[i]
            let edgeName = closed.name + it.name
            let lessCandidate = closed.weight + this.edgeCollection[edgeName].weight

            if (!it.status && lessCandidate < it.weight) {
                it.predecessor = closed
                it.weight = lessCandidate
            }
        }
    }

    private makeRoute(from: Knot, to: Knot){
        this._route.unshift(to.name)
        if(from.name !== to.name){
            this.makeRoute(from, to.predecessor)
        }
    }

    public get route(){
        this.makeRoute(this.from, this.to)
        return this._route
    }

}

export default Graph