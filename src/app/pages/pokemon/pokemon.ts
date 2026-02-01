import { Component } from '@angular/core';
import { ListaPokemon } from "../../components/lista-pokemon/lista-pokemon";

@Component({
  selector: 'app-pokemon',
  imports: [ListaPokemon],
  templateUrl: './pokemon.html',
  styleUrl: './pokemon.css'
})
export class Pokemon {

}
