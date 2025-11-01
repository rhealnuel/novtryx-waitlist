// app/layout.tsx or app/layout.tsx (RootLayout)
import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  // don't need `variable` for this option
});


// export const metadata: Metadata = {
//   title: "Join the Waitlist | Novtryx - Transform Your Tech Career",
//   description: "Join 5,000+ professionals on the Novtryx waitlist. Get priority access to industry-leading tech courses in Frontend Development, Backend Development, Data Analytics, UI/UX Design, and Mobile Development. Start your journey today.",
//   keywords: [
//     "tech courses",
//     "online learning",
//     "web development",
//     "backend development",
//     "data analytics",
//     "UI/UX design",
//     "mobile development",
//     "coding bootcamp",
//     "tech education",
//     "career advancement",
//     "Novtryx",
//     "learn to code",
//     "programming courses",
//     "tech skills"
//   ],
//   authors: [{ name: "Novtryx" }],
//   creator: "Novtryx",
//   publisher: "Novtryx",
//   openGraph: {
//     type: "website",
//     locale: "en_US",
//     url: "https://novtryx.vercel.app",
//     siteName: "Novtryx",
//     title: "Join the Waitlist | Novtryx - Transform Your Tech Career",
//     description: "Be among the first to access cutting-edge tech courses designed for career advancement. Join 5,000+ professionals learning Frontend, Backend, Data Analytics, UI/UX, and Mobile Development.",
//     images: [
//       {
//         url: "/logo.png", // Create a 1200x630px image
//         width: 1200,
//         height: 630,
//         alt: "Novtryx - Industry-Leading Tech Education",
//       },
//     ],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Join the Waitlist | Novtryx - Transform Your Tech Career",
//     description: "Get priority access to industry-leading tech courses. Join 5,000+ professionals advancing their careers with Novtryx.",
//     images: ["/logo.png"], // Create a 1200x600px image
//     creator: "@novtryx", // Replace with your actual Twitter handle
//   },
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },
//   icons: {
//     icon: "/logo.png",
//     shortcut: "/logo.png",
//     apple: "/logo.png",
//   },
//   manifest: "/site.webmanifest",
//   alternates: {
//     canonical: "https://www.novtryx.com",
//   },
//   category: "education",
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${quicksand.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
