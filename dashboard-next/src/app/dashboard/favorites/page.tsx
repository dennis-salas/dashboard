import { FavoriteGrid } from "@/src/pokemons/components/FavoriteGrid";

export const metadata = {
    title: 'Favoritos',
    description: 'Listado de Pokemons favoritos',
  }

export default async function PokemonsPage() {
  return (
    <div className="flex flex-wrap items-center justify-center w-full h-full gap-4">
       <span className="w-full text-center text-2xl font-bold text-blue-500">Pokemons favoritos Global State</span>
        <FavoriteGrid />
    </div>
  );
}
