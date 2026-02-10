import { Colors } from "../util/Colors";


export abstract class Jogo {

private _id: number;
private _nome: string;
private _preco: number;
private _tipo: number;


	constructor(id: number, nome: string, preco: number, tipo: number) {
		this._id = id;
		this._nome = nome;
		this._preco = preco;
		this._tipo = tipo;
	}


  
	public get id(): number {
		return this._id;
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

  
	public set id(value: number) {
		this._id = value;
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
    console.log(`ID: ${this._id}`);
    console.log(`Nome: ${this._nome}`);
    console.log(`Preço: R$ ${this._preco.toFixed(2)}`);
    console.log(`Tipo: ${tipo}`); 
    console.log("*****************************************************\n");

}


}