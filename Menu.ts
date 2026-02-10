import { Input } from "./src/util/Input";
import { Colors } from "./src/util/Colors"; 

 
export function main() {


    let opcao: number;

    while(true){
        console.log(Colors.bg.black, Colors.fg.green, 
                        "*****************************************************");
            console.log("                                                     ");
            console.log("                GAMES SHOP                           ");
            console.log("                                                     ");
            console.log("*****************************************************");
            console.log("                                                     ");
            console.log("            1 - Listar todos os Produtos             ");
            console.log("            2 - Listar produtos por ID               ");
            console.log("            3 - Cadastrar Produto                    ");
            console.log("            4 - Atualizar Produtos                   ");
            console.log("            5 - Deletar Produto                      ");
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
                console.log(Colors.fg.blackstrong, "\n\nListar todos os Produtos\n\n", Colors.reset);

               //listarTodosProdutos();

                keyPress()
                break;
            case 2:
                console.log(Colors.fg.blackstrong, "\n\nListar todos os Produtos por ID\n\n", Colors.reset);
                
               // listarTodosProdutosPorID();

                keyPress()
                break;
            case 3:
                console.log(Colors.fg.blackstrong, "\n\nCadastrar Produto\n\n", Colors.reset);

                //cadastrarProduto();

                keyPress()
                break;
            case 4:
                console.log(Colors.fg.blackstrong, "\n\nAtualizar Produto\n\n", Colors.reset);

               //atualizarProduto();

                keyPress()
                break;
            case 5:
                console.log(Colors.fg.blackstrong, "\n\nApagar Produto\n\n", Colors.reset);
                
                //deletarProduto();

                keyPress()
                break;
        }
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