import { Component, inject, signal } from '@angular/core';
import { PokeServices } from '../../services/poke-services';
import { CardPokemon } from "../card-pokemon/card-pokemon";

@Component({
  selector: 'app-lista-pokemon',
  imports: [CardPokemon],
  templateUrl: './lista-pokemon.html',
  styleUrl: './lista-pokemon.css'
})
export class ListaPokemon {
  readonly #pokeService  = inject(PokeServices);
  protected readonly pokeList = signal(this.#pokeService.getPokeList()) ;


  cargarLista() {
    this.pokeList().reload();
  }
}
