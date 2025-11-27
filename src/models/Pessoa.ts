export abstract class Pessoa {
  private _nome: string;
  private _telefone: string;
  private _endereco: string;
  constructor(nome: string, telefone: string, endereco: string) {
    this._nome = nome;
    this._telefone = telefone;
    this._endereco = endereco;
  }
  public get nome(): string {
    return this._nome;
  }
  public set nome(nome: string) {
    if (!nome || nome.trim().length === 0) {
      throw new Error("Nome não pode ser vazio");
    }
    this._nome = nome;
  }
  public get telefone(): string {
    return this._telefone;
  }
  public set telefone(telefone: string) {
    this._telefone = telefone;
  }
  public get endereco(): string {
    return this._endereco;
  }
  public set endereco(endereco: string) {
    this._endereco = endereco;
  }
  public abstract obterInformacoes(): string;
  public exibirDados(): void {
    console.log(this.obterInformacoes());
  }
}
