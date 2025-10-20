import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { PokemonData, PokemonEvolutions } from '../../models/pokemon.types';
import { PokemonService } from '../../services/pokemon';
import { PokemonDetail } from './pokemon-detail';

describe('PokemonDetail', () => {
  let component: PokemonDetail;
  let fixture: ComponentFixture<PokemonDetail>;
  let pokemonServiceSpy: jasmine.SpyObj<PokemonService>;

  const mockPokemon: PokemonData = {
    id: 1,
    name: 'bulbasaur',
    height: 7,
    weight: 69,
    sprites: {
      front_default: 'https://img/1.png',
      front_shiny: '',
      back_default: '',
      back_shiny: '',
      other: {
        dream_world: { front_default: 'https://dream/1.svg' },
        'official-artwork': { front_default: 'https://official/1.png' },
      },
    },
    types: [{ type: { name: 'grass' } }],
    abilities: [{ ability: { name: 'overgrow' } }],
    species: { name: 'bulbasaur', url: '' },
  };

  const mockEvolutions: PokemonEvolutions[] = [
    {
      id: 2,
      name: 'ivysaur',
      imageURL: '',
      level: 1
    },
    {
      id: 3,
      name: 'venusaur',
      imageURL: '',
      level: 2
    },
  ];

  beforeEach(waitForAsync(() => {
    const serviceSpy = jasmine.createSpyObj('PokemonService', [
      'getPokemonDetails',
      'getEvolutionChain',
    ]);

    TestBed.configureTestingModule({
      imports: [
        PokemonDetail,        // ✅ Standalone component
        RouterTestingModule,  // ✅ Provides ActivatedRoute + routerLink
      ],
      providers: [
        { provide: PokemonService, useValue: serviceSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ id: 1 }), // ✅ mock route param
          },
        },
      ],
    }).compileComponents();

    pokemonServiceSpy = TestBed.inject(PokemonService) as jasmine.SpyObj<PokemonService>;
    pokemonServiceSpy.getPokemonDetails.and.returnValue(of(mockPokemon));
    pokemonServiceSpy.getEvolutionChain.and.returnValue(of(mockEvolutions));

    fixture = TestBed.createComponent(PokemonDetail);
    component = fixture.componentInstance;
  }));

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should load and display Pokémon details', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.pokemon?.name).toBe('bulbasaur');
    expect(component.evolutionLevels.length).toBe(2);

    const compiled = fixture.nativeElement as HTMLElement;
    const nameElement = compiled.querySelector('h1');
    const imageElement = compiled.querySelector('img');

    expect(nameElement?.textContent).toContain('Bulbasaur');
    expect(imageElement?.getAttribute('src')).toBe('https://dream/1.svg');

    // Ensure service calls happened
    expect(pokemonServiceSpy.getPokemonDetails).toHaveBeenCalledWith(1);
    expect(pokemonServiceSpy.getEvolutionChain).toHaveBeenCalledWith('bulbasaur');
  });
});
