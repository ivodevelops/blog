import Link from 'next/link';
import { Post } from '@/lib/posts';

interface PostCardProps {
    post: Post;
}

export default function PostCard({ post }: PostCardProps) {
    return (
        <Link href={`/posts/${post.slug}`} className="block group">
            <article className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mb-3">
                    <time dateTime={post.date} className="font-medium">
                        {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </time>
                    <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                    <span>Article</span>
                </div>

                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {post.title}
                </h2>

                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {post.excerpt}
                </p>

                <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-medium text-sm group-hover:underline decoration-2 underline-offset-2">
                    Read article
                    <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </div>
            </article>
        </Link>
    );
}
