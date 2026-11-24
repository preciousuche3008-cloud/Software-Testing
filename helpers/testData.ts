export interface User {
    username: string;
    email: string;
    password: string;
}

export interface Article {
    title: string;
    description: string;
    body: string;
    tags: string;
}

function uniqueId() {
    return `${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

export function uniqueUser(): User {
    const id = uniqueId();
    return {
        username: `user${id}`,
        email: `user${id}@example.com`,
        password: 'Password123!',
    };
}

export function uniqueArticle(): Article {
    const id = uniqueId();
    return {
        title: `Test article ${id}`,
        description: 'A short description',
        body: 'This is the body of the article.',
        tags: 'Testing '
    };
}
