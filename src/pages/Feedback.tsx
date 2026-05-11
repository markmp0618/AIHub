import { useState } from 'react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, ThumbsUp, Bug, Lightbulb, Send, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type FeedbackType = 'suggestion' | 'bug' | 'praise' | 'other';

const Feedback = () => {
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('suggestion');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const feedbackTypes = [
    {
      type: 'suggestion' as const,
      icon: Lightbulb,
      label: '기능 제안',
      description: '새로운 기능이나 개선 사항 제안',
    },
    { type: 'bug' as const, icon: Bug, label: '버그 신고', description: '오류나 문제점 신고' },
    { type: 'praise' as const, icon: ThumbsUp, label: '칭찬하기', description: '좋았던 점 공유' },
    {
      type: 'other' as const,
      icon: MessageSquare,
      label: '기타 의견',
      description: '그 외 피드백',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!message.trim()) {
      toast({
        title: '내용을 입력해주세요',
        description: '피드백 내용을 작성해 주세요.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    toast({
      title: '피드백이 전송되었습니다',
      description: '소중한 의견 감사합니다. 더 나은 서비스를 위해 노력하겠습니다.',
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-6">
            <div className="max-w-lg mx-auto text-center py-16">
              <div className="inline-flex p-4 bg-green-100 dark:bg-green-900/30 rounded-full mb-6">
                <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
              </div>
              <h1 className="text-3xl font-bold mb-4">감사합니다!</h1>
              <p className="text-muted-foreground mb-8">
                소중한 피드백이 성공적으로 전송되었습니다.
                <br />더 나은 AIHub가 될 수 있도록 노력하겠습니다.
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="outline">
                추가 피드백 보내기
              </Button>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center py-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">피드백</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              여러분의{' '}
              <span className="bg-gradient-primary bg-clip-text text-transparent">목소리</span>를
              들려주세요
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              AIHub를 더 좋게 만들기 위한 여러분의 의견을 기다립니다. 모든 피드백은 서비스 개선에
              소중히 활용됩니다.
            </p>
          </div>

          {/* Feedback Form */}
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>피드백 보내기</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Feedback Type Selection */}
                  <div className="space-y-3">
                    <Label>피드백 유형</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {feedbackTypes.map(({ type, icon: Icon, label, description }) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFeedbackType(type)}
                          className={cn(
                            'p-4 rounded-lg border text-left transition-all',
                            feedbackType === type
                              ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                              : 'border-border hover:border-primary/50'
                          )}
                        >
                          <Icon
                            className={cn(
                              'w-6 h-6 mb-2',
                              feedbackType === type ? 'text-primary' : 'text-muted-foreground'
                            )}
                          />
                          <div className="font-medium text-sm">{label}</div>
                          <div className="text-xs text-muted-foreground mt-1">{description}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">내용 *</Label>
                    <Textarea
                      id="message"
                      placeholder="피드백 내용을 자세히 작성해 주세요..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={6}
                      className="resize-none"
                    />
                  </div>

                  {/* Email (optional) */}
                  <div className="space-y-2">
                    <Label htmlFor="email">이메일 (선택)</Label>
                    <input
                      type="email"
                      id="email"
                      placeholder="답변을 받으시려면 이메일을 입력해 주세요"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <p className="text-xs text-muted-foreground">
                      이메일을 입력하시면 피드백에 대한 답변을 받으실 수 있습니다.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-primary hover:opacity-90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        전송 중...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 w-4 h-4" />
                        피드백 보내기
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Info */}
            <p className="text-center text-sm text-muted-foreground mt-6">
              제출된 피드백은 서비스 개선 목적으로만 사용되며,{' '}
              <a href="/privacy" className="text-primary hover:underline">
                개인정보처리방침
              </a>
              에 따라 처리됩니다.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Feedback;
