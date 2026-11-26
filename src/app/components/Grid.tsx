import * as React from "react";
import Link from "next/link";
import Card from "./Card";

export interface PokemonData {
  id: number;
  name: string;
  dreamworld: string;
  types: {
    type: {
      name: string;
    };
    slot: number;
  }[];
}

interface GridProps {
  pokemonData: PokemonData[];
}

const Grid: React.FC<GridProps> = ({pokemonData}) => {
  return (
      <div className="py-4 flex flex-wrap justify-between gap-6 max-w-7xl mx-auto">
        {pokemonData.map((pokemon) => {
          return (
              <Link href={`/pokemon/${pokemon.name}`} key={pokemon.id}>
                <Card
                    key={pokemon.id}
                    pokemonName={pokemon.name}
                    image={pokemon.dreamworld}
                    types={pokemon.types}
                />
              </Link>
          );
        })}
      </div>
  );
};

export default Grid;
