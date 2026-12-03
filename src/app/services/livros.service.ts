import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Livro } from '../models/livro';

@Injectable({ providedIn: 'root' })
export class LivrosService {
  private readonly urlLivros = 'https://potterapi-fedeperin.vercel.app/en/books';

  constructor(private http: HttpClient) {}

  buscarLivros(): Observable<Livro[]> {
    return this.http.get<Livro[]>(this.urlLivros);
  }
}
