# 검증 규칙

## 판정 우선순위

1. 데이터 없음/갱신 지연: 🔴 배포 중단
2. NULL·누락·음수: 🔴 배포 중단
3. 부분합과 전체합 불일치: 🔴 배포 중단
4. 전일 값 0: 🟡 확인 필요 및 발송 보류
5. 전일 대비 30% 이상 감소: 🔴 배포 중단
6. 위 조건이 없을 때: 🟢 통과

## 시즌성

설·추석, 한국 공휴일, 여름휴가철 등은 감소의 가능한 맥락으로만 표시한다. 시즌성 데이터가 있어도 30% 감소 또는 데이터 품질 오류를 자동으로 통과시키지 않는다.

## 이력 필드

`report_date`, `refresh_time`, `yesterday_valid_reservations`, `today_valid_reservations`, `decrease_rate`, `retry_count`, `status`, `reason`, `seasonal_note`, `reviewer`, `reviewed_at`, `sent_at`를 저장한다.
