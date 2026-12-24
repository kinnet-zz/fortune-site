'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useLang } from '@/lib/useLang';
import RelatedLinks from '@/components/RelatedLinks';
import { AUX_RELATED } from '@/lib/internal-links';

const content = {
  ko: {
    back: '← 홈으로',
    title: '문의하기',
    subtitle: '궁금한 점이나 불편한 사항을 알려주세요.',
    topicsTitle: '문의 유형 안내',
    topics: [
      { title: '서비스 이용·오류 제보', desc: '운세가 열리지 않거나 화면이 잘못 보이면, 이용하던 기기와 브라우저를 함께 알려주세요.' },
      { title: '콘텐츠 정정 요청', desc: '별자리·띠·블로그 글에서 사실과 다른 부분을 발견하면 해당 페이지 주소와 내용을 적어 보내주세요.' },
      { title: '개인정보 관련 요청', desc: '열람·삭제·처리 정지 요청은 개인정보처리방침에 정한 절차에 따라 이메일로 접수합니다.' },
      { title: '광고·제휴 문의', desc: '광고 게재 기준과 편집 기준은 사이트 소개 페이지에 정리해 두었습니다.' },
    ],
    emailTitle: '📧 이메일 문의',
    emailDesc: '아래 이메일로 문의 주시면 영업일 기준 2-3일 내에 답변드립니다.',
    faqTitle: '❓ 자주 묻는 질문',
    faq: [
      { q: '운세가 매일 바뀌나요?', a: '네, AI가 오늘 날짜를 기준으로 매일 새로운 운세를 생성합니다.' },
      { q: '개인정보가 저장되나요?', a: '아니요. 입력하신 생년월일은 운세 생성 후 즉시 파기되며 저장되지 않습니다.' },
      { q: '운세는 얼마나 정확한가요?', a: '본 서비스의 운세는 AI가 생성한 오락적 콘텐츠로, 실제 미래를 예측하지 않습니다. 재미로 즐겨주세요!' },
      { q: '소속사 테스트의 사진 분석은 왜 중단됐나요?', a: '2026년 12월 24일부터 개인정보 보호 기준을 정비할 때까지 얼굴 사진 업로드와 분석을 일시 중단했습니다. 중단 기간에는 사진이 수집되거나 외부로 전송되지 않으며, 처리 방침은 개인정보처리방침에서 확인할 수 있습니다.' },
    ],
    privacyTitle: '🛡️ 개인정보 관련 문의',
    privacyDesc: '개인정보 열람·삭제·처리 정지 요청은 이메일로 접수해 주세요.',
    privacyManager: '개인정보 보호책임자: 오늘의 운세 운영팀',
  },
  en: {
    back: '← Back to Home',
    title: 'Contact',
    subtitle: 'Feel free to reach out with any questions or concerns.',
    topicsTitle: 'What you can ask about',
    topics: [
      { title: 'Using the service or reporting a bug', desc: 'If a fortune fails to open or a screen looks wrong, tell us the device and browser you were using.' },
      { title: 'Content corrections', desc: 'If you spot something inaccurate on a sign, animal or blog page, send us the page address and what is wrong.' },
      { title: 'Privacy requests', desc: 'Access, deletion and processing-stop requests are received by email under the procedure in our privacy policy.' },
      { title: 'Advertising and partnerships', desc: 'Our advertising and editorial standards are set out on the About page.' },
    ],
    emailTitle: '📧 Email Us',
    emailDesc: "Send us an email and we'll get back to you within 2–3 business days.",
    faqTitle: '❓ FAQ',
    faq: [
      { q: 'Does the fortune change every day?', a: "Yes, our AI generates a new fortune daily based on today's date." },
      { q: 'Is my personal information stored?', a: 'No. Your birth date is used only to generate the fortune and is immediately discarded.' },
      { q: 'How accurate is the fortune?', a: 'Our fortune is AI-generated entertainment content and does not predict actual future events. Enjoy it for fun!' },
      { q: 'Why is the photo analysis on the agency test paused?', a: 'Face photo upload and analysis have been paused since December 24, 2026 while we update our privacy safeguards. No photos are collected or sent anywhere during the pause; see the privacy policy for details.' },
    ],
    privacyTitle: '🛡️ Privacy Inquiries',
    privacyDesc: 'For personal data access, deletion, or processing halt requests, please contact us by email.',
    privacyManager: 'Data Protection Officer: Fortune Teller Operations Team',
  },
  zh: {
    back: '← 返回首页',
    title: '联系我们',
    subtitle: '如有任何问题或建议，请随时联系我们。',
    topicsTitle: '可以咨询的内容',
    topics: [
      { title: '服务使用与错误反馈', desc: '如果运势无法打开或页面显示异常，请一并告知使用的设备和浏览器。' },
      { title: '内容更正请求', desc: '如果在星座、生肖或博客文章中发现与事实不符的地方，请发送页面地址和具体内容。' },
      { title: '个人信息相关请求', desc: '查阅、删除、停止处理等请求，按隐私政策规定的程序通过电子邮件受理。' },
      { title: '广告与合作咨询', desc: '广告刊登标准与编辑标准整理在网站介绍页面。' },
    ],
    emailTitle: '📧 电子邮件',
    emailDesc: '请发送电子邮件，我们将在2–3个工作日内回复您。',
    faqTitle: '❓ 常见问题',
    faq: [
      { q: '运势每天都会变吗？', a: 'AI会根据当天日期每天生成新的运势。' },
      { q: '个人信息会被保存吗？', a: '不会。您输入的生日仅用于生成运势，生成后立即销毁，不会被储存。' },
      { q: '运势有多准确？', a: '本服务的运势是AI生成的娱乐内容，不预测实际未来。请当作娱乐享用！' },
      { q: '经纪公司测试的照片分析为什么暂停了？', a: '自2026年12月24日起，为完善个人信息保护标准，暂时停止面部照片上传与分析。暂停期间不会收集或向外部传输照片，详情请查看隐私政策。' },
    ],
    privacyTitle: '🛡️ 隐私相关咨询',
    privacyDesc: '如需查阅、删除或停止处理个人信息，请通过电子邮件联系我们。',
    privacyManager: '个人信息保护负责人：今日运势运营团队',
  },
  ja: {
    back: '← ホームへ',
    title: 'お問い合わせ',
    subtitle: 'ご質問やご不明な点がございましたら、お気軽にご連絡ください。',
    topicsTitle: 'お問い合わせの種類',
    topics: [
      { title: 'サービス利用・不具合の報告', desc: '運勢が開かない、画面が正しく表示されない場合は、お使いの端末とブラウザもあわせてお知らせください。' },
      { title: 'コンテンツの訂正依頼', desc: '星座・干支・ブログ記事に事実と異なる点があれば、ページのURLと内容を書き添えてお送りください。' },
      { title: '個人情報に関するご要望', desc: '閲覧・削除・処理停止のご要望は、プライバシーポリシーに定めた手続きに従ってメールで受け付けます。' },
      { title: '広告・提携のご相談', desc: '広告の掲載基準と編集基準はサイト紹介ページにまとめています。' },
    ],
    emailTitle: '📧 メールでのお問い合わせ',
    emailDesc: '以下のメールアドレスにご連絡いただければ、2〜3営業日以内にご返答いたします。',
    faqTitle: '❓ よくある質問',
    faq: [
      { q: '運勢は毎日変わりますか？', a: 'はい、AIが今日の日付に基づいて毎日新しい運勢を生成します。' },
      { q: '個人情報は保存されますか？', a: 'いいえ。入力された生年月日は運勢生成後に即時破棄され、保存されません。' },
      { q: '運勢はどのくらい正確ですか？', a: '本サービスの運勢はAIが生成したエンタメコンテンツで、実際の未来を予測するものではありません。楽しんでご利用ください！' },
      { q: '事務所スタイル診断の写真分析はなぜ中止されたのですか？', a: '2026年12月24日から、個人情報保護の基準を整えるまで顔写真のアップロードと分析を一時停止しています。停止期間中は写真を収集せず外部にも送信しません。詳しくはプライバシーポリシーをご確認ください。' },
    ],
    privacyTitle: '🛡️ 個人情報に関するお問い合わせ',
    privacyDesc: '個人情報の閲覧・削除・処理停止のご要望は、メールにてお受けします。',
    privacyManager: '個人情報保護責任者：今日の運勢 運営チーム',
  },
};

