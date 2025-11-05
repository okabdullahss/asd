import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from './BaseAPI';

export class UsersAPI extends BaseAPI {
  constructor(request: APIRequestContext, baseURL: string) {
    super(request, baseURL);
  }

  async getAll() {
    return this.request.get(this.url('/users'));
  }

  async getById(id: number) {
    return this.request.get(this.url(`/users/${id}`));
  }

  async create(data: any) {
    return this.request.post(this.url('/users'), { data });
  }
}
