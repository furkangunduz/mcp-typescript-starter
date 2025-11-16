import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { getWeatherHandler, getWeatherSchema } from './weather';

export function registerTools(server: McpServer): void {
  server.registerTool(
    'get-weather',
    {
      title: 'Get Weather',
      description: 'Get the current weather',
      inputSchema: getWeatherSchema.shape,
    },
    getWeatherHandler
  );
}
