import { EmprestimoDAO } from "../dao/EmprestimoDAO";
import { Emprestimo } from "../models/Emprestimo";
import { LivroService } from "./LivroService";
import { MembroService } from "./MembroService";
export class EmprestimoService {
  private emprestimoDAO: EmprestimoDAO;
  private livroService: LivroService;
  private membroService: MembroService;
  constructor(livroService: LivroService, membroService: MembroService) {
    this.emprestimoDAO = new EmprestimoDAO();
    this.livroService = livroService;
    this.membroService = membroService;
  }
  public realizarEmprestimo(
    isbnLivro: string,
    matriculaMembro: string,
    diasEmprestimo: number = 14 // Padrão: 14 dias
  ): Emprestimo {
    const livro = this.livroService.buscarLivroPorIsbn(isbnLivro);
    if (!livro) {
      throw new Error(`Livro com ISBN ${isbnLivro} não encontrado!`);
    }
    if (!livro.disponivel) {
      throw new Error(`Livro "${livro.titulo}" não está disponível para empréstimo!`);
    }
    const membro = this.membroService.buscarMembroPorMatricula(matriculaMembro);
    if (!membro) {
      throw new Error(`Membro com matrícula ${matriculaMembro} não encontrado!`);
    }
    if (!membro.ativo) {
      throw new Error(`Membro ${membro.nome} não está ativo!`);
    }
    const emprestimosAtrasados = this.buscarEmprestimosAtrasadosPorMembro(matriculaMembro);
    if (emprestimosAtrasados.length > 0) {
      throw new Error(
        `Membro ${membro.nome} possui ${emprestimosAtrasados.length} empréstimo(s) atrasado(s) ` +
        `e não pode fazer novos empréstimos!`
      );
    }
    const dataEmprestimo = new Date();
    const dataDevolucaoPrevista = new Date();
    dataDevolucaoPrevista.setDate(dataDevolucaoPrevista.getDate() + diasEmprestimo);
    const novoId = this.emprestimoDAO.gerarNovoId();
    const emprestimo = new Emprestimo(
      novoId,
      isbnLivro,
      matriculaMembro,
      dataEmprestimo,
      dataDevolucaoPrevista
    );
    this.emprestimoDAO.salvar(emprestimo);
    this.livroService.marcarComoEmprestado(isbnLivro);
    return emprestimo;
  }
  public registrarDevolucao(idEmprestimo: string): boolean {
    const emprestimo = this.emprestimoDAO.buscarPorId(idEmprestimo);
    if (!emprestimo) {
      throw new Error(`Empréstimo #${idEmprestimo} não encontrado!`);
    }
    if (!emprestimo.ativo) {
      throw new Error(`Empréstimo #${idEmprestimo} já foi devolvido!`);
    }
    emprestimo.registrarDevolucao();
    this.emprestimoDAO.atualizar(idEmprestimo, emprestimo);
    this.livroService.marcarComoDisponivel(emprestimo.isbnLivro);
    return true;
  }
  public listarTodosEmprestimos(): Emprestimo[] {
    return this.emprestimoDAO.buscarTodos();
  }
  public listarEmprestimosAtivos(): Emprestimo[] {
    return this.emprestimoDAO.buscarAtivos();
  }
  public buscarEmprestimosPorMembro(matriculaMembro: string): Emprestimo[] {
    return this.emprestimoDAO.buscarPorMembro(matriculaMembro);
  }
  public buscarEmprestimosAtrasadosPorMembro(matriculaMembro: string): Emprestimo[] {
    const emprestimos = this.emprestimoDAO.buscarPorMembro(matriculaMembro);
    return emprestimos.filter(
      (emprestimo) => emprestimo.ativo && emprestimo.estaAtrasado()
    );
  }
  public listarEmprestimosAtrasados(): Emprestimo[] {
    const emprestimosAtivos = this.emprestimoDAO.buscarAtivos();
    return emprestimosAtivos.filter((emprestimo) => emprestimo.estaAtrasado());
  }
}
