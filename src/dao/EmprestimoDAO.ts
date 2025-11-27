import * as fs from "fs";
import * as path from "path";
import { Emprestimo } from "../models/Emprestimo";
export class EmprestimoDAO {
  private emprestimos: Emprestimo[] = [];
  private caminhoArquivo: string;
  constructor() {
    const pastaData = path.join(process.cwd(), "data");
    if (!fs.existsSync(pastaData)) {
      fs.mkdirSync(pastaData, { recursive: true });
    }
    this.caminhoArquivo = path.join(pastaData, "emprestimos.json");
    this.carregarDados();
  }
  public salvar(emprestimo: Emprestimo): void {
    this.emprestimos.push(emprestimo);
    this.salvarNoArquivo();
  }
  public buscarTodos(): Emprestimo[] {
    return [...this.emprestimos];
  }
  public buscarPorId(id: string): Emprestimo | undefined {
    return this.emprestimos.find((emprestimo) => emprestimo.id === id);
  }
  public buscarAtivos(): Emprestimo[] {
    return this.emprestimos.filter((emprestimo) => emprestimo.ativo);
  }
  public buscarPorMembro(matriculaMembro: string): Emprestimo[] {
    return this.emprestimos.filter(
      (emprestimo) => emprestimo.matriculaMembro === matriculaMembro
    );
  }
  public atualizar(id: string, emprestimoAtualizado: Emprestimo): boolean {
    const indice = this.emprestimos.findIndex(
      (emprestimo) => emprestimo.id === id
    );
    if (indice !== -1) {
      this.emprestimos[indice] = emprestimoAtualizado;
      this.salvarNoArquivo();
      return true;
    }
    return false;
  }
  public deletar(id: string): boolean {
    const indice = this.emprestimos.findIndex(
      (emprestimo) => emprestimo.id === id
    );
    if (indice !== -1) {
      this.emprestimos.splice(indice, 1);
      this.salvarNoArquivo();
      return true;
    }
    return false;
  }
  public gerarNovoId(): string {
    const ids = this.emprestimos
      .map((emp) => parseInt(emp.id))
      .filter((id) => !isNaN(id));
    const maiorId = ids.length > 0 ? Math.max(...ids) : 0;
    return (maiorId + 1).toString();
  }
  private carregarDados(): void {
    try {
      if (fs.existsSync(this.caminhoArquivo)) {
        const conteudo = fs.readFileSync(this.caminhoArquivo, "utf-8");
        const dados = JSON.parse(conteudo);
        this.emprestimos = dados.map((item: any) => Emprestimo.fromJSON(item));
      } else {
        this.emprestimos = [];
        this.salvarNoArquivo();
      }
    } catch (erro) {
      console.error("Erro ao carregar empréstimos:", erro);
      this.emprestimos = [];
    }
  }
  private salvarNoArquivo(): void {
    try {
      const dados = this.emprestimos.map((emprestimo) => emprestimo.toJSON());
      fs.writeFileSync(
        this.caminhoArquivo,
        JSON.stringify(dados, null, 2),
        "utf-8"
      );
    } catch (erro) {
      console.error("Erro ao salvar empréstimos:", erro);
      throw erro;
    }
  }
}
