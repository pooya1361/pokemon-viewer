import { TitleCasePipe } from '@angular/common';
import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { PokemonData } from '../../models/pokemon.types';
import { PokemonService } from '../../services/pokemon';
import { PokemonList } from './pokemon-list';

describe('PokemonList Component', () => {
  let component: PokemonList;
  let fixture: ComponentFixture<PokemonList>;
  let pokemonServiceSpy: jasmine.SpyObj<PokemonService>;

  const mockPokemons: PokemonData[] = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `pokemon-${i + 1}`,
    height: 10,
    weight: 100,
    sprites: {
      front_default: `https://img/${i + 1}.png`,
      front_shiny: '',
      back_default: '',
      back_shiny: '',
      other: {
        dream_world: { front_default: '' },
        'official-artwork': { front_default: `https://official/${i + 1}.png` }
      }
    },
    types: [{ type: { name: 'grass' } }],
    abilities: [{ ability: { name: 'overgrow' } }],
    species: { name: `species-${i + 1}`, url: '' }
  }));

  beforeEach(waitForAsync(() => {
    const spy = jasmine.createSpyObj('PokemonService', ['getPokemonList']);

    TestBed.configureTestingModule({
      imports: [
        PokemonList
      ],
      providers: [
        TitleCasePipe,
        { provide: PokemonService, useValue: spy },
        provideRouter([])
      ]
    }).compileComponents();

    pokemonServiceSpy = TestBed.inject(PokemonService) as jasmine.SpyObj<PokemonService>;
    pokemonServiceSpy.getPokemonList.and.returnValue(of(mockPokemons));

    fixture = TestBed.createComponent(PokemonList);
    component = fixture.componentInstance;
  }));

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display a list of 10 Pokémon with names and images', fakeAsync(() => {
    fixture.detectChanges();
    tick()
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const pokemonCards = compiled.querySelectorAll('[data-testid="pokemon-card"]');
    expect(pokemonCards.length).toBe(10);

    mockPokemons.forEach((pokemon, index) => {
      const card = pokemonCards[index];
      const nameElement = card.querySelector('h3');
      const imgElement = card.querySelector('img');

      expect(nameElement?.textContent?.trim()).toContain(
        pokemon.name
          .split('-')
          .map(w => w[0].toUpperCase() + w.slice(1))
          .join('-')
      );
      expect(imgElement?.getAttribute('src')).toBe(
        pokemon.sprites.other['official-artwork'].front_default
      );
    });

    expect(pokemonServiceSpy.getPokemonList).toHaveBeenCalledWith(10, 0);
  }));

  it('should fetch next 10 Pokémon when "Next" button is clicked', fakeAsync(() => {
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const nextButton = fixture.nativeElement.querySelector('[data-testid="pokemon-list-next"]');
    expect(nextButton.textContent).toContain('Next');

    pokemonServiceSpy.getPokemonList.calls.reset();
    pokemonServiceSpy.getPokemonList.and.returnValue(of(mockPokemons.map(p => ({ ...p, id: p.id + 10 }))));

    nextButton.click();
    tick();
    fixture.detectChanges();

    expect(component.currentPage).toBe(1);
    expect(pokemonServiceSpy.getPokemonList).toHaveBeenCalledWith(10, 10);

    const cards = fixture.nativeElement.querySelectorAll('[data-testid="pokemon-card"]');
    expect(cards.length).toBe(10);
  }));

  it('should fetch previous 10 Pokémon when "Previous" button is clicked', fakeAsync(() => {
    component.currentPage = 1;
    pokemonServiceSpy.getPokemonList.and.returnValue(of(mockPokemons));

    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const prevButton = fixture.nativeElement.querySelector('[data-testid="pokemon-list-previous"]');
    expect(prevButton.textContent).toContain('Previous');

    pokemonServiceSpy.getPokemonList.calls.reset();
    prevButton.click();
    tick();
    fixture.detectChanges();

    expect(component.currentPage).toBe(0);
    expect(pokemonServiceSpy.getPokemonList).toHaveBeenCalledWith(10, 0);
  }));

  it('should not go back when already on the first page', fakeAsync(() => {
    component.currentPage = 0;
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const prevButton = fixture.nativeElement.querySelector('button');
    pokemonServiceSpy.getPokemonList.calls.reset();

    prevButton.click();
    tick();
    fixture.detectChanges();

    expect(component.currentPage).toBe(0);
    expect(pokemonServiceSpy.getPokemonList).not.toHaveBeenCalled();
  }));
});
