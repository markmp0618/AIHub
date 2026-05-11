import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/ui/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, DollarSign, TrendingUp, Users, Package, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface PurchaseData {
  id: string;
  user_id: string;
  item_type: string;
  item_id: string;
  amount: number;
  status: string;
  paid_at: string;
  created_at: string;
  creator_id: string | null;
}

interface EarningData {
  id: string;
  creator_id: string;
  purchase_id: string;
  total_amount: number;
  creator_amount: number;
  platform_amount: number;
  status: string;
  created_at: string;
}

interface CreatorSummary {
  creator_id: string;
  total_sales: number;
  total_revenue: number;
  creator_payout: number;
  platform_share: number;
}

const RevenueDashboard = () => {
  const navigate = useNavigate();
  const [purchases, setPurchases] = useState<PurchaseData[]>([]);
  const [earnings, setEarnings] = useState<EarningData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Fetch all completed purchases
      const { data: purchasesData } = await supabase
        .from('purchases')
        .select('*')
        .eq('status', 'COMPLETED')
        .order('created_at', { ascending: false });

      // Fetch all earnings
      const { data: earningsData } = await supabase
        .from('creator_earnings')
        .select('*')
        .order('created_at', { ascending: false });

      setPurchases((purchasesData || []) as unknown as PurchaseData[]);
      setEarnings((earningsData || []) as unknown as EarningData[]);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate statistics
  const totalRevenue = purchases.reduce((sum, p) => sum + p.amount, 0);
  const totalPlatformEarnings = earnings.reduce((sum, e) => sum + e.platform_amount, 0);
  const totalCreatorPayouts = earnings.reduce((sum, e) => sum + e.creator_amount, 0);

  const thisMonth = new Date();
  const thisMonthPurchases = purchases.filter((p) => {
    const d = new Date(p.paid_at || p.created_at);
    return d.getMonth() === thisMonth.getMonth() && d.getFullYear() === thisMonth.getFullYear();
  });
  const thisMonthRevenue = thisMonthPurchases.reduce((sum, p) => sum + p.amount, 0);

  // Group by creator
  const creatorSummaries: CreatorSummary[] = [];
  const creatorMap = new Map<string, CreatorSummary>();

  earnings.forEach((e) => {
    if (!creatorMap.has(e.creator_id)) {
      creatorMap.set(e.creator_id, {
        creator_id: e.creator_id,
        total_sales: 0,
        total_revenue: 0,
        creator_payout: 0,
        platform_share: 0,
      });
    }
    const summary = creatorMap.get(e.creator_id)!;
    summary.total_sales += 1;
    summary.total_revenue += e.total_amount;
    summary.creator_payout += e.creator_amount;
    summary.platform_share += e.platform_amount;
  });
  creatorMap.forEach((s) => creatorSummaries.push(s));
  creatorSummaries.sort((a, b) => b.total_revenue - a.total_revenue);

  // Group by item type
  const itemTypeCounts: Record<string, { count: number; revenue: number }> = {};
  purchases.forEach((p) => {
    if (!itemTypeCounts[p.item_type]) {
      itemTypeCounts[p.item_type] = { count: 0, revenue: 0 };
    }
    itemTypeCounts[p.item_type].count += 1;
    itemTypeCounts[p.item_type].revenue += p.amount;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Navbar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/admin')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">수익 대시보드</h1>
              <p className="text-slate-500 mt-1">플랫폼 전체 매출과 정산 현황을 확인하세요.</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">총 매출</CardTitle>
                <DollarSign className="w-4 h-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalRevenue.toLocaleString()}원</div>
                <p className="text-xs text-slate-500 mt-1">{purchases.length}건 결제</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">이번 달 매출</CardTitle>
                <TrendingUp className="w-4 h-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{thisMonthRevenue.toLocaleString()}원</div>
                <p className="text-xs text-slate-500 mt-1">{thisMonthPurchases.length}건</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">
                  플랫폼 수익 (20%)
                </CardTitle>
                <Package className="w-4 h-4 text-emerald-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-600">
                  {totalPlatformEarnings.toLocaleString()}원
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">
                  크리에이터 정산 (80%)
                </CardTitle>
                <Users className="w-4 h-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {totalCreatorPayouts.toLocaleString()}원
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="purchases">
            <TabsList>
              <TabsTrigger value="purchases">결제 내역</TabsTrigger>
              <TabsTrigger value="creators">크리에이터별 현황</TabsTrigger>
              <TabsTrigger value="items">상품 유형별</TabsTrigger>
            </TabsList>

            <TabsContent value="purchases">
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
                            플랫폼 수익
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                            상태
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {purchases.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                              결제 내역이 없습니다.
                            </td>
                          </tr>
                        ) : (
                          purchases.slice(0, 50).map((purchase) => {
                            const earning = earnings.find((e) => e.purchase_id === purchase.id);
                            return (
                              <tr key={purchase.id} className="border-b hover:bg-slate-50/50">
                                <td className="px-4 py-3 text-sm text-slate-600">
                                  {new Date(
                                    purchase.paid_at || purchase.created_at
                                  ).toLocaleDateString('ko-KR')}
                                </td>
                                <td className="px-4 py-3 text-sm text-slate-700">
                                  {purchase.item_type.replace('preset_', '').replace('_', ' ')}
                                </td>
                                <td className="px-4 py-3 text-sm text-right text-slate-700">
                                  {purchase.amount.toLocaleString()}원
                                </td>
                                <td className="px-4 py-3 text-sm text-right font-medium text-emerald-600">
                                  {(
                                    earning?.platform_amount || Math.floor(purchase.amount * 0.2)
                                  ).toLocaleString()}
                                  원
                                </td>
                                <td className="px-4 py-3 text-sm">
                                  <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                                    {purchase.status}
                                  </span>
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

            <TabsContent value="creators">
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-slate-50">
                          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                            크리에이터 ID
                          </th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                            판매 건수
                          </th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                            총 매출
                          </th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                            크리에이터 정산
                          </th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                            플랫폼 수익
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {creatorSummaries.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                              크리에이터 판매 내역이 없습니다.
                            </td>
                          </tr>
                        ) : (
                          creatorSummaries.map((summary) => (
                            <tr key={summary.creator_id} className="border-b hover:bg-slate-50/50">
                              <td className="px-4 py-3 text-sm text-slate-700 font-mono">
                                {summary.creator_id.slice(0, 8)}...
                              </td>
                              <td className="px-4 py-3 text-sm text-right text-slate-700">
                                {summary.total_sales}건
                              </td>
                              <td className="px-4 py-3 text-sm text-right text-slate-700">
                                {summary.total_revenue.toLocaleString()}원
                              </td>
                              <td className="px-4 py-3 text-sm text-right font-medium text-blue-600">
                                {summary.creator_payout.toLocaleString()}원
                              </td>
                              <td className="px-4 py-3 text-sm text-right font-medium text-emerald-600">
                                {summary.platform_share.toLocaleString()}원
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

            <TabsContent value="items">
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-slate-50">
                          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                            상품 유형
                          </th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                            판매 건수
                          </th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">
                            총 매출
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.keys(itemTypeCounts).length === 0 ? (
                          <tr>
                            <td colSpan={3} className="px-4 py-8 text-center text-slate-400">
                              판매 내역이 없습니다.
                            </td>
                          </tr>
                        ) : (
                          Object.entries(itemTypeCounts)
                            .sort((a, b) => b[1].revenue - a[1].revenue)
                            .map(([type, data]) => (
                              <tr key={type} className="border-b hover:bg-slate-50/50">
                                <td className="px-4 py-3 text-sm text-slate-700 capitalize">
                                  {type.replace('preset_', '').replace('_', ' ')}
                                </td>
                                <td className="px-4 py-3 text-sm text-right text-slate-700">
                                  {data.count}건
                                </td>
                                <td className="px-4 py-3 text-sm text-right font-medium text-slate-900">
                                  {data.revenue.toLocaleString()}원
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
    </div>
  );
};

export default RevenueDashboard;
