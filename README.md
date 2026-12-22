# 판다마켓 자유게시판 목 API (코드잇 풀스택 스프린트 미션 7)

스프린트 미션 7을 서버 없이 시작할 수 있게 만든 Next.js App Router 프로젝트입니다. 화면은 비어 있고, 자유게시판에 필요한 **API 함수와 목 데이터**만 들어 있습니다. 화면과 데이터 연동은 미션 요구사항에 따라 직접 구현합니다.

- 언어: JavaScript (TypeScript 미사용)
- `lib/api.js`의 작성 방식은 수업 실습 Watchit과 같습니다.
- 응답 모양은 [판다마켓 API 문서](https://panda-market-api.vercel.app/docs)의 스키마를 따릅니다.

## 시작하기

```shell
git clone https://github.com/seoyong-lee/codeit-fullstack-panda-market-articles.git
cd codeit-fullstack-panda-market-articles
npm install
npm run dev    # http://localhost:3000
```

## 들어 있는 것

```
app/
  layout.jsx      기본 레이아웃
  page.jsx        기본 메인 페이지
lib/
  api.js          API 함수. 지금은 fetch 대신 목 데이터를 쓴다
  mock.js         목 데이터와, 서버 동작을 흉내 내는 함수
public/images/    목 데이터가 쓰는 게시글 이미지
```

## API 함수

| 함수 | 대응하는 API | 돌려주는 값 |
| --- | --- | --- |
| `getArticles({ page, pageSize, orderBy, keyword })` | `GET /articles` | `{ totalCount, list }` |
| `getArticle(id)` | `GET /articles/{articleId}` | 게시글. 없으면 `null` |
| `postArticle({ title, content })` | `POST /articles` | 등록한 게시글 |
| `getArticleComments(articleId, limit)` | `GET /articles/{articleId}/comments` | 댓글 배열 |
| `postArticleComment(articleId, { content })` | `POST /articles/{articleId}/comments` | 등록한 댓글 |

- `getArticles`의 인자는 모두 생략할 수 있습니다. 기본값은 `page` 1, `pageSize` 10, `orderBy` `'recent'`입니다.
- `orderBy`는 `'recent'`(최신순) 또는 `'like'`(좋아요순)입니다.
- `keyword`는 제목과 내용에서 찾습니다.
- 요청이 실패하면 한글 메시지를 담은 `Error`를 던집니다.

## 목 데이터

`lib/mock.js`에는 시안에 나온 내용으로 만든 게시글 7개와 댓글 3개가 있습니다.

- 목 데이터는 서버 메모리에만 있습니다. 새로 등록한 글과 댓글은 개발 서버를 다시 켜면 사라집니다.
- `postArticle`, `postArticleComment`는 서버(서버 컴포넌트·서버 액션)에서 불러야 목록에 반영됩니다. 클라이언트 컴포넌트에서 부르면 응답은 받지만 서버의 데이터에는 남지 않습니다.
- 목 API에는 로그인이 없어서 작성자가 `총명한판다`로 고정됩니다.
- 게시글 이미지는 `public/images`의 그림을 씁니다. 실제 API는 `https` 주소를 줍니다.

## 목 데이터에서 실제 API로 바꾸기

`lib/api.js`의 함수마다 `TODO` 주석이 있습니다. 목 데이터를 쓰는 줄을 지우고 주석 처리한 `fetch` 줄을 되살립니다.

```js
export async function getArticles({ page = 1, pageSize = 10, orderBy = 'recent', keyword = '' } = {}) {
  const query = new URLSearchParams({ page, pageSize, orderBy, keyword });
  const res = await fetch(`${BASE_URL}/articles?${query}`); // 주석 해제
  // const res = Response.json(getMockArticles(query));     // 이 줄 삭제

  if (!res.ok) throw new Error('게시글 목록을 불러오지 못했습니다.');
  return res.json();
}
```

`Response.json(데이터)`는 `fetch`가 돌려주는 것과 같은 `Response` 객체를 만듭니다. 그래서 `res.ok`, `res.status`, `res.json()`을 다루는 아래쪽 코드는 그대로 둡니다.

- 미션 6에서 직접 만든 서버에 연결하려면 `BASE_URL`을 내 서버 주소(예: `http://localhost:4000`)로 바꿉니다.
- 판다마켓 API에서 글과 댓글을 등록하려면 로그인 토큰(`Authorization` 헤더)이 필요합니다. 조회는 토큰 없이 됩니다.
