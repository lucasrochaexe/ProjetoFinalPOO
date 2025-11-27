import { Pessoa } from "./Pessoa";
export class Membro extends Pessoa {
  private _numeroMatricula: string;
  private _ativo: boolean; // Se pode ou não fazer empréstimos
  constructor(
    nome: string,
    telefone: string,
    endereco: string,
    numeroMatricula: string,
    ativo: boolean = true // Valor padrão: true
  ) {
    super(nome, telefone, endereco);
    this._numeroMatricula = numeroMatricula;
    this._ativo = ativo;
  }
  public get numeroMatricula(): string {
    return this._numeroMatricula;
  }
  public set numeroMatricula(numeroMatricula: string) {
    if (!numeroMatricula || numeroMatricula.trim().length === 0) {
      throw new Error("Número de matrícula não pode ser vazio");
    }
    this._numeroMatricula = numeroMatricula;
  }
  public get ativo(): boolean {
    return this._ativo;
  }
  public set ativo(ativo: boolean) {
    this._ativo = ativo;
  }
  public obterInformacoes(): string {
    return `Membro: ${this.nome} | Matrícula: ${
      this._numeroMatricula
    } | Telefone: ${this.telefone} | Ativo: ${this._ativo ? "Sim" : "Não"}`;
  }
  public exibirDados(): void {
    console.log("=== DADOS DO MEMBRO ===");
    super.exibirDados(); // Chama o método da classe pai
    console.log(`Endereço: ${this.endereco}`);
    console.log("======================");
  }
  public toJSON(): any {
    return {
      nome: this.nome,
      telefone: this.telefone,
      endereco: this.endereco,
      numeroMatricula: this._numeroMatricula,
      ativo: this._ativo,
    };
  }
  public static fromJSON(json: any): Membro {
    return new Membro(
      json.nome,
      json.telefone,
      json.endereco,
      json.numeroMatricula,
      json.ativo
    );
  }
}
