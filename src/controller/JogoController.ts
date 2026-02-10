import { Jogo } from "../model/Jogo";
import { JogoRepository } from "../repository/JogoRepository";
import { Colors } from "../util/Colors";
import { formatarMoeda } from "../util/Currency";

export class JogoController implements JogoRepository{
   
 //simulando um banco de dados com Collection
    private listaJogos: Array<Jogo>  = new Array <Jogo>();
    
    public id : number = 0;

    procurarPorId(id: number): void {
       let buscaJogo = this.buscarNoArray(id);
       if (buscaJogo != null){
        buscaJogo.visualizar();
       }else{
        console.log(`O jogo ID: ${id} , não foi encontrado!`);

       }
    }
    listarTodos(): void {
        for(let jogo of this.listaJogos){
            jogo.visualizar();
        }
    }

    cadastrar(jogo: Jogo): void {
        this.listaJogos.push(jogo);
        console.log("\n Jogo foi cadastrado com sucesso!" );
    }
    atualizar(jogo: Jogo): void {
        let buscaJogo = this.buscarNoArray(jogo.id);

        if (buscaJogo != null) {
            this.listaJogos[this.listaJogos.indexOf(buscaJogo)] = jogo;
            console.log("\nO Jogo ID: " + jogo.id + " foi atualizado com sucesso!");
        } else {
            console.log("\nO Jogo ID: " + jogo.id + " não foi encontrado!");
        }
    }
    deletar(id: number): void {
        let buscaJogo = this.buscarNoArray(id);
        if (buscaJogo != null ){
            this.listaJogos.splice(this.listaJogos.indexOf(buscaJogo), 1)
            console.log(`\n O jogo  ID: ${id} foi deletado com sucesso!`)

        }else{ 
            console.log(`O jogo ID: ${id} não foi encontrado! `);

            }

      }
    
   
      //Metodos auxiliares
    
public buscarNoArray(id: number): Jogo | null {
    for(let jogo of this.listaJogos){
        if (jogo.id === id){
            return jogo;
        }
    }
    return null;
}

public gerarId(): number{
    return ++this.id;
}

procurarPorNome(nome: string): void {
    
    const buscaPorNome = this.listaJogos.filter(jogo => 
        jogo.nome.toLowerCase().includes(nome.toLowerCase())
    );

    if (buscaPorNome.length > 0) {
        
        console.log(Colors.fg.green, "\n--- Resultados da Busca ---", Colors.reset);
        buscaPorNome.forEach(jogo => jogo.visualizar());
    } else {
        
        console.log(Colors.fg.red, `\nO jogo com o nome "${nome}" não foi encontrado!`, Colors.reset);
    }
}

    

    

}