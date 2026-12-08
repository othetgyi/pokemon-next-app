'use client';

import * as React from 'react';
import Image from "next/image";
import {useParams} from "next/navigation";
import {PokemonStats} from "@/app/components/PokemonStats";
import {useEffect, useState} from "react";
import {PokemonPageDetails, fetchPokemonPageDetails} from "@/app/api/fetchPokemonPageDetails";
import {fetchImageUrl} from "@/app/api/fetchImageUrl";


export const PokemonDetails = () => {
    const {name} = useParams<{ name: string }>();
    const [details, setDetails] = useState<PokemonPageDetails>();
    const [image, setImage] = useState<string>();

    useEffect(() => {
        if (!name) return;
        const load = async () => {
            try {
                const [response, imageUrl] = await Promise.all([
                    fetchPokemonPageDetails(name),
                    fetchImageUrl(name),
                ]);
                setDetails(response.data.pokemon[0]);
                setImage(imageUrl);
            } catch (error) {
                console.error(error);
            }
        };
        load();
    }, [name]);
    return (
        <div className="flex flex-col items-center max-w-7xl mx-auto p-4">
            <div className="text-3xl font-bold flex justify-center">
                <h3 className={"text-xl font-semibold text-gray-800 mt-3 capitalize tracking-tight"}>{details?.name}</h3>
            </div>
            <div className="flex justify-center bg-gray-50 rounded-full p-3">
                {image && <Image
                    alt={`Image of ${details?.name}`}
                    src={image}
                    width={150}
                    height={150}
                    className="size-28"
                />}
                {details && <PokemonStats details={details}/>}
            </div>
        </div>
    )
}
