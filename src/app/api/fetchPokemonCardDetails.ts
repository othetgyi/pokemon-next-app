import {postRequest} from "./axios";

export const getPokemonCardDetailsQuery = (name: string) => ({
    operationName: "fetchPokemonCardDetails",
    query: `query fetchPokemonCardDetails($name: String!) {
      pokemon(name: $name) {
          id
          name
        types {
          type {
          name
           }
          slot
          }
        }
      }
    `,
    variables: {
        name,
    },
});

export const fetchPokemonCardDetails = async (name: string) => {
    try {
        const response = await postRequest(
            "https://graphql-pokeapi.graphcdn.app/",
            getPokemonCardDetailsQuery(name),
            {
                "content-type": "application/json",
            }
        );

        if (!response?.data?.pokemon) {
            throw new Error(`No data returned for Pokemon: ${name}`)
        }

        return response;
    } catch (error) {
        throw new Error(
            `Failed to fetch card details for ${name}: ${error instanceof Error ? error.message : 'Unknown error'}`
        );
    }
}
