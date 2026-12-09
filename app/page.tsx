import Link from "next/link";
import { BrandText, InlineLogo } from "@/components/brand";
import { CountUp } from "@/components/count-up";
import { TextLines } from "@/components/text-lines";
import { Bell, BookOpen, ClipboardCheck, FilePenLine, FileQuestion, FileText, Folder, LockKeyhole, Mail, MessageCircle, MonitorCheck, RefreshCw, Search, Smartphone, Star, Table2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const problems: { image: string; title: string; text: string }[] = [
  { image: "problem-questionnaire", title: "「調査票」を前に、手が止まっている", text: "取引先から届いたセキュリティの質問\nだれに聞けばいいのかもわからない" },
  { image: "problem-action", title: "補助金の「★」がよくわからない", text: "SECURITY ACTIONの宣言が条件と聞いたけれど、何をすればいいのか" },
  { image: "problem-calendar", title: "SCS評価制度、うちも関係ある？", text: "2027年3月から始まる新しい制度\n小さな会社でも準備がいるのか不安" },
  { image: "problem-documents", title: "規程を読み返す時間がない", text: "どこを直せばいいのか、一条ずつ確かめる余裕がない" },
  { image: "problem-deadline", title: "記録や期限が、頭の中だけ", text: "点検や更新のタイミングを、自分ひとりで覚えている" },
  { image: "problem-support", title: "相談できる人がいない", text: "社内に詳しい人がいなくて、決めるのもやるのも自分だけ" },
];
const stats: { icon: LucideIcon; label: string; number: string; unit: string }[] = [
  { icon: ClipboardCheck, label: "★3の評価基準", number: "81", unit: "個" },
  { icon: BookOpen, label: "★4まで含めると", number: "153", unit: "個" },
  { icon: Search, label: "年1回以上の点検（★3）", number: "9", unit: "種類" },
  { icon: RefreshCw, label: "OS・ソフトの更新", number: "14", unit: "日以内" },
  { icon: Bell, label: "事故対応の訓練（年に）", number: "1", unit: "回以上" },
  { icon: LockKeyhole, label: "入退室の記録の保管（★4）", number: "6", unit: "か月以上" },
];
const comparisons: { icon: LucideIcon; label: string; before: string; after: string }[] = [
  { icon: ClipboardCheck, label: "やることの洗い出し", before: "基準をExcelに書き写して管理", after: "★1〜★4のチェックリスト\n会社に関係ない基準は自動で外れる" },
  { icon: FileText, label: "規程の見直し", before: "一条ずつ読み比べて自分で書く", after: "規程を入れると、足りない所と追記案が出る" },
  { icon: FilePenLine, label: "書類づくり", before: "ネットでひな形を探して一から", after: "ひな形に会社の情報を入れた下書きがすぐできる" },
  { icon: Folder, label: "証跡の管理", before: "フォルダにばらばらに保存", after: "基準ごとに登録\n古くなったら知らせる" },
  { icon: Bell, label: "期限の管理", before: "手帳と記憶だけが頼り", after: "年1回の点検や更新を、メールでお知らせ" },
  { icon: Mail, label: "取引先の調査票", before: "毎回ゼロから回答", after: "登録ずみの規程・証跡から、回答案を作る" },
  { icon: Smartphone, label: "社員への周知", before: "紙で配って、だれが読んだかわからない", after: "スマホで確認\nだれが終わったか一覧でわかる" },
];
const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ClipboardCheck, title: "チェックリスト", text: "★1〜★4の基準を分類ごとに\nだれが・いつまでに、も決められる" },
  { icon: FileText, title: "規程チェック", text: "就業規則を入れると、条文ごとに足りない所と追記案" },
  { icon: FilePenLine, title: "書類をつくる", text: "基本方針や事故対応手順書を、ひな形から下書き" },
  { icon: Folder, title: "証跡", text: "基準ごとに登録して、古くなったら更新をお知らせ" },
  { icon: Bell, title: "予定・お知らせ", text: "年1回の点検や14日以内の更新を、忘れないように" },
  { icon: MessageCircle, title: "AIに聞く", text: "「この基準ってうちは何をすればいい？」に、社内の資料をもとに答える" },
];
const faqs = [
  ["本当に無料ですか？", "相談は無料です\nセキュリティ対策の診断も、相談の中でいっしょに行います\n相談のあとに無理な営業はしません"],
  ["診断の結果は、そのまま正式な認定になりますか？", "なりません\nかんたんな目安です\n正式な宣言や評価の進め方は相談でご説明します"],
  ["相談はどうやって受けますか？", "オンライン（Google Meet・Zoom）で、画面を共有しながらお話しします"],
  ["セキュリティにくわしくなくても使えますか？", "大丈夫です\nやることを1つずつ、ふだんの言葉で案内します\nわからない所はAIに聞くこともできます"],
  ["データはどこに保存されますか？", "国内（東京）のサーバーに保存します\nログインはQRコードで行うので、パスワードの使い回しの心配もありません"],
  ["社員も使うことになりますか？", "はい\n社員の方は、規程の確認や教育の受講を、スマホやPCから行います\nだれが終わったかは一覧でわかります"],
];
function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow">{children}</p>; }
function Sparkles() { return <div className="sparkles" aria-hidden="true"><img className="spark one" src="/illustrations/12-1.svg" alt="" /><img className="spark two" src="/illustrations/12-0.svg" alt="" /><img className="spark three" src="/illustrations/12-1.svg" alt="" /><img className="spark four" src="/illustrations/12-1.svg" alt="" /><img className="spark five" src="/illustrations/12-0.svg" alt="" /><img className="spark six" src="/illustrations/12-1.svg" alt="" /><img className="spark seven" src="/illustrations/12-0.svg" alt="" /><img className="spark eight" src="/illustrations/star-pale.svg" alt="" /><img className="spark nine" src="/illustrations/star-outline-yellow.svg" alt="" /></div>; }
function Ctas({ inverse = false }: { inverse?: boolean }) { return <div className="actions"><Link className={`button ${inverse ? "yellow" : "dark"}`} href="/contact?type=consultation">無料相談を予約する<span aria-hidden="true">→</span></Link><Link className={`button outline ${inverse ? "light" : ""}`} href="/contact">資料請求・お問い合わせ</Link></div>; }

