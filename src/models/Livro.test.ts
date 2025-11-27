import { Livro } from "../models/Livro";
describe("Livro", () => {
  describe("Construtor e Getters", () => {
    it("deve criar um livro com todos os atributos", () => {
      const livro = new Livro(
        "Clean Code",
        "Robert C. Martin",
        "978-0132350884",
        2008
      );
      expect(livro.titulo).toBe("Clean Code");
      expect(livro.autor).toBe("Robert C. Martin");
      expect(livro.isbn).toBe("978-0132350884");
      expect(livro.anoPublicacao).toBe(2008);
      expect(livro.disponivel).toBe(true);
    });
    it("deve criar um livro indisponível quando especificado", () => {
      const livro = new Livro("Test Book", "Author", "123", 2020, false);
      expect(livro.disponivel).toBe(false);
    });
  });
  describe("Setters e Validações", () => {
    let livro: Livro;
    beforeEach(() => {
      livro = new Livro("Test", "Author", "123", 2020);
    });
    it("deve permitir alterar o título", () => {
      livro.titulo = "Novo Título";
      expect(livro.titulo).toBe("Novo Título");
    });
    it("deve lançar erro ao definir título vazio", () => {
      expect(() => {
        livro.titulo = "";
      }).toThrow("Título não pode ser vazio");
    });
    it("deve lançar erro ao definir autor vazio", () => {
      expect(() => {
        livro.autor = "   ";
      }).toThrow("Autor não pode ser vazio");
    });
    it("deve lançar erro ao definir ISBN vazio", () => {
      expect(() => {
        livro.isbn = "";
      }).toThrow("ISBN não pode ser vazio");
    });
    it("deve lançar erro para ano inválido (muito antigo)", () => {
      expect(() => {
        livro.anoPublicacao = 500;
      }).toThrow("Ano de publicação inválido");
    });
    it("deve lançar erro para ano inválido (futuro)", () => {
      const anoFuturo = new Date().getFullYear() + 10;
      expect(() => {
        livro.anoPublicacao = anoFuturo;
      }).toThrow("Ano de publicação inválido");
    });
    it("deve permitir alterar disponibilidade", () => {
      livro.disponivel = false;
      expect(livro.disponivel).toBe(false);
    });
  });
  describe("Métodos", () => {
    it("deve retornar informações formatadas", () => {
      const livro = new Livro(
        "Clean Code",
        "Robert C. Martin",
        "978-0132350884",
        2008
      );
      const info = livro.obterInformacoes();
      expect(info).toContain("Clean Code");
      expect(info).toContain("Robert C. Martin");
      expect(info).toContain("978-0132350884");
      expect(info).toContain("2008");
      expect(info).toContain("Disponível");
    });
    it("deve serializar para JSON corretamente", () => {
      const livro = new Livro("Test", "Author", "123", 2020, false);
      const json = livro.toJSON();
      expect(json.titulo).toBe("Test");
      expect(json.autor).toBe("Author");
      expect(json.isbn).toBe("123");
      expect(json.anoPublicacao).toBe(2020);
      expect(json.disponivel).toBe(false);
    });
    it("deve desserializar de JSON corretamente", () => {
      const json = {
        titulo: "Test",
        autor: "Author",
        isbn: "123",
        anoPublicacao: 2020,
        disponivel: false,
      };
      const livro = Livro.fromJSON(json);
      expect(livro.titulo).toBe("Test");
      expect(livro.autor).toBe("Author");
      expect(livro.isbn).toBe("123");
      expect(livro.anoPublicacao).toBe(2020);
      expect(livro.disponivel).toBe(false);
    });
  });
});
