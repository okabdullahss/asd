import { APIRequestContext, APIResponse } from '@playwright/test';

export class BaseAPI {
  protected request: APIRequestContext;
  protected baseURL: string;

  constructor(request: APIRequestContext, baseURL: string) {
    this.request = request;
    this.baseURL = baseURL.replace(/\/$/, '');
  }

  protected url(path: string) {
    if (!path.startsWith('/')) path = '/' + path;
    return `${this.baseURL}${path}`;
  }

  protected async parseJson(resp: APIResponse) {
    try {
      return await resp.json();
    } catch (e) {
      return undefined;
    }
  }
}
