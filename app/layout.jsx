import './globals.css';
import ClientEffects from './client-effects';
import WelcomePopup from './welcome-popup';

export const metadata = {
  title: 'Le Viet Trung — Paintings & Digital Works',
  description: 'A practice of color, weather, and the quiet hours between morning and noon.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <div className="cursor" id="cursor" />
        <div className="cursor-dot" id="cursorDot" />
        {children}
        <WelcomePopup />
        <ClientEffects />
      </body>
    </html>
  );
}
