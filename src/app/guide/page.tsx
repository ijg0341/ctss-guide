'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Layout } from '@/components/layout';

const useCases = [
  {
    id: 1,
    title: '단일 데이터 → 아이디어 (기본)',
    emoji: '📊',
    exampleData: '07.탄소',
    aiPrompt: '이 탄소 배출 데이터를 활용해서 사람들이 탄소 문제를 쉽게 이해할 수 있는 서비스 아이디어를 제안해줘.',
    ideaExample: '지역별 탄소 배출량 랭킹 대시보드',
    mvpDemo: '간단한 바 차트로 "서울, 부산, 대구의 탄소 배출 TOP3" 시각화'
  },
  {
    id: 2,
    title: '두 개 데이터 믹스 (융합)',
    emoji: '🔄',
    exampleData: '04.홍수위험 + 02.기후취약인구',
    aiPrompt: '홍수 위험 데이터와 기후취약인구 데이터를 합쳐서 사회적으로 임팩트 있는 아이디어를 제안해줘.',
    ideaExample: '홍수 취약 지역에 사는 고령 인구 규모를 지도에 표시해주는 위험 알림 서비스',
    mvpDemo: '지도 위에 색깔로 위험도 + 거품 크기로 취약 인구 표시'
  },
  {
    id: 3,
    title: '뉴스 기사 기반 매핑 (현실성)',
    emoji: '📰',
    exampleNews: '스페인·포르투갈에서 산불이 기후변화로 40배 더 자주 발생',
    aiPrompt: '최근 산불 기사(스페인/포르투갈 사례)를 참고했을 때, 우리가 가진 데이터 중 어떤 걸 활용해 비슷한 문제를 해결할 수 있을까?',
    aiResponse: '03.산사태위험등급 + 05.생태계서비스 데이터를 활용해, 한국에서 산불과 비슷하게 생태계 파괴 위험이 큰 지역을 시각화할 수 있다.',
    ideaExample: '한국형 생태계 위험지역 통합 모니터링 대시보드',
    mvpDemo: '위험지역과 생태적으로 중요한 지역을 겹쳐 보여주는 지도'
  },
  {
    id: 4,
    title: '외부 API 연동 (실시간성)',
    emoji: '🌐',
    exampleData: '01.열쾌적',
    externalAPI: 'OpenWeatherMap (실시간 날씨)',
    promptExample: '열쾌적 데이터와 오늘 서울 날씨를 결합해서, 오늘 서울 시민이 체감할 열 스트레스를 알려줘.',
    ideaExample: '실시간 폭염 스트레스 지수 알림',
    mvpDemo: '웹에서 \'서울 폭염지수 = 매우 위험 ⚠️\' 식의 알림 카드'
  },
  {
    id: 5,
    title: '시뮬레이션/예측 (가상 실험)',
    emoji: '🎯',
    exampleData: '07.탄소',
    promptExample: '서울이 탄소 배출량을 20% 줄이면, 어떤 변화가 있을지 시뮬레이션해줘.',
    ideaExample: '탄소 절감 시나리오 대시보드',
    mvpDemo: '슬라이더로 "탄소 절감 %" 조절 → 차트가 변하는 인터랙티브 대시보드'
  },
  {
    id: 6,
    title: '개인 맞춤형 (사용자 중심)',
    emoji: '👤',
    exampleData: '02.기후취약인구',
    promptExample: '만약 내가 70세 고령자이고, 서울 동작구에 산다면, 기후위기 대응에서 어떤 위험이 있고 어떤 서비스를 이용하면 좋을지 제안해줘.',
    ideaExample: '개인 맞춤형 기후위험 리포트',
    mvpDemo: '사용자 입력(나이/지역) → 맞춤형 카드 출력'
  },
  {
    id: 7,
    title: '게임화 (참여와 재미)',
    emoji: '🎮',
    exampleData: '08.태양광',
    promptExample: '태양광 데이터를 바탕으로 사람들이 참여할 수 있는 재미있는 챌린지 아이디어를 제안해줘.',
    ideaExample: '내 동네 태양광 챌린지: 우리 동네 전력 생산 vs 탄소 절감 랭킹',
    mvpDemo: '간단한 리더보드 화면 (동네별 점수)'
  },
  {
    id: 8,
    title: '스토리텔링/캠페인 (사회적 메시지)',
    emoji: '📢',
    exampleData: '05.생태계서비스',
    promptExample: '생태계 서비스 데이터를 활용해서 시민들에게 기후위기의 심각성을 직관적으로 보여줄 수 있는 캠페인 아이디어를 제안해줘.',
    ideaExample: '"숲이 사라지면 연간 ○○억 원 가치가 사라진다" 시각화 캠페인',
    mvpDemo: '애니메이션 차트 or 스크롤 인터랙티브 (숲 → 돈 아이콘이 사라지는 그래픽)'
  }
];

