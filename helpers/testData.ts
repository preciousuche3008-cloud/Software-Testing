export type User = {
  username: string;
  email: string;
  password: string;
};

export type Article = {
  title: string;
  description: string;
  body: string;
};

export function uniqueUser(): User {
  const id = Date.now();
  return {
    username: `user${id}`,
    email: `user${id}@example.com`,
    password: 'Password123!',
  };
}

export function uniqueArticle(): Article {
  const id = Date.now();
  return {
    title: `Test article ${id}`,
    description: 'A short description',
    body: 'This is the body of the article.',
  };
}