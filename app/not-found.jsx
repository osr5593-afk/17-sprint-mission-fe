import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.notFound}>
      <p className={styles.content}>
        찾을 수 없는 페이지 입니다.
        <br />
        요청하신 페이지는 아직 구현중입니다. 다음 미션에 추가 예정입니다 :)
      </p>
      <Link className={styles.button} href="/">
        홈으로 이동
      </Link>
    </div>
  );
}
