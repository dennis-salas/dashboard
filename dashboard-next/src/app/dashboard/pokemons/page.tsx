import { PokemonGrid } from "@/src/pokemons";
import { PokemonsResponse } from "@/src/pokemons/interfaces/pokemons-response";
import { SimplePokemon } from "@/src/pokemons/interfaces/simple-pokemons";


const getPokemons = async (limit= 20, offset = 0): Promise<SimplePokemon[]> => {
    'use cache';

    const data: PokemonsResponse = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
    ).then((response) => response.json());
    const pokemons = data.results.map( pokemon => ({
        id: parseInt(pokemon.url.split('/').at(-2) || '0'),
        name: pokemon.name,
    }))

    //throw new Error('Error al obtener los pokemons');
    return pokemons;
}
export default async function PokemonsPage() {
    const pokemons = await getPokemons(151,0);
  return (
    <div className="flex flex-wrap items-center justify-center w-full h-full gap-4">
       <span className="w-full text-center text-2xl font-bold text-slate-300">Listado de Pokemons estaticos</span>
        <PokemonGrid pokemons={pokemons} />
    </div>
  );
}