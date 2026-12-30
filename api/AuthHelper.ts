
import { APIRequestContext } from '@playwright/test';

export class AuthHelper {

  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getAccessToken(): Promise<string> {

    const username = process.env.DUMMYJSON_USERNAME;
    const password = process.env.DUMMYJSON_PASSWORD;

    if (!username || !password) {
      throw new Error('API credentials are missing from environment variables');
    }

    const response = await this.request.post(
      'https://dummyjson.com/auth/login',
      {
        data: {
          username,
          password,
          expiresInMins: 30
        }
      }
    );

    if (!response.ok()) {
      throw new Error(
        `Authentication failed: ${response.status()}`
      );
    }

    const responseBody = await response.json();

    return responseBody.accessToken;
  }
}
