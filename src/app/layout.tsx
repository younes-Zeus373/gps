
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TrackMaroc GPS | Solution de Tracking au Maroc',
  description: 'TrackMaroc GPS offre des solutions de géolocalisation avancées pour les particuliers et les entreprises au Maroc. Suivez vos véhicules en temps réel.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Cairo:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
