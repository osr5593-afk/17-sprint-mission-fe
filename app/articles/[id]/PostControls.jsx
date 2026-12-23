'use client';

import { useState, useTransition } from 'react';
import { addComment, removePost, savePost } from './actions';
import styles from './page.module.css';

function Editor({ articleId, post, commentId, onClose }) {
  const [title, setTitle] = useState(post?.title ?? '');
  const [content, setContent] = useState(post?.content ?? '');
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();
  const isArticle = commentId === null;

  function submit(event) {
    event.preventDefault();
    startTransition(async () => {
      try {
        const saved = post
          ? await savePost(articleId, commentId, { title, content })
          : await addComment(articleId, content);
        setError(!saved);
        if (!saved) return;
        if (post) onClose();
        else setContent('');
      } catch {
        setError(true);
      }
    });
  }

  return (
    <form onSubmit={submit} className={styles.editor}>
      {isArticle && (
        <input aria-label="제목" value={title} onChange={(e) => setTitle(e.target.value)} disabled={pending} />
      )}
      {!post && <label htmlFor="comment">댓글달기</label>}
      <textarea
        id={post ? undefined : 'comment'}
        aria-label={isArticle ? '본문' : '댓글'}
        placeholder={isArticle ? '내용을 입력해주세요.' : '댓글을 입력해주세요.'}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={pending}
      />
      {error && <span role="alert">저장하지 못했습니다. 다시 시도해주세요.</span>}
      <div>
        {post && <button type="button" onClick={onClose} disabled={pending}>취소</button>}
        <button disabled={pending || !content.trim() || (isArticle && !title.trim())}>
          {post ? '저장' : '등록'}
        </button>
      </div>
    </form>
  );
}

export function CommentForm({ articleId }) {
  return <Editor articleId={articleId} />;
}

export function EditablePost({ articleId, post, commentId = null, children }) {
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const name = commentId === null ? '게시글' : '댓글';

  function remove() {
    setOpen(false);
    if (!window.confirm(`${name}을 삭제하시겠습니까?`)) return;
    startTransition(async () => {
      const removed = await removePost(articleId, commentId);
      if (removed === false) window.alert('이미 삭제되었습니다.');
    });
  }

  if (editing) {
    return <Editor articleId={articleId} post={post} commentId={commentId} onClose={() => setEditing(false)} />;
  }

  return (
    <>
      <div className={styles.menu}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false);
            e.currentTarget.querySelector('button').focus();
          }
        }}
      >
        <button aria-label={`${name} 더보기`} aria-expanded={open} disabled={pending}
          onClick={() => setOpen(!open)}>⋮</button>
        {open && (
          <div onMouseDown={(e) => e.preventDefault()}>
            <button onClick={() => { setOpen(false); setEditing(true); }}>수정하기</button>
            <button onClick={remove}>삭제하기</button>
          </div>
        )}
      </div>
      {children}
    </>
  );
}
