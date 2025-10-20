import { CommonModule, TitleCasePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PokemonData } from '../../models/pokemon.types';
import { PokemonService } from '../../services/pokemon';


@Component({
  selector: 'app-pokemon-list',
  imports: [TitleCasePipe, CommonModule, RouterLink, FormsModule],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.scss'
})

export class PokemonList implements OnInit {
  private pokemonService = inject(PokemonService);
  pokemons: PokemonData[] = [];
  loading = true;
  pageSize = 10;
  currentPage = 0;
  pageSizeOptions = [5, 10, 20, 50, 100];
  
  ngOnInit() {
    this.loadPokemons();
  }
  
  loadPokemons() {
    this.loading = true;
    this.pokemonService.getPokemonList(this.pageSize, this.currentPage * this.pageSize).subscribe({
      next: (data) => {
        this.pokemons = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching Pokemon:', error);
        this.loading = false;
      },
    });
  }
  onPageSizeChange() {
    this.loadPokemons();
  }
  
  gotoPage(value: number) {
    this.currentPage += value
    this.loadPokemons();
  }
}
