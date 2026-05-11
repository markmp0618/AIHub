import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, ShoppingBag, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PurchaseRecord {
  id: string;
  item_type: string;
  item_id: string;
  amount: number;
  status: string;
  paid_at: string;
  item_title?: string;
}

const itemTypeLabels: Record<string, string> = {
  preset_prompt_template: '프롬프트 템플릿',
  preset_agent: 'AI 에이전트',
  preset_workflow: '자동화 워크플로우',
  preset_template: 'Notion/Sheets 템플릿',
  preset_design: 'AI 디자인',
  guide: '가이드',
};

const MyPurchases = () => {
  const { user } = useAuth();
  const [purchases, setPurchases] = useState<PurchaseRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchPurchases = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('purchases')
          .select('id, item_type, item_id, amount, status, paid_at')
          .eq('user_id', user.id)
          .eq('status', 'COMPLETED')
          .order('paid_at', { ascending: false });

        if (error) throw error;

        const items = data || [];

        // Fetch titles for each purchase
        const enriched = await Promise.all(
          items.map(async (p: any) => {
            const tableMap: Record<string, string> = {
              preset_prompt_template: 'preset_prompt_templates',
              preset_agent: 'preset_agents',
              preset_workflow: 'preset_workflows',
              preset_template: 'preset_templates',
              preset_design: 'preset_designs',
              guide: 'guides',
            };
            const table = tableMap[p.item_type];
            let title = '알 수 없는 항목';
            if (table) {
              const { data: item } = await supabase
                .from(table as any)
                .select('title')
                .eq('id', p.item_id)
                .maybeSingle();
              if (item?.title) title = item.title;
            }
            return { ...p, item_title: title } as PurchaseRecord;
          })
        );

        setPurchases(enriched);
      } catch (err) {
        console.error('Error fetching purchases:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPurchases();
  }, [user]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
        <div className="flex items-center gap-3 mb-8">
          <ShoppingBag className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold">구매한 프리셋</h1>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        ) : purchases.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground/40" />
            <h3 className="text-lg font-semibold text-muted-foreground">
              아직 구매한 프리셋이 없습니다
            </h3>
            <p className="text-sm text-muted-foreground/70">
              프리셋 스토어에서 다양한 AI 프리셋을 둘러보세요.
            </p>
            <Button asChild>
              <Link to="/presets">스토어 둘러보기</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {purchases.map((p) => (
              <Card key={p.id} className="hover:shadow-md transition-shadow">
                <CardContent className="flex items-center justify-between p-5">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs shrink-0">
                        {itemTypeLabels[p.item_type] || p.item_type}
                      </Badge>
                      <span className="font-semibold truncate">{p.item_title}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(p.paid_at).toLocaleDateString('ko-KR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                      {' · '}
                      {p.amount.toLocaleString()}원
                    </div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/presets">
                      <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                      보기
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MyPurchases;
