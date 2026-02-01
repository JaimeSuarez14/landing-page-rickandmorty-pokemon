import { Component, inject, OnInit } from '@angular/core';
import { Character as CharacterService } from '../../services/character';
import { CharactersInterface} from '../../interfaces/characters';
import { CommonModule } from '@angular/common';
import {  toSignal } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-characters',
  imports: [CommonModule],
  templateUrl: './characters.html',
  styleUrl: './characters.css'
})

export class Characters {
  characterService =  inject(CharacterService) 
  //ataCharacters: CharactersInterface[] = [];
  backgroundColors: string[] = ['#b5d2e4', '#f0e14a', '#f675da', '#e4a788','#0f7216','#b5d2e4'];

  dataCharacters = toSignal(this.characterService.getCharacters())

  constructor( ){}

  getBackgroundColors(index: number){
    return this.backgroundColors[index];
  }
}
