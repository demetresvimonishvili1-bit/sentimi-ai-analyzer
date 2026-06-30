import React from 'react';
import { useGetDashboardStats } from '@workspace/api-client-react';
import { LayoutDashboard, MessageSquare, Zap, Bot, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function Dashboard() {
  const { data: stats, isLoading } = useGetDashboardStats();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full w-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">მთავარი პანელი</h1>
        <p className="text-slate-500 mt-1">რევიუების და მომხმარებელთა განწყობის ანალიტიკა</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">სულ დამუშავებული რევიუ</CardTitle>
            <MessageSquare className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900" data-testid="stat-total-reviews">{stats.totalReviews}</div>
            <p className="text-xs text-slate-500 mt-1">+12% გასულ თვესთან შედარებით</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">AI-ს ეფექტურობა</CardTitle>
            <Zap className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900" data-testid="stat-efficiency">{stats.efficiencyPct}%</div>
            <p className="text-xs text-slate-500 mt-1">საშუალო სიზუსტის მაჩვენებელი</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">ავტომატური პასუხები</CardTitle>
            <Bot className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900" data-testid="stat-automated">{stats.automatedPct}%</div>
            <p className="text-xs text-slate-500 mt-1">ადამიანის ჩარევის გარეშე</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-slate-200">
        <CardHeader>
          <CardTitle>სენტიმენტების განაწილება</CardTitle>
          <CardDescription>მომხმარებელთა კმაყოფილების საერთო სურათი</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  პოზიტიური 😍
                </span>
                <span className="font-semibold">{stats.positivePct}% ({stats.positiveCount})</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-1000 ease-out" 
                  style={{ width: `${stats.positivePct}%` }}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                  ნეიტრალური 😐
                </span>
                <span className="font-semibold">{stats.neutralPct}% ({stats.neutralCount})</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 transition-all duration-1000 ease-out delay-150" 
                  style={{ width: `${stats.neutralPct}%` }}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                  ნეგატიური 😡
                </span>
                <span className="font-semibold">{stats.negativePct}% ({stats.negativeCount})</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-rose-500 transition-all duration-1000 ease-out delay-300" 
                  style={{ width: `${stats.negativePct}%` }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
