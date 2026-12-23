'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  getArticle, updateArticle, deleteArticle, toggleArticleLike,
  postArticleComment, updateComment, deleteComment,
} from '@/lib/api';

function refresh(id) {
  revalidatePath(`/articles/${id}`);
  revalidatePath('/articles');
}

export async function savePost(id, commentId, data) {
  const content = data.content?.trim();
  const title = data.title?.trim();
  if (!content || (commentId === null && !title)) return false;
  const saved = commentId === null
    ? await updateArticle(id, { title, content })
    : await updateComment(id, commentId, content);
  if (saved) refresh(id);
  return saved;
}

export async function removePost(id, commentId) {
  if (commentId === null) {
    await deleteArticle(id);
    refresh(id);
    redirect('/articles');
  }
  const removed = await deleteComment(id, commentId);
  refresh(id);
  return removed;
}

export async function addComment(id, content) {
  if (!content.trim() || !(await getArticle(id))) return false;
  await postArticleComment(id, { content: content.trim() });
  revalidatePath(`/articles/${id}`);
  return true;
}

export async function toggleLike(id) {
  await toggleArticleLike(id);
  refresh(id);
}
