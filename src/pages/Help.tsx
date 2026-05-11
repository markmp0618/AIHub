import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  HelpCircle,
  Search,
  BookOpen,
  MessageCircle,
  Mail,
  ChevronRight,
  Users,
  Zap,
  Shield,
  CreditCard,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Help = () => {
  const helpCategories = [
    {
      icon: Search,
      title: 'AI 도구 찾기',
      description: '원하는 AI 도구를 검색하고 비교하는 방법',
      links: [
        { name: 'AI 도구 검색하기', href: '/tools' },
        { name: '도구 비교하기', href: '/tools/compare' },
        { name: '카테고리별 찾기', href: '/guidebook' },
      ],
    },
    {
      icon: BookOpen,
      title: '가이드 활용',
      description: 'AI 활용 가이드를 읽고 학습하는 방법',
      links: [
        { name: '가이드 목록 보기', href: '/guides' },
        { name: '프롬프트 엔지니어링', href: '/prompt-engineering' },
        { name: '워크플로우 만들기', href: '/presets' },
      ],
    },
    {
      icon: Users,
      title: '커뮤니티 참여',
      description: '커뮤니티에서 다른 사용자들과 소통하기',
      links: [
        { name: '커뮤니티 바로가기', href: '/community' },
        { name: '게시글 작성하기', href: '/community/new' },
        { name: '리더보드 확인', href: '/leaderboard' },
      ],
    },
    {
      icon: CreditCard,
      title: '프리셋 & 결제',
      description: '프리셋 구매 및 판매 관련 안내',
      links: [
        { name: '프리셋 스토어', href: '/presets' },
        { name: '내 구매 내역', href: '/my-purchases' },
        { name: '크리에이터 대시보드', href: '/creator-dashboard' },
      ],
    },
    {
      icon: Shield,
      title: '계정 & 보안',
      description: '계정 관리 및 보안 설정 방법',
      links: [
        { name: '프로필 설정', href: '/profile' },
        { name: '북마크 관리', href: '/bookmarks' },
        { name: '내 도구 관리', href: '/my-tools' },
      ],
    },
    {
      icon: Zap,
      title: '빠른 시작',
      description: 'AIHub를 처음 사용하시나요?',
      links: [
        { name: 'AIHub 소개', href: '/about' },
        { name: '팀 소개', href: '/team' },
        { name: '자주 묻는 질문', href: '/faq' },
      ],
    },
  ];

  const quickLinks = [
    {
      icon: MessageCircle,
      name: '피드백 보내기',
      href: '/feedback',
      description: '서비스 개선을 위한 의견을 보내주세요',
    },
    { icon: Mail, name: '문의하기', href: '/contact', description: '직접 연락이 필요하신 경우' },
    { icon: HelpCircle, name: 'FAQ', href: '/faq', description: '자주 묻는 질문과 답변' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center py-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              도움말 센터
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              무엇을{' '}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                도와드릴까요?
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              AIHub 이용에 관한 모든 정보를 찾아보세요. 원하는 정보를 찾지 못하셨다면 언제든 문의해
              주세요.
            </p>
          </div>

          {/* Help Categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {helpCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{category.description}</p>
                    <ul className="space-y-2">
                      {category.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <Link
                            to={link.href}
                            className="flex items-center text-sm text-primary hover:underline"
                          >
                            <ChevronRight className="w-4 h-4 mr-1" />
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Quick Links */}
          <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-center mb-8">추가 도움이 필요하신가요?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {quickLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <Link key={index} to={link.href}>
                    <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-6 text-center">
                        <div className="inline-flex p-3 bg-primary/10 rounded-full mb-4">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="font-semibold mb-2">{link.name}</h3>
                        <p className="text-sm text-muted-foreground">{link.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">원하는 답을 찾지 못하셨나요?</h2>
            <p className="text-muted-foreground mb-6">
              저희 팀이 직접 도와드리겠습니다. 언제든지 연락 주세요.
            </p>
            <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90">
              <Link to="/contact">
                <Mail className="mr-2 w-4 h-4" />
                문의하기
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Help;
