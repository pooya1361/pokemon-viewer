import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PokemonDetails, PokemonService } from '../../services/pokemon';

@Component({
  selector: 'app-pokemon-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './pokemon-detail.html',
  styleUrl: './pokemon-detail.scss'
})
export class PokemonDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private pokemonService = inject(PokemonService);
  pokemon: PokemonDetails | null = null;
  pokemonEvolutions: {
    id: number,
    name: string,
    imageURL: string
  }[] = [];
  loading = true;
  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.pokemonService.getPokemonDetails(id).subscribe({
        next: (data) => {
          this.pokemon = data;
          this.pokemonService.getEvolutionChain(data.species.name).subscribe({
            next: (data) => {
              data.map(evo => this.pokemonEvolutions.push({
                id: evo.id,
                name: evo.name,
                imageURL: evo.sprites.front_default
              }))
              this.loading = false;
            },
            error: (error) => {
              console.log("🚀 ~ PokemonDetail ~ ngOnInit ~ error:", error)
              this.loading = false;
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
