import { APIRequestContext, APIResponse } from '@playwright/test';
import { BaseAPI } from './BaseAPI';

export class PostsAPI extends BaseAPI {
  constructor(request: APIRequestContext, baseURL: string) {
    super(request, baseURL);
  }

  async getAll(): Promise<APIResponse> {
    return this.request.get(this.url('/posts'));
  }

  async getById(id: number): Promise<APIResponse> {
    return this.request.get(this.url(`/posts/${id}`));
  }

  async create(data: any): Promise<APIResponse> {
    return this.request.post(this.url('/posts'), { data });
  }

  async update(id: number, data: any): Promise<APIResponse> {
    return this.request.put(this.url(`/posts/${id}`), { data });
  }

  async delete(id: number): Promise<APIResponse> {
    return this.request.delete(this.url(`/posts/${id}`));
  }
}
