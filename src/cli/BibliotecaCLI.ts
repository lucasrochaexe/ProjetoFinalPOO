import * as readlineSync from "readline-sync";
import { LivroService } from "../services/LivroService";
import { MembroService } from "../services/MembroService";
import { EmprestimoService } from "../services/EmprestimoService";
export class BibliotecaCLI {
  private livroService: LivroService;
  private membroService: MembroService;
  private emprestimoService: EmprestimoService;
  constructor() {
    this.livroService = new LivroService();
    this.membroService = new MembroService();
    this.emprestimoService = new EmprestimoService(
      this.livroService,
      this.membroService
    );
  }
  public iniciar(): void {
    console.clear();
    console.log("==========================================");
    console.log("  SISTEMA DE BIBLIOTECA - POO");
    console.log("==========================================\n");
    let continuar = true;
    while (continuar) {
      this.exibirMenuPrincipal();
      const opcao = readlineSync.question("\nEscolha uma opcao: ");
      try {
        switch (opcao) {
          case "1":
            this.menuLivros();
            break;
          case "2":
            this.menuMembros();
            break;
          case "3":
            this.menuEmprestimos();
            break;
          case "0":
            continuar = false;
            console.log("\nEncerrando o sistema. Ate logo!");
            break;
          default:
            console.log("\nOpcao invalida! Tente novamente.");
        }
      } catch (error: any) {
        console.log(`\nErro: ${error.message}`);
      }
      if (continuar && opcao !== "0") {
        readlineSync.question("\nPressione ENTER para continuar...");
        console.clear();
      }
    }
  }
  private exibirMenuPrincipal(): void {
    console.log("\n========== MENU PRINCIPAL ==========");
    console.log("1 - Gerenciar Livros");
    console.log("2 - Gerenciar Membros");
    console.log("3 - Gerenciar Emprestimos");
    console.log("0 - Sair");
    console.log("====================================");
  }
  private menuLivros(): void {
    console.log("\n========== LIVROS ==========");
    console.log("1 - Adicionar Livro");
    console.log("2 - Listar Todos");
    console.log("3 - Buscar por ISBN");
    console.log("4 - Atualizar Livro");
    console.log("5 - Remover Livro");
    console.log("0 - Voltar");
    console.log("============================");
    const opcao = readlineSync.question("\nEscolha uma opcao: ");
    switch (opcao) {
      case "1":
        this.adicionarLivro();
        break;
      case "2":
        this.listarLivros();
        break;
      case "3":
        this.buscarLivro();
        break;
      case "4":
        this.atualizarLivro();
        break;
      case "5":
        this.removerLivro();
        break;
      case "0":
        break;
      default:
        console.log("\nOpcao invalida!");
    }
  }
  private menuMembros(): void {
    console.log("\n========== MEMBROS ==========");
    console.log("1 - Adicionar Membro");
    console.log("2 - Listar Todos");
    console.log("3 - Buscar por Matricula");
    console.log("4 - Atualizar Membro");
    console.log("5 - Remover Membro");
    console.log("0 - Voltar");
    console.log("=============================");
    const opcao = readlineSync.question("\nEscolha uma opcao: ");
    switch (opcao) {
      case "1":
        this.adicionarMembro();
        break;
      case "2":
        this.listarMembros();
        break;
      case "3":
        this.buscarMembro();
        break;
      case "4":
        this.atualizarMembro();
        break;
      case "5":
        this.removerMembro();
        break;
      case "0":
        break;
      default:
        console.log("\nOpcao invalida!");
    }
  }
  private menuEmprestimos(): void {
    console.log("\n========== EMPRESTIMOS ==========");
    console.log("1 - Realizar Emprestimo");
    console.log("2 - Registrar Devolucao");
    console.log("3 - Listar Emprestimos Ativos");
    console.log("4 - Listar Todos os Emprestimos");
    console.log("5 - Listar Emprestimos Atrasados");
    console.log("0 - Voltar");
    console.log("=================================");
    const opcao = readlineSync.question("\nEscolha uma opcao: ");
    switch (opcao) {
      case "1":
        this.realizarEmprestimo();
        break;
      case "2":
        this.registrarDevolucao();
        break;
      case "3":
        this.listarEmprestimosAtivos();
        break;
      case "4":
        this.listarTodosEmprestimos();
        break;
      case "5":
        this.listarEmprestimosAtrasados();
        break;
      case "0":
        break;
      default:
        console.log("\nOpcao invalida!");
    }
  }
  private adicionarLivro(): void {
    console.log("\n--- ADICIONAR LIVRO ---");
    const titulo = readlineSync.question("Titulo: ");
    const autor = readlineSync.question("Autor: ");
    const isbn = readlineSync.question("ISBN: ");
    const anoStr = readlineSync.question("Ano de Publicacao: ");
    const ano = parseInt(anoStr);
    if (isNaN(ano)) {
      console.log("\nErro: Ano invalido!");
      return;
    }
    const livro = this.livroService.adicionarLivro(titulo, autor, isbn, ano);
    console.log("\nLivro adicionado com sucesso!");
    console.log(livro.obterInformacoes());
  }
  private listarLivros(): void {
    console.log("\n--- LISTA DE LIVROS ---");
    const livros = this.livroService.listarTodosLivros();
    if (livros.length === 0) {
      console.log("Nenhum livro cadastrado.");
      return;
    }
    livros.forEach((livro, index) => {
      console.log(`\n${index + 1}. ${livro.obterInformacoes()}`);
    });
    console.log(`\nTotal: ${livros.length} livro(s)`);
  }
  private buscarLivro(): void {
    const isbn = readlineSync.question("\nISBN do livro: ");
    const livro = this.livroService.buscarLivroPorIsbn(isbn);
    if (livro) {
      console.log("\nLivro encontrado:");
      console.log(livro.obterInformacoes());
    } else {
      console.log("\nLivro nao encontrado!");
    }
  }
  private atualizarLivro(): void {
    const isbn = readlineSync.question("\nISBN do livro a atualizar: ");
    const livro = this.livroService.buscarLivroPorIsbn(isbn);
    if (!livro) {
      console.log("\nLivro nao encontrado!");
      return;
    }
    console.log("\nLivro atual:");
    console.log(livro.obterInformacoes());
    console.log("\nDigite os novos dados:");
    const titulo = readlineSync.question("Novo titulo: ");
    const autor = readlineSync.question("Novo autor: ");
    const anoStr = readlineSync.question("Novo ano: ");
    const ano = parseInt(anoStr);
    if (isNaN(ano)) {
      console.log("\nErro: Ano invalido!");
      return;
    }
    this.livroService.atualizarLivro(isbn, titulo, autor, ano);
    console.log("\nLivro atualizado com sucesso!");
  }
  private removerLivro(): void {
    const isbn = readlineSync.question("\nISBN do livro a remover: ");
    const livro = this.livroService.buscarLivroPorIsbn(isbn);
    if (!livro) {
      console.log("\nLivro nao encontrado!");
      return;
    }
    console.log("\nLivro:");
    console.log(livro.obterInformacoes());
    const confirma = readlineSync.keyInYNStrict("\nConfirma a remocao?");
    if (confirma) {
      this.livroService.removerLivro(isbn);
      console.log("\nLivro removido com sucesso!");
    } else {
      console.log("\nOperacao cancelada.");
    }
  }
  private adicionarMembro(): void {
    console.log("\n--- ADICIONAR MEMBRO ---");
    const nome = readlineSync.question("Nome: ");
    const telefone = readlineSync.question("Telefone: ");
    const endereco = readlineSync.question("Endereco: ");
    const matricula = readlineSync.question("Numero de Matricula: ");
    const membro = this.membroService.adicionarMembro(
      nome,
      telefone,
      endereco,
      matricula
    );
    console.log("\nMembro adicionado com sucesso!");
    console.log(membro.obterInformacoes());
  }
  private listarMembros(): void {
    console.log("\n--- LISTA DE MEMBROS ---");
    const membros = this.membroService.listarTodosMembros();
    if (membros.length === 0) {
      console.log("Nenhum membro cadastrado.");
      return;
    }
    membros.forEach((membro, index) => {
      console.log(`\n${index + 1}. ${membro.obterInformacoes()}`);
    });
    console.log(`\nTotal: ${membros.length} membro(s)`);
  }
  private buscarMembro(): void {
    const matricula = readlineSync.question("\nMatricula do membro: ");
    const membro = this.membroService.buscarMembroPorMatricula(matricula);
    if (membro) {
      console.log("\nMembro encontrado:");
      console.log(membro.obterInformacoes());
    } else {
      console.log("\nMembro nao encontrado!");
    }
  }
  private atualizarMembro(): void {
    const matricula = readlineSync.question("\nMatricula do membro a atualizar: ");
    const membro = this.membroService.buscarMembroPorMatricula(matricula);
    if (!membro) {
      console.log("\nMembro nao encontrado!");
      return;
    }
    console.log("\nMembro atual:");
    console.log(membro.obterInformacoes());
    console.log("\nDigite os novos dados:");
    const nome = readlineSync.question("Novo nome: ");
    const telefone = readlineSync.question("Novo telefone: ");
    const endereco = readlineSync.question("Novo endereco: ");
    this.membroService.atualizarMembro(matricula, nome, telefone, endereco);
    console.log("\nMembro atualizado com sucesso!");
  }
  private removerMembro(): void {
    const matricula = readlineSync.question("\nMatricula do membro a remover: ");
    const membro = this.membroService.buscarMembroPorMatricula(matricula);
    if (!membro) {
      console.log("\nMembro nao encontrado!");
      return;
    }
    console.log("\nMembro:");
    console.log(membro.obterInformacoes());
    const confirma = readlineSync.keyInYNStrict("\nConfirma a remocao?");
    if (confirma) {
      this.membroService.removerMembro(matricula);
      console.log("\nMembro removido com sucesso!");
    } else {
      console.log("\nOperacao cancelada.");
    }
  }
  private realizarEmprestimo(): void {
    console.log("\n--- REALIZAR EMPRESTIMO ---");
    const isbn = readlineSync.question("ISBN do livro: ");
    const matricula = readlineSync.question("Matricula do membro: ");
    const diasStr = readlineSync.question("Dias de emprestimo [14]: ");
    const dias = diasStr ? parseInt(diasStr) : 14;
    if (isNaN(dias)) {
      console.log("\nErro: Numero de dias invalido!");
      return;
    }
    const emprestimo = this.emprestimoService.realizarEmprestimo(
      isbn,
      matricula,
      dias
    );
    console.log("\nEmprestimo realizado com sucesso!");
    console.log(emprestimo.obterInformacoes());
  }
  private registrarDevolucao(): void {
    console.log("\n--- REGISTRAR DEVOLUCAO ---");
    console.log("\nEmprestimos ativos:");
    const ativos = this.emprestimoService.listarEmprestimosAtivos();
    if (ativos.length === 0) {
      console.log("Nenhum emprestimo ativo no momento.");
      return;
    }
    ativos.forEach((emp, index) => {
      console.log(`${index + 1}. ${emp.obterInformacoes()}`);
    });
    const id = readlineSync.question("\nID do emprestimo: ");
    this.emprestimoService.registrarDevolucao(id);
    console.log("\nDevolucao registrada com sucesso!");
  }
  private listarEmprestimosAtivos(): void {
    console.log("\n--- EMPRESTIMOS ATIVOS ---");
    const emprestimos = this.emprestimoService.listarEmprestimosAtivos();
    if (emprestimos.length === 0) {
      console.log("Nenhum emprestimo ativo.");
      return;
    }
    emprestimos.forEach((emp, index) => {
      console.log(`\n${index + 1}. ${emp.obterInformacoes()}`);
    });
    console.log(`\nTotal: ${emprestimos.length} emprestimo(s) ativo(s)`);
  }
  private listarTodosEmprestimos(): void {
    console.log("\n--- TODOS OS EMPRESTIMOS ---");
    const emprestimos = this.emprestimoService.listarTodosEmprestimos();
    if (emprestimos.length === 0) {
      console.log("Nenhum emprestimo registrado.");
      return;
    }
    emprestimos.forEach((emp, index) => {
      console.log(`\n${index + 1}. ${emp.obterInformacoes()}`);
    });
    console.log(`\nTotal: ${emprestimos.length} emprestimo(s)`);
  }
  private listarEmprestimosAtrasados(): void {
    console.log("\n--- EMPRESTIMOS ATRASADOS ---");
    const atrasados = this.emprestimoService.listarEmprestimosAtrasados();
    if (atrasados.length === 0) {
      console.log("Nenhum emprestimo atrasado! :)");
      return;
    }
    atrasados.forEach((emp, index) => {
      console.log(`\n${index + 1}. ${emp.obterInformacoes()}`);
      console.log(`   Dias de atraso: ${emp.diasDeAtraso()}`);
    });
    console.log(`\nTotal: ${atrasados.length} emprestimo(s) atrasado(s)`);
  }
}
