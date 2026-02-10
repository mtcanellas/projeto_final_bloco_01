import { Jogo } from "./Jogo";
import { Colors } from "../util/Colors";

export  class JogoFisico extends Jogo {

    private _estoque: number;


	constructor(id: number, nome: string, preco: number, tipo: number,estoque: number) {
		super(id, nome, preco,tipo)
        this._estoque = estoque;
	}

   
	public get estoque(): number {
		return this._estoque;
	}

    
	public set estoque(value: number) {
		this._estoque = value;
	}


public visualizar(): void {
    super.visualizar()
    console.log (`Estoque do Produto ${this.estoque}`)
}

}