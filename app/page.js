const siteUrl = "https://la-maison-claire-1853-naha.vercel.app";
const fullName = "ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン";
const shortName = "ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン";
const englishName = "La Maison Claire 1853";
const phone = "098-963-6565";
const address = "〒900-0033 沖縄県那覇市久米２丁目１５−１７";
const mapUrl = "https://www.google.com/maps/place/%E3%83%A9%E3%83%BB%E3%83%A1%E3%82%BE%E3%83%B3%E3%83%BB%E3%82%AF%E3%83%AC%E3%83%BC%E3%83%AB%EF%BC%91%EF%BC%98%EF%BC%95%EF%BC%93%EF%BD%9C%E9%82%A3%E8%A6%87+%E3%83%95%E3%83%AC%E3%83%B3%E3%83%81%E3%83%AC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%B3/@26.2156947,127.6764889,17z";
const reserveUrl = "https://restaurant.ikyu.com/120354";
const tabelogUrl = "https://tabelog.com/okinawa/A4701/A470101/47002478/";
const officialUrl = "http://www.la-maison-claire.com/";
const instagramUrl = "https://www.instagram.com/ramezonkureru/";

const faqs = [
  { q: `${shortName}はどこにありますか？`, a: `${address}にあります。那覇市久米のフレンチレストランです。` },
  { q: "最寄り駅からのアクセスは？", a: "ゆいレール旭橋駅から徒歩約5分、県庁前駅から約320mです。" },
  { q: "営業時間と定休日は？", a: "月曜から土曜の18:00〜23:00です。料理ラストオーダーは21:00、日曜日が定休日です。臨時変更は予約ページまたは店舗へご確認ください。" },
  { q: "予約はできますか？", a: `オンライン予約、または電話（${phone}）で予約できます。` },
  { q: "どのような料理を楽しめますか？", a: "フランス料理の技法を基礎に、島野菜、近海の魚介、黒糖、泡盛など沖縄の食材を取り入れたコース料理を提供しています。" },
  { q: "コースはいくらですか？", a: "掲載中のディナーコースは、トラディショナル8,800円、記念日・誕生日特別ディナー12,100円、エクセレント16,500円です。いずれも税込表記です。" },
  { q: "席、禁煙、駐車場について教えてください。", a: "26席で、個室はありません。店内は全面禁煙です。専用駐車場はないため近隣のコインパーキングをご利用ください。" },
  { q: "Can I make a reservation?", a: `Yes. Online reservations are available, or call ${phone}. The restaurant is about a five-minute walk from Asahibashi Station.` },
];

const areasJa = [shortName, "ラ メゾン クレール 1853", "ラメゾンクレール1853", "那覇", "那覇市", "久米", "那覇久米", "旭橋駅", "県庁前駅", "久茂地周辺", "那覇空港周辺", "沖縄県"];
const intentsJa = ["フレンチ", "フランス料理", "琉球フレンチ", "沖縄食材", "島野菜", "近海魚介", "泡盛を使った料理", "コース料理", "ディナー", "レストラン予約", "オンライン予約", "電話予約", "営業時間", "日曜定休", "アクセス", "全面禁煙", "記念日ディナー", "ワインとフレンチ"];
const relatedJa = areasJa.flatMap((area) => intentsJa.map((intent) => `${area} ${intent}`));
const areasEn = [englishName, "La Maison Claire Naha", "Naha", "Naha City", "Kume Naha", "Asahibashi Station", "near Asahibashi Station", "Kenchomae Station", "near Kenchomae Station", "near Kumoji", "Okinawa", "Okinawa Island"];
const intentsEn = ["French restaurant", "French cuisine", "Ryukyu French cuisine", "Okinawan ingredients", "island vegetables", "local seafood", "Awamori cuisine", "course dinner", "fine dining", "restaurant reservation", "online reservation", "phone reservation", "opening hours", "closed Sunday", "directions", "non-smoking restaurant", "anniversary dinner", "French food and wine"];
const relatedEn = areasEn.flatMap((area) => intentsEn.map((intent) => `${area} ${intent}`));

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteUrl}/#restaurant`,
  name: "ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン",
  alternateName: [shortName, "ラ メゾン クレール 1853", englishName],
  url: siteUrl,
  description: "那覇市久米でフランス料理の技法と沖縄の食材を重ねたコースを提供するフレンチレストラン。",
  telephone: "+81-98-963-6565",
  address: { "@type": "PostalAddress", streetAddress: "久米２丁目１５−１７", addressLocality: "那覇市", addressRegion: "沖縄県", postalCode: "900-0033", addressCountry: "JP" },
  geo: { "@type": "GeoCoordinates", latitude: 26.2156947, longitude: 127.6764889 },
  servesCuisine: ["フランス料理", "琉球フレンチ", "French"],
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "18:00", closes: "23:00" }],
  acceptsReservations: reserveUrl,
  paymentAccepted: "VISA, MasterCard, JCB, American Express, Diners Club",
  sameAs: [officialUrl, instagramUrl, tabelogUrl, reserveUrl, mapUrl],
};

