import "./google-name.css";
import "./globals.css";

const siteUrl = "https://la-maison-claire-1853-naha.vercel.app";
const fullName = "ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン";

const originalMetadata = {
  metadataBase: new URL(siteUrl),
  title: `${fullName}｜久米の琉球フレンチ`,
  description:
    "那覇市久米のフランス料理店、ラ・メゾン・クレール１８５３。フランス料理の技法と沖縄の食材を重ねたコースを提供。旭橋駅から徒歩約5分、18:00〜23:00、日曜定休。",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    siteName: fullName,
    title: `${fullName}｜久米の琉球フレンチ`,
    description: "フランスの技法と沖縄の恵みが調和する、那覇・久米のフレンチレストラン。",
  },
  twitter: {
    card: "summary",
    title: `${fullName}｜那覇・久米`,
    description: "フランスの技法と沖縄の食材を重ねた、那覇・久米のフレンチレストラン。",
  },
  verification: {
    google: "ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

export const metadata = {...originalMetadata, title:"ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン", openGraph:{...originalMetadata.openGraph,title:"ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン"},twitter:{...originalMetadata.twitter,title:"ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン"}};
