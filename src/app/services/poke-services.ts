import { httpResource } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';
import {HttpResourceRef} from '@angular/common/http';
import { PokeList } from '../interfaces/pokeLista';
import { Pokemon } from '../interfaces/pokemon.interface';

@Injectable({
  providedIn: 'root'
})
export class PokeServices {
  readonly #pokeUrl = 'https://pokeapi.co/api/v2'


  getPokeList():HttpResourceRef<PokeList | undefined>{
    return httpResource<PokeList>( () => `${this.#pokeUrl}/pokemon?limit=151` )
  }

  getPokemon(name: Signal<string>){
    return httpResource<Pokemon>( () => `${this.#pokeUrl}/pokemon/${ name() }`)
  } 
}