export default function ContactPage() {
  const { lang } = useLang();
  const c = content[lang];

  useEffect(() => {
    document.title = `${c.title} | StarFate`;
  }, [lang, c.title]);

  return (
    <div style={{ background: '#101620', minHeight: '100vh' }}>
      <div className="max-w-2xl mx-auto px-6 py-16 text-[#f2f0ea]/80">
        <Link href="/" className="text-[#e6ecf5] hover:text-[#e6ecf5] text-sm mb-8 inline-block">{c.back}</Link>
        <h1 className="text-3xl font-bold text-[#f2f0ea] mb-2">{c.title}</h1>
        <p className="text-[#9aa3b2] text-sm mb-10">{c.subtitle}</p>
        <div className="space-y-6">
          <div className="bg-[#101620]/[0.04] border border-white/10 rounded-2xl p-6">
            <h2 className="text-[#f2f0ea] font-semibold mb-4">{c.emailTitle}</h2>
            <p className="text-sm mb-2">{c.emailDesc}</p>
            <a href="mailto:dhcho0607@gmail.com" className="text-[#e6ecf5] hover:text-[#e6ecf5] font-medium text-lg">
              dhcho0607@gmail.com
            </a>
          </div>
          <div className="bg-[#101620]/[0.04] border border-white/10 rounded-2xl p-6">
            <h2 className="text-[#f2f0ea] font-semibold mb-4">{c.topicsTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {c.topics.map((topic) => (
                <div key={topic.title} className="rounded-xl p-4" style={{ background: 'rgba(206,220,238,0.06)', border: '1px solid rgba(206,220,238,0.12)' }}>
                  <p className="text-[#f2f0ea] font-medium mb-1">{topic.title}</p>
                  <p className="text-[#9aa3b2] text-xs leading-relaxed text-keep-all">{topic.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#101620]/[0.04] border border-white/10 rounded-2xl p-6">
            <h2 className="text-[#f2f0ea] font-semibold mb-4">{c.faqTitle}</h2>
            <div className="space-y-4 text-sm">
              {c.faq.map((item, i) => (
                <div key={i}>
                  <p className="text-[#f2f0ea] font-medium">Q. {item.q}</p>
                  <p className="mt-1">A. {item.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#101620]/[0.04] border border-white/10 rounded-2xl p-6">
            <h2 className="text-[#f2f0ea] font-semibold mb-2">{c.privacyTitle}</h2>
            <p className="text-sm">{c.privacyDesc}</p>
            <p className="text-sm mt-1">{c.privacyManager}</p>
          </div>
        </div>

        <RelatedLinks links={AUX_RELATED.contact} />
      </div>
    </div>
  );
}
