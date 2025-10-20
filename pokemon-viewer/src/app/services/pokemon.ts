import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { forkJoin, map, Observable, switchMap } from 'rxjs';

interface Pokemon {
  name: string;
  url: string;
  details: {
    sprites: any
  }
}

export interface PokemonDetails {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    front_shiny: string;
    back_default: string;
    back_shiny: string;
    other: {
      dream_world: {
        front_default: string;
      },
      "official-artwork": {
        front_default: string;
      }
    },

  };
  height: number;
  weight: number;
  types: Array<{
    type: {
      name: string;
    };
  }>;
  abilities: [{
    ability: {
      name: string;
    }
  }],
  species: {
    name: string;
    url: string;
  }
}

interface PokemonResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Pokemon[];
}

export interface PokemonSpecies {
  evolution_chain: {
    url: string
  }
}

@Injectable({
  providedIn: 'root'
})

export class PokemonService {
  private http = inject(HttpClient);
  private apiUrl = 'https://pokeapi.co/api/v2';

  getPokemonList(limit: number = 10, offset: number = 0): Observable<PokemonDetails[]> {
    return this.http.get<PokemonResponse>(`${this.apiUrl}/pokemon?limit=${limit}&offset=${offset}`).pipe(
      switchMap(response => {
        const detailRequests = response.results.map(pokemon => this.getPokemonDetails(pokemon.name));
        return forkJoin(detailRequests);
      })
    );
  }

  getPokemonDetails(name: string | number): Observable<PokemonDetails> {
    return this.http.get<PokemonDetails>(`${this.apiUrl}/pokemon/${name}/`);
  }

  getPokemonSpeciesDetails(species: string): Observable<PokemonSpecies> {
    return this.http.get<PokemonSpecies>(`${this.apiUrl}/pokemon-species/${species}/`);
  }

  getEvolutionChain(species: string): Observable<PokemonDetails[]> {
    return this.getPokemonSpeciesDetails(species).pipe(
      switchMap(species => this.http.get<any>(species.evolution_chain.url)),
      map(response => {

        const evolutions: any[] = []
        let currentStage = response.chain;

        const diveDeep = (chainLink: any) => {
          evolutions.push({
            name: chainLink.species.name,
          });

          if (chainLink.evolves_to && chainLink.evolves_to.length > 0) {
            diveDeep(chainLink.evolves_to[0]);
          }
        };

        diveDeep(currentStage);

        const evolutionDetailRequests = evolutions.map(evo =>
          this.getPokemonDetails(evo.name)
        );

        return evolutionDetailRequests;
      }),
      switchMap(detailRequests => forkJoin(detailRequests))
    )
  }
}
