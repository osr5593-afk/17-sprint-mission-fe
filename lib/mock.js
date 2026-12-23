// 시안(Figma '스프린트 미션 7')에 나온 내용으로 만든 목 데이터.
// 모양은 판다마켓 API 문서의 응답 스키마를 그대로 따른다.
// https://panda-market-api.vercel.app/docs

const LAPTOP_IMAGE = '/images/laptop.svg'; // 실제 API는 https 주소를 준다

const hoursAgo = (hours) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

// 게시글 (ArticleListType)
// 목록과 상세 라우트가 같은 서버 프로세스에서 변경 내용을 공유한다.
export const articlesMockData = globalThis.pandaArticles ??= [
  {
    id: 1,
    title: '맥북 16인치 16기가 1테라 정도 사양이면 얼마에 팔아야하나요?',
    content: '맥북 16인치 16기가 1테라 정도 사양이면 얼마에 팔아야하나요?',
    image: LAPTOP_IMAGE,
    likeCount: 12840,
    createdAt: '2024-04-16T03:00:00.000Z',
    updatedAt: '2024-04-16T03:00:00.000Z',
    writer: { id: 1, nickname: '총명한판다' },
  },
  {
    id: 2,
    title: '맥북 프로 14인치 M3, 구매한 지 1년 됐는데 시세가 어떻게 되나요?',
    content: '박스와 충전기는 모두 있고 배터리 사이클은 90회입니다.',
    image: LAPTOP_IMAGE,
    likeCount: 10512,
    createdAt: '2024-04-15T03:00:00.000Z',
    updatedAt: '2024-04-15T03:00:00.000Z',
    writer: { id: 2, nickname: '똑똑한판다' },
  },
  {
    id: 3,
    title: 'LG 그램 17인치 중고로 사도 괜찮을까요?',
    content: '2년 된 제품인데 가격이 괜찮아서 고민 중입니다.',
    image: LAPTOP_IMAGE,
    likeCount: 10007,
    createdAt: '2024-04-14T03:00:00.000Z',
    updatedAt: '2024-04-14T03:00:00.000Z',
    writer: { id: 3, nickname: '느긋한판다' },
  },
  {
    id: 4,
    title: '중고 거래할 때 택배비는 보통 누가 부담하나요?',
    content: '판매자 부담인지 구매자 부담인지 매번 헷갈립니다.',
    image: null,
    likeCount: 123,
    createdAt: '2024-04-12T03:00:00.000Z',
    updatedAt: '2024-04-12T03:00:00.000Z',
    writer: { id: 3, nickname: '느긋한판다' },
  },
  {
    id: 5,
    title: '아이패드 에어 5세대 직거래 시세가 궁금합니다',
    content: '64기가 와이파이 모델이고 생활 기스만 조금 있습니다.',
    image: null,
    likeCount: 87,
    createdAt: '2024-04-10T03:00:00.000Z',
    updatedAt: '2024-04-10T03:00:00.000Z',
    writer: { id: 2, nickname: '똑똑한판다' },
  },
  {
    id: 6,
    title: '노트북 살 때 배터리 사이클은 몇 회까지 괜찮을까요?',
    content: '중고 노트북을 처음 사 봐서 기준을 잘 모르겠습니다.',
    image: LAPTOP_IMAGE,
    likeCount: 45,
    createdAt: '2024-04-08T03:00:00.000Z',
    updatedAt: '2024-04-08T03:00:00.000Z',
    writer: { id: 1, nickname: '총명한판다' },
  },
  {
    id: 7,
    title: '직거래 장소는 보통 어디로 잡으시나요?',
    content: '지하철역 개찰구 앞이 제일 무난한 것 같은데 다른 분들은 어떠신가요?',
    image: null,
    likeCount: 9,
    createdAt: '2024-04-05T03:00:00.000Z',
    updatedAt: '2024-04-05T03:00:00.000Z',
    writer: { id: 3, nickname: '느긋한판다' },
  },
];

// 댓글 (CommentType). 키는 게시글 id
export const articleCommentsMockData = globalThis.pandaComments ??= {
  1: [
    {
      id: 1,
      content: '혹시 사용기간이 어떻게 되실까요?',
      createdAt: hoursAgo(1),
      updatedAt: hoursAgo(1),
      writer: { id: 2, nickname: '똑똑한판다', image: null },
    },
    {
      id: 2,
      content: '배터리 사이클도 알려 주시면 가격 잡기 쉬울 것 같아요.',
      createdAt: hoursAgo(3),
      updatedAt: hoursAgo(3),
      writer: { id: 2, nickname: '똑똑한판다', image: null },
    },
    {
      id: 3,
      content: '박스랑 충전기도 같이 주시나요?',
      createdAt: hoursAgo(26),
      updatedAt: hoursAgo(26),
      writer: { id: 3, nickname: '느긋한판다', image: null },
    },
  ],
};

