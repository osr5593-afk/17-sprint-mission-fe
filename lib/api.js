import {
  updateMockArticle,
  deleteMockArticle,
  toggleMockLike,
  updateMockComment,
  deleteMockComment,
  getMockArticles,
  getMockArticle,
  createMockArticle,
  getMockArticleComments,
  createMockComment,
} from './mock';

const BASE_URL = 'https://panda-market-api.vercel.app';

export async function updateArticle(id, data) {
  return updateMockArticle(id, data);
}

export async function deleteArticle(id) {
  return deleteMockArticle(id);
}

export async function toggleArticleLike(id) {
  return toggleMockLike(id);
}

export async function updateComment(id, commentId, content) {
  return updateMockComment(id, commentId, content);
}

export async function deleteComment(id, commentId) {
  return deleteMockComment(id, commentId);
}

export async function getArticles({
  page = 1,
  pageSize = 10,
  orderBy = 'recent',
  keyword = '',
} = {}) {
  const query = new URLSearchParams({ page, pageSize, orderBy, keyword });
  // const res = await fetch(`${BASE_URL}/articles?${query}`);
  // TODO mock data 실제 API 교체
  const res = Response.json(getMockArticles(query));

  if (!res.ok) throw new Error('게시글 목록을 불러오지 못했습니다.');
  return res.json(); // { totalCount, list }
}

export async function getArticle(id) {
  // const res = await fetch(`${BASE_URL}/articles/${id}`);
  // TODO mock data 실제 API 교체
  const article = getMockArticle(id);
  const res = article
    ? Response.json(article)
    : Response.json({ message: 'Not Found' }, { status: 404 });

  if (res.status === 404) return null; // 없는 게시글
  if (!res.ok) throw new Error('게시글을 불러오지 못했습니다.');
  return res.json();
}

export async function postArticle({ title, content }) {
  // const res = await fetch(`${BASE_URL}/articles`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     Authorization: `Bearer ${accessToken}`, // 실제 API는 로그인 토큰이 필요하다
  //   },
  //   body: JSON.stringify({ title, content }),
  // });
  // TODO mock data 실제 API 교체
  const res = Response.json(createMockArticle({ title, content }));

  if (!res.ok) throw new Error('게시글을 등록하지 못했습니다.');
  return res.json();
}

export async function getArticleComments(articleId, limit = 10) {
  const query = new URLSearchParams({ limit });
  // const res = await fetch(
  //   `${BASE_URL}/articles/${articleId}/comments?${query}`,
  //   { cache: 'no-store' } // 항상 최신 댓글을 받는다
  // );
  // TODO mock data 실제 API 교체
  const res = Response.json(getMockArticleComments(articleId, query));

  if (!res.ok) throw new Error('댓글 목록을 불러오지 못했습니다.');
  const { list } = await res.json();
  return list;
}

export async function postArticleComment(articleId, { content }) {
  // const res = await fetch(`${BASE_URL}/articles/${articleId}/comments`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     Authorization: `Bearer ${accessToken}`, // 실제 API는 로그인 토큰이 필요하다
  //   },
  //   body: JSON.stringify({ content }),
  // });
  // TODO mock data 실제 API 교체
  const res = Response.json(createMockComment(articleId, { content }));

  if (!res.ok) throw new Error('댓글을 등록하지 못했습니다.');
  return res.json();
}
