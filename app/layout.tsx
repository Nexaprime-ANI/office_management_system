import '../src/index.css';
import { Providers } from './providers';

export const metadata = {
  title: 'Office Management System',
  description: 'Enterprise Employee Management System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-gray-50 text-slate-900">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
