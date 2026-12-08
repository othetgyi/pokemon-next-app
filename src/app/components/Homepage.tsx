"use client";

import {useState, useEffect} from "react";
import {fetchPokemonList, Pokemon} from "@/app/api/fetchPokemonList";
import {fetchPokemonCardDetails} from "@/app/api/fetchPokemonCardDetails";
import {fetchImageUrl} from "@/app/api/fetchImageUrl";
import {fetchPokemonByType} from "@/app/api/fetchPokemonByType";
import Image from "next/image";
import Grid from "./Grid";
import Button from "./Button";
import SearchBar from "./SearchBar";
import validateInput from "../utils/validateInput";
import PokemonTypeFilter from "@/app/components/PokemonTypeFilter";

export type PokemonType = {
  id: number;
  name: string;
}
const Homepage = () => {
  const [pokemonData, setPokemonData] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [isValid, setIsValid] = useState(true);
  const [pageError, setPageError] = useState("");
  const [searchError, setSearchError] = useState("");
  const [filterError, setFilterError] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [pokemonTypesFound, setPokemonTypesFound] = useState<PokemonType[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const fetchPokemonDataAndDetails = async () => {
    try {
      const pokemonList = await fetchPokemonList(offset);

      const pokemonDetails = await Promise.all(
          pokemonList.map((pokemon: Pokemon) =>
              fetchPokemonCardDetails(pokemon.name)
              .catch(error => {
                console.error(`Failed to fetch ${pokemon.name}:`, error);
                return null;
              })
          )
      );
      const combinedPokemonData = pokemonList
      .map((pokemon: Pokemon, index: number) => {
        const details = pokemonDetails[index];
        if (!details || !details.data || !details.data.pokemon) {
          return null;
        }
        return {
          ...pokemon,
          types: details.data.pokemon.types || null,
        }
      })
      .filter((pokemon: Pokemon) => pokemon !== null);
      setPokemonData((prevData) => [...prevData, ...combinedPokemonData]);
      setPageError("");
    } catch (error) {
      setPageError("Failed to fetch Pokemon data");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPokemonDataAndDetails();
  }, [offset]);

  const handleClick = () => {
    setOffset((prevOffset) => prevOffset + 12);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSearching) return;

    const formData = new FormData(event.currentTarget);
    const pokemonName = formData.get("search") as string;
    const {isValid, message} = validateInput(pokemonName);
    setIsValid(isValid);
    setSearchError(message);
    if (!isValid) return;

    setSearchError("");
    setIsSearching(true);

    try {
      const result = await fetchPokemonCardDetails(pokemonName);
      const pokemonImage = await fetchImageUrl(result.data.pokemon.name);
      result.data.pokemon.dreamworld = pokemonImage;
      setPokemonData([result.data.pokemon]);
      setPageError("");
    } catch (error) {
      setPageError("Something went wrong, please try again");
      console.error(error);
    } finally {
      setIsSearching(false);
    }

    setSearchTerm("");
  };

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    if (!isValid) {
      setIsValid(true);
      setSearchError("");
    }
  }

  const filterOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const type = event.target.value;
    setSelectedTypes(currentPokemonTypesArray => currentPokemonTypesArray.includes(type) ? currentPokemonTypesArray.filter(pokemonType => pokemonType !== type) : [...currentPokemonTypesArray, type]);
  }

  const filterPokemonByType = async () => {
    if (selectedTypes.length === 0) return;
    if (selectedTypes.length > 3) {
      setFilterError("Please select up to 3 types only");
      return;
    }

    setFilterError("");

    try {
      const pokemonListByType = await fetchPokemonByType(selectedTypes);
      console.log("***pokemonListByType***", pokemonListByType)
      if (pokemonListByType.data.pokemon.length < 1) {
        setFilterError("No Pokemon were found with those types")
      }
      setPokemonTypesFound(pokemonListByType.data.pokemon);

      try {
        const pokemonTypeListDetails = await Promise.all(pokemonListByType.data.pokemon.map(async (pokemon: PokemonType) => {
          const details = await fetchPokemonCardDetails(pokemon.name);
          const dreamworld = await fetchImageUrl(details.data.pokemon.name);
          return {...details.data.pokemon, dreamworld}
        }));
        console.log("***pokemonTypeListDetails", pokemonTypeListDetails);
        setPokemonData(pokemonTypeListDetails);

      } catch (fetchDetailsError) {
        console.error(fetchDetailsError);
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
      <div className="flex flex-col items-center max-w-7xl mx-auto p-4">
        <div className="flex items-center justify-center py-6">
          <Image
              alt="Pokemon logo"
              src="/pokemon_logo.svg"
              width={400}
              height={160}
              className="drop-shadow-xl"
          />
        </div>
        <div className="flex flex-col md:flex-row justify-between w-full gap-6 items-stretch">
          <div className="w-full md:flex-1">
            <PokemonTypeFilter onChange={filterOnChange} selectedTypes={selectedTypes}
                               onFilter={filterPokemonByType}
                               filterError={filterError}/>
          </div>
          <div className="w-full md:flex-1 flex flex-col justify-center">
            <SearchBar handleSubmit={handleSubmit}
                       onChange={onChange}
                       value={searchTerm}
                       isValid={isValid}
                       error={searchError}
                       isSearching={isSearching}
            />
          </div>
        </div>
        {pageError && (
            <div
                className="mt-3 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-md px-3 py-2"
                role="alert">
              {pageError}
            </div>
        )}
        <Grid pokemonData={pokemonData}/>
        <div className={"flex justify-center mt-4"}>
          {pokemonTypesFound.length === 0 ?
              <Button text="Load more Pokemon" type="button" ariaLabel="Get more Pokemon button"
                      onClick={handleClick}/> : null}
        </div>
      </div>
  );
};

export default Homepage;
