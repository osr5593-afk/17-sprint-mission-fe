import Image from 'next/image';
import Link from 'next/link';
import styles from '../Articles.module.css';

export default function ArticleCard({ article, featured }) {
  const { id, title, image, writer, createdAt, likeCount } = article;

  return (
    <Link href={`/articles/${id}`} className={styles.card}>
      {featured && <span className={styles.badge}>🏅 Best</span>}
      <div className={styles.summary}>
        <strong>{title}</strong>
        {image && <Image src={image} width={72} height={72} alt="" />}
      </div>
      <div className={styles.meta}>
        {!featured && (
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="12" fill="#d1d5db" />
            <circle cx="12" cy="9" r="5" fill="white" />
            <path d="M3 21a9 8 0 0 1 18 0" fill="white" />
          </svg>
        )}
        {writer.nickname}
        <time dateTime={createdAt}>{createdAt.slice(0, 10).replaceAll('-', '. ')}</time>
        <span className={styles.likes}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" aria-label="좋아요" role="img">
            <path d="M12 21 3.5 13C-2 6.5 6 0 12 6.5 18 0 26 6.5 20.5 13Z" />
          </svg>
          {likeCount > 9999 ? '9999+' : likeCount}
        </span>
      </div>
    </Link>
  );
}
