
import {  Middleware, UnknownAction } from "@reduxjs/toolkit";
import { RootState } from "..";

export const localStorageMiddleware: Middleware =
  (store) => (next) => (action) => {

    const result = next(action);

    if (
      typeof action === 'object' &&
      action !== null &&
      'type' in action &&
      (action as UnknownAction).type === 'pokemons/toggleFavorite'
    ) {
      const { pokemons } = store.getState() as RootState;

      localStorage.setItem(
        'favorite-pokemons',
        JSON.stringify(pokemons.favorites)
      );
    }

    return result;
  };




