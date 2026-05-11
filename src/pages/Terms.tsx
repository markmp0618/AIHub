import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, AlertTriangle } from 'lucide-react';

const Terms = () => {
  const lastUpdated = '2025년 1월 15일';

  const sections = [
    {
      title: '제1조 (목적)',
      content: `본 이용약관(이하 "약관")은 AIHub(이하 "회사")가 제공하는 AI 도구 추천 및 커뮤니티 서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.`,
    },
    {
      title: '제2조 (용어의 정의)',
      content: `1. "서비스"란 회사가 제공하는 AI 도구 추천, 가이드, 커뮤니티, 프리셋 마켓플레이스 등 관련 제반 서비스를 의미합니다.
2. "이용자"란 본 약관에 따라 회사가 제공하는 서비스를 이용하는 회원 및 비회원을 말합니다.
3. "회원"이란 회사에 개인정보를 제공하여 회원등록을 한 자로서, 서비스를 계속적으로 이용할 수 있는 자를 말합니다.
4. "비회원"이란 회원에 가입하지 않고 회사가 제공하는 서비스를 이용하는 자를 말합니다.
5. "프리셋"이란 이용자가 제작하여 판매하거나 구매하는 AI 프롬프트, 설정값, 워크플로우 등을 의미합니다.`,
    },
    {
      title: '제3조 (약관의 효력 및 변경)',
      content: `1. 본 약관은 서비스 화면에 게시하거나 기타의 방법으로 이용자에게 공지함으로써 효력이 발생합니다.
2. 회사는 관련 법령을 위배하지 않는 범위에서 본 약관을 변경할 수 있습니다.
3. 약관이 변경되는 경우 회사는 변경 내용과 적용일자를 명시하여 서비스 내 공지사항에 적용일 7일 전부터 공지합니다.
4. 이용자가 변경된 약관에 동의하지 않는 경우, 서비스 이용을 중단하고 회원 탈퇴를 요청할 수 있습니다.`,
    },
    {
      title: '제4조 (회원가입)',
      content: `1. 이용자는 회사가 정한 가입 양식에 따라 회원정보를 기입한 후 본 약관에 동의한다는 의사표시를 함으로써 회원가입을 신청합니다.
2. 회사는 다음 각 호에 해당하는 신청에 대하여 승낙을 하지 않거나, 사후에 이용계약을 해지할 수 있습니다.
   - 가입신청자가 본 약관에 의하여 이전에 회원자격을 상실한 적이 있는 경우
   - 실명이 아니거나 타인의 명의를 이용한 경우
   - 허위의 정보를 기재하거나 회사가 요구하는 내용을 기재하지 않은 경우
   - 기타 회원으로 등록하는 것이 부적절하다고 판단되는 경우`,
    },
    {
      title: '제5조 (서비스의 제공 및 변경)',
      content: `1. 회사는 다음과 같은 서비스를 제공합니다.
   - AI 도구 검색 및 추천 서비스
   - AI 활용 가이드 제공
   - 커뮤니티 서비스 (게시글 작성, 댓글, 좋아요 등)
   - 프리셋 마켓플레이스 (구매 및 판매)
   - 기타 회사가 정하는 서비스
2. 회사는 서비스의 품질 향상을 위해 서비스의 전부 또는 일부를 변경할 수 있습니다.`,
    },
    {
      title: '제6조 (서비스 이용료)',
      content: `1. 기본 서비스는 무료로 제공됩니다.
2. 유료 프리셋 구매, 프리미엄 기능 등 일부 서비스는 별도의 이용료가 부과될 수 있습니다.
3. 이용료 및 결제 방법은 해당 서비스 이용 시 별도로 안내합니다.`,
    },
    {
      title: '제7조 (이용자의 의무)',
      content: `1. 이용자는 다음 행위를 하여서는 안 됩니다.
   - 신청 또는 변경 시 허위 내용의 등록
   - 타인의 정보 도용
   - 회사가 게시한 정보의 변경
   - 회사가 정한 정보 이외의 정보(컴퓨터 프로그램 등) 등의 송신 또는 게시
   - 회사와 기타 제3자의 저작권 등 지적재산권에 대한 침해
   - 회사 및 기타 제3자의 명예를 손상시키거나 업무를 방해하는 행위
   - 외설 또는 폭력적인 메시지, 화상, 음성, 기타 공서양속에 반하는 정보를 서비스에 공개 또는 게시하는 행위`,
    },
    {
      title: '제8조 (프리셋 거래)',
      content: `1. 이용자는 프리셋 마켓플레이스를 통해 프리셋을 판매하거나 구매할 수 있습니다.
2. 판매자는 프리셋의 내용과 품질에 대해 책임을 집니다.
3. 회사는 프리셋 거래의 중개자로서, 거래 당사자 간 분쟁에 대해 책임을 지지 않습니다.
4. 구매한 프리셋의 환불은 구매 후 7일 이내에 요청할 수 있으며, 이미 다운로드하거나 사용한 경우 환불이 제한될 수 있습니다.`,
    },
    {
      title: '제9조 (저작권의 귀속)',
      content: `1. 서비스에 포함된 저작물에 대한 저작권 및 지적재산권은 회사에 귀속됩니다.
2. 이용자가 서비스 내에 게시한 게시물의 저작권은 해당 게시물의 저작자에게 귀속됩니다.
3. 이용자가 작성한 게시물에 대해 회사는 서비스 운영, 홍보 등의 목적으로 무상으로 이용할 수 있는 권한을 가집니다.`,
    },
    {
      title: '제10조 (개인정보 보호)',
      content: `회사는 이용자의 개인정보를 보호하기 위해 개인정보처리방침을 수립하고 이를 준수합니다. 자세한 사항은 개인정보처리방침을 참고하시기 바랍니다.`,
    },
    {
      title: '제11조 (서비스 이용의 제한 및 중지)',
      content: `1. 회사는 다음 각 호의 경우 서비스 이용을 제한하거나 중지할 수 있습니다.
   - 서비스용 설비의 보수 등 공사로 인한 부득이한 경우
   - 전기통신사업법에 규정된 기간통신사업자가 전기통신 서비스를 중지한 경우
   - 기타 불가항력적 사유가 있는 경우
2. 회사는 이용자가 본 약관의 의무를 위반하거나 서비스의 정상적인 운영을 방해한 경우 서비스 이용을 제한하거나 회원자격을 상실시킬 수 있습니다.`,
    },
    {
      title: '제12조 (면책조항)',
      content: `1. 회사는 천재지변, 불가항력적 사유로 인해 서비스를 제공할 수 없는 경우 책임이 면제됩니다.
2. 회사는 이용자의 귀책사유로 인한 서비스 이용의 장애에 대하여 책임을 지지 않습니다.
3. 회사는 이용자가 서비스를 이용하여 기대하는 수익을 상실한 것에 대하여 책임을 지지 않습니다.
4. 회사는 이용자가 게재한 정보, 자료, 사실의 신뢰도, 정확성 등의 내용에 관하여는 책임을 지지 않습니다.`,
    },
    {
      title: '제13조 (분쟁해결)',
      content: `1. 회사와 이용자 간에 발생한 분쟁에 관한 소송은 대한민국 법을 준거법으로 합니다.
2. 서비스 이용으로 발생한 분쟁에 대해 소송이 제기될 경우 회사의 본사 소재지를 관할하는 법원을 관할 법원으로 합니다.`,
    },
    {
      title: '부칙',
      content: `본 약관은 ${lastUpdated}부터 시행됩니다.`,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center py-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">이용약관</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-primary bg-clip-text text-transparent">이용약관</span>
            </h1>
            <p className="text-muted-foreground">최종 업데이트: {lastUpdated}</p>
          </div>

          {/* Notice */}
          <Card className="max-w-4xl mx-auto mb-8 border-yellow-500/50 bg-yellow-50 dark:bg-yellow-900/10">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-500 flex-shrink-0" />
                <div>
                  <p className="font-medium text-yellow-800 dark:text-yellow-200">
                    본 이용약관을 주의 깊게 읽어주세요.
                  </p>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                    AIHub 서비스를 이용하시면 본 약관에 동의하는 것으로 간주됩니다.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms Content */}
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <h2 className="text-xl font-bold">AIHub 서비스 이용약관</h2>
                    <p className="text-sm text-muted-foreground">Terms of Service</p>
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
            <div className="text-center mt-8 text-sm text-muted-foreground">
              <p>
                본 약관에 대한 문의사항이 있으시면{' '}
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

export default Terms;