const questionTemplates = [
  {
    category: '일상 경험 → 데이터 연결',
    emoji: '🏠',
    template: '나는 [여름 폭염 / 겨울 한파 / 미세먼지 / 홍수]가 힘든데, 우리가 가진 데이터 중 어떤 걸 활용하면 이 문제를 해결할 수 있을까?'
  },
  {
    category: '개인 관심사 → 아이디어 확장',
    emoji: '💭',
    template: '나는 [교통 / 주거 / 건강 / 식습관]에 관심이 많은데, 기후 데이터를 활용해 어떤 서비스 아이디어를 만들 수 있을까?'
  },
  {
    category: '지역 기반 문제의식',
    emoji: '🗺️',
    template: '내가 사는 [동네/도시]에서 기후위기와 관련해 어떤 문제가 심각할 수 있고, 그걸 데이터로 어떻게 보여줄 수 있을까?'
  },
  {
    category: '세대별/집단별 시선',
    emoji: '👥',
    template: '만약 [청소년 / 노인 / 농민 / 직장인]의 입장에서 기후문제를 본다면, 어떤 데이터가 유용할까?'
  },
  {
    category: '사회적 가치 연결',
    emoji: '🤝',
    template: '나는 사회적 약자(노인, 아동, 저소득층)가 기후위기에서 안전했으면 좋겠어. 어떤 데이터를 활용하면 관련 서비스를 만들 수 있을까?'
  },
  {
    category: '개인 행동과 데이터 연결',
    emoji: '🚶',
    template: '내가 평소에 [대중교통 이용 / 분리수거 / 에너지 절약]을 더 잘 실천할 수 있도록 돕는 서비스를 기후 데이터를 활용해서 만들 수 있을까?'
  },
  {
    category: '미래 시뮬레이션',
    emoji: '🔮',
    template: '만약 지금보다 기온이 3도 더 오르면, 내 일상에 어떤 영향이 있을까? 관련 데이터를 활용해 보여줄 수 있을까?'
  },
  {
    category: '뉴스/사회적 이슈 공감',
    emoji: '📺',
    template: '최근에 본 [산불 / 폭우 / 식량 가격] 기사와 내 일상 문제를 연결해서, 데이터를 활용한 새로운 아이디어를 만들 수 있을까?'
  },
  {
    category: '지역 맞춤형 서비스',
    emoji: '📍',
    template: '내 동네 사람들에게 직접 도움이 되는 기후 서비스(앱/대시보드)를 만든다면, 어떤 데이터를 쓰면 좋을까?'
  }
];

