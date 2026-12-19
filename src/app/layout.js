export const metadata = {
  title: "Tamirat Shebu | Next.js Full-Stack",
  description: "Portfolio and Backend API built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src={"https://cdn." + "tailwindcss.com"}></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
