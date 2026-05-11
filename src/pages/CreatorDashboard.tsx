import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, DollarSign, ShoppingCart, Package, TrendingUp } from 'lucide-react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';

interface EarningData {
  id: string;
  purchase_id: string;
  total_amount: number;
  creator_amount: number;
  platform_amount: number;
  status: string;
  created_at: string;
}

interface SaleData {
  id: string;
  item_id: string;
  item_type: string;
  amount: number;
  created_at: string;
  paid_at: string;
}

interface ContentItem {
  id: string;
  title: string;
  price: number;
  created_at: string;
  table_name: string;
}

const CreatorDashboard = () => {
  const [earnings, setEarnings] = useState<EarningData[]>([]);
  const [sales, setSales] = useState<SaleData[]>([]);
  const [contents, setContents] = useState<ContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      // Fetch earnings
      const { data: earningsData } = await supabase
        .from('creator_earnings')
        .select('*')
        .eq('creator_id', user.id)
        .order('created_at', { ascending: false });

      // Fetch sales (purchases where I'm the creator)
      const { data: salesData } = await supabase
        .from('purchases')
        .select('id, item_id, item_type, amount, created_at, paid_at')
        .eq('creator_id', user.id)
        .eq('status', 'COMPLETED')
        .order('created_at', { ascending: false });

      // Fetch my content from all preset tables
      const tables = [
        'preset_prompt_templates',
        'preset_agents',
        'preset_workflows',
        'preset_templates',
        'preset_designs',
      ] as const;

      const contentResults: ContentItem[] = [];
      for (const table of tables) {
        const { data } = await supabase
          .from(table)
          .select('id, title, price, created_at')
          .eq('user_id', user.id);
        if (data) {
          contentResults.push(
            ...data.map((item) => ({
              ...item,
              price: item.price || 0,
              table_name: table,
            }))
          );
        }
      }

      setEarnings((earningsData || []) as EarningData[]);
      setSales((salesData || []) as SaleData[]);
      setContents(contentResults);
    } catch (error) {
      console.error('Error fetching creator data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const totalEarnings = earnings.reduce((sum, e) => sum + e.creator_amount, 0);
  const thisMonthEarnings = earnings
    .filter((e) => {
      const d = new Date(e.created_at);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, e) => sum + e.creator_amount, 0);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50/50 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              크리에이터 대시보드
            </h1>
            <p className="text-slate-500 mt-2">수익 현황과 콘텐츠를 관리하세요.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">총 수익</CardTitle>
                <DollarSign className="w-4 h-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalEarnings.toLocaleString()}원</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">이번 달 수익</CardTitle>
                <TrendingUp className="w-4 h-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{thisMonthEarnings.toLocaleString()}원</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">총 판매 건수</CardTitle>
                <ShoppingCart className="w-4 h-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{sales.length}건</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">등록 콘텐츠</CardTitle>
                <Package className="w-4 h-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{contents.length}개</div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="sales">
            <TabsList>
              <TabsTrigger value="sales">판매 내역</TabsTrigger>
              <TabsTrigger value="content">내 콘텐츠</TabsTrigger>
            </TabsList>

            <TabsContent value="sales">
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-slate-50">
                          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                            날짜
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                            상품 유형
                          </th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                            결제 금액
                          </th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                            내 수익 (80%)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {sales.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                              아직 판매 내역이 없습니다.
                            </td>
                          </tr>
                        ) : (
                          sales.map((sale) => {
                            const earning = earnings.find((e) => e.purchase_id === sale.id);
                            return (
                              <tr key={sale.id} className="border-b hover:bg-slate-50/50">
                                <td className="px-4 py-3 text-sm text-slate-600">
                                  {new Date(sale.paid_at || sale.created_at).toLocaleDateString(
                                    'ko-KR'
                                  )}
                                </td>
                                <td className="px-4 py-3 text-sm text-slate-700">
                                  {sale.item_type}
                                </td>
                                <td className="px-4 py-3 text-sm text-right text-slate-700">
                                  {sale.amount.toLocaleString()}원
                                </td>
                                <td className="px-4 py-3 text-sm text-right font-medium text-emerald-600">
                                  {(
                                    earning?.creator_amount || Math.floor(sale.amount * 0.8)
                                  ).toLocaleString()}
                                  원
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content">
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-slate-50">
                          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                            제목
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                            유형
                          </th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                            가격
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                            등록일
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {contents.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                              등록된 콘텐츠가 없습니다.
                            </td>
                          </tr>
                        ) : (
                          contents.map((item) => (
                            <tr
                              key={`${item.table_name}-${item.id}`}
                              className="border-b hover:bg-slate-50/50"
                            >
                              <td className="px-4 py-3 text-sm text-slate-700 font-medium">
                                {item.title}
                              </td>
                              <td className="px-4 py-3 text-sm text-slate-600">
                                {item.table_name.replace('preset_', '').replace('_', ' ')}
                              </td>
                              <td className="px-4 py-3 text-sm text-right text-slate-700">
                                {item.price > 0 ? `${item.price.toLocaleString()}원` : '무료'}
                              </td>
                              <td className="px-4 py-3 text-sm text-slate-600">
                                {new Date(item.created_at).toLocaleDateString('ko-KR')}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CreatorDashboard;