const climateData = [
  {
    category: '🌡️ 열쾌적 (Thermal Comfort)',
    description: '여름철 체감온도를 분석하여 시원한 동네 찾기, 무더위 쉼터 위치 추천, 도시 열섬현상 분석 서비스 등에 활용할 수 있습니다.',
    tables: [
      { 
        name: 'ts_thrcf_grd_livng_ppltn', 
        desc: '시군 단위 열쾌적 등급별 생활인구 분포', 
        count: '30건',
        columns: '시군코드, 등급별 생활인구수(1-10등급)'
      },
      { 
        name: 'ts_thrcf_grd_emd_livng_ppltn', 
        desc: '읍면동 단위 열쾌적 등급별 생활인구 분포', 
        count: '544건',
        columns: '읍면동코드, 등급별 생활인구수(1-10등급)'
      },
      { 
        name: 'ts_sigun_crtr_thrcf_grd_area', 
        desc: '시군별 열쾌적 등급별 면적 분포', 
        count: '544건',
        columns: '시군코드, 등급별 면적(1-10등급)'
      },
    ]
  },
  {
    category: '👥 기후취약인구 (Climate Vulnerable Population)',
    description: '폭염이나 한파에 취약한 인구(어르신, 어린이 등)를 파악해서 응급상황 대응 시스템, 취약지역 우선 지원 서비스, 맞춤형 건강관리 앱 등을 만들 수 있습니다.',
    tables: [
      { 
        name: 'tm_sigun_clim_weak_ppltn', 
        desc: '시군 단위 기후취약계층 인구 통계', 
        count: '31건',
        columns: '5세미만 인구, 노인인구, 장애인, 만성질환자, 저소득층 비율'
      },
      { 
        name: 'tm_emd_clim_weak_ppltn', 
        desc: '읍면동 단위 기후취약계층 인구 통계', 
        count: '600건',
        columns: '5세미만 인구, 노인인구, 장애인, 만성질환자, 저소득층 비율'
      },
    ]
  },
  {
    category: '🏔️ 산사태위험 (Landslide Risk)',
    description: '산사태 위험이 높은 지역을 파악해서 등산로 안전도 평가, 재해 대응 시스템, 산림 관리 도구, 안전한 주거지역 추천 등을 개발할 수 있습니다.',
    tables: [
      { 
        name: 'ts_ldsld_dngr_grd_area_stats', 
        desc: '산사태 위험등급별 면적 통계', 
        count: '632건',
        columns: '지역코드, 위험등급, 면적'
      },
    ]
  },
  {
    category: '🌊 홍수위험 (Flood Risk)',
    description: '집중호우나 태풍시 침수 위험이 높은 지역을 예측해서 실시간 침수 경보 시스템, 안전한 대피경로 안내, 홍수보험료 계산기, 부동산 위험도 평가 등을 개발할 수 있습니다.',
    tables: [
      { 
        name: 'tm_sigun_flod_dngr_evl_rnk', 
        desc: '전국 시군 홍수위험도 순위', 
        count: '248건',
        columns: '시군코드, 홍수위험지수, 위험순위'
      },
      { 
        name: 'tm_sgg_flod_dngr_evl', 
        desc: '시군구 단위 상세 홍수위험 평가', 
        count: '248건',
        columns: '강우량지수, 인구밀도지수, 취약건물지수, 농경지지수'
      },
      { 
        name: 'tm_stdg_flod_dngr_idx', 
        desc: '법정동 단위 홍수위험 지수', 
        count: '5,222건',
        columns: '법정동코드, 홍수위험지수'
      },
    ]
  },
  {
    category: '🌳 생태계서비스 (Ecosystem Services)',
    description: '자연이 제공하는 혜택(공기정화, 탄소흡수 등)을 금액으로 환산한 데이터로, 환경친화적 부동산 검색, 생태관광 추천, 자연자산 투자 플랫폼, 탄소크레딧 거래소 등을 만들 수 있습니다.',
    tables: [
      { 
        name: 'tm_sigun_ecosys_srvc', 
        desc: '시군 단위 생태계서비스 평가', 
        count: '31건',
        columns: '물공급, 수질정화, 탄소저장, 대기정화, 토양침식조절 가치'
      },
      { 
        name: 'tm_emd_ecosys_srvc', 
        desc: '읍면동 단위 생태계서비스 평가', 
        count: '600건',
        columns: '물공급, 수질정화, 탄소저장, 대기정화, 토양침식조절 가치'
      },
    ]
  },
  {
    category: '🏞️ 공원점수 (Park Score)',
    description: '동네별 공원 접근성과 질을 평가한 데이터로, 녹색공간 기반 부동산 추천, 산책로 추천 앱, 아이들 놀이터 찾기, 반려동물 산책코스 등을 개발할 때 유용합니다.',
    tables: [
      { 
        name: 'tm_sigun_park_scr', 
        desc: '시군 단위 공원서비스 평가', 
        count: '32건',
        columns: '1인당 공원면적, 공원관리예산, 연간 방문객수'
      },
      { 
        name: 'tm_emd_park_scr', 
        desc: '읍면동 단위 공원서비스 평가', 
        count: '600건',
        columns: '1인당 공원면적, 공원관리예산, 연간 방문객수, 공원서비스 수혜인구'
      },
    ]
  },
  {
    category: '☀️ 태양광 (Solar Energy)',
    description: '지역별 태양광 발전 가능량과 기존 시설 정보로, 개인 맞춤 태양광 설치 시뮬레이터, 에너지 자립마을 계획, 태양광 투자 수익률 계산기, 친환경 에너지 지도 등을 만들 수 있습니다.',
    tables: [
      { 
        name: 'tm_stdg_thry_sunl_genqy_kier', 
        desc: '법정동별 이론적 최대 태양광 발전량', 
        count: '2,238건',
        columns: '법정동코드, 발전량합계, 면적합계'
      },
      { 
        name: 'tm_stdg_tech_sunl_genqy_kier', 
        desc: '법정동별 기술적 제약 고려 발전량', 
        count: '2,238건',
        columns: '법정동코드, 발전량합계, 면적합계'
      },
      { 
        name: 'tm_stdg_mrkt_sunl_genqy_kier', 
        desc: '법정동별 시장성 고려 발전량', 
        count: '2,238건',
        columns: '법정동코드, 발전량합계, 면적합계'
      },
      { 
        name: 'tm_zone_thry_sunl_genqy_kier', 
        desc: '구역별 이론적 발전량', 
        count: '228건',
        columns: '구역코드, 발전량합계, 면적합계'
      },
      { 
        name: 'tm_zone_tech_sunl_genqy_kier', 
        desc: '구역별 기술적 발전량', 
        count: '228건',
        columns: '구역코드, 발전량합계, 면적합계'
      },
      { 
        name: 'tm_zone_mrkt_sunl_genqy_kier', 
        desc: '구역별 시장성 발전량', 
        count: '228건',
        columns: '구역코드, 발전량합계, 면적합계'
      },
      { 
        name: 'tm_sunl_fclt_pstn', 
        desc: '태양광 시설 설치 위치 정보', 
        count: '123,617건',
        columns: '위경도, 설치유형, 월별 발전량, 연간 발전량'
      },
      { 
        name: 'tm_sunl_fclt_lcpmt', 
        desc: '태양광 시설 인허가 정보', 
        count: '33,111건',
        columns: '시설주소, 용량, 인허가일자, 사업개시일'
      },
    ]
  },
  {
    category: '🌿 비오톱 (Biotope)',
    description: '도시의 생태환경과 토지이용 현황 데이터로, 도시농업 최적지 추천, 생물다양성 보전 게임, 친환경 개발지역 선정, 도시계획 시뮬레이션 등에 활용 가능합니다.',
    tables: [
      { 
        name: 'ts_stdg_lndcvg_stats', 
        desc: '법정동 단위 토지피복 분류', 
        count: '18,719건',
        columns: '토지피복 대/중/소분류, 면적'
      },
      { 
        name: 'ts_zone_lndcvg_stats', 
        desc: '구역 단위 토지피복 분류', 
        count: '1,727건',
        columns: '토지피복 대/중/소분류, 면적'
      },
      { 
        name: 'ts_stdg_impvs_stats', 
        desc: '법정동 단위 불투수면 현황', 
        count: '4,346건',
        columns: '불투수성코드, 비오톱면적'
      },
      { 
        name: 'ts_zone_impvs_stats', 
        desc: '구역 단위 불투수면 현황', 
        count: '312건',
        columns: '불투수성코드, 비오톱면적'
      },
      { 
        name: 'ts_stdg_biotop_type_evl_grd5_stats', 
        desc: '법정동별 비오톱 유형별 5등급 평가', 
        count: '3,673건',
        columns: '평가등급(1-5), 등급별면적'
      },
      { 
        name: 'ts_stdg_biotop_type_evl_grd7_stats', 
        desc: '법정동별 비오톱 유형별 7등급 평가', 
        count: '5,136건',
        columns: '평가등급(1-7), 등급별면적'
      },
      { 
        name: 'ts_zone_biotop_type_evl_grd5_stats', 
        desc: '구역별 비오톱 5등급 평가', 
        count: '380건',
        columns: '평가등급(1-5), 등급별면적'
      },
      { 
        name: 'ts_zone_biotop_type_evl_grd7_stats', 
        desc: '구역별 비오톱 7등급 평가', 
        count: '532건',
        columns: '평가등급(1-7), 등급별면적'
      },
      { 
        name: 'ts_stdg_biotop_type_stats', 
        desc: '법정동 단위 비오톱 유형 통계', 
        count: '55,751건',
        columns: '비오톱유형, 면적'
      },
      { 
        name: 'ts_zone_biotop_type_stats', 
        desc: '구역 단위 비오톱 유형 통계', 
        count: '7,122건',
        columns: '비오톱유형, 면적'
      },
    ]
  },
  {
    category: '💨 온실가스 (Greenhouse Gas)',
    description: '지역별 온실가스 감축 목표와 현황 데이터로, 개인 탄소발자국 계산기, 기업 ESG 평가 도구, 탄소중립 도시 랭킹, 친환경 생활 실천 앱 등을 개발할 수 있습니다.',
    tables: [
      { 
        name: 'tm_grgs_biz_goal_rdcqty', 
        desc: '사업 분야별 온실가스 감축 목표', 
        count: '14,315건',
        columns: '사업대/중/소분류, 감축량, 시군명'
      },
    ]
  },
  {
    category: '🏭 탄소 (Carbon)',
    description: '건물과 자연환경의 탄소 배출·흡수 데이터로, 건물 에너지효율 등급 서비스, 탄소상쇄 숲 조성 게임, 친환경 건축 컨설팅, 개인/기업 탄소중립 달성 도구 등을 개발할 수 있습니다.',
    tables: [
      { 
        name: 'tm_bldg_elpwr_cbn_ehqty', 
        desc: '건물 전기 사용에 따른 탄소 배출', 
        count: '대용량',
        columns: '그리드ID, 월별 배출량'
      },
      { 
        name: 'tm_bldg_hetng_cbn_ehqty', 
        desc: '건물 난방에 따른 탄소 배출', 
        count: '41,001건',
        columns: '그리드ID, 월별 배출량'
      },
      { 
        name: 'tm_stdg_biotop_cbn_abpvl', 
        desc: '법정동별 비오톱의 탄소 흡수 능력', 
        count: '5,371건',
        columns: '법정동코드, 흡수량'
      },
      { 
        name: 'tm_stdg_plnt_cbn_strgat_biotop', 
        desc: '법정동별 식물의 탄소 저장량', 
        count: '5,375건',
        columns: '법정동코드, 저장량'
      },
      { 
        name: 'tm_stdg_soil_cbn_strgat', 
        desc: '법정동별 토양의 탄소 저장량', 
        count: '5,371건',
        columns: '법정동코드, 저장량'
      },
      { 
        name: 'tm_zone_biotop_cbn_abpvl', 
        desc: '구역별 탄소 흡수량', 
        count: '463건',
        columns: '구역코드, 흡수량'
      },
      { 
        name: 'tm_zone_plnt_cbn_strgat_biotop', 
        desc: '구역별 식물 탄소 저장량', 
        count: '464건',
        columns: '구역코드, 저장량'
      },
      { 
        name: 'tm_zone_soil_cbn_strgat', 
        desc: '구역별 토양 탄소 저장량', 
        count: '463건',
        columns: '구역코드, 저장량'
      },
      { 
        name: 'ts_stdg_cbn_ehqty_stats', 
        desc: '법정동 단위 탄소 배출 통계', 
        count: '8,172건',
        columns: '법정동코드, 배출량'
      },
      { 
        name: 'ts_zone_cbn_ehqty_stats', 
        desc: '구역 단위 탄소 배출 통계', 
        count: '836건',
        columns: '구역코드, 배출량'
      },
    ]
  }
];

function PersonalPCDownloadSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Button 
          onClick={() => setIsExpanded(!isExpanded)}
          variant="outline"
          className="mb-4"
        >
          💻 개인 PC에서 작업하기 {isExpanded ? '↑' : '↓'}
        </Button>
      </motion.div>

      {isExpanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          {/* 중요 안내사항 */}
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6"
          >
            <div className="text-center">
              <div className="text-orange-500 text-2xl mb-3">⚠️</div>
              <h4 className="font-semibold text-orange-800 mb-4">개인 PC 작업시 필수 확인사항</h4>
              <div className="text-sm text-orange-700 space-y-2 mb-4">
                <p>• <strong>Claude Code 유료계정</strong>이 없으시면 워크샵에서 제공하는 계정으로 로그인하세요</p>
                <p>• 개발 환경 설정에 시간이 소요될 수 있습니다</p>
                <p>• 네트워크 환경에 따라 다운로드가 제한될 수 있습니다</p>
              </div>
              <p className="text-sm text-orange-600 font-medium">
                💡 시간 절약을 위해 세팅된 PC 사용을 강력히 권장합니다!
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-lg p-4 border border-blue-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="text-2xl">📊</div>
                <h3 className="font-semibold text-gray-900">데이터 다운로드</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                해커톤에서 사용할 기후 데이터셋을 다운로드하세요. 열쾌적, 홍수위험, 생태계서비스, 태양광 등 풍부한 실제 데이터가 포함되어 있습니다.
              </p>
              <a 
                href="https://sendanywhe.re/R0H5YDCX" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block w-full"
              >
                <Button variant="outline" className="w-full">
                  데이터 다운로드 →
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-lg p-4 border border-blue-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="text-2xl">⚙️</div>
                <h3 className="font-semibold text-gray-900">프로젝트 환경 다운받기</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                바로 시작할 수 있는 프로젝트 템플릿을 받으세요. 개발 환경 설정이 완료된 상태로 제공됩니다.
              </p>
              <a 
                href="https://sendanywhe.re/X1T5I5X7" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block w-full"
              >
                <Button variant="default" className="w-full">
                  프로젝트 다운로드 →
                </Button>
              </a>
            </motion.div>
          </div>

        </motion.div>
      )}
    </div>
  );
}

