import { LivroDAO } from "../dao/LivroDAO";
import { Livro } from "../models/Livro";
export class LivroService {
  private livroDAO: LivroDAO;
  constructor() {
    this.livroDAO = new LivroDAO();
  }
  public adicionarLivro(
    titulo: string,
    autor: string,
    isbn: string,
    anoPublicacao: number
  ): Livro {
    const livroExistente = this.livroDAO.buscarPorIsbn(isbn);
    if (livroExistente) {
      throw new Error(`Livro com ISBN ${isbn} já cadastrado!`);
    }
    const novoLivro = new Livro(titulo, autor, isbn, anoPublicacao);
    this.livroDAO.salvar(novoLivro);
    return novoLivro;
  }
  public listarTodosLivros(): Livro[] {
    return this.livroDAO.buscarTodos();
  }
  public listarLivrosDisponiveis(): Livro[] {
    return this.livroDAO.buscarDisponiveis();
  }
  public buscarLivroPorIsbn(isbn: string): Livro | undefined {
    return this.livroDAO.buscarPorIsbn(isbn);
  }
  public atualizarLivro(
    isbn: string,
    titulo: string,
    autor: string,
    anoPublicacao: number
  ): boolean {
    const livro = this.livroDAO.buscarPorIsbn(isbn);
    if (!livro) {
      throw new Error(`Livro com ISBN ${isbn} não encontrado!`);
    }
    livro.titulo = titulo;
    livro.autor = autor;
    livro.anoPublicacao = anoPublicacao;
    return this.livroDAO.atualizar(isbn, livro);
  }
  public removerLivro(isbn: string): boolean {
    const livro = this.livroDAO.buscarPorIsbn(isbn);
    if (!livro) {
      throw new Error(`Livro com ISBN ${isbn} não encontrado!`);
    }
    if (!livro.disponivel) {
      throw new Error("Não é possível remover um livro que está emprestado!");
    }
    return this.livroDAO.deletar(isbn);
  }
  public marcarComoEmprestado(isbn: string): void {
    const livro = this.livroDAO.buscarPorIsbn(isbn);
    if (!livro) {
      throw new Error(`Livro com ISBN ${isbn} não encontrado!`);
    }
    livro.disponivel = false;
    this.livroDAO.atualizar(isbn, livro);
  }
  public marcarComoDisponivel(isbn: string): void {
    const livro = this.livroDAO.buscarPorIsbn(isbn);
    if (!livro) {
      throw new Error(`Livro com ISBN ${isbn} não encontrado!`);
    }
    livro.disponivel = true;
    this.livroDAO.atualizar(isbn, livro);
  }
}
