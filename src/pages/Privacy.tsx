import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, AlertTriangle, Mail } from 'lucide-react';

const Privacy = () => {
  const lastUpdated = '2025년 1월 15일';

  const sections = [
    {
      title: '1. 개인정보의 수집 및 이용 목적',
      content: `AIHub(이하 "회사")는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 별도의 동의를 받는 등 필요한 조치를 이행합니다.

가. 회원 가입 및 관리
- 회원 가입의사 확인, 회원제 서비스 제공에 따른 본인 식별·인증, 회원자격 유지·관리, 서비스 부정이용 방지, 각종 고지·통지 등

나. 서비스 제공
- 콘텐츠 제공, 맞춤 서비스 제공, 본인인증, 프리셋 구매 및 결제 처리 등

다. 고충처리
- 민원인의 신원 확인, 민원사항 확인, 사실조사를 위한 연락·통지, 처리결과 통보 등`,
    },
    {
      title: '2. 수집하는 개인정보 항목',
      content: `회사는 서비스 제공을 위해 다음과 같은 개인정보를 수집합니다.

가. 필수 수집 항목
- 회원가입: 이메일 주소, 비밀번호, 닉네임
- 소셜 로그인: 이름, 이메일 주소, 프로필 이미지
- 결제: 결제 정보, 결제 이력

나. 선택 수집 항목
- 프로필 정보: 프로필 사진, 자기소개, 관심 분야

다. 자동 수집 항목
- 서비스 이용 기록, 접속 로그, 쿠키, 접속 IP 정보, 기기 정보`,
    },
    {
      title: '3. 개인정보의 보유 및 이용 기간',
      content: `가. 회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.

나. 각각의 개인정보 처리 및 보유 기간은 다음과 같습니다.
- 회원 정보: 회원 탈퇴 시까지 (단, 관련 법령에 따른 보존이 필요한 경우 해당 기간 동안 보관)
- 서비스 이용 기록: 3년
- 결제 및 환불 기록: 5년 (전자상거래 등에서의 소비자보호에 관한 법률)

다. 관계 법령에 따른 보유 기간
- 계약 또는 청약철회 등에 관한 기록: 5년
- 대금결제 및 재화 등의 공급에 관한 기록: 5년
- 소비자의 불만 또는 분쟁처리에 관한 기록: 3년
- 표시·광고에 관한 기록: 6개월
- 웹사이트 방문 기록: 3개월`,
    },
    {
      title: '4. 개인정보의 제3자 제공',
      content: `회사는 정보주체의 개인정보를 제1조에서 명시한 범위 내에서만 처리하며, 정보주체의 동의, 법률의 특별한 규정 등 개인정보 보호법 제17조에 해당하는 경우에만 개인정보를 제3자에게 제공합니다.

현재 회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 향후 제3자 제공이 필요한 경우, 사전에 이용자의 동의를 받겠습니다.`,
    },
    {
      title: '5. 개인정보의 처리 위탁',
      content: `회사는 원활한 개인정보 업무처리를 위하여 다음과 같이 개인정보 처리업무를 위탁하고 있습니다.

가. 결제 처리
- 수탁업체: (결제 서비스 제공업체)
- 위탁업무: 결제 처리 및 정산

나. 클라우드 서비스
- 수탁업체: Amazon Web Services, Supabase
- 위탁업무: 데이터 저장 및 서버 운영

회사는 위탁계약 체결 시 관련 법령에 따라 위탁업무 수행목적 외 개인정보 처리금지, 기술적·관리적 보호조치, 재위탁 제한, 수탁자에 대한 관리·감독, 손해배상 등 책임에 관한 사항을 계약서 등 문서에 명시하고, 수탁자가 개인정보를 안전하게 처리하는지를 감독하고 있습니다.`,
    },
    {
      title: '6. 정보주체의 권리·의무 및 행사 방법',
      content: `정보주체는 회사에 대해 언제든지 다음의 개인정보 보호 관련 권리를 행사할 수 있습니다.

가. 개인정보 열람 요구
나. 오류 등이 있을 경우 정정 요구
다. 삭제 요구
라. 처리정지 요구

위 권리 행사는 회사에 대해 서면, 전자우편 등을 통하여 하실 수 있으며, 회사는 이에 대해 지체없이 조치하겠습니다.

정보주체가 개인정보의 오류 등에 대한 정정 또는 삭제를 요구한 경우에는 회사는 정정 또는 삭제를 완료할 때까지 당해 개인정보를 이용하거나 제공하지 않습니다.`,
    },
    {
      title: '7. 개인정보의 파기',
      content: `가. 회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체없이 해당 개인정보를 파기합니다.

나. 정보주체로부터 동의받은 개인정보 보유기간이 경과하거나 처리목적이 달성되었음에도 불구하고 다른 법령에 따라 개인정보를 계속 보존하여야 하는 경우에는, 해당 개인정보를 별도의 데이터베이스(DB)로 옮기거나 보관장소를 달리하여 보존합니다.

다. 개인정보 파기 절차 및 방법
- 파기 절차: 회사는 파기 사유가 발생한 개인정보를 선정하고, 회사의 개인정보 보호책임자의 승인을 받아 개인정보를 파기합니다.
- 파기 방법: 전자적 파일 형태의 정보는 복구가 불가능한 방법으로 영구 삭제하고, 종이에 출력된 개인정보는 분쇄기로 분쇄하거나 소각합니다.`,
    },
    {
      title: '8. 개인정보의 안전성 확보 조치',
      content: `회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고 있습니다.

가. 관리적 조치
- 내부관리계획 수립·시행, 정기적 직원 교육 등

나. 기술적 조치
- 개인정보처리시스템 등의 접근권한 관리
- 접근통제시스템 설치
- 고유식별정보 등의 암호화
- 보안프로그램 설치
- SSL/TLS 암호화 통신

다. 물리적 조치
- 전산실, 자료보관실 등의 접근통제`,
    },
    {
      title: '9. 쿠키의 사용',
      content: `회사는 이용자에게 개별적인 맞춤서비스를 제공하기 위해 쿠키(cookie)를 사용합니다.

가. 쿠키란 웹사이트를 운영하는데 이용되는 서버가 이용자의 브라우저에 보내는 소량의 정보로 이용자의 PC 컴퓨터 내의 하드디스크에 저장됩니다.

나. 쿠키 사용 목적: 이용자의 방문 및 이용 패턴 파악, 맞춤형 서비스 제공 등

다. 쿠키의 설치·운영 및 거부: 웹브라우저 상단의 도구 > 인터넷 옵션 > 개인정보 메뉴에서 쿠키 허용 여부를 설정할 수 있습니다. 쿠키 저장을 거부할 경우 맞춤형 서비스 이용에 어려움이 발생할 수 있습니다.

자세한 내용은 쿠키 정책을 참고해 주세요.`,
    },
    {
      title: '10. 개인정보 보호책임자',
      content: `가. 회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.

▶ 개인정보 보호책임자
- 담당: AIHub 개인정보보호팀
- 연락처: privacy@aihub.kr

나. 정보주체는 회사의 서비스를 이용하면서 발생한 모든 개인정보 보호 관련 문의, 불만처리, 피해구제 등에 관한 사항을 개인정보 보호책임자에게 문의하실 수 있습니다. 회사는 정보주체의 문의에 대해 지체없이 답변 및 처리해드릴 것입니다.`,
    },
    {
      title: '11. 권익침해 구제방법',
      content: `정보주체는 개인정보침해로 인한 구제를 받기 위하여 개인정보분쟁조정위원회, 한국인터넷진흥원 개인정보침해신고센터 등에 분쟁해결이나 상담 등을 신청할 수 있습니다.

▶ 개인정보분쟁조정위원회: (국번없이) 1833-6972 (www.kopico.go.kr)
▶ 개인정보침해신고센터: (국번없이) 118 (privacy.kisa.or.kr)
▶ 대검찰청: (국번없이) 1301 (www.spo.go.kr)
▶ 경찰청: (국번없이) 182 (ecrm.cyber.go.kr)`,
    },
    {
      title: '12. 개인정보 처리방침 변경',
      content: `본 개인정보 처리방침은 ${lastUpdated}부터 적용됩니다.
이전의 개인정보 처리방침은 본 페이지에서 확인하실 수 있습니다.`,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center py-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              개인정보처리방침
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                개인정보처리방침
              </span>
            </h1>
            <p className="text-muted-foreground">최종 업데이트: {lastUpdated}</p>
          </div>

          {/* Notice */}
          <Card className="max-w-4xl mx-auto mb-8 border-blue-500/50 bg-blue-50 dark:bg-blue-900/10">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Shield className="w-6 h-6 text-blue-600 dark:text-blue-500 flex-shrink-0" />
                <div>
                  <p className="font-medium text-blue-800 dark:text-blue-200">
                    AIHub는 이용자의 개인정보를 소중히 보호합니다.
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    본 개인정보처리방침은 개인정보 보호법 제30조에 따라 수립·공개합니다.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Content */}
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
                  <Shield className="w-8 h-8 text-primary" />
                  <div>
                    <h2 className="text-xl font-bold">AIHub 개인정보처리방침</h2>
                    <p className="text-sm text-muted-foreground">Privacy Policy</p>
                  </div>
                </div>

                <div className="space-y-8">
                  {sections.map((section, index) => (
                    <div key={index}>
                      <h3 className="text-lg font-semibold mb-3">{section.title}</h3>
                      <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="mt-8 p-6 bg-muted/50 rounded-lg text-center">
              <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold mb-2">개인정보 관련 문의</h3>
              <p className="text-sm text-muted-foreground mb-2">
                개인정보 처리에 관한 문의사항이 있으시면 아래로 연락해 주세요.
              </p>
              <p className="text-primary font-medium">privacy@aihub.kr</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
