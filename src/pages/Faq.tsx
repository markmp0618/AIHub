import { useState } from 'react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, HelpCircle, Search, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCategory {
  title: string;
  items: FaqItem[];
}

const Faq = () => {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const faqCategories: FaqCategory[] = [
    {
      title: '일반',
      items: [
        {
          question: 'AIHub는 어떤 서비스인가요?',
          answer:
            'AIHub는 다양한 AI 도구들을 비교하고, 사용자의 필요에 맞는 최적의 AI 솔루션을 추천해주는 플랫폼입니다. 실제 사용자들의 리뷰와 평가를 기반으로 신뢰할 수 있는 정보를 제공합니다.',
        },
        {
          question: 'AIHub는 무료인가요?',
          answer:
            '네, AIHub의 기본 기능은 모두 무료로 이용하실 수 있습니다. AI 도구 검색, 비교, 가이드 열람, 커뮤니티 참여 등 대부분의 기능을 무료로 제공합니다. 일부 프리미엄 프리셋이나 워크플로우는 유료로 제공될 수 있습니다.',
        },
        {
          question: '회원가입은 어떻게 하나요?',
          answer:
            "우측 상단의 '로그인' 버튼을 클릭하시면 회원가입 및 로그인 페이지로 이동합니다. 이메일 또는 소셜 계정(Google, GitHub)으로 간편하게 가입하실 수 있습니다.",
        },
      ],
    },
    {
      title: 'AI 도구 & 가이드',
      items: [
        {
          question: 'AI 도구는 어떻게 검색하나요?',
          answer:
            "상단 메뉴의 'AI 도구' 또는 '가이드북' 메뉴를 통해 다양한 AI 도구를 검색할 수 있습니다. 카테고리별, 용도별로 필터링하거나 직접 키워드를 입력하여 원하는 도구를 찾을 수 있습니다.",
        },
        {
          question: '도구 비교는 어떻게 하나요?',
          answer:
            "비교하고 싶은 도구들을 선택한 후 '비교하기' 버튼을 클릭하시면 기능, 가격, 사용자 평가 등을 한눈에 비교할 수 있습니다.",
        },
        {
          question: '새로운 AI 도구를 추천할 수 있나요?',
          answer:
            "네, 가능합니다! '도구 제안하기' 기능을 통해 아직 등록되지 않은 AI 도구를 추천해 주실 수 있습니다. 검토 후 등록되면 알려드립니다.",
        },
      ],
    },
    {
      title: '커뮤니티',
      items: [
        {
          question: '커뮤니티에서 무엇을 할 수 있나요?',
          answer:
            '커뮤니티에서는 AI 관련 질문과 답변, 사용 팁 공유, 경험 나눔 등을 할 수 있습니다. 다른 사용자들과 소통하며 AI 활용 노하우를 배울 수 있습니다.',
        },
        {
          question: '게시글 작성 시 주의사항이 있나요?',
          answer:
            '커뮤니티 가이드라인을 준수해 주세요. 상업적 광고, 비방, 불법 콘텐츠는 금지되어 있으며, 건전한 토론 문화를 위해 상호 존중해 주시기 바랍니다.',
        },
        {
          question: '리더보드는 어떻게 작동하나요?',
          answer:
            '커뮤니티 활동(게시글 작성, 댓글, 좋아요 받기 등)에 따라 포인트가 적립됩니다. 포인트에 따라 리더보드 순위가 결정되며, 상위 사용자에게는 특별한 혜택이 제공될 수 있습니다.',
        },
      ],
    },
    {
      title: '프리셋 & 결제',
      items: [
        {
          question: '프리셋이란 무엇인가요?',
          answer:
            '프리셋은 특정 작업을 위해 최적화된 프롬프트와 설정의 조합입니다. 다른 크리에이터들이 만든 프리셋을 구매하여 바로 사용하거나, 자신만의 프리셋을 만들어 판매할 수 있습니다.',
        },
        {
          question: '결제는 어떤 방법으로 할 수 있나요?',
          answer:
            '신용카드, 체크카드, 카카오페이 등 다양한 결제 수단을 지원합니다. 모든 결제는 안전한 결제 시스템을 통해 처리됩니다.',
        },
        {
          question: '환불은 어떻게 받을 수 있나요?',
          answer:
            '구매 후 7일 이내에 환불 요청이 가능합니다. 단, 이미 사용한 프리셋의 경우 환불이 제한될 수 있습니다. 자세한 내용은 이용약관을 참고해 주세요.',
        },
      ],
    },
    {
      title: '계정 & 보안',
      items: [
        {
          question: '비밀번호를 잊어버렸어요.',
          answer:
            "로그인 페이지에서 '비밀번호 찾기'를 클릭하시면 이메일로 비밀번호 재설정 링크를 받으실 수 있습니다.",
        },
        {
          question: '개인정보는 어떻게 보호되나요?',
          answer:
            'AIHub는 개인정보보호법을 철저히 준수하며, 암호화 기술을 사용하여 사용자의 개인정보를 안전하게 보호합니다. 자세한 내용은 개인정보처리방침을 참고해 주세요.',
        },
        {
          question: '계정을 삭제하고 싶어요.',
          answer:
            "프로필 설정에서 '계정 삭제' 옵션을 통해 계정을 삭제할 수 있습니다. 계정 삭제 시 모든 데이터가 영구적으로 삭제되며 복구가 불가능하니 신중하게 결정해 주세요.",
        },
      ],
    },
  ];

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((category) => category.items.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center py-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              자주 묻는 질문
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-primary bg-clip-text text-transparent">FAQ</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              AIHub 이용에 관해 자주 묻는 질문들을 모았습니다. 궁금한 점이 해결되지 않으셨다면
              언제든 문의해 주세요.
            </p>

            {/* Search */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="질문 검색하기..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto space-y-8">
            {filteredCategories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-primary" />
                  {category.title}
                </h2>
                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => {
                    const key = `${categoryIndex}-${itemIndex}`;
                    const isOpen = openItems[key];
                    return (
                      <div
                        key={itemIndex}
                        className="border border-border rounded-lg overflow-hidden"
                      >
                        <button
                          onClick={() => toggleItem(key)}
                          className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                        >
                          <span className="font-medium">{item.question}</span>
                          <ChevronDown
                            className={cn(
                              'w-5 h-5 text-muted-foreground transition-transform',
                              isOpen && 'transform rotate-180'
                            )}
                          />
                        </button>
                        <div
                          className={cn(
                            'overflow-hidden transition-all',
                            isOpen ? 'max-h-96' : 'max-h-0'
                          )}
                        >
                          <div className="px-6 pb-4 text-muted-foreground">{item.answer}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {filteredCategories.length === 0 && (
              <div className="text-center py-12">
                <HelpCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">검색 결과가 없습니다.</p>
              </div>
            )}
          </div>

          {/* Contact CTA */}
          <div className="text-center mt-16 p-8 bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">아직 궁금한 점이 있으신가요?</h2>
            <p className="text-muted-foreground mb-6">
              FAQ에서 답을 찾지 못하셨다면 직접 문의해 주세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90">
                <Link to="/contact">
                  <MessageCircle className="mr-2 w-4 h-4" />
                  문의하기
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/feedback">피드백 보내기</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Faq;
