import Link from 'next/link';
import { getArticles } from '@/lib/api';
import ArticleCard from './components/ArticleCard';
import ArticleFilters from './components/ArticleFilters';
import styles from './Articles.module.css';

export const metadata = { title: '자유게시판 | 판다마켓' };

export default async function Articles({ searchParams }) {
  const params = await searchParams;
  const keyword = typeof params.keyword === 'string' ? params.keyword.trim() : '';
  const orderBy = params.orderBy === 'like' ? 'like' : 'recent';
  const [best, articles] = await Promise.all([
    getArticles({ orderBy: 'like', pageSize: 3 }),
    getArticles({ keyword, orderBy }),
  ]);

  return (
    <main className={styles.board} aria-label="자유게시판">
      <section>
        <h2>베스트 게시글</h2>
        <div className={styles.best}>
          {best.list.map((article) => (
            <ArticleCard key={article.id} article={article} featured />
          ))}
        </div>
      </section>
      <section>
        <div className={styles.heading}>
          <h1>게시글</h1>
          <Link href="/articles/new" className={styles.write}>글쓰기</Link>
        </div>
        <ArticleFilters key={JSON.stringify([keyword, orderBy])} keyword={keyword} orderBy={orderBy} />
        {articles.list.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
        {!articles.list.length && <p className={styles.empty}>검색 결과가 없습니다.</p>}
      </section>
    </main>
  );
}
