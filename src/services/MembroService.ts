import { MembroDAO } from "../dao/MembroDAO";
import { Membro } from "../models/Membro";
export class MembroService {
  private membroDAO: MembroDAO;
  constructor() {
    this.membroDAO = new MembroDAO();
  }
  public adicionarMembro(
    nome: string,
    telefone: string,
    endereco: string,
    numeroMatricula: string
  ): Membro {
    const membroExistente = this.membroDAO.buscarPorMatricula(numeroMatricula);
    if (membroExistente) {
      throw new Error(`Membro com matrícula ${numeroMatricula} já cadastrado!`);
    }
    const novoMembro = new Membro(nome, telefone, endereco, numeroMatricula);
    this.membroDAO.salvar(novoMembro);
    return novoMembro;
  }
  public listarTodosMembros(): Membro[] {
    return this.membroDAO.buscarTodos();
  }
  public listarMembrosAtivos(): Membro[] {
    return this.membroDAO.buscarAtivos();
  }
  public buscarMembroPorMatricula(numeroMatricula: string): Membro | undefined {
    return this.membroDAO.buscarPorMatricula(numeroMatricula);
  }
  public atualizarMembro(
    numeroMatricula: string,
    nome: string,
    telefone: string,
    endereco: string
  ): boolean {
    const membro = this.membroDAO.buscarPorMatricula(numeroMatricula);
    if (!membro) {
      throw new Error(`Membro com matrícula ${numeroMatricula} não encontrado!`);
    }
    membro.nome = nome;
    membro.telefone = telefone;
    membro.endereco = endereco;
    return this.membroDAO.atualizar(numeroMatricula, membro);
  }
  public removerMembro(numeroMatricula: string): boolean {
    const membro = this.membroDAO.buscarPorMatricula(numeroMatricula);
    if (!membro) {
      throw new Error(`Membro com matrícula ${numeroMatricula} não encontrado!`);
    }
    return this.membroDAO.deletar(numeroMatricula);
  }
  public desativarMembro(numeroMatricula: string): boolean {
    const membro = this.membroDAO.buscarPorMatricula(numeroMatricula);
    if (!membro) {
      throw new Error(`Membro com matrícula ${numeroMatricula} não encontrado!`);
    }
    membro.ativo = false;
    return this.membroDAO.atualizar(numeroMatricula, membro);
  }
  public ativarMembro(numeroMatricula: string): boolean {
    const membro = this.membroDAO.buscarPorMatricula(numeroMatricula);
    if (!membro) {
      throw new Error(`Membro com matrícula ${numeroMatricula} não encontrado!`);
    }
    membro.ativo = true;
    return this.membroDAO.atualizar(numeroMatricula, membro);
  }
}
