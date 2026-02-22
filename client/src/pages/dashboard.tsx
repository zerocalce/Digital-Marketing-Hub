import React from "react";
import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Share2, 
  TrendingUp, 
  Settings, 
  Bell, 
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  MoreVertical,
  Calendar
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const performanceData = [
  { name: "Mon", reach: 4000, engagement: 2400 },
  { name: "Tue", reach: 3000, engagement: 1398 },
  { name: "Wed", reach: 2000, engagement: 9800 },
  { name: "Thu", reach: 2780, engagement: 3908 },
  { name: "Fri", reach: 1890, engagement: 4800 },
  { name: "Sat", reach: 2390, engagement: 3800 },
  { name: "Sun", reach: 3490, engagement: 4300 },
];

const channelData = [
  { name: "Facebook", value: 400, color: "#1877F2" },
  { name: "Instagram", value: 300, color: "#E4405F" },
  { name: "Twitter", value: 300, color: "#1DA1F2" },
  { name: "LinkedIn", value: 200, color: "#0A66C2" },
  { name: "YouTube", value: 278, color: "#FF0000" },
];

const MetricCard = ({ title, value, change, trend, icon: Icon, colorClass }: any) => (
  <Card className="glass-panel border-none">
    <CardContent className="pt-6">
      <div className="flex items-center justify-between">
        <div className={`p-2 rounded-lg bg-white/5 ${colorClass}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={`flex items-center text-sm ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
          {trend === 'up' ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
          {change}%
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-2xl font-bold font-display mt-1">{value}</h3>
      </div>
      <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full bg-current ${colorClass}`} style={{ width: '70%' }}></div>
      </div>
    </CardContent>
  </Card>
);

export default function Dashboard() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-card/20 backdrop-blur-md hidden md:flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.5)]">
              <TrendingUp className="w-5 h-5 text-black" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">FluxMetrics</span>
          </div>
        </div>
        
        <ScrollArea className="flex-1 px-4">
          <nav className="space-y-2 py-4">
            <Button variant="ghost" className="w-full justify-start gap-3 bg-white/5 text-primary">
              <LayoutDashboard className="w-4 h-4" />
              Overview
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-white/5 text-muted-foreground">
              <BarChart3 className="w-4 h-4" />
              Campaigns
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-white/5 text-muted-foreground">
              <Users className="w-4 h-4" />
              Audience
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-white/5 text-muted-foreground">
              <Share2 className="w-4 h-4" />
              Social Media
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-white/5 text-muted-foreground">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
          </nav>
        </ScrollArea>

        <div className="p-4 border-t border-white/5">
          <div className="glass-panel p-4 rounded-xl">
            <p className="text-xs text-muted-foreground mb-2">Current Plan</p>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Pro Plan</span>
              <Badge variant="secondary" className="bg-primary/20 text-primary border-none">Active</Badge>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-background/50 backdrop-blur-sm z-10">
          <div className="flex items-center flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search analytics..." 
                className="pl-10 bg-white/5 border-white/10 focus:border-primary/50 transition-colors"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5">
              <Calendar className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(0,240,255,0.8)]"></span>
            </Button>
            <Avatar className="w-8 h-8 border border-white/20">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Dashboard Content */}
        <ScrollArea className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <h1 className="text-3xl font-display font-bold tracking-tight mb-1">Marketing Overview</h1>
                <p className="text-muted-foreground">Real-time performance across all channels</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="border-white/10 bg-white/5">Export CSV</Button>
                <Button className="bg-primary text-black hover:bg-primary/90 shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                  Add Campaign
                </Button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard 
                title="Total Reach" 
                value="1.2M" 
                change="12.5" 
                trend="up" 
                icon={Users} 
                colorClass="text-primary" 
              />
              <MetricCard 
                title="Engagement Rate" 
                value="4.8%" 
                change="2.4" 
                trend="up" 
                icon={TrendingUp} 
                colorClass="text-accent" 
              />
              <MetricCard 
                title="Conversions" 
                value="12.4k" 
                change="0.8" 
                trend="down" 
                icon={BarChart3} 
                colorClass="text-rose-400" 
              />
              <MetricCard 
                title="Avg. CTR" 
                value="2.1%" 
                change="5.2" 
                trend="up" 
                icon={Share2} 
                colorClass="text-amber-400" 
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Performance Chart */}
              <Card className="lg:col-span-2 glass-panel border-none">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Growth Analysis</CardTitle>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="border-primary/50 text-primary">Reach</Badge>
                    <Badge variant="outline" className="border-white/10 text-muted-foreground">Clicks</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={performanceData}>
                        <defs>
                          <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }}
                          dy={10}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'rgba(10, 10, 20, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                          itemStyle={{ color: '#00f0ff' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="reach" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorReach)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Channels Chart */}
              <Card className="glass-panel border-none">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Channel Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={channelData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {channelData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'rgba(10, 10, 20, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-3 mt-4">
                    {channelData.map((channel) => (
                      <div key={channel.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: channel.color }}></div>
                          <span className="text-sm text-muted-foreground">{channel.name}</span>
                        </div>
                        <span className="text-sm font-medium">{(channel.value / 14.78).toFixed(1)}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bottom Section: Recent Campaigns */}
            <Card className="glass-panel border-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-semibold">Active Campaigns</CardTitle>
                <Button variant="link" className="text-primary p-0 h-auto">View all</Button>
              </CardHeader>
              <CardContent>
                <div className="relative overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-xs text-muted-foreground uppercase tracking-wider border-b border-white/5">
                        <th className="pb-4 font-medium">Campaign</th>
                        <th className="pb-4 font-medium">Platform</th>
                        <th className="pb-4 font-medium">Budget</th>
                        <th className="pb-4 font-medium">Status</th>
                        <th className="pb-4 font-medium">ROI</th>
                        <th className="pb-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {[
                        { name: "Summer Sale 2026", platform: "Instagram", budget: "$12,000", status: "Running", roi: "+24%", platformIcon: Instagram },
                        { name: "Brand Awareness", platform: "YouTube", budget: "$45,000", status: "Active", roi: "+12%", platformIcon: Youtube },
                        { name: "Product Launch Q1", platform: "Facebook", budget: "$8,500", status: "Paused", roi: "-2%", platformIcon: Facebook },
                      ].map((campaign, i) => (
                        <tr key={i} className="group hover:bg-white/5 transition-colors">
                          <td className="py-4 font-medium">{campaign.name}</td>
                          <td className="py-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <campaign.platformIcon className="w-4 h-4" />
                              {campaign.platform}
                            </div>
                          </td>
                          <td className="py-4 font-display">{campaign.budget}</td>
                          <td className="py-4">
                            <Badge variant="secondary" className={`bg-white/5 border-none ${
                              campaign.status === 'Running' ? 'text-emerald-400' : 
                              campaign.status === 'Active' ? 'text-primary' : 'text-muted-foreground'
                            }`}>
                              {campaign.status}
                            </Badge>
                          </td>
                          <td className="py-4 font-semibold text-emerald-400">{campaign.roi}</td>
                          <td className="py-4 text-right">
                            <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}