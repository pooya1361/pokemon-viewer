export interface Pokemon {
    name: string;
    url: string;
}

export interface PokemonResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Pokemon[];
}

export interface PokemonData {
    id: number;
    name: string;
    sprites: PokemonSprites;
    height: number;
    weight: number;
    types: PokemonType[];
    abilities: PokemonAbility[];
    species: {
        name: string;
        url: string;
    };
}

export interface PokemonSprites {
    front_default: string;
    front_shiny: string;
    back_default: string;
    back_shiny: string;
    other: {
        dream_world: {
            front_default: string;
        };
        'official-artwork': {
            front_default: string;
        };
    };
}

export interface PokemonType {
    type: {
        name: string;
    };
}

export interface PokemonAbility {
    ability: {
        name: string;
    };
}

export interface EvolutionChain {
    species: {
        name: string;
        url: string;
    };
    evolves_to: EvolutionChain[];
}

export interface EvolutionChainResponse {
    chain: EvolutionChain;
}

export interface Species {
    evolution_chain: {
        url: string;
    };
}

export interface PokemonEvolutions {
    id: number,
    name: string,
    imageURL: string
    level?: number
}