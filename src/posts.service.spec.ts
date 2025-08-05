import { Post, PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;
  const post: Omit<Post, 'id' | 'date'> = {
    text: 'Mocked post',
  };

  beforeEach(() => {
    postsService = new PostsService();
  });

  it('should add a new post', () => {
    const newPost = postsService.create(post);

    expect(newPost).toHaveProperty('id');
    expect(newPost).toHaveProperty('date');
    expect(newPost.text).toBe('Mocked post');

    const allPosts = postsService['posts'];
    expect(allPosts).toHaveLength(1);
    expect(allPosts).toContainEqual(newPost);
  });

  it('should find an existing post', () => {
    const existingPost = postsService.create(post);
    const foundPost = postsService.find(existingPost.id);
    
    expect(foundPost).toEqual(existingPost);
  });

  it('should return undefined for a non-existent post', () => {
    const nonExistentPost = postsService.find('999');
    expect(nonExistentPost).toBeUndefined();
  });
});
