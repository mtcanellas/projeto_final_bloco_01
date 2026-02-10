import { Input } from "./src/util/Input";
import { Colors } from "./src/util/Colors";
import { JogoController } from "./src/controller/JogoController";
import { JogoFisico } from "./src/model/JogoFisico";
import { JogoDigital } from "./src/model/JogoDigital";
import { formatarMoeda } from "./src/util/Currency";

let jogos: JogoController = new JogoController();

 
export function main() {


    let opcao: number;

    criarJogosTeste();

    while(true){
        console.log(Colors.bg.black, Colors.fg.green, 
                        "*****************************************************");
            console.log("                                                     ");
            console.log("                GAMES SHOP                           ");
            console.log("                                                     ");
            console.log("*****************************************************");
            console.log("                                                     ");
            console.log("            1 - Listar todos os Jogos                ");
            console.log("            2 - Listar Jogos por ID                  ");
            console.log("            3 - Cadastrar Jogo                       ");
            console.log("            4 - Atualizar Jogos                      ");
            console.log("            5 - Deletar Jogo                         ");
            console.log("            6 - Buscar por Nome                      ");
            console.log("            0 - Sair                                 ");
            console.log("                                                     ");
            console.log("*****************************************************");
            console.log("                                                     ", 
            Colors.reset);


        console.log("Entre com a opção desejada:");
        opcao = Input.questionInt("");

        if (opcao === 0) {
            console.log(Colors.fg.greenstrong, "\nGAMES SHOP!");
            sobre();
            console.log(Colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(Colors.fg.blackstrong, "\n\nListar todos os Jogos\n\n", Colors.reset);

                jogos.listarTodos();


                keyPress()
                break;
            case 2:
                console.log(Colors.fg.blackstrong, "\n\nListar jogo pelo ID\n\n", Colors.reset);
                
                consultarPorId();

                keyPress()
                break;
            case 3:
                console.log(Colors.fg.blackstrong, "\n\nCadastrar Jogo\n\n", Colors.reset);

                cadastrarJogo();

                keyPress()
                break;
            case 4:
                console.log(Colors.fg.blackstrong, "\n\nAtualizar Jogo\n\n", Colors.reset);

               atualizarJogo();

                keyPress()
                break;
            case 5:
                console.log(Colors.fg.blackstrong, "\n\nApagar Jogo\n\n", Colors.reset);
                
                deletarJogo();

                keyPress()
                break;

            case 6: 
            console.log(Colors.fg.blackstrong, "\n\nBuscar por Nome\n\n", Colors.reset);
            
            consultarPorNome();
            keyPress()
            break;
        }
    }



    //Funções das opções do menu

// Opção 2 Buscar jogo por ID

    function consultarPorId(): void {

    
    console.log("Digite o ID do jogo: ");
    
   
    const id = Input.questionInt("");

    jogos.procurarPorId(id);
    }
    
    //Opção 3 - Cadastrar novo Jogo

    function cadastrarJogo(){
        
    console.log("Digite o nome do jogo: ");
    const nome = Input.question("");

    
    console.log("Selecione o tipo do jogo: ");
    const tipo = Input.keyInSelect(["Jogo Digital", "Jogo Físico"], "", { cancel: false }) + 1;

    console.log("Digite o preço do jogo: ");
    const preco = Input.questionFloat("");

    switch(tipo) {
        case 1: 
            console.log("Digite o código de ativação (Key): ");
            const codigo = Input.question("");
            
            
            jogos.cadastrar(new JogoDigital(
                jogos.gerarId(), nome, preco, tipo, codigo));
        break;

        case 2: 
            console.log("Digite a quantidade em estoque: ");
            const estoque = Input.questionInt("");
            
            jogos.cadastrar(new JogoFisico(
                jogos.gerarId(), nome, preco, tipo, estoque));
        break;
    }
    }



    // Atualizar jogo
    function atualizarJogo(): void {

    
    console.log("Digite o ID do jogo: ");
    const id = Input.questionInt("");

    
    const jogo = jogos.buscarNoArray(id);

    
    if (jogo !== null) {

        
     
        let nome: string = jogo.nome;
        let preco: number = jogo.preco;
        const tipo: number = jogo.tipo;

       
        console.log(`\nNome atual: ${nome}`);
        console.log("Digite o novo nome do jogo: ");
        console.log("(Pressione ENTER para manter o valor atual)");
        nome = Input.question("", { defaultInput: nome });

       
        console.log(`\nPreço atual: ${formatarMoeda(preco)}`);
        console.log("Digite o novo preço do jogo: ");
        console.log("(Pressione ENTER para manter o valor atual)");
        preco = Input.questionFloat("", { defaultInput: preco });

        
        switch (tipo) {
            case 1: // Jogo Digital
                
               
                let codigo: string = (jogo as JogoDigital).codigo;

                console.log(`\nCódigo atual: ${codigo}`);
                console.log("Digite o novo código de ativação: ");
                console.log("(Pressione ENTER para manter o valor atual)");
                codigo = Input.question("", { defaultInput: codigo });

              
                jogos.atualizar(new JogoDigital(id, nome, preco, tipo, codigo));
                break;

            case 2: // Jogo Físico

               
                let estoque: number = (jogo as JogoFisico).estoque;

                console.log(`\nEstoque atual: ${estoque}`);
                console.log("Digite a nova quantidade em estoque: ");
                console.log("(Pressione ENTER para manter o valor atual)");
                estoque = Input.questionInt("", { defaultInput: estoque });

                jogos.atualizar(new JogoFisico(id, nome, preco, tipo, estoque));
                break;
        }

    } else {
        // Mensagem de erro caso o ID não seja encontrado
        console.log(Colors.fg.red, `\nO jogo com ID ${id} não foi encontrado!`, Colors.reset);
    }
}
    


 //Opção 5 Deletar Jogo

 function deletarJogo(): void {

    
    console.log("Digite o ID do jogo: ");
    const id = Input.questionInt("");
    
    
    const jogo = jogos.buscarNoArray(id);

   
    if (jogo !== null) {
        
        
        console.log(Colors.fg.whitestrong, 
            `\nTem certeza que deseja deletar o jogo ID ${id} [y/n]?`, Colors.reset);
        
        
        const confirma = Input.keyInYNStrict("");

        
        if (confirma)
            jogos.deletar(id);
        else
            console.log(Colors.fg.red, "\nOperação cancelada!", Colors.reset);

    } else {
        // Mensagem de erro caso o ID não seja encontrado
        console.log(Colors.fg.red, `\nO jogo ID ${id} não foi encontrado!`, Colors.reset);
    }

}
   

function consultarPorNome(): void {
    
    console.log("\nDigite o nome do jogo: ");
    
    
    const nome = Input.question("");

    
    jogos.procurarPorNome(nome);
}




function criarJogosTeste(): void {
    
    // Instâncias da Classe JogoDigital
   
    jogos.cadastrar(new JogoDigital(jogos.gerarId(), "Elden Ring", 249.90, 1, "STEAM-12345-ABCDE"));
    jogos.cadastrar(new JogoDigital(jogos.gerarId(), "Cyberpunk ", 199.00, 1, "GOG-98765-XYZWV"));

    // Instâncias da Classe JogoFisico
  
    jogos.cadastrar(new JogoFisico(jogos.gerarId(), "The Last of Us", 150.00, 2, 10));
    jogos.cadastrar(new JogoFisico(jogos.gerarId(), "God of War ", 200.00, 2, 5));

}







        function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("Matheus Tiago Canellas - mtcanellas@gmail.com");
    console.log("github.com/mtcanellas");
    console.log("*****************************************************");
}

function keyPress(): void {
    console.log(Colors.reset,"\nPressione enter para continuar...");
    Input.prompt();
}


}

main();