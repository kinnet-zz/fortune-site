'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useLang } from '@/lib/useLang';
import RelatedLinks from '@/components/RelatedLinks';
import { AUX_RELATED } from '@/lib/internal-links';

type PrivacyLink = { prefix: string; label: string; href: string; suffix?: string };

type PrivacySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: PrivacyLink[];
  outro?: string;
  table?: { head: [string, string]; rows: [string, string][] };
  contact?: { managerLabel: string; managerValue: string; emailLabel: string };
};

type PrivacyContent = {
  back: string;
  title: string;
  lastUpdated: string;
  sections: PrivacySection[];
};

const POLICY_EMAIL = 'dhcho0607@gmail.com';

const content: Record<'ko' | 'en' | 'zh' | 'ja', PrivacyContent> = {
  ko: {
    back: '← 홈으로',
    title: '개인정보처리방침',
    lastUpdated: '최종 수정일: 2026년 12월 25일',
    sections: [
      {
        title: '1. 개인정보 수집 항목 및 목적',
        paragraphs: [
          '오늘의 운세(이하 "서비스")는 운세 및 AI 콘텐츠 제공을 위해 아래와 같이 최소한의 정보를 수집합니다.',
        ],
        bullets: [
          '생년월일: 별자리 및 띠 계산, 운세 생성 목적으로 활용되며 서버에 저장되지 않습니다.',
          '얼굴 사진(이미지): /idol K-Pop 소속사 테스트에서 이용자가 직접 선택·촬영해 업로드한 사진에 한합니다. 브라우저에서 최대 1024px JPEG로 변환되며, AI 기반 오락 콘텐츠 제공 목적으로만 사용됩니다. ※ 해당 기능은 2026년 12월 24일부터 일시 중단되어 현재 사진을 수집하지 않습니다.',
          '접속 로그(IP, 브라우저 정보): 서비스 안정성 유지 및 부정 이용 방지 목적으로 Cloudflare 서버에 자동 수집됩니다.',
          '쿠키 및 광고 데이터: 사용자가 쿠키 배너에서 동의한 경우에만 Google Analytics 및 Google AdSense를 통해 처리될 수 있습니다.',
        ],
      },
      {
        title: '2. 얼굴 사진 데이터의 처리 및 국외 이전',
        paragraphs: [
          '서비스의 /idol K-Pop 소속사 테스트는 얼굴 사진을 분석해 소속사 스타일을 안내하는 AI 오락 콘텐츠입니다. 해당 기능을 이용하는 경우 사진은 아래와 같이 처리됩니다.',
          '현재 해당 기능은 개인정보 보호 기준을 정비할 때까지 2026년 12월 24일부터 일시 중단된 상태이며, 중단 기간에는 얼굴 사진이 수집되거나 제3자에게 전송되지 않습니다.',
        ],
        bullets: [
          '처리 목적: 이용자가 업로드한 얼굴 사진을 분석하여 K-Pop 소속사 스타일 매칭 결과(오락 콘텐츠)를 생성하는 데에만 사용합니다.',
          '처리 흐름: 이용자의 브라우저에서 사진을 축소·변환한 뒤, 당사 Cloudflare Edge 서버를 거쳐 Google LLC의 Google Gemini API로 전송되어 분석됩니다.',
          '서버 저장 및 삭제: 당사는 업로드된 사진을 서버, 데이터베이스, 저장소에 저장하지 않으며 분석 요청 처리 후 즉시 폐기합니다. 사진은 이용자 브라우저 메모리에만 존재하고, "다시 분석하기"를 누르거나 페이지를 벗어나면 삭제됩니다.',
          '국외 이전 및 제3자 처리: 얼굴 사진, 선택한 성별, 언어 설정이 미국 소재 Google LLC(Google Gemini API)로 전송되어 국외에서 처리됩니다. Google의 처리 및 보관 기간은 Google의 Gemini API 약관 및 개인정보처리방침에 따릅니다.',
          '거부권: 이용자는 얼굴 사진 업로드를 거부할 수 있습니다. 거부하더라도 운세·별자리·띠 등 다른 콘텐츠는 그대로 이용할 수 있으며, 사진 분석 기능만 이용할 수 없습니다.',
        ],
        links: [
          {
            prefix: 'Google의 데이터 처리 방식은 ',
            label: 'Google 개인정보처리방침',
            href: 'https://policies.google.com/privacy',
            suffix: '에서 확인할 수 있습니다.',
          },
          {
            prefix: 'Google Gemini API에 적용되는 조건은 ',
            label: 'Gemini API 추가 약관',
            href: 'https://ai.google.dev/gemini-api/terms',
            suffix: '을 참고하세요.',
          },
        ],
      },
      {
        title: '3. 개인정보 보유 및 이용 기간',
        paragraphs: [
          '생년월일은 운세 생성 후 즉시 파기되며 별도로 저장되지 않습니다.',
          '얼굴 사진은 당사 서버에 저장되지 않고 분석 요청 처리 후 즉시 폐기되며, 브라우저 메모리에서도 "다시 분석하기"를 누르거나 페이지를 벗어나면 삭제됩니다. Google Gemini API로 전송된 데이터의 보관은 Google의 API 약관 및 개인정보처리방침에 따릅니다.',
          '접속 로그는 Cloudflare의 적용 정책과 서비스 설정에 따라 필요한 기간 동안 처리되며, 서비스 안정성 및 보안 목적이 끝난 뒤 삭제됩니다.',
        ],
      },
      {
        title: '4. 개인정보 제3자 제공',
        paragraphs: [
          '서비스는 이용자의 개인정보를 원칙적으로 제3자에게 제공하지 않습니다. 다만 아래의 경우는 예외입니다.',
        ],
        bullets: [
          '이용자가 사전에 동의한 경우',
          '이용자가 /idol 얼굴 사진 분석 기능을 이용하는 경우: 분석 목적으로 Google LLC(Google Gemini API)에 얼굴 사진, 선택한 성별, 언어 설정이 전송됩니다(제2조 참고. 현재 해당 기능은 일시 중단 상태입니다).',
          '법령에 의거하거나 수사기관의 요청이 있는 경우',
        ],
      },
      {
        title: '5. 개인정보 처리 위탁',
        table: {
          head: ['수탁 업체', '위탁 업무'],
          rows: [
            ['Google LLC (Google Gemini API)', '운세 텍스트 생성 및 얼굴 사진 분석(AI 처리)'],
            ['Cloudflare, Inc.', '서버 호스팅 및 로그 관리'],
            ['Google AdSense', '광고 서비스 제공'],
          ],
        },
      },
      {
        title: '6. 쿠키(Cookie) 사용',
        paragraphs: [
          'Google Analytics와 Google AdSense는 이용자가 쿠키 배너에서 동의한 경우에만 로드됩니다. 거부하면 분석 및 광고 스크립트가 로드되지 않으며 운세 기능은 그대로 이용할 수 있습니다.',
        ],
        links: [
          {
            prefix: 'Google의 광고 쿠키 사용 방식에 대한 자세한 내용은 ',
            label: 'Google 광고 정책',
            href: 'https://policies.google.com/technologies/ads',
            suffix: '을 참고하세요.',
          },
        ],
      },
      {
        title: '7. 이용자의 권리',
        paragraphs: ['이용자는 언제든지 아래의 권리를 행사할 수 있습니다.'],
        bullets: [
          '개인정보 열람 요청',
          '개인정보 삭제 요청',
          '개인정보 처리 정지 요청',
          '얼굴 사진 분석 기능 이용 거부(사진 업로드 거부) 및 동의 철회',
        ],
        outro: '권리 행사는 아래 개인정보 보호책임자에게 이메일로 요청하실 수 있습니다.',
      },
      {
        title: '8. 개인정보 보호책임자',
        contact: { managerLabel: '책임자', managerValue: '오늘의 운세 운영팀', emailLabel: '이메일' },
      },
      {
        title: '9. 방침 변경',
        paragraphs: [
          '본 개인정보처리방침은 법령 및 서비스 변경에 따라 수정될 수 있으며, 변경 시 사이트 공지를 통해 안내합니다.',
        ],
      },
    ],
  },
  en: {
    back: '← Back to Home',
    title: 'Privacy Policy',
    lastUpdated: 'Last updated: December 25, 2026',
    sections: [
      {
        title: '1. Personal Information Collected and Purpose',
        paragraphs: [
          'Fortune Teller (hereinafter "Service") collects only the minimum necessary information to provide its fortune service and AI content.',
        ],
        bullets: [
          'Date of birth: Used to calculate zodiac sign and Chinese zodiac, and to generate fortunes. Not stored on our servers.',
          'Face photo (image): Only photos that you select or capture and upload in the /idol K-Pop agency test. The image is converted in your browser to a JPEG of up to 1024px and used solely to provide AI-based entertainment content. Note: This feature has been temporarily paused since December 24, 2026, and no photos are collected at this time.',
          'Access logs (IP, browser info): Automatically collected by Cloudflare servers to maintain service stability and prevent abuse.',
          'Cookies and ad data: Processed through Google Analytics and Google AdSense only after consent is given in the cookie banner.',
        ],
      },
      {
        title: '2. Processing of Face Photo Data and International Transfer',
        paragraphs: [
          'The /idol K-Pop agency test is an AI entertainment feature that analyzes a face photo to suggest an agency style. When you use the feature, your photo is processed as follows.',
          'The feature is currently paused as of December 24, 2026 until our privacy safeguards are updated. During the pause, no face photos are collected or sent to any third party.',
        ],
        bullets: [
          'Purpose: Used only to analyze the face photo you uploaded and generate a K-Pop agency style match result (entertainment content).',
          'Processing flow: The photo is resized and converted in your browser, then sent through our Cloudflare Edge server to the Google Gemini API operated by Google LLC for analysis.',
          'Server storage and deletion: We do not store uploaded photos on our servers, databases, or storage, and they are discarded immediately after the analysis request is processed. The photo exists only in your browser memory and is deleted when you press "Try Again" or leave the page.',
          "International transfer and third-party processing: Your face photo, selected gender, and language setting are sent to Google LLC (Google Gemini API) in the United States and processed abroad. Google's processing and retention are governed by Google's Gemini API terms and Privacy Policy.",
          'Right to refuse: You may refuse to upload a face photo. If you refuse, you can still use all other content such as fortunes, zodiac, and Chinese zodiac; only the photo analysis feature is unavailable.',
        ],
        links: [
          {
            prefix: 'For details on how Google processes data, see the ',
            label: 'Google Privacy Policy',
            href: 'https://policies.google.com/privacy',
            suffix: '.',
          },
          {
            prefix: 'For the terms applicable to the API, see the ',
            label: 'Gemini API Additional Terms',
            href: 'https://ai.google.dev/gemini-api/terms',
            suffix: '.',
          },
        ],
      },
      {
        title: '3. Retention Period',
        paragraphs: [
          'Date of birth is discarded after fortune generation and is not stored separately.',
          'Face photos are not stored on our servers and are discarded immediately after the analysis request is processed. They are also deleted from browser memory when you press "Try Again" or leave the page. Data sent to the Google Gemini API is retained according to Google\'s API terms and Privacy Policy.',
          'Access logs are processed for the period required by the applicable Cloudflare policy and service configuration, then deleted when they are no longer needed for security and service stability.',
        ],
      },
      {
        title: '4. Sharing with Third Parties',
        paragraphs: [
          "The Service does not share users' personal information with third parties as a general rule. Exceptions include:",
        ],
        bullets: [
          'When the user has given prior consent',
          'When the user uses the /idol face photo analysis feature: the face photo, selected gender, and language setting are sent to Google LLC (Google Gemini API) for analysis (see Section 2; this feature is currently paused).',
          'When required by law or requested by investigative authorities',
        ],
      },
      {
        title: '5. Data Processing Delegation',
        table: {
          head: ['Processor', 'Task'],
          rows: [
            ['Google LLC (Google Gemini API)', 'Fortune text generation and face photo analysis (AI processing)'],
            ['Cloudflare, Inc.', 'Server hosting and log management'],
            ['Google AdSense', 'Ad service delivery'],
          ],
        },
      },
      {
        title: '6. Use of Cookies',
        paragraphs: [
          'Google Analytics and Google AdSense load only after you consent through the cookie banner. If you decline, analytics and advertising scripts are not loaded and the fortune features remain available.',
        ],
        links: [
          {
            prefix: 'For more information on how Google uses advertising cookies, see the ',
            label: 'Google Advertising Policy',
            href: 'https://policies.google.com/technologies/ads',
            suffix: '.',
          },
        ],
      },
      {
        title: '7. User Rights',
        paragraphs: ['Users may exercise the following rights at any time:'],
        bullets: [
          'Request access to personal information',
          'Request deletion of personal information',
          'Request restriction of processing',
          'Refuse use of the face photo analysis feature (refuse photo upload) and withdraw consent',
        ],
        outro: 'To exercise these rights, please contact the Privacy Officer below by email.',
      },
      {
        title: '8. Privacy Officer',
        contact: { managerLabel: 'Officer', managerValue: 'Fortune Teller Operations Team', emailLabel: 'Email' },
      },
      {
        title: '9. Policy Changes',
        paragraphs: [
          'This Privacy Policy may be amended in accordance with changes in laws or the Service. Updates will be announced via site notice.',
        ],
      },
    ],
  },
  zh: {
    back: '← 返回首页',
    title: '隐私政策',
    lastUpdated: '最后更新：2026年12月25日',
    sections: [
      {
        title: '1. 收集的个人信息及目的',
        paragraphs: [
          '今日运势（以下简称"服务"）为提供运势服务及AI内容，仅收集以下最少量信息。',
        ],
        bullets: [
          '出生日期：用于计算星座和生肖、生成运势，不存储在服务器上。',
          '人脸照片（图片）：仅限在 /idol K-Pop 经纪公司测试中由您亲自选择或拍摄并上传的照片。图片会在浏览器中转换为最大 1024px 的 JPEG，仅用于提供AI娱乐内容。注：该功能自2026年12月24日起暂时停止，目前不收集任何照片。',
          '访问日志（IP、浏览器信息）：由Cloudflare服务器自动收集，用于维护服务稳定性及防止滥用。',
          'Cookie及广告数据：仅在用户通过Cookie横幅同意后，才会由Google Analytics和Google AdSense处理。',
        ],
      },
      {
        title: '2. 人脸照片数据的处理及境外传输',
        paragraphs: [
          '服务的 /idol K-Pop 经纪公司测试是通过分析人脸照片推荐经纪公司风格的AI娱乐内容。使用该功能时，照片按以下方式处理。',
          '该功能自2026年12月24日起暂时停止，以完善个人信息保护措施。停止期间不收集人脸照片，也不会向任何第三方传输。',
        ],
        bullets: [
          '处理目的：仅用于分析您上传的人脸照片并生成K-Pop经纪公司风格匹配结果（娱乐内容）。',
          '处理流程：照片在您的浏览器中缩放、转换后，经由我们的Cloudflare Edge服务器发送至Google LLC的Google Gemini API进行分析。',
          '服务器存储及删除：我们不会将上传的照片存储在任何服务器、数据库或存储空间中，分析请求处理完毕后立即丢弃。照片仅存在于您的浏览器内存中，点击"重新分析"或离开页面时即被删除。',
          '境外传输及第三方处理：您的人脸照片、所选性别及语言设置将被传输至位于美国的Google LLC（Google Gemini API）并在境外处理。Google的处理及保存期限遵循Google的Gemini API条款及隐私政策。',
          '拒绝权：您可以拒绝上传人脸照片。即使拒绝，仍可正常使用运势、星座、生肖等其他内容，仅无法使用照片分析功能。',
        ],
        links: [
          {
            prefix: '有关Google处理数据的详细信息，请参阅',
            label: 'Google隐私政策',
            href: 'https://policies.google.com/privacy',
            suffix: '。',
          },
          {
            prefix: 'API适用条款请参阅',
            label: 'Gemini API附加条款',
            href: 'https://ai.google.dev/gemini-api/terms',
            suffix: '。',
          },
        ],
      },
      {
        title: '3. 个人信息保留期限',
        paragraphs: [
          '出生日期在生成运势后即被丢弃，不会单独存储。',
          '人脸照片不存储在我们的服务器上，分析请求处理完毕后立即丢弃；在浏览器内存中也会在点击"重新分析"或离开页面时删除。传输至Google Gemini API的数据的保存遵循Google的API条款及隐私政策。',
          '访问日志将根据适用的Cloudflare政策和服务设置，在维护安全及服务稳定所需的期限内处理，目的完成后删除。',
        ],
      },
      {
        title: '4. 向第三方提供个人信息',
        paragraphs: ['服务原则上不向第三方提供用户个人信息。以下情况除外：'],
        bullets: [
          '用户事先同意的情况',
          '用户使用 /idol 人脸照片分析功能的情况：为进行分析，人脸照片、所选性别及语言设置会发送至Google LLC（Google Gemini API）（参见第2条，该功能目前暂时停止）。',
          '依据法律法规或应调查机关要求的情况',
        ],
      },
      {
        title: '5. 个人信息处理委托',
        table: {
          head: ['受托方', '委托事务'],
          rows: [
            ['Google LLC (Google Gemini API)', '运势文本生成及人脸照片分析（AI处理）'],
            ['Cloudflare, Inc.', '服务器托管及日志管理'],
            ['Google AdSense', '广告服务提供'],
          ],
        },
      },
      {
        title: '6. Cookie使用',
        paragraphs: [
          '只有在您通过Cookie横幅同意后，Google Analytics和Google AdSense才会加载。拒绝后不会加载分析及广告脚本，运势功能仍可正常使用。',
        ],
        links: [
          {
            prefix: '有关Google广告Cookie使用方式的详细信息，请参阅',
            label: 'Google广告政策',
            href: 'https://policies.google.com/technologies/ads',
            suffix: '。',
          },
        ],
      },
      {
        title: '7. 用户权利',
        paragraphs: ['用户可随时行使以下权利：'],
        bullets: [
          '申请查阅个人信息',
          '申请删除个人信息',
          '申请停止处理个人信息',
          '拒绝使用人脸照片分析功能（拒绝上传照片）及撤回同意',
        ],
        outro: '如需行使上述权利，请通过电子邮件联系以下隐私保护负责人。',
      },
      {
        title: '8. 隐私保护负责人',
        contact: { managerLabel: '负责人', managerValue: '今日运势运营团队', emailLabel: '电子邮件' },
      },
      {
        title: '9. 政策变更',
        paragraphs: ['本隐私政策可能因法律法规或服务变更而修订，变更时将通过网站公告告知。'],
      },
    ],
  },
  ja: {
    back: '← ホームへ',
    title: 'プライバシーポリシー',
    lastUpdated: '最終更新日：2026年12月25日',
    sections: [
      {
        title: '1. 収集する個人情報と目的',
        paragraphs: [
          '今日の運勢（以下「サービス」）は、運勢サービスおよびAIコンテンツの提供のため、以下の最小限の情報を収集します。',
        ],
        bullets: [
          '生年月日：星座および干支の計算、運勢生成に使用され、サーバーには保存されません。',
          '顔写真（画像）：/idol のK-Pop所属事務所診断で、ユーザーが自ら選択・撮影してアップロードした写真に限ります。ブラウザーで最大1024pxのJPEGに変換され、AIによるエンタメコンテンツの提供目的のみに使用されます。※当該機能は2026年12月24日から一時停止中のため、現在写真は収集していません。',
          'アクセスログ（IP・ブラウザ情報）：サービスの安定性維持および不正利用防止のため、Cloudflareサーバーに自動収集されます。',
          'Cookieおよび広告データ：Cookieバナーで同意した場合に限り、Google AnalyticsおよびGoogle AdSenseによって処理される場合があります。',
        ],
      },
      {
        title: '2. 顔写真データの取り扱いおよび国外移転',
        paragraphs: [
          'サービスの /idol K-Pop所属事務所診断は、顔写真を分析して所属事務所のスタイルをご案内するAIエンタメコンテンツです。当該機能を利用する場合、写真は以下のとおり取り扱われます。',
          '当該機能は個人情報保護の基準を整えるまで、2026年12月24日から一時停止中です。停止期間中は顔写真の収集や第三者への送信は行いません。',
        ],
        bullets: [
          '利用目的：ユーザーがアップロードした顔写真を分析し、K-Pop所属事務所スタイルのマッチング結果（エンタメコンテンツ）を生成するためにのみ使用します。',
          '処理の流れ：写真はユーザーのブラウザーで縮小・変換された後、当社のCloudflare Edgeサーバーを経由してGoogle LLCのGoogle Gemini APIへ送信され、分析されます。',
          'サーバー保存および削除：当社はアップロードされた写真をサーバー、データベース、ストレージに保存せず、分析リクエストの処理後に直ちに破棄します。写真はユーザーのブラウザーメモリーにのみ存在し、「再分析する」を押すかページを離れると削除されます。',
          '国外移転および第三者処理：顔写真、選択した性別、言語設定は米国のGoogle LLC（Google Gemini API）へ送信され、国外で処理されます。Googleによる処理・保持期間は、GoogleのGemini API規約およびプライバシーポリシーに従います。',
          '拒否権：ユーザーは顔写真のアップロードを拒否できます。拒否しても運勢・星座・干支などの他のコンテンツは引き続き利用でき、写真分析機能のみ利用できません。',
        ],
        links: [
          {
            prefix: 'Googleによるデータの取り扱いの詳細は、',
            label: 'Googleプライバシーポリシー',
            href: 'https://policies.google.com/privacy',
            suffix: 'をご参照ください。',
          },
          {
            prefix: 'APIに適用される規約は、',
            label: 'Gemini API追加規約',
            href: 'https://ai.google.dev/gemini-api/terms',
            suffix: 'をご参照ください。',
          },
        ],
      },
      {
        title: '3. 個人情報の保持期間',
        paragraphs: [
          '生年月日は運勢生成後に破棄され、別途保存されません。',
          '顔写真は当社サーバーに保存されず、分析リクエストの処理後に直ちに破棄され、ブラウザーメモリーからも「再分析する」またはページ離脱時に削除されます。Google Gemini APIへ送信されたデータの保持は、GoogleのAPI規約およびプライバシーポリシーに従います。',
          'アクセスログは、適用されるCloudflareのポリシーとサービス設定に基づき、セキュリティとサービス安定性に必要な期間処理され、目的終了後に削除されます。',
        ],
      },
      {
        title: '4. 第三者への個人情報提供',
        paragraphs: ['サービスは原則としてユーザーの個人情報を第三者に提供しません。ただし、以下の場合は例外です。'],
        bullets: [
          'ユーザーが事前に同意した場合',
          'ユーザーが /idol 顔写真分析機能を利用する場合：分析のため顔写真、選択した性別、言語設定がGoogle LLC（Google Gemini API）へ送信されます（第2条参照。当該機能は現在一時停止中です）。',
          '法令に基づく場合または捜査機関からの要請がある場合',
        ],
      },
      {
        title: '5. 個人情報処理の委託',
        table: {
          head: ['受託業者', '委託業務'],
          rows: [
            ['Google LLC (Google Gemini API)', '運勢テキスト生成および顔写真分析（AI処理）'],
            ['Cloudflare, Inc.', 'サーバーホスティングおよびログ管理'],
            ['Google AdSense', '広告サービスの提供'],
          ],
        },
      },
      {
        title: '6. Cookieの使用',
        paragraphs: [
          'Google AnalyticsとGoogle AdSenseは、Cookieバナーで同意した場合にのみ読み込まれます。拒否した場合、分析・広告スクリプトは読み込まれず、運勢機能は引き続き利用できます。',
        ],
        links: [
          {
            prefix: 'GoogleによるCookieの使用方法の詳細については、',
            label: 'Google広告ポリシー',
            href: 'https://policies.google.com/technologies/ads',
            suffix: 'をご参照ください。',
          },
        ],
      },
      {
        title: '7. ユーザーの権利',
        paragraphs: ['ユーザーはいつでも以下の権利を行使することができます。'],
        bullets: [
          '個人情報の閲覧請求',
          '個人情報の削除請求',
          '個人情報処理の停止請求',
          '顔写真分析機能の利用拒否（写真アップロードの拒否）および同意の撤回',
        ],
        outro: '権利の行使は、以下のプライバシー責任者にメールでご連絡ください。',
      },
      {
        title: '8. プライバシー責任者',
        contact: { managerLabel: '責任者', managerValue: '今日の運勢 運営チーム', emailLabel: 'メール' },
      },
      {
        title: '9. ポリシーの変更',
        paragraphs: [
          '本プライバシーポリシーは法令およびサービスの変更に応じて修正される場合があり、変更時はサイト上の告知にてお知らせします。',
        ],
      },
    ],
  },
};