export default function Home() {
return <main id="main">
  <section className="hero"><div className="container hero-grid"><div className="hero-copy"><h1>セキュリティ対策、<br /><span className="highlight">何から始めますか？</span></h1><p className="hero-description">取引先の調査票も、補助金の★も、SCS評価制度も<br /><InlineLogo />なら、いま何をすればいいかが一覧でわかります</p><div className="star-note"><Star size={23} /><p><strong>★（ほし）とは？</strong>　国が定めるセキュリティ対策の段階のこと<br /><span>★1・★2は「SECURITY ACTION」、★3・★4は「SCS評価制度」</span></p></div><Ctas /></div><div className="hero-art"><img src="/illustrations/01.svg" alt="★1から★4へ、一段ずつセキュリティ対策を進める人のイラスト" width="620" height="470" fetchPriority="high" /><img className="hero-bottom-star" src="/illustrations/12-1.svg" alt="" width="50" height="50" /></div></div></section>
  <div className="ticker" aria-hidden="true"><div className="ticker-track">{[0,1].map(group => <div className="ticker-group" key={group}>{Array.from({length:6},(_,repeat) => <span className="ticker-phrase" key={repeat}>LESS WORRY<b>★</b>MORE CLARITY<b>★</b>ONE STEP AT A TIME<b>★</b></span>)}</div>)}</div></div>
  <section className="section problems"><div className="container"><Sparkles /><Eyebrow>PROBLEM</Eyebrow><h2 className="center">こんなお悩みありませんか？</h2><div className="problem-grid">{problems.map(({title,text},index)=><article className="problem-card" key={title}><div className="problem-art"><img src={`/illustrations/02-${index+1}.svg`} alt="" width="160" height="120" /></div><h3><BrandText text={title} /></h3><p><TextLines text={text} /></p></article>)}</div><p className="problem-bottom"><Star />当てはまるものがあれば、無料相談で、いまの状況をいっしょに確かめましょう<Star /></p></div></section>
  <section className="section workload"><div className="container"><Sparkles /><div className="workload-heading"><div><Eyebrow>WORKLOAD</Eyebrow><h2>きちんと対応しようとすると、<br />やることはこれだけあります</h2><p>準備するときも、そのあとも</p></div><img src="/illustrations/03.svg" alt="書類と予定の管理に追われるデスク" width="700" height="520" /></div><div className="stats-grid">{stats.map(({label,number,unit},index)=><div className="stat" key={label}><span className="icon-circle"><img src={`/illustrations/04-${index+1}.svg`} alt="" width="100" height="100" /></span><div><p>{label}</p><strong><CountUp value={Number(number)} /><span>{unit}</span></strong></div></div>)}</div><h3 className="work-method-title">よくあるやり方</h3><div className="methods">{[[Table2,"Excelで1行ずつ管理"],[FileText,"規程は1条ずつ読み比べ"],[Folder,"証跡はフォルダにばらばら"],[FileQuestion,"期限は記憶だのみ"],[Mail,"調査票は毎回ゼロから"]].map(([,label],index)=>{return <div key={String(label)}><img src={`/illustrations/05-${index+1}.svg`} alt="" width="60" height="60" /><p>{String(label)}</p></div>})}</div><div className="time-card"><h3>これだけの作業に、社内でかかっている時間の目安</h3><p>月に約 <strong><CountUp value={20} /></strong> 時間</p><small>※ 従業員30名ほどの会社が★3をめざし、点検・記録・期限の管理を手作業で行った場合の試算例です</small></div></div></section>
  <section className="section comparison"><div className="container"><Sparkles /><Eyebrow>WITH <InlineLogo /></Eyebrow><h2 className="center">その作業、<InlineLogo />ならこう変わります</h2><div className="comparison-labels"><div><img src="/illustrations/06-before.svg" alt="" width="240" height="150" /><span>BEFORE <i>｜</i> これまで</span></div><div><img src="/illustrations/06-after.svg" alt="" width="240" height="150" /><span>AFTER <i>｜</i> <InlineLogo />なら</span></div></div><div className="comparison-rows">{comparisons.map(({label,before,after},index)=><div className="comparison-row" key={label}><div className="before"><small>{label}</small><p>{before}</p></div><span className="comparison-icon"><img src={`/illustrations/07-${index+1}.svg`} alt="" width="56" height="56" /></span><div className="after">{index === 0 ? <span>★1〜★4のチェックリスト<br />会社に関係ない基準は自動で外れる</span> : index === 3 ? <span>基準ごとに登録<br />古くなったら知らせる</span> : index === 6 ? <span>スマホで確認<br />だれが終わったか一覧でわかる</span> : after}</div></div>)}</div></div></section>
  <section className="section features" id="features"><div className="container"><Sparkles /><Eyebrow>FEATURES</Eyebrow><h2 className="center"><InlineLogo />の機能</h2><p className="section-description">セキュリティ対策に必要な作業を、ひとつの画面にまとめました<br />いま何ができていて、次に何をすればいいかが、ひと目でわかります</p><div className="feature-layout"><div className="feature-column">{features.slice(0,3).map(({title,text},index)=><article className="feature-card" key={title}><span className="icon-circle"><img src={`/illustrations/08-${index+1}.svg`} alt="" width="56" height="56" /></span><div><h3><BrandText text={title} /></h3><p><TextLines text={text} /></p></div></article>)}</div><div className="product-image"><div className="laptop"><div className="laptop-screen"><img src="/images/product-screen.webp" alt="milqa.の管理画面イメージ\nチェックリスト、対応状況、次のステップを一覧で確認できます" width="508" height="333" /></div><div className="laptop-base" /></div></div><div className="feature-column">{features.slice(3).map(({title,text},index)=><article className="feature-card" key={title}><span className="icon-circle"><img src={`/illustrations/08-${index+4}.svg`} alt="" width="56" height="56" /></span><div><h3><BrandText text={title} /></h3><p><TextLines text={text} /></p></div></article>)}</div></div><p className="image-caption">※ 画面はイメージです<br />実際の画面とは異なる場合があります</p></div></section>
  <section className="section consultation" id="consultation"><div className="container consultation-grid"><Sparkles /><div><Eyebrow>FREE CONSULTATION</Eyebrow><h2>無料相談で、<br />いまの状況を一緒に確かめます</h2><p>診断は、相談の中でいっしょに行います</p><div className="consultation-steps">{[{icon:MessageCircle,title:"いまの状況をお聞きします",text:"セキュリティ対策の大事な項目について、10の質問に沿ってお聞きします\nわからない所は「わからない」で大丈夫です"},{icon:Star,title:"その場で、いまの段階をお伝えします",text:"「いまは★2相当」「★3まで、あとこの項目」のように、目安と足りない所をお伝えします"},{icon:MonitorCheck,title:"milqa.の画面で、進め方をお見せします",text:"次に何から手をつければいいかを、実際の画面を見ながらご説明します"}].map(({title,text},index)=><div key={title}><span className="icon-circle"><img src={`/illustrations/09-${index+1}.svg`} alt="" width="56" height="56" /></span><div><h3><BrandText text={title} /></h3><p><TextLines text={text} /></p></div></div>)}</div></div><div className="report"><div className="tape" /><div className="report-heading"><h3>相談のまとめ（見本）</h3><small>株式会社サンプル さま</small></div><div className="report-result"><div>いまは<strong>★2</strong>相当</div><p>★1・★2はクリア<br />★3まで、あと3項目です</p></div>{["★1 の6か条","★2 自社診断・方針","★3 の大事な項目"].map((label,i)=><div className="report-bar" key={label}><span>{label}</span><div><i style={{width: i===2?"26%":"100%"}} /></div><small>{i===2?"1/4":i===1?"2/2":"4/4"}</small></div>)}<h4>★3まで、次にやること</h4>{["責任者（役員）と担当者を決める","退職者のアカウントを止める手順を作る","事故のときの連絡と報告の流れを決める"].map(t=><p className="report-check" key={t}><span />{t}</p>)}</div></div><div className="consultation-band"><div className="container"><h3>まずは、お気軽にご予約ください</h3><Link className="button dark" href="/contact?type=consultation">無料相談を予約する<span aria-hidden="true">→</span></Link></div></div></section>
  <section className="section price" id="price"><div className="container"><Sparkles /><Eyebrow>PRICE</Eyebrow><h2>料金</h2><div className="price-card"><img className="price-illustration" src="/illustrations/10.svg" alt="" width="220" height="220" /><div className="price-copy"><h3>料金は、お問い合わせください</h3><p>めざす段階・使う人数・必要な機能に合わせて、<br />ムダのないプランをご案内します</p></div><div className="price-actions"><Link className="button dark" href="/contact?type=consultation">無料相談を予約する</Link><Link className="button white" href="/contact?type=pricing">料金を問い合わせる</Link></div><Star className="price-star" aria-hidden="true" /></div></div></section>
  <section className="section faq" id="faq"><div className="container faq-grid"><Sparkles /><div><Eyebrow>FAQ</Eyebrow><h2>よくある質問</h2><img className="faq-illustration" src="/illustrations/11.svg" alt="" width="320" height="240" /></div><div className="faq-list">{faqs.map(([question,answer],i)=><details key={question} name="milqa-faq" open={i===0}><summary><span className="q-label">Q{i+1}</span><h3>{question}</h3><span className="faq-toggle" aria-hidden="true" /></summary><p><TextLines text={answer} /></p></details>)}</div></div></section>
  <section className="closing"><div className="container"><div className="closing-card"><Sparkles /><h2>まずは、<em>いまの状況</em>を<br />知るところから</h2><p>無料相談で、セキュリティ対策がいまどこまでできているか、<br />次に何をすればいいかを一緒に確かめます</p><Ctas inverse /></div></div></section>
</main>;
}