export default function GuidePage() {
  return (
    <Layout>
      <div className="space-y-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-center mb-2">🌍 기후데이터 활용 가이드</h1>
          <p className="text-center text-gray-700 mb-8">
            여러분의 혁신적인 아이디어가 기후 문제 해결에 기여하는 <strong>Climate Tech 솔루션</strong>으로 발전하기를 기대합니다! 🌱
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-blue-50 p-6 rounded-lg"
        >
          <div className="mb-6">
            <p className="text-gray-600 text-sm text-center">
              개인 PC에서 작업하고 싶으시다면 아래 버튼을 클릭하여 <strong>꼭 확인하세요!</strong>
            </p>
          </div>

          <PersonalPCDownloadSection />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Tabs defaultValue="data-categories" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-4xl grid-cols-3 bg-slate-100 p-1 h-12">
                <TabsTrigger value="data-categories" className="flex items-center gap-2 text-sm font-medium">
                  📋 데이터 카테고리
                </TabsTrigger>
                <TabsTrigger value="idea-guide" className="flex items-center gap-2 text-sm font-medium">
                  💡 아이디어 가이드
                </TabsTrigger>
                <TabsTrigger value="question-templates" className="flex items-center gap-2 text-sm font-medium">
                  🎯 질문 템플릿
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="data-categories" className="mt-6">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-semibold mb-2">📋 데이터 카테고리</h2>
                  <p className="text-gray-600">
                    해커톤에서 활용할 수 있는 11가지 기후 관련 데이터베이스를 확인해보세요.
                  </p>
                </div>
                <Accordion type="multiple" className="w-full space-y-4">
                  {climateData.map((category, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                    >
                      <AccordionItem value={`item-${index}`} className="border rounded-lg bg-white shadow-sm">
                        <AccordionTrigger className="px-6 py-4 hover:no-underline">
                          <div className="flex flex-col items-start w-full">
                            <h3 className="text-lg font-semibold text-left">{category.category}</h3>
                            <p className="text-sm text-muted-foreground text-left mt-1">{category.description}</p>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                          <div className="space-y-3">
                            {category.tables.map((table, tableIndex) => (
                              <div key={tableIndex} className="p-3 bg-gray-50 rounded-lg">
                                <div className="flex justify-between items-start mb-2">
                                  <div>
                                    <code className="text-xs bg-gray-200 px-2 py-1 rounded font-mono">
                                      {table.name}
                                    </code>
                                    <p className="text-sm mt-1 font-medium">{table.desc}</p>
                                  </div>
                                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded ml-2 shrink-0">
                                    {table.count}
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600 mt-2">
                                  <strong>주요 컬럼:</strong> {table.columns}
                                </p>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </motion.div>
                  ))}
                </Accordion>
              </motion.div>
            </TabsContent>

            <TabsContent value="idea-guide" className="mt-6">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-semibold mb-2">💡 데이터 활용 아이디어 가이드</h2>
                  <p className="text-gray-600">
                    제공된 기후 데이터를 활용하여 창의적인 아이디어를 발굴하는 8가지 방법을 소개합니다.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {useCases.map((useCase, index) => (
                    <motion.div
                      key={useCase.id}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-3 mb-4">
                        <div className="text-2xl">{useCase.emoji}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-gray-900 mb-1">{useCase.title}</h3>
                          <div className="text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded inline-block">
                            {useCase.exampleData || useCase.exampleNews}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-sm text-gray-700 mb-2">🤖 AI 프롬프트 예시:</h4>
                          <div className="bg-gray-50 p-3 rounded text-sm border-l-4 border-blue-400">
                            &quot;{useCase.aiPrompt || useCase.promptExample}&quot;
                          </div>
                        </div>

                        {useCase.externalAPI && (
                          <div>
                            <h4 className="font-medium text-sm text-gray-700 mb-2">🔗 외부 API:</h4>
                            <span className="text-sm bg-green-50 text-green-700 px-2 py-1 rounded">
                              {useCase.externalAPI}
                            </span>
                          </div>
                        )}

                        {useCase.aiResponse && (
                          <div>
                            <h4 className="font-medium text-sm text-gray-700 mb-2">💬 AI 응답 예시:</h4>
                            <div className="bg-green-50 p-3 rounded text-sm border-l-4 border-green-400">
                              {useCase.aiResponse}
                            </div>
                          </div>
                        )}

                        <div>
                          <h4 className="font-medium text-sm text-gray-700 mb-2">💡 아이디어 예시:</h4>
                          <p className="text-sm bg-yellow-50 p-3 rounded border-l-4 border-yellow-400 text-center">
                            <strong>{useCase.ideaExample}</strong>
                          </p>
                        </div>

                        <div>
                          <h4 className="font-medium text-sm text-gray-700 mb-2">🎯 MVP 시연:</h4>
                          <p className="text-sm text-gray-600">
                            👉 {useCase.mvpDemo}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="text-center mt-8 pt-6 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-700 mb-4">
                    아이디어를 직접 논의하고 싶으신 분들이라면
                  </p>
                  <div className="space-y-2 text-sm text-gray-600 max-w-2xl mx-auto">
                    <p>1. <strong>GPT나 사용하시는 AI와 대화하기</strong>, 데이터 컨텍스트 전달하기</p>
                    <p>2. 데이터 컨텍스트를 녹인 <strong>에이전트와 대화해서 만들어보기</strong> (https://ctss.second-team.com/)</p>
                    <p>3. 클로드코드에서 <strong>plan-mode (shift+TAB) 활용</strong>해서 이야기하기</p>
                  </div>
                  <div className="mt-4">
                    <a 
                      href="https://ctss.second-team.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 text-sm underline"
                    >
                      https://ctss.second-team.com/
                    </a>
                  </div>
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="question-templates" className="mt-6">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-semibold mb-2">🎯 아이디어 발굴 질문 템플릿</h2>
                  <p className="text-gray-600">
                    자신의 경험과 관심사를 바탕으로 Claude Code와 대화하며 아이디어를 찾는 질문 템플릿입니다.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {questionTemplates.map((template, index) => (
                    <motion.div
                      key={index}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.05 * index }}
                      className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-5 hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className="text-xl">{template.emoji}</div>
                        <h3 className="font-semibold text-gray-900 text-sm">{template.category}</h3>
                      </div>
                      <div className="bg-white/70 p-3 rounded border-l-4 border-indigo-300">
                        <p className="text-sm text-gray-700 leading-relaxed">
                          &quot;{template.template}&quot;
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>

      </div>
    </Layout>
  );
}