import * as fs from "fs";
import * as path from "path";
import { Livro } from "../models/Livro";
export class LivroDAO {
  private livros: Livro[] = [];
  private caminhoArquivo: string;
  constructor() {
    const pastaData = path.join(process.cwd(), "data");
    if (!fs.existsSync(pastaData)) {
      fs.mkdirSync(pastaData, { recursive: true });
    }
    this.caminhoArquivo = path.join(pastaData, "livros.json");
    this.carregarDados();
  }
  public salvar(livro: Livro): void {
    this.livros.push(livro);
    this.salvarNoArquivo();
  }
  public buscarTodos(): Livro[] {
    return [...this.livros];
  }
  public buscarPorIsbn(isbn: string): Livro | undefined {
    return this.livros.find((livro) => livro.isbn === isbn);
  }
  public buscarDisponiveis(): Livro[] {
    return this.livros.filter((livro) => livro.disponivel);
  }
  public atualizar(isbn: string, livroAtualizado: Livro): boolean {
    const indice = this.livros.findIndex((livro) => livro.isbn === isbn);
    if (indice !== -1) {
      this.livros[indice] = livroAtualizado;
      this.salvarNoArquivo();
      return true;
    }
    return false;
  }
  public deletar(isbn: string): boolean {
    const indice = this.livros.findIndex((livro) => livro.isbn === isbn);
    if (indice !== -1) {
      this.livros.splice(indice, 1);
      this.salvarNoArquivo();
      return true;
    }
    return false;
  }
  private carregarDados(): void {
    try {
      if (fs.existsSync(this.caminhoArquivo)) {
        const conteudo = fs.readFileSync(this.caminhoArquivo, "utf-8");
        const dados = JSON.parse(conteudo);
        this.livros = dados.map((item: any) => Livro.fromJSON(item));
      } else {
        this.livros = [];
        this.salvarNoArquivo();
      }
    } catch (erro) {
      console.error("Erro ao carregar livros:", erro);
      this.livros = [];
    }
  }
  private salvarNoArquivo(): void {
    try {
      const dados = this.livros.map((livro) => livro.toJSON());
      fs.writeFileSync(
        this.caminhoArquivo,
        JSON.stringify(dados, null, 2),
        "utf-8"
      );
    } catch (erro) {
      console.error("Erro ao salvar livros:", erro);
      throw erro;
    }
  }
}
