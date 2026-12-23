import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticle, getArticleComments } from '@/lib/api';
import { CommentForm, EditablePost } from './PostControls';
import { toggleLike } from './actions';
import styles from './page.module.css';

function elapsedTime(date) {
  const minutes = Math.floor((Date.now() - Date.parse(date)) / 60000);
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}시간 전`;
  return `${Math.floor(minutes / 1440)}일 전`;
}

function Author({ post, comment = false }) {
  return (
    <div className={styles.author}>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="#d1d5db" />
        <path fill="white" d="M5 21Q2 16 8 12Q8 4 15 8H17Q24 4 24 12Q30 16 27 21L22 32H10Z" />
        <g fill="#d1d5db">
          <circle cx="12" cy="18" r="2.5" />
          <circle cx="20" cy="18" r="2.5" />
        </g>
      </svg>
      <div>
        {post.writer.nickname}
        <time dateTime={post.createdAt}>
          {comment ? elapsedTime(post.createdAt) : post.createdAt.slice(0, 10).replaceAll('-', '. ')}
        </time>
      </div>
    </div>
  );
}

export default async function Article({ params }) {
  const { id } = await params;
  const article = await getArticle(id);
  if (!article) notFound();
  const comments = await getArticleComments(article.id, Number.MAX_SAFE_INTEGER);

  return (
    <main className={styles.detail}>
      <article>
        <EditablePost articleId={article.id} post={article}>
          <h1>{article.title}</h1>
          <div className={styles.info}>
            <Author post={article} />
            <form action={toggleLike.bind(null, article.id)}>
              <button className={styles.like} aria-pressed={article.isLiked} aria-label={`좋아요 ${article.likeCount}개`}>
                <svg width="28" height="28" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 21 3.5 13C-2 6.5 6 0 12 6.5 18 0 26 6.5 20.5 13Z" />
                </svg>
                {article.likeCount}
              </button>
            </form>
          </div>
          <p>{article.content}</p>
        </EditablePost>
      </article>
      <CommentForm articleId={article.id} />
      <section aria-label="댓글 목록">
        {comments.map((comment) => (
          <article key={comment.id} className={styles.comment}>
            <EditablePost articleId={article.id} post={comment} commentId={comment.id}>
              <p>{comment.content}</p>
              <Author post={comment} comment />
            </EditablePost>
          </article>
        ))}
      </section>
      <Link className={styles.back} href="/articles">목록으로 돌아가기 <span aria-hidden="true">↶</span></Link>
    </main>
  );
}
