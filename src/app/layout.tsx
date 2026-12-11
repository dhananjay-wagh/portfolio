import type { Metadata } from "next";
import "./portfolio.css";
export const metadata: Metadata = {
    title: "Your Name — Developer & Maker",
    description: "A personal space for thoughtful interfaces, experiments, and things made with care. Portfolio preview with illustrative content.",
    robots: { index: false, follow: false },
};
// Runs before first paint: applies the saved theme, falling back to the OS
// preference — so there's no light/dark flash on load.
const themeInitScript = `(function(){try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')||'dark'}catch(e){}})();`;
export default function RootLayout({ children }: {
    children: React.ReactNode;
}) {
    return (<html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }}/>
      </head>
      <body>
        {children}
      </body>
    </html>);
}
