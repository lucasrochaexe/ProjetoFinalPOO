export class Emprestimo {
  private _id: string;                    // Identificador único do empréstimo
  private _isbnLivro: string;             // ISBN do livro emprestado
  private _matriculaMembro: string;       // Matrícula do membro que pegou
  private _dataEmprestimo: Date;          // Quando foi emprestado
  private _dataDevolucaoPrevista: Date;   // Quando deve ser devolvido
  private _dataDevolucaoReal?: Date;      // Quando foi devolvido (opcional)
  private _ativo: boolean;                // Se o empréstimo está ativo
  constructor(
    id: string,
    isbnLivro: string,
    matriculaMembro: string,
    dataEmprestimo: Date,
    dataDevolucaoPrevista: Date,
    dataDevolucaoReal?: Date,
    ativo: boolean = true
  ) {
    this._id = id;
    this._isbnLivro = isbnLivro;
    this._matriculaMembro = matriculaMembro;
    this._dataEmprestimo = dataEmprestimo;
    this._dataDevolucaoPrevista = dataDevolucaoPrevista;
    this._dataDevolucaoReal = dataDevolucaoReal;
    this._ativo = ativo;
  }
  public get id(): string {
    return this._id;
  }
  public get isbnLivro(): string {
    return this._isbnLivro;
  }
  public get matriculaMembro(): string {
    return this._matriculaMembro;
  }
  public get dataEmprestimo(): Date {
    return this._dataEmprestimo;
  }
  public get dataDevolucaoPrevista(): Date {
    return this._dataDevolucaoPrevista;
  }
  public get dataDevolucaoReal(): Date | undefined {
    return this._dataDevolucaoReal;
  }
  public set dataDevolucaoReal(data: Date | undefined) {
    this._dataDevolucaoReal = data;
  }
  public get ativo(): boolean {
    return this._ativo;
  }
  public set ativo(ativo: boolean) {
    this._ativo = ativo;
  }
  public estaAtrasado(): boolean {
    if (!this._ativo) return false;
    const hoje = new Date();
    return hoje > this._dataDevolucaoPrevista;
  }
  public diasDeAtraso(): number {
    if (!this.estaAtrasado()) return 0;
    const hoje = new Date();
    const diffTime = Math.abs(
      hoje.getTime() - this._dataDevolucaoPrevista.getTime()
    );
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
  public registrarDevolucao(): void {
    this._dataDevolucaoReal = new Date();  // Registra quando foi devolvido
    this._ativo = false;                   // Marca como inativo
  }
  public obterInformacoes(): string {
    const status = this._ativo ? "Ativo" : "Devolvido";
    const atraso = this.estaAtrasado()
      ? ` (ATRASADO ${this.diasDeAtraso()} dias)`
      : "";
    return `Empréstimo #${this._id} | ISBN: ${this._isbnLivro} | Matrícula: ${this._matriculaMembro} | Status: ${status}${atraso}`;
  }
  public exibirDados(): void {
    console.log("=== DADOS DO EMPRÉSTIMO ===");
    console.log(this.obterInformacoes());
    console.log(
      `Data Empréstimo: ${this._dataEmprestimo.toLocaleDateString("pt-BR")}`
    );
    console.log(
      `Devolução Prevista: ${this._dataDevolucaoPrevista.toLocaleDateString(
        "pt-BR"
      )}`
    );
    if (this._dataDevolucaoReal) {
      console.log(
        `Devolução Real: ${this._dataDevolucaoReal.toLocaleDateString("pt-BR")}`
      );
    }
    console.log("===========================");
  }
  public toJSON(): any {
    return {
      id: this._id,
      isbnLivro: this._isbnLivro,
      matriculaMembro: this._matriculaMembro,
      dataEmprestimo: this._dataEmprestimo.toISOString(),
      dataDevolucaoPrevista: this._dataDevolucaoPrevista.toISOString(),
      dataDevolucaoReal: this._dataDevolucaoReal?.toISOString(),
      ativo: this._ativo,
    };
  }
  public static fromJSON(json: any): Emprestimo {
    return new Emprestimo(
      json.id,
      json.isbnLivro,
      json.matriculaMembro,
      new Date(json.dataEmprestimo),
      new Date(json.dataDevolucaoPrevista),
      json.dataDevolucaoReal ? new Date(json.dataDevolucaoReal) : undefined,
      json.ativo
    );
  }
}
