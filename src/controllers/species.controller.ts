// src/controllers/species.controller.ts
import { Request, Response } from 'express';
import { createSpeciesService, getSpeciesService, getSpeciesStatsService } from '../services/species.service';

export const createSpecies = async (req: Request, res: Response) => {
  try {
    // 1. Pega os dados que o usuário enviou no JSON
    const { commonName, scientificName, category, latitude, longitude } = req.body;

    // 2. Manda o Service fazer o trabalho pesado
    const species = await createSpeciesService({
      commonName,
      scientificName,
      category,
      latitude,
      longitude,
    });

    // 3. Devolve sucesso com Status 201 (Created - Padrão Ouro HTTP)
    res.status(201).json(species);
  } catch (error) {
    // Se algo der errado (ex: banco caiu), devolve erro 500
    console.error(error);
    res.status(500).json({ error: 'Erro interno ao cadastrar a espécie.' });
  }
};

export const getSpecies = async (req: Request, res: Response) => {
  try {
    // Pega os filtros da URL (ex: ?category=Ave&name=Arara)
    const { category, name } = req.query;
    
    const species = await getSpeciesService(category as string, name as string);
    res.status(200).json(species);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar espécies." });
  }
};

export const getSpeciesStats = async (req: Request, res: Response) => {
  try {
    const stats = await getSpeciesStatsService();
    // Formata a resposta para ficar mais bonita
    const formattedStats = stats.map(stat => ({
      categoria: stat.category,
      quantidade: stat._count.category
    }));
    
    res.status(200).json(formattedStats);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar estatísticas." });
  }
};