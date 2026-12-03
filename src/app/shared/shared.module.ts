import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';

import { LivroCardComponent } from '../components/livro-card/livro-card.component';
import { AnoPublicacaoPipe } from '../pipes/ano-publicacao.pipe';

@NgModule({
  declarations: [LivroCardComponent, AnoPublicacaoPipe],
  imports: [CommonModule, IonicModule],
  exports: [LivroCardComponent, AnoPublicacaoPipe],
})
export class SharedModule {}
