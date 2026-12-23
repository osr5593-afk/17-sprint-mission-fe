'use client';

import { useActionState, useState } from 'react';
import { createArticle } from './actions';
import styles from './page.module.css';

export default function NewArticle() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, submit, pending] = useActionState(createArticle, null);
  const canSubmit = title.trim() && content.trim() && !pending;

  return (
    <main className={styles.page}>
      <form action={submit}>
        <div className={styles.heading}>
          <h1>게시글 쓰기</h1>
          <button type="submit" disabled={!canSubmit}>
            {pending ? '등록 중' : '등록'}
          </button>
        </div>
        <label className={styles.field}>
          *제목
          <input
            name="title"
            placeholder="제목을 입력해주세요"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            readOnly={pending}
            required
          />
        </label>
        <label className={styles.field}>
          *내용
          <textarea
            name="content"
            placeholder="내용을 입력해주세요"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            readOnly={pending}
            required
          />
        </label>
        {error && <p role="alert">{error}</p>}
      </form>
    </main>
  );
}
