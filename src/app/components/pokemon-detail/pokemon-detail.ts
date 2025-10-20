import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PokemonData, PokemonEvolutions } from '../../models/pokemon.types';
import { PokemonService } from '../../services/pokemon';

@Component({
  selector: 'app-pokemon-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './pokemon-detail.html',
  styleUrl: './pokemon-detail.scss'
})
export class PokemonDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private pokemonService = inject(PokemonService);
  pokemon: PokemonData | null = null;
  evolutionLevels: { level: number; pokemons: PokemonEvolutions[] }[] = [];
  loading = true;
  evolutionLoading = true;

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.pokemonService.getPokemonDetails(id).subscribe({
        next: (data) => {
          this.pokemon = data;
          this.evolutionLoading = true;
          this.pokemonService.getEvolutionChain(data.species.name).subscribe({
            next: (data) => {
              const grouped = Object.groupBy(data, ({ level }) => level!);

              this.evolutionLevels = Object.entries(grouped).map(([level, pokemons]) => ({
                level: +level,
                pokemons: pokemons || []
              }));
              console.log("🚀 ~ PokemonDetail ~ ngOnInit ~ this.evolutionLevels:", this.evolutionLevels)

              this.evolutionLoading = false;
            },
            error: (error) => {
              console.log("🚀 ~ PokemonDetail ~ ngOnInit ~ error:", error)
              this.evolutionLoading = false;
            }
          });
          this.loading = false;
        },
        error: (error) => {
          console.log("🚀 ~ PokemonDetail ~ ngOnInit ~ error:", error)
          this.loading = false;
        }
      });
    });
  }

  getAbilitiesText(): string {
    return this.pokemon?.abilities.map(ab => ab.ability.name).join(', ') || '';
  }
}
