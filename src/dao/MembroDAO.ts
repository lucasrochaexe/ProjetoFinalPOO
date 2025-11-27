import * as fs from "fs";
import * as path from "path";
import { Membro } from "../models/Membro";
export class MembroDAO {
  private membros: Membro[] = [];
  private caminhoArquivo: string;
  constructor() {
    const pastaData = path.join(process.cwd(), "data");
    if (!fs.existsSync(pastaData)) {
      fs.mkdirSync(pastaData, { recursive: true });
    }
    this.caminhoArquivo = path.join(pastaData, "membros.json");
    this.carregarDados();
  }
  public salvar(membro: Membro): void {
    this.membros.push(membro);
    this.salvarNoArquivo();
  }
  public buscarTodos(): Membro[] {
    return [...this.membros];
  }
  public buscarPorMatricula(numeroMatricula: string): Membro | undefined {
    return this.membros.find(
      (membro) => membro.numeroMatricula === numeroMatricula
    );
  }
  public buscarAtivos(): Membro[] {
    return this.membros.filter((membro) => membro.ativo);
  }
  public atualizar(numeroMatricula: string, membroAtualizado: Membro): boolean {
    const indice = this.membros.findIndex(
      (membro) => membro.numeroMatricula === numeroMatricula
    );
    if (indice !== -1) {
      this.membros[indice] = membroAtualizado;
      this.salvarNoArquivo();
      return true;
    }
    return false;
  }
  public deletar(numeroMatricula: string): boolean {
    const indice = this.membros.findIndex(
      (membro) => membro.numeroMatricula === numeroMatricula
    );
    if (indice !== -1) {
      this.membros.splice(indice, 1);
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
        this.membros = dados.map((item: any) => Membro.fromJSON(item));
      } else {
        this.membros = [];
        this.salvarNoArquivo();
      }
    } catch (erro) {
      console.error("Erro ao carregar membros:", erro);
      this.membros = [];
    }
  }
  private salvarNoArquivo(): void {
    try {
      const dados = this.membros.map((membro) => membro.toJSON());
      fs.writeFileSync(
        this.caminhoArquivo,
        JSON.stringify(dados, null, 2),
        "utf-8"
      );
    } catch (erro) {
      console.error("Erro ao salvar membros:", erro);
      throw erro;
    }
  }
}
