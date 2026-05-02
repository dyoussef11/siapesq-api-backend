// src/services/species.service.ts
import prisma from '../config/prisma';
import { getWeatherByCoordinates } from './weather.service'; // Importe o serviço de clima

interface CreateSpeciesData {
  commonName: string;
  scientificName: string;
  category: string;
  latitude: number;
  longitude: number;
}

export const createSpeciesService = async (data: CreateSpeciesData) => {
  
  // 1. Antes de salvar, busca a temperatura usando as coordenadas
  const currentTemperature = await getWeatherByCoordinates(data.latitude, data.longitude);

  // 2. Salva no banco de dados incluindo a temperatura
  const newSpecies = await prisma.species.create({
    data: {
      commonName: data.commonName,
      scientificName: data.scientificName,
      category: data.category,
      latitude: data.latitude,
      longitude: data.longitude,
      temperature: currentTemperature, // Adiciona o dado externo aqui!
    },
  });

  return newSpecies;
};

// Busca espécies, aceitando filtros opcionais
export const getSpeciesService = async (category?: string, name?: string) => {
  return await prisma.species.findMany({
    where: {
      
      category: category ? { equals: category, mode: 'insensitive' } : undefined,
      
      commonName: name ? { contains: name, mode: 'insensitive' } : undefined,
    },
  });
};


export const getSpeciesStatsService = async () => {
  return await prisma.species.groupBy({
    by: ['category'],
    _count: { category: true },
  });
};