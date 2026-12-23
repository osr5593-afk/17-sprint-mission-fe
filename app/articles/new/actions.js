'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { postArticle } from '@/lib/api';

export async function createArticle(previousState, formData) {
  const title = formData.get('title')?.toString().trim();
  const content = formData.get('content')?.toString().trim();
  if (!title || !content) return '제목과 내용을 모두 입력해주세요.';

  try {
    await postArticle({ title, content });
  } catch {
    return '게시글을 등록하지 못했습니다. 다시 시도해주세요.';
  }

  revalidatePath('/articles');
  redirect('/articles');
}
