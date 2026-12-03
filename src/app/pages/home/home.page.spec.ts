import { Observable, Subject, of, throwError } from 'rxjs';

import { Livro } from '../../models/livro';
import { LivrosService } from '../../services/livros.service';
import { HomePage } from './home.page';

function criarLivro(number: number, title: string, releaseDate: string): Livro {
  return {
    number,
    title,
    originalTitle: title,
    releaseDate,
    description: 'Descrição de teste',
    pages: 200 + number,
    cover: `https://exemplo.test/capas/${number}.png`,
    index: number - 1,
  };
}

const livro1 = criarLivro(1, "Harry Potter and the Sorcerer's Stone", 'Jun 26, 1997');
const livro2 = criarLivro(2, 'Harry Potter and the Chamber of Secrets', 'Jul 2, 1998');

describe('HomePage', () => {
  let resposta$: Observable<Livro[]>;
  let buscarLivros: ReturnType<typeof vi.fn>;
  let page: HomePage;

  beforeEach(() => {
    resposta$ = of([livro1, livro2]);
    buscarLivros = vi.fn(() => resposta$);
    page = new HomePage({ buscarLivros } as unknown as LivrosService);
  });

  it('ao iniciar não consulta a API nem exibe lista ou card', () => {
    expect(buscarLivros).not.toHaveBeenCalled();
    expect(page.buscou).toBe(false);
    expect(page.livros).toEqual([]);
    expect(page.livroSelecionado).toBeNull();
    expect(page.carregando).toBe(false);
    expect(page.erro).toBeNull();
  });

  it('mostra carregamento durante a consulta e a lista após o sucesso', () => {
    const subject = new Subject<Livro[]>();
    resposta$ = subject;

    page.buscarLivros();
    expect(buscarLivros).toHaveBeenCalledTimes(1);
    expect(page.carregando).toBe(true);

    subject.next([livro1, livro2]);
    subject.complete();

    expect(page.carregando).toBe(false);
    expect(page.buscou).toBe(true);
    expect(page.livros).toEqual([livro1, livro2]);
    expect(page.erro).toBeNull();
  });

  it('seleciona um livro e atualiza ao selecionar outro', () => {
    page.buscarLivros();

    page.selecionarLivro(livro1);
    expect(page.livroSelecionado).toBe(livro1);

    page.selecionarLivro(livro2);
    expect(page.livroSelecionado).toBe(livro2);
  });

  it('uma nova busca limpa a seleção anterior', () => {
    page.buscarLivros();
    page.selecionarLivro(livro1);

    page.buscarLivros();
    expect(page.livroSelecionado).toBeNull();
  });

  it('exibe mensagem de erro e permite tentar de novo', () => {
    resposta$ = throwError(() => new Error('offline'));
    page.buscarLivros();

    expect(page.carregando).toBe(false);
    expect(page.buscou).toBe(false);
    expect(page.livros).toEqual([]);
    expect(page.erro).toContain('Não foi possível');

    resposta$ = of([livro1]);
    page.buscarLivros();

    expect(page.erro).toBeNull();
    expect(page.livros).toEqual([livro1]);
    expect(buscarLivros).toHaveBeenCalledTimes(2);
  });

  it('trata resposta que não é uma lista como erro', () => {
    resposta$ = of({ mensagem: 'inesperado' } as unknown as Livro[]);
    page.buscarLivros();

    expect(page.erro).toContain('Não foi possível');
    expect(page.carregando).toBe(false);
    expect(page.buscou).toBe(false);
  });

  it('aceita lista vazia sem erro', () => {
    resposta$ = of([]);
    page.buscarLivros();

    expect(page.buscou).toBe(true);
    expect(page.livros).toEqual([]);
    expect(page.erro).toBeNull();
  });
});
