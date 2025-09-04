# 기후서밋 해커톤 템플릿

창의적인 아이디어 구현을 위한 깔끔한 Next.js 템플릿입니다.

## 🚀 빠른 시작

1. **의존성 설치**
   ```bash
   npm install
   ```

2. **개발 서버 실행**
   ```bash
   npm run dev
   ```

3. **브라우저에서 확인**
   [http://localhost:3000](http://localhost:3000)에서 확인하세요.

## 🛠️ 포함된 기술 스택

- **Next.js 15** - React 프레임워크
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 유틸리티 기반 CSS 프레임워크
- **shadcn/ui** - 아름다운 UI 컴포넌트
- **Zustand** - 가볍고 간단한 상태관리
- **Axios** - HTTP 클라이언트
- **Framer Motion** - 애니메이션 라이브러리
- **Chart.js** - 데이터 시각화
- **dayjs** - 날짜/시간 처리
- **clsx** - 조건부 클래스 유틸리티

## 📁 프로젝트 구조

```
src/
├── app/                 # Next.js App Router
├── components/          # 재사용 가능한 컴포넌트
│   ├── charts/         # Chart.js 차트 컴포넌트
│   ├── layout/         # 레이아웃 컴포넌트
│   └── ui/             # shadcn/ui 컴포넌트
├── hooks/              # 커스텀 훅
├── lib/                # 유틸리티 라이브러리
├── stores/             # Zustand 스토어
├── types/              # TypeScript 타입 정의
└── utils/              # 헬퍼 함수들
```

## 📊 차트 컴포넌트 사용법

### 온도 차트
```typescript
import { TemperatureChart } from '@/components/charts';

<TemperatureChart data={chartData} title="온도 변화" />
```

### 습도 차트
```typescript
import { HumidityChart } from '@/components/charts';

<HumidityChart data={chartData} title="습도 변화" />
```

### 기압 차트
```typescript
import { PressureChart } from '@/components/charts';

<PressureChart data={chartData} title="기압 변화" />
```

## 🎯 해커톤에서 활용할 수 있는 아이디어

1. **데이터 시각화 대시보드**
2. **실시간 모니터링 시스템**
3. **사용자 맞춤형 추천 서비스**
4. **인터랙티브 웹 애플리케이션**
5. **API 연동 서비스**

## 🔧 개발 도구

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 타입 검사
npm run type-check

# 린트 검사
npm run lint
```

## 📝 라이선스

MIT License - 자유롭게 사용하세요!

---

**해커톤에서 멋진 아이디어를 구현해보세요! 🚀**
