// src/schemas/species.schema.ts
import { z } from 'zod';

export const createSpeciesSchema = z.object({
  body: z.object({
    commonName: z.string({ 
      message: "O nome comum é obrigatório e deve ser texto." 
    }).min(2, "O nome comum deve ter pelo menos 2 caracteres."),
    
    scientificName: z.string({ 
      message: "O nome científico é obrigatório e deve ser texto." 
    }).min(2, "O nome científico deve ter pelo menos 2 caracteres."),
    
    category: z.string({ 
      message: "A categoria é obrigatória (ex: Ave, Mamífero, Planta)." 
    }),
    
    latitude: z.number({ 
      message: "A latitude é obrigatória e deve ser um valor numérico." 
    }),
    
    longitude: z.number({ 
      message: "A longitude é obrigatória e deve ser um valor numérico." 
    })
  })
});