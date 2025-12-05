import { createPost } from '@/lib/posts';
import { redirect } from 'next/navigation';

export const metadata = {
    title: 'Create Post',
    description: 'Write a new blog post.',
};

export default function CreatePostPage() {
    async function submitPost(formData: FormData) {
        'use server';

        const title = formData.get('title') as string;
        const slug = formData.get('slug') as string;
        const excerpt = formData.get('excerpt') as string;
        const content = formData.get('content') as string;

        if (!title || !slug || !excerpt || !content) {
            return;
        }

        await createPost({
            title,
            slug,
            excerpt,
            content,
            date: new Date().toISOString().split('T')[0],
        });

        redirect('/posts');
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Write a New Post</h1>
                <p className="text-slate-600 dark:text-slate-400">Share your thoughts with the world.</p>
            </div>

            <form action={submitPost} className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        required
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-900 dark:text-white placeholder-slate-400"
                        placeholder="Enter post title"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="slug" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                            Slug
                        </label>
                        <input
                            type="text"
                            id="slug"
                            name="slug"
                            required
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-900 dark:text-white placeholder-slate-400"
                            placeholder="enter-post-slug"
                        />
                    </div>

                    <div>
                        <label htmlFor="date" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                            Date (Auto)
                        </label>
                        <input
                            type="text"
                            disabled
                            value={new Date().toLocaleDateString()}
                            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 cursor-not-allowed"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="excerpt" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Excerpt
                    </label>
                    <textarea
                        id="excerpt"
                        name="excerpt"
                        required
                        rows={3}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-900 dark:text-white placeholder-slate-400 resize-none"
                        placeholder="Brief summary of the post..."
                    />
                </div>

                <div>
                    <label htmlFor="content" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Content (HTML)
                    </label>
                    <textarea
                        id="content"
                        name="content"
                        required
                        rows={12}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-mono text-sm text-slate-900 dark:text-white placeholder-slate-400"
                        placeholder="<p>Write your content here...</p>"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 active:scale-[0.98]"
                >
                    Publish Post
                </button>
            </form>
        </div>
    );
}
