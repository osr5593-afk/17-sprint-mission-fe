import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";

// 자유게시판 이외의 페이지는 이번 요구사항에는 없어서 링크만 달아놓고 not-found로 이동되게만 구현

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="판다마켓 홈">
          <Image src="/images/panda_face.png" width={40} height={40} alt="" />
          <span>판다마켓</span>
        </Link>
        <nav className={styles.nav} aria-label="주요 메뉴">
          <Link href="/articles">자유게시판</Link>
          <Link href="items">중고마켓</Link>
        </nav>
        <Link href="/login" className={styles.login}>
          로그인
        </Link>
      </div>
    </header>
  );
}
