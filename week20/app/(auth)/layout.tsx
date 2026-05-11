export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
  <html lang="en">
  <body>
    <div>hi there</div>
    <div>{children}</div>
    <div>bye there</div>
  </body>
</html>
  );
}
