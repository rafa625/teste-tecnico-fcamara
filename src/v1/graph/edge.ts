import EdgeCollection from "./edgeCollection"

class Edge {

    private _from: string
    private _to: string
    private _weight: number
    private _directional: boolean = false

    constructor (edge: Array<any>){
        this._from = edge[0]
        this._to = edge[1]
        this.weight = edge[2]
    }

    public get from(): string {
        return this._from
    }

    public set from(value: string) {
        this._from = value
    }

    public get to(): string {
        return this._to
    }

    public set to(value: string) {
        this._to = value
    }

    public get weight(): number {
        return this._weight
    }

    public set weight(value: number) {
        this._weight = value
    }

    public get inverse(): Edge {
        return new Edge([this._to, this._from, this.weight])
    }

    public get directional(): boolean {
        return this._directional
    }

    public set directional(value: boolean) {
        this._directional = value
    }

}

export default Edge