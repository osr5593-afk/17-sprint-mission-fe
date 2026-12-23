'use client';

import Form from 'next/form';
import styles from '../Articles.module.css';

export default function ArticleFilters({ keyword, orderBy }) {
  return (
    <Form action="/articles" className={styles.filters} role="search" scroll={false}>
      <label className={styles.search}>
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="8" cy="8" r="6" />
          <path d="m13 13 5 5" />
        </svg>
        <input type="search" name="keyword" defaultValue={keyword} placeholder="검색할 게시글을 입력해주세요" aria-label="게시글 검색" />
      </label>
      <label className={styles.sort}>
        <select name="orderBy" aria-label="게시글 정렬" defaultValue={orderBy}
          onChange={(event) => event.currentTarget.form.requestSubmit()}>
          <option value="recent">최신순</option>
          <option value="like">좋아요순</option>
        </select>
        <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
          <path d="M6 17V3L2 7M14 3v14l4-4" />
        </svg>
      </label>
    </Form>
  );
}
