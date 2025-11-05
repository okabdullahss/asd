import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from './BaseAPI';

export class AlbumsAPI extends BaseAPI {
  constructor(request: APIRequestContext, baseURL: string) {
    super(request, baseURL);
  }

  async getAll() {
    return this.request.get(this.url('/albums'));
  }

  async getById(id: number) {
    return this.request.get(this.url(`/albums/${id}`));
  }

  async create(data: any) {
    return this.request.post(this.url('/albums'), { data });
  }
}