const siteName = { ko: 'StarFate', en: 'StarFate', zh: 'StarFate', ja: 'StarFate' };

export default function PrivacyPage() {
  const { lang } = useLang();
  const c = content[lang];

  useEffect(() => {
    document.title = `${c.title} | ${siteName[lang]}`;
  }, [lang, c.title]);

  return (
    <div style={{ background: '#101620', minHeight: '100vh' }}>
      <div className="max-w-3xl mx-auto px-6 py-16 text-[#f2f0ea]/80">
        <Link href="/" className="text-[#e6ecf5] hover:text-[#e6ecf5] text-sm mb-8 inline-block">{c.back}</Link>
        <h1 className="text-3xl font-bold text-[#f2f0ea] mb-2">{c.title}</h1>
        <p className="text-[#9aa3b2] text-sm mb-10">{c.lastUpdated}</p>

        <div className="space-y-10 text-sm leading-relaxed">
          {c.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-[#f2f0ea] mb-3">{section.title}</h2>

              {section.paragraphs?.map((paragraph, i) => (
                <p key={i} className={i > 0 ? 'mt-2' : undefined}>{paragraph}</p>
              ))}

              {section.bullets && (
                <ul className="mt-3 space-y-2 pl-4 list-disc">
                  {section.bullets.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              )}

              {section.outro && <p className="mt-3">{section.outro}</p>}

              {section.links?.map((link, i) => (
                <p key={i} className={i === 0 ? 'mt-2' : 'mt-1'}>
                  {link.prefix}
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-[#e6ecf5] underline">{link.label}</a>
                  {link.suffix}
                </p>
              ))}

              {section.table && (
                <table className="w-full text-sm border border-white/10 rounded-lg overflow-hidden mt-3">
                  <thead>
                    <tr className="bg-[#101620]/[0.04]">
                      <th className="px-4 py-2 text-left text-[#f2f0ea]">{section.table.head[0]}</th>
                      <th className="px-4 py-2 text-left text-[#f2f0ea]">{section.table.head[1]}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map(([a, b], i) => (
                      <tr key={i} className="border-t border-white/10">
                        <td className="px-4 py-2">{a}</td>
                        <td className="px-4 py-2">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {section.contact && (
                <div className="bg-[#101620]/[0.04] rounded-xl p-4 border border-white/10">
                  <p><strong className="text-[#f2f0ea]">{section.contact.managerLabel}</strong>: {section.contact.managerValue}</p>
                  <p className="mt-1"><strong className="text-[#f2f0ea]">{section.contact.emailLabel}</strong>: <a href={`mailto:${POLICY_EMAIL}`} className="text-[#e6ecf5]">{POLICY_EMAIL}</a></p>
                </div>
              )}
            </section>
          ))}
        </div>

        <RelatedLinks links={AUX_RELATED.privacy} />
      </div>
    </div>
  );
}
