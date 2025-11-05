import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from './BaseAPI';

export class PhotosAPI extends BaseAPI {
  constructor(request: APIRequestContext, baseURL: string) {
    super(request, baseURL);
  }

  async getAll() {
    return this.request.get(this.url('/photos'));
  }

  async getById(id: number) {
    return this.request.get(this.url(`/photos/${id}`));
  }

  async create(data: any) {
    return this.request.post(this.url('/photos'), { data });
  }
}
