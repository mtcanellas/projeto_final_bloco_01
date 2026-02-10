import { Jogo } from "./Jogo";
import { Colors } from "../util/Colors";

export class JogoDigital extends Jogo {

private _codigo : string;


	constructor(ID: number, nome: string, preco: number, tipo: number, codigo: string) {
		 super(ID,nome,preco,tipo);
        this._codigo = codigo;

    }


   
	public get codigo(): string {
		return this._codigo;
	}

   
	public set codigo(value: string) {
		this._codigo = value;
	}


    // Polimorfando o metodo visualizar
    public visualizar(): void {
        super.visualizar()
        console.log(`Código de resgate do Produto: ${this.codigo}`)
    }


	




	

}