import { Component, Input } from '@angular/core';
import { Livro } from '../../models/livro';

@Component({
  selector: 'app-livro-card',
  templateUrl: './livro-card.component.html',
  styleUrl: './livro-card.component.scss',
  standalone: false,
})
export class LivroCardComponent {
  @Input({ required: true }) livro!: Livro;
}
