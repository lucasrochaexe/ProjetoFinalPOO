import { Membro } from "../models/Membro";
describe("Membro", () => {
  describe("Construtor e Herança", () => {
    it("deve criar um membro com todos os atributos", () => {
      const membro = new Membro(
        "João Silva",
        "(11) 98765-4321",
        "Rua A, 123",
        "M001"
      );
      expect(membro.nome).toBe("João Silva");
      expect(membro.telefone).toBe("(11) 98765-4321");
      expect(membro.endereco).toBe("Rua A, 123");
      expect(membro.numeroMatricula).toBe("M001");
      expect(membro.ativo).toBe(true);
    });
    it("deve criar um membro inativo quando especificado", () => {
      const membro = new Membro("Maria", "123", "End", "M002", false);
      expect(membro.ativo).toBe(false);
    });
  });
  describe("Setters e Validações", () => {
    let membro: Membro;
    beforeEach(() => {
      membro = new Membro("Test", "123", "End", "M001");
    });
    it("deve permitir alterar o nome", () => {
      membro.nome = "Novo Nome";
      expect(membro.nome).toBe("Novo Nome");
    });
    it("deve lançar erro ao definir nome vazio", () => {
      expect(() => {
        membro.nome = "";
      }).toThrow("Nome não pode ser vazio");
    });
    it("deve lançar erro ao definir matrícula vazia", () => {
      expect(() => {
        membro.numeroMatricula = "   ";
      }).toThrow("Número de matrícula não pode ser vazio");
    });
    it("deve permitir alterar status ativo", () => {
      membro.ativo = false;
      expect(membro.ativo).toBe(false);
    });
  });
  describe("Polimorfismo", () => {
    it("deve implementar obterInformacoes da classe base", () => {
      const membro = new Membro("João", "123", "End", "M001");
      const info = membro.obterInformacoes();
      expect(info).toContain("João");
      expect(info).toContain("M001");
      expect(info).toContain("123");
      expect(info).toContain("Sim");
    });
    it("deve mostrar status inativo nas informações", () => {
      const membro = new Membro("Maria", "456", "End", "M002", false);
      const info = membro.obterInformacoes();
      expect(info).toContain("Não");
    });
  });
  describe("Serialização", () => {
    it("deve serializar para JSON corretamente", () => {
      const membro = new Membro("João", "123", "Rua A", "M001", true);
      const json = membro.toJSON();
      expect(json.nome).toBe("João");
      expect(json.telefone).toBe("123");
      expect(json.endereco).toBe("Rua A");
      expect(json.numeroMatricula).toBe("M001");
      expect(json.ativo).toBe(true);
    });
    it("deve desserializar de JSON corretamente", () => {
      const json = {
        nome: "Maria",
        telefone: "456",
        endereco: "Rua B",
        numeroMatricula: "M002",
        ativo: false,
      };
      const membro = Membro.fromJSON(json);
      expect(membro.nome).toBe("Maria");
      expect(membro.telefone).toBe("456");
      expect(membro.endereco).toBe("Rua B");
      expect(membro.numeroMatricula).toBe("M002");
      expect(membro.ativo).toBe(false);
    });
  });
});
