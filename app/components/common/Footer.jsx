import Image from 'next/image';
import Link from 'next/link';
import styles from './Footer.module.css';

const socialLinks = [
  { name: 'Facebook', href: 'https://www.facebook.com', icon: 'facebook' },
  { name: 'X', href: 'https://x.com', icon: 'twitter' },
  { name: 'YouTube', href: 'https://www.youtube.com', icon: 'youtube' },
  { name: 'Instagram', href: 'https://www.instagram.com', icon: 'instagram' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.copyright}>©codeit - 2024</span>
        <nav className={styles.links} aria-label="이용 안내">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/faq">FAQ</Link>
        </nav>
        <div className={styles.social}>
          {socialLinks.map(({ name, href, icon }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              <Image src={`/images/${icon}_image.png`} width={20} height={20} alt={name} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
