import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Hero } from '../hero/hero';
import { About } from '../about/about';
import { Characters } from '../characters/characters';
import { Opinions } from '../opinions/opinions';
import { JoinClub } from '../join-club/join-club';


@Component({
  selector: 'app-rick',
  imports: [Navbar, Hero, About, Characters, Opinions, JoinClub],
  templateUrl: './rick.html',
  styleUrl: './rick.css'
})
export class Rick {

}
