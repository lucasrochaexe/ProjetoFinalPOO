export class Livro {
  private _titulo: string;
  private _autor: string;
  private _isbn: string; // Código único do livro
  private _anoPublicacao: number;
  private _disponivel: boolean; // true = disponível, false = emprestado
  constructor(
    titulo: string,
    autor: string,
    isbn: string,
    anoPublicacao: number,
    disponivel: boolean = true
  ) {
    this._titulo = titulo;
    this._autor = autor;
    this._isbn = isbn;
    this._anoPublicacao = anoPublicacao;
    this._disponivel = disponivel;
  }
  public get titulo(): string {
    return this._titulo;
  }
  public set titulo(titulo: string) {
    if (!titulo || titulo.trim().length === 0) {
      throw new Error("Título não pode ser vazio");
    }
    this._titulo = titulo;
  }
  public get autor(): string {
    return this._autor;
  }
  public set autor(autor: string) {
    if (!autor || autor.trim().length === 0) {
      throw new Error("Autor não pode ser vazio");
    }
    this._autor = autor;
  }
  public get isbn(): string {
    return this._isbn;
  }
  public set isbn(isbn: string) {
    if (!isbn || isbn.trim().length === 0) {
      throw new Error("ISBN não pode ser vazio");
    }
    this._isbn = isbn;
  }
  public get anoPublicacao(): number {
    return this._anoPublicacao;
  }
  public set anoPublicacao(ano: number) {
    const anoAtual = new Date().getFullYear();
    if (ano < 1000 || ano > anoAtual) {
      throw new Error(
        `Ano de publicação inválido. Deve estar entre 1000 e ${anoAtual}`
      );
    }
    this._anoPublicacao = ano;
  }
  public get disponivel(): boolean {
    return this._disponivel;
  }
  public set disponivel(disponivel: boolean) {
    this._disponivel = disponivel;
  }
  public obterInformacoes(): string {
    return `"${this._titulo}" por ${this._autor} (${
      this._anoPublicacao
    }) - ISBN: ${this._isbn} - ${
      this._disponivel ? "Disponível" : "Emprestado"
    }`;
  }
  public exibirDados(): void {
    console.log("=== DADOS DO LIVRO ===");
    console.log(this.obterInformacoes());
    console.log("======================");
  }
  public toJSON(): any {
    return {
      titulo: this._titulo,
      autor: this._autor,
      isbn: this._isbn,
      anoPublicacao: this._anoPublicacao,
      disponivel: this._disponivel,
    };
  }
  public static fromJSON(json: any): Livro {
    return new Livro(
      json.titulo,
      json.autor,
      json.isbn,
      json.anoPublicacao,
      json.disponivel
    );
  }
}
