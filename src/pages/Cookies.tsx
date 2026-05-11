import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Cookie, Info, Settings, Shield, BarChart3 } from 'lucide-react';

const Cookies = () => {
  const lastUpdated = '2025년 1월 15일';

  const cookieTypes = [
    {
      icon: Shield,
      title: '필수 쿠키',
      description: '서비스의 기본적인 기능을 제공하기 위해 반드시 필요한 쿠키입니다.',
      examples: ['로그인 상태 유지', '보안 토큰 저장', '세션 관리'],
      canDisable: false,
    },
    {
      icon: Settings,
      title: '기능 쿠키',
      description: '사용자의 선호도와 설정을 기억하여 개인화된 경험을 제공합니다.',
      examples: ['언어 설정', '다크모드 설정', '마지막 검색 기록'],
      canDisable: true,
    },
    {
      icon: BarChart3,
      title: '분석 쿠키',
      description: '서비스 이용 통계를 수집하여 서비스 개선에 활용합니다.',
      examples: ['페이지 방문 통계', '사용자 행동 분석', '오류 모니터링'],
      canDisable: true,
    },
  ];

  const sections = [
    {
      title: '1. 쿠키란 무엇인가요?',
      content: `쿠키(Cookie)는 웹사이트를 방문할 때 브라우저에 저장되는 작은 텍스트 파일입니다. 쿠키를 통해 웹사이트는 사용자의 기기를 인식하고, 사용자의 설정과 과거 방문 정보를 기억할 수 있습니다.

쿠키는 세션 쿠키(브라우저 종료 시 삭제)와 영구 쿠키(설정된 기간 동안 유지)로 구분됩니다.`,
    },
    {
      title: '2. AIHub가 쿠키를 사용하는 이유',
      content: `AIHub는 다음과 같은 목적으로 쿠키를 사용합니다:

• 서비스 제공: 로그인 상태 유지, 보안 강화 등 서비스의 기본적인 기능 제공
• 사용자 경험 개선: 사용자의 선호도와 설정을 기억하여 맞춤형 서비스 제공
• 서비스 분석: 서비스 이용 현황을 파악하여 서비스 품질 개선
• 문제 해결: 서비스 오류를 발견하고 수정하기 위한 정보 수집`,
    },
    {
      title: '3. 제3자 쿠키',
      content: `AIHub는 서비스 분석 및 개선을 위해 일부 제3자 서비스를 이용합니다. 이러한 서비스 제공자들은 자체 쿠키를 설정할 수 있습니다.

현재 사용 중인 제3자 서비스:
• Google Analytics: 웹사이트 분석
• Supabase: 인증 및 데이터베이스 서비스

각 제3자 서비스의 쿠키 정책에 대한 자세한 내용은 해당 서비스의 개인정보처리방침을 참고해 주세요.`,
    },
    {
      title: '4. 쿠키 설정 관리 방법',
      content: `대부분의 웹 브라우저는 쿠키를 자동으로 허용하지만, 브라우저 설정을 통해 쿠키를 관리할 수 있습니다.

• Chrome: 설정 > 개인정보 및 보안 > 쿠키 및 기타 사이트 데이터
• Firefox: 설정 > 개인 정보 및 보안 > 쿠키와 사이트 데이터
• Safari: 환경설정 > 개인 정보 보호 > 쿠키 및 웹사이트 데이터
• Edge: 설정 > 쿠키 및 사이트 권한 > 쿠키 및 사이트 데이터 관리 및 삭제

주의: 쿠키를 비활성화하면 AIHub의 일부 기능이 정상적으로 작동하지 않을 수 있습니다.`,
    },
    {
      title: '5. 쿠키 목록',
      content: `AIHub에서 사용하는 주요 쿠키:

| 쿠키 이름 | 목적 | 유효 기간 |
|-----------|------|-----------|
| sb-access-token | 로그인 인증 | 세션 |
| sb-refresh-token | 로그인 갱신 | 7일 |
| theme | 다크모드 설정 | 1년 |
| locale | 언어 설정 | 1년 |
| cookie-consent | 쿠키 동의 기록 | 1년 |`,
    },
    {
      title: '6. 정책 변경',
      content: `본 쿠키 정책은 법률, 규제 변경 또는 서비스 변경에 따라 수정될 수 있습니다. 중요한 변경 사항이 있을 경우 서비스 내 공지를 통해 안내해 드립니다.

최종 업데이트: ${lastUpdated}`,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center py-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">쿠키 정책</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-primary bg-clip-text text-transparent">쿠키 정책</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              AIHub가 쿠키를 어떻게 사용하는지 알아보세요.
            </p>
            <p className="text-muted-foreground mt-2">최종 업데이트: {lastUpdated}</p>
          </div>

          {/* Cookie Types */}
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-center mb-8">사용하는 쿠키 유형</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {cookieTypes.map((type, index) => {
                const Icon = type.icon;
                return (
                  <Card key={index} className="relative">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-semibold">{type.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{type.description}</p>
                      <ul className="space-y-1">
                        {type.examples.map((example, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-muted-foreground flex items-center gap-2"
                          >
                            <span className="w-1 h-1 bg-primary rounded-full" />
                            {example}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 pt-4 border-t border-border">
                        <span
                          className={`text-xs font-medium ${type.canDisable ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}
                        >
                          {type.canDisable ? '비활성화 가능' : '필수 (비활성화 불가)'}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Info Notice */}
          <Card className="max-w-4xl mx-auto mb-8 border-blue-500/50 bg-blue-50 dark:bg-blue-900/10">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Info className="w-6 h-6 text-blue-600 dark:text-blue-500 flex-shrink-0" />
                <div>
                  <p className="font-medium text-blue-800 dark:text-blue-200">
                    쿠키 사용에 대해 알려드립니다.
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    AIHub를 이용하시면 본 쿠키 정책에 따른 쿠키 사용에 동의하는 것으로 간주됩니다.
                    쿠키 설정은 브라우저에서 변경할 수 있습니다.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Policy Content */}
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
                  <Cookie className="w-8 h-8 text-primary" />
                  <div>
                    <h2 className="text-xl font-bold">AIHub 쿠키 정책</h2>
                    <p className="text-sm text-muted-foreground">Cookie Policy</p>
                  </div>
                </div>

                <div className="space-y-8">
                  {sections.map((section, index) => (
                    <div key={index}>
                      <h3 className="text-lg font-semibold mb-3">{section.title}</h3>
                      <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                        {section.content}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="text-center mt-8 text-sm text-muted-foreground">
              <p>
                쿠키 정책에 대한 문의사항이 있으시면{' '}
                <a href="/contact" className="text-primary hover:underline">
                  문의하기
                </a>
                를 통해 연락해 주세요.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cookies;
