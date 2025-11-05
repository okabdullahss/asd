import fs from 'fs';
import path from 'path';
import { test as base, APIRequestContext, expect } from '@playwright/test';
import { PostsAPI } from '../../src/apis/PostsAPI';
import { CommentsAPI } from '../../src/apis/CommentsAPI';
import { AlbumsAPI } from '../../src/apis/AlbumsAPI';
import { PhotosAPI } from '../../src/apis/PhotosAPI';
import { TodosAPI } from '../../src/apis/TodosAPI';
import { UsersAPI } from '../../src/apis/UsersAPI';

type TestFixtures = {
  postsAPI: PostsAPI;
  commentsAPI: CommentsAPI;
  albumsAPI: AlbumsAPI;
  photosAPI: PhotosAPI;
  todosAPI: TodosAPI;
  usersAPI: UsersAPI;
  cfg: any;
};

const configPath = path.resolve(__dirname, '../../config/jsonplaceholder.json');
const raw = fs.readFileSync(configPath, 'utf-8');
const cfg = JSON.parse(raw);

export const test = base.extend<TestFixtures>({
  cfg: async ({}, use: (value: any) => Promise<void>) => {
    await use(cfg);
  },

  postsAPI: async ({ request }, use: (v: PostsAPI) => Promise<void>) => {
    await use(new PostsAPI(request as APIRequestContext, cfg.baseURL));
  },

  commentsAPI: async ({ request }, use: (v: CommentsAPI) => Promise<void>) => {
    await use(new CommentsAPI(request as APIRequestContext, cfg.baseURL));
  },

  albumsAPI: async ({ request }, use: (v: AlbumsAPI) => Promise<void>) => {
    await use(new AlbumsAPI(request as APIRequestContext, cfg.baseURL));
  },

  photosAPI: async ({ request }, use: (v: PhotosAPI) => Promise<void>) => {
    await use(new PhotosAPI(request as APIRequestContext, cfg.baseURL));
  },

  todosAPI: async ({ request }, use: (v: TodosAPI) => Promise<void>) => {
    await use(new TodosAPI(request as APIRequestContext, cfg.baseURL));
  },

  usersAPI: async ({ request }, use: (v: UsersAPI) => Promise<void>) => {
    await use(new UsersAPI(request as APIRequestContext, cfg.baseURL));
  },
});

export { expect };
