import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'anoPublicacao',
  standalone: false,
})
export class AnoPublicacaoPipe implements PipeTransform {
  transform(releaseDate: string | null | undefined): string {
    const encontrado = /\b(\d{4})\b/.exec(releaseDate ?? '');
    return encontrado ? encontrado[1] : '—';
  }
}
