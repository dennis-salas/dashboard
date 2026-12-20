'use client'
import { useAppSelector } from "@/src/store"
import { PokemonGrid } from "./PokemonGrid"
import { IoHeartOutline } from "react-icons/io5";

export const FavoriteGrid = () => {
    const pokemons = useAppSelector((state) => state.pokemons.favorites)
    const pokemonsArray = Object.values(pokemons);
  return (
    <>
    {
        pokemonsArray.length === 0 
        ? <NoFavorites/>
        : <PokemonGrid pokemons={pokemonsArray} />
    }
    </>
  )
}


export const NoFavorites = () => {
  return (
    <div className="flex flex-col h-[50vh] items-center justify-center">
      <IoHeartOutline size={100} className="text-red-500"/>
      <span>No hay favoritos</span>
    </div>
  )
}

