import fs from 'fs/promises';
import path from 'path';

export interface Post {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
}

const postsFilePath = path.join(process.cwd(), 'data', 'posts.json');

export async function getPosts(): Promise<Post[]> {
    try {
        const data = await fs.readFile(postsFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
    const posts = await getPosts();
    return posts.find((post) => post.slug === slug);
}

export async function createPost(post: Post): Promise<void> {
    const posts = await getPosts();
    posts.push(post);
    await fs.writeFile(postsFilePath, JSON.stringify(posts, null, 2));
}
