import { Component } from '@angular/core';
import { Livro } from '../../models/livro';
import { LivrosService } from '../../services/livros.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  standalone: false,
})
export class HomePage {
  livros: Livro[] = [];
  livroSelecionado: Livro | null = null;

  buscou = false;
  carregando = false;
  erro: string | null = null;

  constructor(private livrosService: LivrosService) {}

  buscarLivros(): void {
    this.carregando = true;
    this.erro = null;
    this.livroSelecionado = null;

    this.livrosService.buscarLivros().subscribe({
      next: (resposta) => {
        if (!Array.isArray(resposta)) {
          this.tratarErro();
          return;
        }
        this.livros = resposta;
        this.buscou = true;
        this.carregando = false;
      },
      error: () => this.tratarErro(),
    });
  }

  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;
  }

  private tratarErro(): void {
    this.livros = [];
    this.buscou = false;
    this.carregando = false;
    this.erro =
      'Não foi possível carregar os livros. Verifique sua conexão e tente novamente.';
  }
}
