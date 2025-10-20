import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { forkJoin, map, Observable, switchMap } from 'rxjs';
import { PokemonData, PokemonEvolutions, PokemonResponse, Species } from '../models/pokemon.types';

@Injectable({
  providedIn: 'root'
})

export class PokemonService {
  private http = inject(HttpClient);
  private apiUrl = 'https://pokeapi.co/api/v2';

  // Retrieves a limited list of pokemons
  getPokemonList(limit: number = 10, offset: number = 0): Observable<PokemonData[]> {
    return this.http.get<PokemonResponse>(`${this.apiUrl}/pokemon?limit=${limit}&offset=${offset}`).pipe(
      switchMap(response => {
        const detailRequests = response.results.map(pokemon => this.getPokemonDetails(pokemon.name));
        return forkJoin(detailRequests);
      })
    );
  }

  // Fetches detailed information for a specific Pokemon
  getPokemonDetails(nameOrId: string | number): Observable<PokemonData> {
    return this.http.get<PokemonData>(`${this.apiUrl}/pokemon/${nameOrId}/`);
  }

  // Fetches species-specific information for a Pokemon
  getPokemonSpeciesDetails(species: string): Observable<Species> {
    return this.http.get<Species>(`${this.apiUrl}/pokemon-species/${species}/`);
  }


  // Fetches the complete evolution chain for a Pokemon species
  getEvolutionChain(species: string): Observable<PokemonEvolutions[]> {
    return this.getPokemonSpeciesDetails(species).pipe(
      switchMap(species => this.http.get<any>(species.evolution_chain.url)),
      map(response => {

        const evolutions: any[] = []
        let currentStage = response.chain;

        const diveDeep = (chainLink: any, level: number) => {
          evolutions.push({
            id: this.getIdFromUrl(chainLink.species.url),
            level,
            name: chainLink.species.name,
          });

          if (chainLink.evolves_to && chainLink.evolves_to.length > 0) {
            const nextLevel = ++level
            chainLink.evolves_to.forEach((e: any) => {
              diveDeep(e, nextLevel);
            });
          }
        };

        diveDeep(currentStage, 1);

        const evolutionDetailRequests = evolutions.map(evo =>
          this.getPokemonDetails(evo.id).pipe(
            map(details => ({
               id: details.id,
               name: details.name,
               imageURL: details.sprites.front_default,
               level: evo.level
            }))
          ));

        return evolutionDetailRequests;
      }),
      switchMap(detailRequests => forkJoin(detailRequests))
    )
  }

  private getIdFromUrl(url: string): number {
    const parts = url.split('/');
    // Filter out empty strings and get the second-to-last part
    return parseInt(parts.filter(p => p).slice(-1)[0]);
  }
}
