import { Emprestimo } from "../models/Emprestimo";
describe("Emprestimo", () => {
  describe("Construtor", () => {
    it("deve criar um empréstimo ativo", () => {
      const dataEmprestimo = new Date("2024-01-01");
      const dataDevolucao = new Date("2024-01-15");
      const emprestimo = new Emprestimo(
        "1",
        "ISBN123",
        "M001",
        dataEmprestimo,
        dataDevolucao
      );
      expect(emprestimo.id).toBe("1");
      expect(emprestimo.isbnLivro).toBe("ISBN123");
      expect(emprestimo.matriculaMembro).toBe("M001");
      expect(emprestimo.dataEmprestimo).toEqual(dataEmprestimo);
      expect(emprestimo.dataDevolucaoPrevista).toEqual(dataDevolucao);
      expect(emprestimo.ativo).toBe(true);
      expect(emprestimo.dataDevolucaoReal).toBeUndefined();
    });
  });
  describe("Verificação de Atraso", () => {
    it("não deve estar atrasado se dentro do prazo", () => {
      const dataEmprestimo = new Date();
      const dataDevolucao = new Date();
      dataDevolucao.setDate(dataDevolucao.getDate() + 7); // 7 dias no futuro
      const emprestimo = new Emprestimo(
        "1",
        "ISBN",
        "M001",
        dataEmprestimo,
        dataDevolucao
      );
      expect(emprestimo.estaAtrasado()).toBe(false);
      expect(emprestimo.diasDeAtraso()).toBe(0);
    });
    it("deve estar atrasado se passou do prazo", () => {
      const dataEmprestimo = new Date();
      dataEmprestimo.setDate(dataEmprestimo.getDate() - 20); // 20 dias atrás
      const dataDevolucao = new Date();
      dataDevolucao.setDate(dataDevolucao.getDate() - 5); // 5 dias atrás
      const emprestimo = new Emprestimo(
        "1",
        "ISBN",
        "M001",
        dataEmprestimo,
        dataDevolucao
      );
      expect(emprestimo.estaAtrasado()).toBe(true);
      expect(emprestimo.diasDeAtraso()).toBeGreaterThan(0);
    });
    it("não deve estar atrasado se já foi devolvido", () => {
      const dataEmprestimo = new Date();
      dataEmprestimo.setDate(dataEmprestimo.getDate() - 20);
      const dataDevolucao = new Date();
      dataDevolucao.setDate(dataDevolucao.getDate() - 5);
      const emprestimo = new Emprestimo(
        "1",
        "ISBN",
        "M001",
        dataEmprestimo,
        dataDevolucao
      );
      emprestimo.registrarDevolucao();
      expect(emprestimo.estaAtrasado()).toBe(false);
    });
  });
  describe("Devolução", () => {
    it("deve registrar devolução corretamente", () => {
      const dataEmprestimo = new Date();
      const dataDevolucao = new Date();
      dataDevolucao.setDate(dataDevolucao.getDate() + 14);
      const emprestimo = new Emprestimo(
        "1",
        "ISBN",
        "M001",
        dataEmprestimo,
        dataDevolucao
      );
      expect(emprestimo.ativo).toBe(true);
      expect(emprestimo.dataDevolucaoReal).toBeUndefined();
      emprestimo.registrarDevolucao();
      expect(emprestimo.ativo).toBe(false);
      expect(emprestimo.dataDevolucaoReal).toBeDefined();
      expect(emprestimo.dataDevolucaoReal).toBeInstanceOf(Date);
    });
  });
  describe("Serialização", () => {
    it("deve serializar para JSON corretamente", () => {
      const dataEmprestimo = new Date("2024-01-01");
      const dataDevolucao = new Date("2024-01-15");
      const emprestimo = new Emprestimo(
        "1",
        "ISBN",
        "M001",
        dataEmprestimo,
        dataDevolucao
      );
      const json = emprestimo.toJSON();
      expect(json.id).toBe("1");
      expect(json.isbnLivro).toBe("ISBN");
      expect(json.matriculaMembro).toBe("M001");
      expect(json.dataEmprestimo).toBe(dataEmprestimo.toISOString());
      expect(json.dataDevolucaoPrevista).toBe(dataDevolucao.toISOString());
      expect(json.ativo).toBe(true);
    });
    it("deve desserializar de JSON corretamente", () => {
      const json = {
        id: "1",
        isbnLivro: "ISBN",
        matriculaMembro: "M001",
        dataEmprestimo: "2024-01-01T00:00:00.000Z",
        dataDevolucaoPrevista: "2024-01-15T00:00:00.000Z",
        dataDevolucaoReal: undefined,
        ativo: true,
      };
      const emprestimo = Emprestimo.fromJSON(json);
      expect(emprestimo.id).toBe("1");
      expect(emprestimo.isbnLivro).toBe("ISBN");
      expect(emprestimo.matriculaMembro).toBe("M001");
      expect(emprestimo.dataEmprestimo).toBeInstanceOf(Date);
      expect(emprestimo.dataDevolucaoPrevista).toBeInstanceOf(Date);
      expect(emprestimo.ativo).toBe(true);
    });
  });
  describe("Informações", () => {
    it("deve retornar informações formatadas", () => {
      const dataEmprestimo = new Date();
      const dataDevolucao = new Date();
      dataDevolucao.setDate(dataDevolucao.getDate() + 14);
      const emprestimo = new Emprestimo(
        "1",
        "ISBN123",
        "M001",
        dataEmprestimo,
        dataDevolucao
      );
      const info = emprestimo.obterInformacoes();
      expect(info).toContain("#1");
      expect(info).toContain("ISBN123");
      expect(info).toContain("M001");
      expect(info).toContain("Ativo");
    });
    it("deve indicar atraso nas informações", () => {
      const dataEmprestimo = new Date();
      dataEmprestimo.setDate(dataEmprestimo.getDate() - 20);
      const dataDevolucao = new Date();
      dataDevolucao.setDate(dataDevolucao.getDate() - 5);
      const emprestimo = new Emprestimo(
        "1",
        "ISBN",
        "M001",
        dataEmprestimo,
        dataDevolucao
      );
      const info = emprestimo.obterInformacoes();
      expect(info).toContain("ATRASADO");
    });
  });
});