// ---------------------------------------------------------------------------
// 아래는 서버가 하는 일(검색·정렬·페이지 나누기·저장)을 흉내 내는 함수들이다.
// lib/api.js에서 fetch 대신 호출하고, 실제 API로 바꾸면 더 이상 쓰지 않는다.
// 데이터는 서버 메모리에만 있으므로 개발 서버를 다시 켜면 처음 상태로 돌아간다.
// 등록 함수는 서버(서버 컴포넌트·서버 액션)에서 불러야 목록에 반영된다.
// ---------------------------------------------------------------------------

const MOCK_USER = { id: 1, nickname: '총명한판다' }; // 로그인한 사용자 자리

// GET /articles?page=&pageSize=&orderBy=&keyword=  →  { totalCount, list }
export function getMockArticles(query) {
  const page = Number(query.get('page') ?? 1);
  const pageSize = Number(query.get('pageSize') ?? 10);
  const orderBy = query.get('orderBy') ?? 'recent';
  const keyword = query.get('keyword') ?? '';

  const filtered = articlesMockData.filter(
    (article) =>
      article.title.includes(keyword) || article.content.includes(keyword)
  );
  const sorted = [...filtered].sort((a, b) =>
    orderBy === 'like'
      ? b.likeCount - a.likeCount
      : b.createdAt.localeCompare(a.createdAt)
  );

  return {
    totalCount: filtered.length,
    list: sorted.slice((page - 1) * pageSize, page * pageSize),
  };
}

// GET /articles/{articleId}  →  게시글 + isLiked (없으면 undefined)
export function getMockArticle(articleId) {
  const article = articlesMockData.find(
    (article) => article.id === Number(articleId)
  );
  return article && { isLiked: false, ...article };
}

// POST /articles  →  방금 만든 게시글
export function createMockArticle({ title, content }) {
  const now = new Date().toISOString();
  const article = {
    id: Math.max(0, ...articlesMockData.map((article) => article.id)) + 1,
    title,
    content,
    image: null,
    likeCount: 0,
    createdAt: now,
    updatedAt: now,
    writer: MOCK_USER,
  };
  articlesMockData.push(article);
  return article;
}

// GET /articles/{articleId}/comments?limit=  →  { list, nextCursor }
export function getMockArticleComments(articleId, query) {
  const limit = Number(query.get('limit') ?? 10);
  const list = articleCommentsMockData[articleId] ?? [];
  return { list: list.slice(0, limit), nextCursor: null };
}

// POST /articles/{articleId}/comments  →  방금 만든 댓글
export function createMockComment(articleId, { content }) {
  const now = new Date().toISOString();
  const comment = {
    id: Date.now(),
    content,
    createdAt: now,
    updatedAt: now,
    writer: { ...MOCK_USER, image: null },
  };
  articleCommentsMockData[articleId] ??= [];
  articleCommentsMockData[articleId].unshift(comment); // 최신 댓글이 맨 위
  return comment;
}

export function updateMockArticle(id, { title, content }) {
  const article = articlesMockData.find((item) => item.id === id);
  if (!article) return false;
  Object.assign(article, { title, content, updatedAt: new Date().toISOString() });
  return true;
}

export function toggleMockLike(id) {
  const article = articlesMockData.find((item) => item.id === id);
  if (!article) return false;
  article.isLiked = !article.isLiked;
  article.likeCount += article.isLiked ? 1 : -1;
  return true;
}

export function deleteMockArticle(id) {
  const index = articlesMockData.findIndex((item) => item.id === id);
  if (index < 0) return false;
  articlesMockData.splice(index, 1);
  delete articleCommentsMockData[id];
  return true;
}

export function updateMockComment(id, commentId, content) {
  const comment = articleCommentsMockData[id]?.find((item) => item.id === commentId);
  if (!comment) return false;
  comment.content = content;
  comment.updatedAt = new Date().toISOString();
  return true;
}

export function deleteMockComment(id, commentId) {
  const comments = articleCommentsMockData[id];
  const index = comments?.findIndex((item) => item.id === commentId) ?? -1;
  if (index < 0) return false;
  comments.splice(index, 1);
  return true;
}
