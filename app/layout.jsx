import './globals.css';

export const metadata = {
  title: '판다마켓',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
