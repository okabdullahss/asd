import { test, expect } from './fixtures/apiFixtures';

test.describe('JSONPlaceholder API - smoke suite', () => {
  test('Posts: GET /posts should return 200 and an array; POST /posts should return 201', async ({ postsAPI, cfg }) => {
    const getResp = await postsAPI.getAll();
    expect(getResp.status()).toBe(200);
    const getBody = await getResp.json();
    expect(Array.isArray(getBody)).toBeTruthy();

    const createResp = await postsAPI.create(cfg.sampleData.posts);
    expect(createResp.status()).toBe(201);
    const created = await createResp.json();
    expect(created).toHaveProperty('id');
  });

  test('Comments: GET /comments and POST /comments', async ({ commentsAPI, cfg }) => {
    const getResp = await commentsAPI.getAll();
    expect(getResp.status()).toBe(200);
    const body = await getResp.json();
    expect(Array.isArray(body)).toBeTruthy();

    const postResp = await commentsAPI.create(cfg.sampleData.comments);
    expect(postResp.status()).toBe(201);
    const created = await postResp.json();
    expect(created).toHaveProperty('id');
  });

  test('Albums: GET /albums and POST /albums', async ({ albumsAPI, cfg }) => {
    const getResp = await albumsAPI.getAll();
    expect(getResp.status()).toBe(200);
    const body = await getResp.json();
    expect(Array.isArray(body)).toBeTruthy();

    const postResp = await albumsAPI.create(cfg.sampleData.albums);
    expect(postResp.status()).toBe(201);
    const created = await postResp.json();
    expect(created).toHaveProperty('id');
  });

  test('Photos: GET /photos and POST /photos', async ({ photosAPI, cfg }) => {
    const getResp = await photosAPI.getAll();
    expect(getResp.status()).toBe(200);
    const body = await getResp.json();
    expect(Array.isArray(body)).toBeTruthy();

    const postResp = await photosAPI.create(cfg.sampleData.photos);
    expect(postResp.status()).toBe(201);
    const created = await postResp.json();
    expect(created).toHaveProperty('id');
  });

  test('PostComments: GET /posts/1/comments and POST /comments with postId', async ({ commentsAPI, cfg }) => {
    const getResp = await commentsAPI.getByPostId(1);
    expect(getResp.status()).toBe(200);
    const body = await getResp.json();
    expect(Array.isArray(body)).toBeTruthy();

    const data = { ...cfg.sampleData.comments, postId: 1 };
    const postResp = await commentsAPI.create(data);
    expect(postResp.status()).toBe(201);
    const created = await postResp.json();
    expect(created).toHaveProperty('id');
  });

  test('Todos: GET /todos and POST /todos', async ({ todosAPI, cfg }) => {
    const getResp = await todosAPI.getAll();
    expect(getResp.status()).toBe(200);
    const body = await getResp.json();
    expect(Array.isArray(body)).toBeTruthy();

    const postResp = await todosAPI.create(cfg.sampleData.todos);
    expect(postResp.status()).toBe(201);
    const created = await postResp.json();
    expect(created).toHaveProperty('id');
  });

  test('Users: GET /users and POST /users', async ({ usersAPI, cfg }) => {
    const getResp = await usersAPI.getAll();
    expect(getResp.status()).toBe(200);
    const body = await getResp.json();
    expect(Array.isArray(body)).toBeTruthy();

    const postResp = await usersAPI.create(cfg.sampleData.users);
    expect(postResp.status()).toBe(201);
    const created = await postResp.json();
    expect(created).toHaveProperty('id');
  });
});
