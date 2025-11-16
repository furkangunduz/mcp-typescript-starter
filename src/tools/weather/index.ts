import { z } from 'zod';
import type { ToolResponse } from '../../types/common.js';
import { makeRequest } from '../../utils/http.js';

export const getWeatherSchema = z.object({
  latitude: z.number().describe('The latitude of the location'),
  longitude: z.number().describe('The longitude of the location'),
});

export type GetWeatherInput = z.infer<typeof getWeatherSchema>;

export async function getWeatherHandler(params: GetWeatherInput): Promise<ToolResponse> {
  let url = `https://api.open-meteo.com/v1/forecast?latitude=${params.latitude}&longitude=${params.longitude}&current=temperature_2m,wind_speed_10m`;
  const response = await makeRequest('GET', url);

  if (response.status !== 200) {
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${response.status}`,
        },
      ],
    };
  }

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(response.data),
      },
    ],
  };
}
