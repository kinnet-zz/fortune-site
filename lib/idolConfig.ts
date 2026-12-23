/**
 * P0-1 (2026-12-24): 얼굴 사진이 이용자 동의·고지 없이 제3자 AI(Google Gemini)로
 * 전송되지 않도록 /idol 얼굴 분석 기능을 임시 중지한다. URL은 유지한다.
 *
 * 재개 조건: 사진 전송 전 명시적 동의(체크박스) UI와 개인정보처리방침 고지가
 * 반영되고 검증된 뒤에만 true로 전환한다.
 */
export const IDOL_ANALYSIS_ENABLED = false;
export const IDOL_SUSPENDED_SINCE = '2026-12-24';
