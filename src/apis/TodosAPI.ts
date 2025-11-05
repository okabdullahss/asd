import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from './BaseAPI';

export class TodosAPI extends BaseAPI {
  constructor(request: APIRequestContext, baseURL: string) {
    super(request, baseURL);
  }

  async getAll() {
    return this.request.get(this.url('/todos'));
  }

  async getById(id: number) {
    return this.request.get(this.url(`/todos/${id}`));
  }

  async create(data: any) {
    return this.request.post(this.url('/todos'), { data });
  }

  async update(id: number, data: any) {
    return this.request.put(this.url(`/todos/${id}`), { data });
  }
}
