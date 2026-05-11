import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Loader2, Trophy, Medal, Award, Flame, TrendingUp, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface LeaderboardEntry {
  id: string;
  username: string;
  avatar_url: string | null;
  total_points: number;
  points_this_week: number;
  points_this_month: number;
  level: number;
  streak_days: number;
  is_verified: boolean;
}

type PeriodType = 'weekly' | 'monthly' | 'alltime';

const Leaderboard = () => {
  const { user } = useAuth();
  const [period, setPeriod] = useState<PeriodType>('weekly');

  const { data: leaderboard = [], isLoading } = useQuery({
    queryKey: ['leaderboard', period],
    queryFn: async () => {
      let orderColumn = 'total_points';
      if (period === 'weekly') orderColumn = 'points_this_week';
      if (period === 'monthly') orderColumn = 'points_this_month';

      const { data, error } = await supabase
        .from('profiles')
        .select(
          'id, username, avatar_url, total_points, points_this_week, points_this_month, level, streak_days, is_verified'
        )
        .gt(orderColumn, 0)
        .order(orderColumn, { ascending: false })
        .limit(100);

      if (error) throw error;
      return data as LeaderboardEntry[];
    },
  });

  // Find current user's rank
  const { data: myRank } = useQuery({
    queryKey: ['my-rank', period, user?.id],
    queryFn: async () => {
      if (!user) return null;

      let orderColumn = 'total_points';
      if (period === 'weekly') orderColumn = 'points_this_week';
      if (period === 'monthly') orderColumn = 'points_this_month';

      const { data: myProfile } = await supabase
        .from('profiles')
        .select(
          'id, username, avatar_url, total_points, points_this_week, points_this_month, level, streak_days'
        )
        .eq('id', user.id)
        .single();

      if (!myProfile) return null;

      const myPoints = myProfile[orderColumn] || 0;

      // Count users with more points
      const { count } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .gt(orderColumn, myPoints);

      return {
        rank: (count || 0) + 1,
        profile: myProfile as LeaderboardEntry,
      };
    },
    enabled: !!user,
  });

  const getPoints = (entry: LeaderboardEntry) => {
    if (period === 'weekly') return entry.points_this_week;
    if (period === 'monthly') return entry.points_this_month;
    return entry.total_points;
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Award className="w-6 h-6 text-amber-600" />;
    return (
      <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-muted-foreground">
        {rank}
      </span>
    );
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
    if (rank === 2) return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white';
    if (rank === 3) return 'bg-gradient-to-r from-amber-400 to-amber-600 text-white';
    return '';
  };

  const getPeriodLabel = () => {
    if (period === 'weekly') return '이번 주';
    if (period === 'monthly') return '이번 달';
    return '전체';
  };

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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      <main className="flex-1 py-8 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl mb-4 shadow-lg">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">리더보드</h1>
            <p className="text-slate-500 mt-2">AIHub 커뮤니티의 활발한 기여자들을 만나보세요</p>
          </div>

          {/* My Rank Card */}
          {myRank && (
            <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-xl font-bold text-primary">#{myRank.rank}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{myRank.profile.username}</p>
                      <p className="text-sm text-slate-500">{getPeriodLabel()} 내 순위</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">
                      {getPoints(myRank.profile).toLocaleString()}
                    </p>
                    <p className="text-sm text-slate-500">포인트</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Period Tabs */}
          <Tabs value={period} onValueChange={(v) => setPeriod(v as PeriodType)} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="weekly" className="gap-2">
                <TrendingUp className="w-4 h-4" />
                주간
              </TabsTrigger>
              <TabsTrigger value="monthly" className="gap-2">
                <Flame className="w-4 h-4" />
                월간
              </TabsTrigger>
              <TabsTrigger value="alltime" className="gap-2">
                <Trophy className="w-4 h-4" />
                전체
              </TabsTrigger>
            </TabsList>

            {['weekly', 'monthly', 'alltime'].map((p) => (
              <TabsContent key={p} value={p} className="mt-0">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">
                      {p === 'weekly' && '주간 랭킹'}
                      {p === 'monthly' && '월간 랭킹'}
                      {p === 'alltime' && '전체 랭킹'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y">
                      {leaderboard.length === 0 ? (
                        <div className="p-8 text-center text-slate-400">
                          아직 랭킹 데이터가 없습니다.
                        </div>
                      ) : (
                        leaderboard.map((entry, index) => {
                          const rank = index + 1;
                          const isCurrentUser = user?.id === entry.id;
                          const points = getPoints(entry);

                          return (
                            <Link
                              key={entry.id}
                              to={`/profile/${entry.id}`}
                              className={cn(
                                'flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors',
                                isCurrentUser && 'bg-primary/5',
                                rank <= 3 && 'bg-gradient-to-r from-transparent to-slate-50'
                              )}
                            >
                              {/* Rank */}
                              <div
                                className={cn(
                                  'w-10 h-10 rounded-full flex items-center justify-center',
                                  rank <= 3 ? getRankBadge(rank) : 'bg-slate-100'
                                )}
                              >
                                {getRankIcon(rank)}
                              </div>

                              {/* Avatar & Name */}
                              <div className="flex items-center gap-3 flex-1 min-w-0">
                                <Avatar className="w-10 h-10">
                                  <AvatarImage src={entry.avatar_url || undefined} />
                                  <AvatarFallback>
                                    {entry.username?.charAt(0).toUpperCase() || '?'}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={cn(
                                        'font-medium truncate',
                                        isCurrentUser && 'text-primary'
                                      )}
                                    >
                                      {entry.username || '익명'}
                                    </span>
                                    {entry.is_verified && (
                                      <Badge variant="secondary" className="text-xs">
                                        인증됨
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span>Lv.{entry.level}</span>
                                    {entry.streak_days > 0 && (
                                      <span className="flex items-center gap-1">
                                        <Flame className="w-3 h-3 text-orange-500" />
                                        {entry.streak_days}일
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Points */}
                              <div className="text-right">
                                <p
                                  className={cn(
                                    'font-bold',
                                    rank === 1 && 'text-yellow-600',
                                    rank === 2 && 'text-gray-600',
                                    rank === 3 && 'text-amber-600',
                                    rank > 3 && 'text-slate-700'
                                  )}
                                >
                                  {points.toLocaleString()}
                                </p>
                                <p className="text-xs text-slate-400">포인트</p>
                              </div>
                            </Link>
                          );
                        })
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>

          {/* Info Card */}
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="p-4">
              <h3 className="font-semibold text-slate-700 mb-2">🎯 포인트 획득 방법</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• 게시글 작성: +10 포인트</li>
                <li>• 댓글 작성: +5 포인트</li>
                <li>• 답변 채택됨: +20 포인트</li>
                <li>• 좋아요 받음: +2 포인트</li>
                <li>• 연속 접속 보너스: 최대 +50 포인트</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Leaderboard;
