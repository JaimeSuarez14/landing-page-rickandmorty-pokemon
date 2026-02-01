import { Component, computed, input } from '@angular/core';
import { Results } from '../../interfaces/pokeLista';
import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { PokeImgPipe } from './poke-img-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card-pokemon',
  imports: [TitleCasePipe, PokeImgPipe, NgOptimizedImage, RouterLink],
  templateUrl: './card-pokemon.html',
  styleUrl: './card-pokemon.css'
})
export class CardPokemon {
  readonly pokeResult = input.required<Results>()
  
  //para obtimizar solo las primeras 5 imagenes
  count = computed( () => {
    const parts = this.pokeResult().url.split('/')
    const id = parts[parts.length - 2];
    return parseInt(id);
  })
}
