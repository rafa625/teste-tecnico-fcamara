class Knot {

    private _name: string
    private _predecessor: Knot = null
    private _status: boolean = false
    private _weight: number = Number.MAX_VALUE / 2
    private _adjacencyList: Object = {}

    constructor(name: string){
        this._name = name
    }

    public get name(): string { 
        return this._name 
    }

    public set name(value: string) {
        this._name = value
    }

    public get predecessor(): Knot {
        return this._predecessor
    }

    public set predecessor(value: Knot) {
        this._predecessor = value
    }

    public get status(): boolean {
        return this._status
    }

    public set status(value: boolean) {
        this._status = value
    }

    public get weight(): number {
        return this._weight 
    }

    public set weight(value: number) {
        this._weight = value
    }

    public get adjacencyList(): Object {
        return this._adjacencyList
    }

    public setAdjacenty(value: Knot) {
        this._adjacencyList[value.name] = value
    }
}

export default Knot