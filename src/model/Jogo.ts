import { Colors } from "../util/Colors";


export abstract class Jogo {

private _ID: number;
private _nome: string;
private _preco: number;
private _tipo: number;


	constructor(ID: number, nome: string, preco: number, tipo: number) {
		this._ID = ID;
		this._nome = nome;
		this._preco = preco;
		this._tipo = tipo;
	}


  
	public get ID(): number {
		return this._ID;
	}


	public get nome(): string {
		return this._nome;
	}

  
	public get preco(): number {
		return this._preco;
	}

  
	public get tipo(): number {
		return this._tipo;
	}

  
	public set ID(value: number) {
		this._ID = value;
	}

   
	public set nome(value: string) {
		this._nome = value;
	}

   
	public set preco(value: number) {
		this._preco = value;
	}

   
	public set tipo(value: number) {
		this._tipo = value;
	}

public visualizar(): void{
    let tipo: string = "";
   

        switch(this._tipo){
            case 1:
                tipo = "Digital";
            break;
            case 2:
                tipo = "Fisico";
            break;
            default:
                tipo = "Tipo Inválido";
        }
    console.log("\n*****************************************************");
    console.log("                DADOS DO JOGO                          ");
    console.log("*******************************************************");
    console.log(`ID: ${this._ID}`);
    console.log(`Nome: ${this._nome}`);
    console.log(`Preço: R$ ${this._preco.toFixed(2)}`);
    console.log(`Tipo: ${tipo}`); 
    console.log("*****************************************************\n");

}


}