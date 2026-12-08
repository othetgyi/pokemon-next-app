"use client";

import {PokemonPageDetails} from "@/app/api/fetchPokemonPageDetails";
import Label from "@/app/components/Label";


export const PokemonStats = ({details}: { details: PokemonPageDetails }) => {


    return (
        <div className="flex flex-wrap justify-center gap-1.5 mt-3">
            <div>Weight: {details.weight}</div>
            <div>Height: {details.height}</div>
            <div>Abilities:
                {details.pokemonabilities ? details.pokemonabilities.map((a) => (
                    <div key={a.ability.name}>{a.ability.name}</div>)) : null}</div>
            {details.pokemontypes ? details.pokemontypes.map((typeObj) => {
                return (
                    <div className="p-1" key={typeObj.type.name}>
                        <Label type={typeObj.type.name}/>
                    </div>
                );
            }) : null}
        </div>
    )

}
