import { getPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export const metadata = {
    title: 'All Posts',
    description: 'Read all my latest thoughts and tutorials.',
};

export default async function PostsPage() {
    const posts = await getPosts();

    return (
        <div className="space-y-8">
            <header className="mb-12">
                <h1 className="text-4xl font-bold mb-4">All Posts</h1>
                <p className="text-xl text-gray-600">
                    Everything I've written so far.
                </p>
            </header>

            <div className="space-y-12">
                {posts.map((post) => (
                    <PostCard key={post.slug} post={post} />
                ))}
            </div>
        </div>
    );
}
