import { Component, inject, input } from '@angular/core';
import { PokeServices } from '../../services/poke-services';
import { RouterLink } from "@angular/router";
import { TitleCasePipe } from '@angular/common';


@Component({
  selector: 'app-details-pokemon',
  imports: [RouterLink, TitleCasePipe],
  templateUrl: './details-pokemon.html',
  styleUrl: './details-pokemon.css'
})
export class DetailsPokemon {
  readonly name = input<string>('')
  readonly #pokeSerive = inject(PokeServices);
  protected readonly pokeResourse = this.#pokeSerive.getPokemon(this.name)

}
