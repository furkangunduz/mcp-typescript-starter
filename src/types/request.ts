export type RequestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export type RequestOptions = {
  headers?: Record<string, string>;
  [key: string]: unknown;
};

export type RequestResponse = {
  status: number;
  data?: unknown;
  headers?: Record<string, string>;
  error?: string;
};

