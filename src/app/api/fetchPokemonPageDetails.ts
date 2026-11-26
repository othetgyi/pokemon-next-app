import {postRequest} from "@/app/api/axios";

export type Details = {
    name: string;
    id: number;
    height: number;
    weight: number;
    pokemonabilities: [
        {
            ability: {
                name: string;
            }
        }
    ];
    pokemontypes: {
        type: {
            name: string;
        }
    }[];
    pokemonstats: [
        {
            base_stat: number;
            stat: {
                name: string;
            }
        }
    ];
    pokemonspecy: {
        pokemonspeciesnames: [
            {
                genus: string;
            }
        ]
    }
};
export const getPokemonPageDetailsQuery = (name: string) => ({
    operationName: "getPokemonPageDetails",
    query: `query getPokemonPageDetails($name: String!) {
  pokemon(where: { name: { _eq: $name } }) {
    name
    height
    weight
    pokemonabilities {
      ability {
        name
      }
      is_hidden
    }
    pokemontypes {
      type {
        name
      }
    }
    pokemonstats {
      base_stat
      stat {
        name
      }
    }
    pokemonspecy {
      gender_rate
      pokemonspeciesnames(where: { language: { name: { _eq: "en" } } }) {
        genus
      }
    }
  }
}
        `,
    variables: {
        name,
    },
});

export const fetchPokemonPageDetails = async (name: string) => {
    try {
        const response = await postRequest(
            "https://graphql.pokeapi.co/v1beta2",
            getPokemonPageDetailsQuery(name),
            {
                "content-type": "application/json",
            }
        )
        console.log("GraphQL response", response);

        if (!response?.data?.pokemon?.length) {
            throw new Error(`No data returned for Pokemon: ${name}${response?.errors ? ` - ${JSON.stringify(response.errors)}` : ''}`)
        }

        return response;
    } catch (error) {
        throw new Error(
            `Failed to fetch details for ${name}: ${error instanceof Error ? error.message : 'Unknown error'}`
        )

    }
}
