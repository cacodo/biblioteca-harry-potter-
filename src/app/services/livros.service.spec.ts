import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Livro } from '../models/livro';
import { LivrosService } from './livros.service';

describe('LivrosService', () => {
  let service: LivrosService;
  let http: HttpTestingController;

  const livros: Livro[] = [
    {
      number: 1,
      title: "Harry Potter and the Sorcerer's Stone",
      originalTitle: "Harry Potter and the Sorcerer's Stone",
      releaseDate: 'Jun 26, 1997',
      description: 'Descrição de teste',
      pages: 223,
      cover: 'https://exemplo.test/capas/1.png',
      index: 0,
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(LivrosService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('só faz a requisição quando há subscribe', () => {
    service.buscarLivros();
    http.expectNone('https://potterapi-fedeperin.vercel.app/en/books');
  });

  it('faz GET no endpoint de livros em inglês e devolve a lista', () => {
    let recebidos: Livro[] | undefined;
    service.buscarLivros().subscribe((resposta) => (recebidos = resposta));

    const req = http.expectOne('https://potterapi-fedeperin.vercel.app/en/books');
    expect(req.request.method).toBe('GET');
    req.flush(livros);

    expect(recebidos).toEqual(livros);
  });

  it('propaga erros HTTP para o subscribe', () => {
    let status: number | undefined;
    service.buscarLivros().subscribe({ error: (e) => (status = e.status) });

    http
      .expectOne('https://potterapi-fedeperin.vercel.app/en/books')
      .flush('erro', { status: 500, statusText: 'Server Error' });

    expect(status).toBe(500);
  });
});
