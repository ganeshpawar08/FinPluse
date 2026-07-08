// app/layout.tsx
import './globals.css';

export const metadata = {
  title: 'FinPluse Framework',
  description: 'Next-Gen Financial Telemetry Console',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}