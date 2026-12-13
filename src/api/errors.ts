export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function parseApiError(response: Response): Promise<ApiError> {
  try {
    const body = (await response.json()) as { message?: string };
    return new ApiError(body.message || response.statusText, response.status);
  } catch {
    return new ApiError(response.statusText, response.status);
  }
}