const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="site-header">
        <a className="brand google-store-brand" href="#top" aria-label={`${shortName} トップ`}>{"ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン"}</a>
        <nav aria-label="メインナビゲーション"><a href="#concept">特徴</a><a href="#menu">コース</a><a href="#information">店舗情報</a><a href="#english">English</a><a className="nav-cta" href={reserveUrl} target="_blank" rel="noreferrer">予約 <Arrow /></a></nav>
      </header>

      <main id="top">
        <section className="hero refreshHero"><img className="refreshHeroPhoto" src="/images/refresh-hero.jpg" alt="ラ・メゾン・クレール１８５３の店舗写真" width="1179" height="1443" fetchPriority="high" />
          <div className="hero-orbit" aria-hidden="true"><i /><i /><i /></div>
          <div className="hero-copy">
            <p className="eyebrow">FRENCH CUISINE · KUME, NAHA</p>
            <h1 className="google-store-title">{"ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン"}</h1>
            <p className="hero-en">La Maison Claire 1853</p>
            <p className="hero-lead">フランスの技法と、<br />琉球の恵みが出会う食卓。</p>
            <div className="hero-actions"><a className="button primary" href={reserveUrl} target="_blank" rel="noreferrer">席を予約する <Arrow /></a><a className="button ghost" href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a></div>
          </div>
          <div className="hero-meta"><span>那覇 · 久米</span><span>18:00—23:00</span><span>日曜定休</span></div>
          <p className="scroll">SCROLL TO DISCOVER</p>
        </section>

        <section className="section concept" id="concept">
          <span className="section-no">01</span>
          <div className="section-title"><p className="eyebrow">PHILOSOPHY</p><h2>フランスらしく、<br />琉球らしく。</h2></div>
          <div className="concept-copy"><p>那覇市久米の「ラ・メゾン・クレール１８５３」は、フランス料理の伝統を基礎に、沖縄で育まれた食材と食文化を現代の一皿へ映すレストランです。</p><p>島野菜や近海の魚介、黒糖、泡盛。土地の恵みをフランスの技法で組み立て、香りと温度が最もよい瞬間に、一皿ずつ食卓へ届けます。</p></div>
          <div className="concept-marks"><article><i>I</i><h3>French technique</h3><p>伝統的なフランス料理を土台にした、端正なコース構成。</p></article><article><i>II</i><h3>Okinawan ingredients</h3><p>島野菜や近海魚介など、沖縄の食材を取り入れた料理。</p></article><article><i>III</i><h3>The right moment</h3><p>香り、温度、食感が重なる瞬間を見極めて提供します。</p></article></div>
        </section><figure className="refreshPhotoBand"><img src="/images/refresh-detail.jpg" alt="ラ・メゾン・クレール１８５３の料理・店内写真" width="1179" height="1337" loading="lazy" /><figcaption>{"ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン"}</figcaption></figure>

        <section className="manifesto" aria-label="料理の考え方"><p>France</p><span>×</span><p>Ryukyu</p><small>Two cultures, composed on one plate.</small></section>

        <section className="section menu" id="menu">
          <span className="section-no">02</span>
          <div className="section-title"><p className="eyebrow">DINNER COURSES</p><h2>一皿ごとに、<br />沖縄をたどる。</h2></div>
          <p className="menu-intro">フランス料理の流れの中に、季節の沖縄食材を織り込むディナーコース。内容は季節や仕入れにより変わります。</p>
          <div className="course-list">
            <article><span>01</span><div><p>MENU TRADITIONNEL</p><h3>トラディショナルディナー</h3><small>全6品</small></div><strong>¥8,800</strong></article>
            <article><span>02</span><div><p>MENU D&apos;ANNIVERSAIRE</p><h3>記念日・誕生日 特別ディナー</h3><small>全6品</small></div><strong>¥12,100</strong></article>
            <article><span>03</span><div><p>MENU EXCELLENT</p><h3>エクセレントディナー</h3><small>全7品</small></div><strong>¥16,500</strong></article>
          </div>
          <p className="note">料金は税込の掲載価格です。別途サービス料5％。最新の内容・空席・提供条件は予約ページまたは店舗へご確認ください。</p>
          <a className="text-link" href={reserveUrl} target="_blank" rel="noreferrer">コースと空席を確認する <Arrow /></a>
        </section>

        <section className="section details">
          <span className="section-no">03</span>
          <div className="section-title light"><p className="eyebrow">DINING DETAILS</p><h2>語らいのための、<br />静かな時間。</h2></div>
          <div className="detail-grid"><article><span>26</span><p>seats</p><h3>テーブルとカウンター</h3><p>全26席。個室はありません。</p></article><article><span>0</span><p>smoking</p><h3>店内は全面禁煙</h3><p>落ち着いて料理と香りを楽しめる環境です。</p></article><article><span>5</span><p>minutes</p><h3>旭橋駅から徒歩約5分</h3><p>県庁前駅からは約320mです。</p></article></div>
        </section>

        <section className="section info" id="information">
          <span className="section-no">04</span>
          <div className="section-title"><p className="eyebrow">INFORMATION</p><h2>店舗情報</h2><p className="info-name">{englishName}</p></div>
          <dl className="info-list"><div className="google-store-name-row"><dt>店名</dt><dd>{"ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン"}</dd></div>
            <div><dt>正式店名</dt><dd>{fullName}</dd></div><div><dt>料理</dt><dd>フランス料理・琉球フレンチ</dd></div><div><dt>住所</dt><dd>{address}</dd></div><div><dt>電話</dt><dd><a href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a></dd></div><div><dt>営業時間</dt><dd>月〜土 18:00〜23:00<br /><small>料理ラストオーダー 21:00</small></dd></div><div><dt>定休日</dt><dd>日曜日</dd></div><div><dt>支払い</dt><dd>VISA / MasterCard / JCB / American Express / Diners Club</dd></div><div><dt>席・設備</dt><dd>26席 / 個室なし / 全面禁煙 / 専用駐車場なし<small>（近隣にコインパーキング）</small></dd></div><div><dt>サービス料</dt><dd>5％</dd></div>
          </dl>
        </section>

        <section className="section access" id="access">
          <span className="section-no">05</span>
          <div className="access-copy"><p className="eyebrow">ACCESS</p><h2>那覇・久米へ。</h2><p>{address}</p><p>ゆいレール旭橋駅から徒歩約5分。県庁前駅から約320m、那覇市久米の一角にあります。</p><div className="access-actions"><a className="button pale" href={mapUrl} target="_blank" rel="noreferrer">Googleマップ <Arrow /></a><a className="text-link" href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a></div></div>
          <div className="map-art" aria-hidden="true"><span>ASAHIBASHI</span><i /><b>1853</b><small>about 5 min.</small></div>
        </section>

        <section className="section english" id="english">
          <span className="section-no">06</span>
          <div className="section-title"><p className="eyebrow">ENGLISH GUIDE</p><h2>For guests<br />visiting Naha.</h2></div>
          <div className="english-copy"><p><strong>{englishName}</strong> is a French restaurant in Kume, Naha. Its cuisine brings together classical French techniques and ingredients from Okinawa, including island vegetables, local seafood, brown sugar and awamori.</p><p>Dinner courses are served from 6:00 pm to 11:00 pm, Monday through Saturday. The restaurant is closed on Sundays. It is about a five-minute walk from Asahibashi Station.</p></div>
          <dl className="english-list"><div><dt>Address</dt><dd>2-15-17 Kume, Naha, Okinawa 900-0033, Japan</dd></div><div><dt>Hours</dt><dd>Mon–Sat 18:00–23:00 (last food order 21:00)</dd></div><div><dt>Closed</dt><dd>Sunday</dd></div><div><dt>Reservations</dt><dd>Online or by phone: +81-98-963-6565</dd></div><div><dt>Access</dt><dd>About 5 minutes on foot from Asahibashi Station</dd></div></dl>
          <p className="language-note">Availability of an English menu or English-speaking staff has not been confirmed. Please contact the restaurant in advance if language assistance is required.</p>
        </section>

        <section className="section faq" id="faq"><span className="section-no">07</span><div className="section-title"><p className="eyebrow">FAQ</p><h2>よくある質問</h2></div><div className="faq-list">{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}<span>＋</span></summary><p>{faq.a}</p></details>)}</div></section>

        <section className="section links"><span className="section-no">08</span><div className="section-title"><p className="eyebrow">OFFICIAL &amp; RESERVATION</p><h2>確認・予約</h2></div><div className="link-grid"><a href={reserveUrl} target="_blank" rel="noreferrer"><span>RESERVATION</span>一休.comレストラン <Arrow /></a><a href={tabelogUrl} target="_blank" rel="noreferrer"><span>RESTAURANT GUIDE</span>食べログ <Arrow /></a><a href={instagramUrl} target="_blank" rel="noreferrer"><span>SOCIAL</span>Instagram <Arrow /></a><a href={officialUrl} target="_blank" rel="noreferrer"><span>WEBSITE</span>公式サイト <Arrow /></a><a href={mapUrl} target="_blank" rel="noreferrer"><span>MAP</span>Googleマップ <Arrow /></a></div>
          <div className="related"><details><summary>日本語の関連検索語 <span>{relatedJa.length}語</span></summary><div>{relatedJa.map((word) => <span key={word}>{word}</span>)}</div></details><details><summary>English related searches <span>{relatedEn.length} terms</span></summary><div>{relatedEn.map((word) => <span key={word}>{word}</span>)}</div></details></div>
        </section>

        <section className="closing"><p className="eyebrow">RESERVATIONS</p><h2>語らいの空間と、<br />歓びの食卓を。</h2><div><a className="button pale" href={reserveUrl} target="_blank" rel="noreferrer">オンライン予約 <Arrow /></a><a className="button outline" href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a></div></section>
      </main>

      <footer><div className="footer-brand google-store-brand">{"ラ・メゾン・クレール１８５３｜那覇 フレンチレストラン"}</div><address>{fullName}<br />{address}<br /><a href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a></address><div className="footer-links"><a href={reserveUrl} target="_blank" rel="noreferrer">予約</a><a href={mapUrl} target="_blank" rel="noreferrer">地図</a><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a></div><p className="copyright">© La Maison Claire 1853</p></footer>
    </>
  );
}
