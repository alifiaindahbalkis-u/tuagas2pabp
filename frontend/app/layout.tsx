import "./globals.css";

export const metadata = {
  title: "Glow & Grace",
  description: "Skincare Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-pink-50 text-gray-800">
        {children}
      </body>
    </html>
  );
}