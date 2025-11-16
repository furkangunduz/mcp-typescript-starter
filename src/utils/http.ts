import type { RequestMethod, RequestOptions, RequestResponse } from '../types/request';

export async function makeRequest(
  method: RequestMethod,
  url: string,
  data: unknown = null,
  options: RequestOptions = {}
): Promise<RequestResponse> {
  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  const { headers: _, ...otherOptions } = options;
  Object.assign(config, otherOptions);

  if (data) {
    config.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, config);
    const result = await response.text();

    let jsonResult: unknown;
    try {
      jsonResult = JSON.parse(result);
    } catch {
      jsonResult = result;
    }

    return {
      status: response.status,
      data: jsonResult,
      headers: Object.fromEntries(response.headers.entries()),
    };
  } catch (error) {
    return {
      status: 0,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
