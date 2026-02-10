import { Jogo } from "../model/Jogo";

export interface JogoRepository{


    procurarPorId(id: number): void;
    listarTodos(): void;
    cadastrar(jogo: Jogo): void;
    atualizar(jogo: Jogo): void;
    deletar(id: number): void;
    procurarPorNome(nome: string): void;
}