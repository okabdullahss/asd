import { APIRequestContext } from '@playwright/test';
import { BaseAPI } from './BaseAPI';

export class CommentsAPI extends BaseAPI {
  constructor(request: APIRequestContext, baseURL: string) {
    super(request, baseURL);
  }

  async getAll() {
    return this.request.get(this.url('/comments'));
  }

  async getById(id: number) {
    return this.request.get(this.url(`/comments/${id}`));
  }

  async getByPostId(postId: number) {
    return this.request.get(this.url(`/comments?postId=${postId}`));
  }

  async create(data: any) {
    return this.request.post(this.url('/comments'), { data });
  }
}
