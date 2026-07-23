const fs = require('fs');
const path = require('path');

function validate(input) {
  const attempts = input.attempts || [];
  const final = attempts[attempts.length - 1];

  if (!final || !final.dataAvailable) {
    return { status: '🔴 배포 중단', reason: '08:30·08:40·08:50 데이터 없음' };
  }
  if (final.todayValidReservations === null || final.todayValidReservations === undefined) {
    return { status: '🔴 배포 중단', reason: '당일 예약인원 NULL 또는 누락' };
  }
  if (final.todayValidReservations < 0) {
    return { status: '🔴 배포 중단', reason: '예약인원 음수' };
  }
  if (final.subtotal !== final.total) {
    return { status: '🔴 배포 중단', reason: '부분합과 전체합 불일치' };
  }
  if (input.yesterdayValidReservations === 0) {
    return { status: '🟡 확인 필요', reason: '전일 값 0으로 비교 불가. 발송 보류' };
  }

  const decrease = (input.yesterdayValidReservations - final.todayValidReservations) / input.yesterdayValidReservations;
  if (decrease >= 0.30) {
    const seasonal = input.seasonalNote ? ` · ${input.seasonalNote} 영향 가능성` : '';
    return { status: '🔴 배포 중단', reason: `${Math.round(decrease * 100)}% 감소${seasonal}; 담당자 확인 필요`, decrease };
  }
  return { status: '🟢 통과', reason: '특이사항 없음', decrease };
}

if (require.main === module) {
  const dir = path.join(__dirname, '..', 'mock-data');
  const files = fs.readdirSync(dir).filter((name) => name.endsWith('.json')).sort();
  const results = files.map((file) => ({ file, result: validate(JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'))) }));
  console.log(JSON.stringify(results, null, 2));
}

module.exports = { validate };
