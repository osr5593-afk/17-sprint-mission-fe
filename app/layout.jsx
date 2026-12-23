import './globals.css';
import Header from './components/common/Header';
import Footer from './components/common/Footer';

export const metadata = {
  title: '판다마켓',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
