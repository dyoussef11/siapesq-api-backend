// src/services/weather.service.ts

export const getWeatherByCoordinates = async (latitude: number, longitude: number): Promise<number | null> => {
  try {
    // Monta a URL da API do Open-Meteo com as coordenadas dinâmicas
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Falha ao comunicar com a API de clima');
    }

    const data = await response.json();
    
    return data.current_weather.temperature;
    
  } catch (error) {
    console.error("⚠️ Erro ao buscar clima externo:", error);
    
    return null; 
  }
};