import { PromptTemplate } from '@/data/mockData';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Copy, Check, FileText, FlaskConical, BookOpen, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Link } from 'react-router-dom';
import { usePurchaseStatus } from '@/hooks/usePurchaseStatus';
import { useItemPayment } from '@/hooks/useItemPayment';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { track } from '@/lib/analytics';
import { formatPrice } from '@/lib/formatters';
import { getComplexityColor } from '@/lib/badge-colors';

interface PromptModalProps {
  item: PromptTemplate;
  isOpen: boolean;
  onClose: () => void;
}

const PromptModal = ({ item, isOpen, onClose }: PromptModalProps) => {
  const [variables, setVariables] = useState<Record<string, string>>({});
  const [language, setLanguage] = useState<'ko' | 'en'>('ko');
  const { toast } = useToast();

  // Use extracted hooks
  const { isPurchased, customerName } = usePurchaseStatus({ itemId: String(item.id), isOpen });
  const { initiatePayment } = useItemPayment();
  const { copied, copy } = useCopyToClipboard();

  const handleBuy = () => {
    initiatePayment(
      { id: String(item.id), title: item.title, price: item.price },
      'preset_prompt_template',
      customerName,
      onClose
    );
  };

  const handleVariableChange = (name: string, value: string) => {
    setVariables((prev) => ({ ...prev, [name]: value }));
  };

  const fillExample = () => {
    const exampleVars: Record<string, string> = {};
    item.variables.forEach((v) => {
      exampleVars[v.name] = v.example;
    });
    setVariables(exampleVars);
  };

  const getCompletedPrompt = () => {
    let prompt = language === 'en' && item.prompt_en ? item.prompt_en : item.prompt;
    item.variables.forEach((v) => {
      const value = variables[v.name] || `{${v.name}}`;
      prompt = prompt.replace(new RegExp(`{${v.name}}`, 'g'), value);
    });
    return prompt;
  };

  const handleCopy = async () => {
    await copy(getCompletedPrompt());
    track('preset_copied', {
      preset_id: item.id,
      preset_title: item.title,
      preset_category: 'prompt',
    });

    const submitMicroFeedback = async (rating: number) => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        await supabase.from('feedbacks').insert({
          trigger: 'preset_copy',
          entity_type: 'preset',
          entity_id: String(item.id),
          rating,
          user_id: user?.id,
          page_url: window.location.href,
          metadata: { userAgent: navigator.userAgent },
        });
        toast({ title: '피드백이 반영되었습니다.', duration: 2000 });
      } catch (error) {
        console.error('Feedback Error:', error);
      }
    };

    const shouldShow = true;

    if (shouldShow) {
      localStorage.setItem('feedback_preset_last_shown', String(Date.now()));

      toast({
        title: '복사 완료! 내용이 도움이 되셨나요?',
        description: '솔직한 평가는 콘텐츠 개선에 큰 힘이 됩니다.',
        duration: 5000,
        action: (
          <div className="flex gap-2">
            <ToastAction
              altText="Good"
              onClick={() => submitMicroFeedback(1)}
              className="border-emerald-200 hover:bg-emerald-100 hover:text-emerald-700"
            >
              <ThumbsUp className="w-4 h-4 mr-1" /> 좋음
            </ToastAction>
            <ToastAction
              altText="Bad"
              onClick={() => submitMicroFeedback(0)}
              className="border-red-200 hover:bg-red-100 hover:text-red-700"
            >
              <ThumbsDown className="w-4 h-4 mr-1" /> 별로
            </ToastAction>
          </div>
        ),
      });
    } else {
      toast({ title: '복사되었습니다', duration: 2000 });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl h-[750px] max-h-[90vh] p-0 flex flex-col gap-0 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-border bg-card">
          <div className="flex items-center gap-3 mb-2">
            <Badge
              variant={item.difficulty === 'Beginner' ? 'secondary' : 'default'}
              className={getComplexityColor(item.difficulty)}
            >
              {item.badges[0].text}
            </Badge>
            <div className="flex gap-1">
              {item.tags.map((tag, i) => (
                <Badge key={i} variant="outline" className="text-muted-foreground">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <DialogTitle className="text-2xl font-bold mb-2">{item.title}</DialogTitle>
          <DialogDescription className="text-base text-foreground/80 mb-4">
            {item.oneLiner}
          </DialogDescription>

          <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
            <span>Created by</span>
            {item.user_id ? (
              <Link
                to={`/profile/${item.user_id}`}
                className="font-medium text-primary hover:underline flex items-center gap-1"
              >
                {item.author}
              </Link>
            ) : (
              <span className="font-medium text-foreground">{item.author}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">호환:</span>
            {item.compatibleTools.map((tool, i) => (
              <Badge key={i} variant="secondary" className="bg-slate-100">
                {tool}
              </Badge>
            ))}
            <div className="ml-auto flex items-center">
              {!item.price || item.price === 0 || isPurchased ? (
                <Badge
                  variant="outline"
                  className="border-emerald-200 bg-emerald-50 text-emerald-700 font-bold px-3 py-1"
                >
                  {isPurchased ? '구매됨' : '무료'}
                </Badge>
              ) : (
                <span className="text-xl font-bold text-slate-900">{formatPrice(item.price)}</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <Tabs defaultValue="overview" className="flex flex-1">
            {/* Sidebar Tabs */}
            <div className="w-48 bg-muted/30 border-r border-border min-h-full">
              <TabsList className="flex flex-col w-full h-full justify-start p-2 bg-transparent gap-1">
                <TabsTrigger
                  value="overview"
                  className="w-full justify-start gap-2 px-3 py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                >
                  <FileText className="w-4 h-4" /> 개요
                </TabsTrigger>
                <TabsTrigger
                  value="example"
                  className="w-full justify-start gap-2 px-3 py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                >
                  <FlaskConical className="w-4 h-4" /> 예시 결과
                </TabsTrigger>
                <TabsTrigger
                  value="tips"
                  className="w-full justify-start gap-2 px-3 py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                >
                  <BookOpen className="w-4 h-4" /> 사용 팁
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Content Area */}
            <ScrollArea className="flex-1 p-6 h-full">
              <TabsContent value="overview" className="mt-0 h-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                  {/* Left: Input Variables */}
                  <div className="flex flex-col h-full lg:col-span-5">
                    <div className="flex items-center justify-between mb-4 shrink-0">
                      <h3 className="text-lg font-semibold">변수 입력</h3>
                      <Button variant="outline" size="sm" onClick={fillExample}>
                        예시 채우기
                      </Button>
                    </div>
                    <div className="grid gap-4 overflow-y-auto pr-2">
                      {item.variables.map((v) => (
                        <div key={v.name} className="space-y-1.5">
                          <Label className="text-sm font-medium flex items-center gap-2">
                            {v.name}
                            <span className="text-xs text-muted-foreground font-normal">
                              ({v.placeholder})
                            </span>
                          </Label>
                          <Input
                            value={variables[v.name] || ''}
                            onChange={(e) => handleVariableChange(v.name, e.target.value)}
                            placeholder={v.example}
                            className="bg-muted/20"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Prompt Preview */}
                  <div className="flex flex-col h-full border-l border-slate-100 pl-8 -ml-8 lg:ml-0 lg:pl-0 lg:border-l-0 lg:col-span-7">
                    <div className="flex items-center justify-between mb-4 shrink-0">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold">프롬프트 미리보기</h3>
                        {item.prompt_en && (
                          <div className="flex bg-muted rounded-lg p-1 h-8">
                            <button
                              onClick={() => setLanguage('ko')}
                              className={cn(
                                'px-3 text-xs font-medium rounded-md transition-all',
                                language === 'ko'
                                  ? 'bg-white text-primary shadow-sm'
                                  : 'text-muted-foreground hover:text-foreground'
                              )}
                            >
                              한국어
                            </button>
                            <button
                              onClick={() => setLanguage('en')}
                              className={cn(
                                'px-3 text-xs font-medium rounded-md transition-all',
                                language === 'en'
                                  ? 'bg-white text-primary shadow-sm'
                                  : 'text-muted-foreground hover:text-foreground'
                              )}
                            >
                              English
                            </button>
                          </div>
                        )}
                      </div>
                      {item.price > 0 && !isPurchased ? (
                        <Button
                          size="sm"
                          className="gap-2 bg-blue-600 hover:bg-blue-700"
                          onClick={handleBuy}
                        >
                          구매하기 ({formatPrice(item.price)})
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          onClick={handleCopy}
                          className={cn('gap-2', copied ? 'bg-green-600 hover:bg-green-700' : '')}
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          {copied ? '복사됨' : '프롬프트 복사'}
                        </Button>
                      )}
                    </div>
                    <div className="relative flex-1">
                      {item.price > 0 && !isPurchased ? (
                        <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-xl p-6 text-center">
                          <div className="mb-4 p-3 bg-blue-100 text-blue-600 rounded-full">
                            <BookOpen className="w-8 h-8" />
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 mb-2">
                            유료 콘텐츠입니다
                          </h3>
                          <p className="text-slate-500 mb-6 max-w-sm">
                            전체 프롬프트와 상세 가이드를 보시려면 구매가 필요합니다.
                          </p>
                          <Button
                            className="w-full max-w-xs bg-blue-600 hover:bg-blue-700"
                            onClick={handleBuy}
                          >
                            지금 구매하고 내용 보기
                          </Button>
                        </div>
                      ) : (
                        <Textarea
                          readOnly
                          value={getCompletedPrompt()}
                          className="h-full min-h-[400px] font-mono text-sm bg-muted/30 resize-none p-6 leading-relaxed rounded-xl border-slate-200"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="example" className="mt-0 space-y-6">
                {item.price > 0 && !isPurchased ? (
                  <div className="flex flex-col items-center justify-center min-h-[300px] bg-slate-50 border border-slate-200 rounded-xl p-6 text-center">
                    <div className="mb-4 p-3 bg-blue-100 text-blue-600 rounded-full">
                      <FlaskConical className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">예시 결과 잠금</h3>
                    <p className="text-slate-500 mb-6 max-w-sm">
                      구매 후 상세한 예시 입출력 데이터를 확인하실 수 있습니다.
                    </p>
                  </div>
                ) : (
                  <>
                    <div>
                      <h3 className="text-lg font-semibold mb-3">입력 값</h3>
                      <div className="bg-muted/30 p-4 rounded-lg border border-border whitespace-pre-wrap font-mono text-sm">
                        {item.exampleIO.input}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-3">생성 결과</h3>
                      <div className="bg-primary/5 p-6 rounded-lg border border-primary/20 whitespace-pre-wrap leading-relaxed shadow-sm">
                        {item.exampleIO.output}
                      </div>
                    </div>
                  </>
                )}
              </TabsContent>

              <TabsContent value="tips" className="mt-0">
                {item.price > 0 && !isPurchased ? (
                  <div className="flex flex-col items-center justify-center min-h-[300px] bg-slate-50 border border-slate-200 rounded-xl p-6 text-center">
                    <div className="mb-4 p-3 bg-blue-100 text-blue-600 rounded-full">
                      <Lightbulb className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">사용 팁 잠금</h3>
                    <p className="text-slate-500 mb-6 max-w-sm">
                      구매 후 프롬프트 마스터의 꿀팁을 확인하실 수 있습니다.
                    </p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold mb-4">효과적인 사용 팁</h3>
                    <div className="grid gap-3">
                      {item.tips.map((tip, idx) => (
                        <div
                          key={idx}
                          className="flex gap-3 p-4 bg-amber-50 rounded-lg border border-amber-100 text-amber-900"
                        >
                          <Lightbulb className="w-5 h-5 flex-shrink-0 text-amber-600 mt-0.5" />
                          <p className="leading-relaxed">{tip}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PromptModal;
