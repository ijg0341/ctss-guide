'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Layout } from '@/components/layout';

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

const apiEndpoints = [
  '/api/climate/thermal-comfort/{region_code}',
  '/api/climate/vulnerable-population/{region_code}',
  '/api/climate/flood-risk/{region_code}',
  '/api/climate/ecosystem-services/{region_code}',
  '/api/climate/solar-energy/{region_code}',
  '/api/climate/biotope/{region_code}',
  '/api/climate/greenhouse-gas/{region_code}',
];

export default function GuidePage() {
  return (
    <Layout>
      <div className="space-y-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-center mb-2">🌍 기후데이터 가이드</h1>
          <p className="text-center text-muted-foreground mb-8">
            해커톤에서 활용할 수 있는 기후 관련 데이터베이스 정보
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-blue-50 p-6 rounded-lg"
        >
          <div className="space-y-3 text-gray-700">
            <p>안녕하세요! <strong>2025 CLIMATE TECH STARTUP SUMMIT</strong>의 <strong>Hands-on Workshop</strong>에 참가해주셔서 감사합니다.</p>
            
            <p>바이브 코딩으로 실습을 시작하시기 위해 아래의 다양한 기후 데이터를 활용하실 수 있습니다. 열쾌적, 홍수위험, 생태계서비스, 태양광 등 풍부한 실제 데이터를 바탕으로 기후 기술 스타트업 아이디어를 구현해보시면 좋을 것 같습니다.</p>
            
            <p>여러분의 혁신적인 아이디어가 기후 문제 해결에 기여하는 Climate Tech 솔루션으로 발전하기를 기대합니다!</p>
          </div>
          
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex justify-center gap-4 mt-6"
          >
            <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer">
              <Button variant="outline">
                시작하기
              </Button>
            </a>
            <Button variant="default">
              데이터 가이드 (현재 페이지)
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-semibold mb-6">📋 데이터 카테고리</h2>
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

      </div>
    </Layout>
  );
}