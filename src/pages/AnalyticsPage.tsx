import React, { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Award, CheckCircle2, Clock, FileText } from 'lucide-react';
import { useIssues } from '../context/IssueContext';
import { MONTHLY_TREND_SEED } from '../data/mockData';
import { CATEGORY_DEPARTMENT_MAP, ISSUE_CATEGORIES } from '../utils/formatters';
import { StatCard } from '../components/common/StatCard';

const STATUS_COLORS = {
  Reported: '#d97706',
  'In Progress': '#0284c7',
  Resolved: '#059669',
};

export const AnalyticsPage: React.FC = () => {
  const { issues, stats } = useIssues();

  const categoryChartData = useMemo(() => {
    return ISSUE_CATEGORIES.map((category) => {
      const group = issues.filter((i) => i.category === category);
      return {
        category: category.replace(' Collection', '').replace(' Problems', ''),
        fullCategory: category,
        total: group.length,
        resolved: group.filter((i) => i.status === 'Resolved').length,
        pending: group.filter((i) => i.status !== 'Resolved').length,
      };
    });
  }, [issues]);

  const statusPieData = useMemo(() => {
    return [
      { name: 'Reported', value: stats.reported, color: STATUS_COLORS.Reported },
      {
        name: 'In Progress',
        value: stats.inProgress,
        color: STATUS_COLORS['In Progress'],
      },
      { name: 'Resolved', value: stats.resolved, color: STATUS_COLORS.Resolved },
    ].filter((d) => d.value > 0);
  }, [stats]);

  const monthlyTrendData = useMemo(() => {
    return [
      ...MONTHLY_TREND_SEED,
      {
        month: 'Dec (Live)',
        reported: stats.total,
        resolved: stats.resolved,
      },
    ];
  }, [stats]);

  const departmentPerformance = useMemo(() => {
    const departments = Array.from(
      new Set(Object.values(CATEGORY_DEPARTMENT_MAP))
    );
    return departments.map((dept) => {
      const deptIssues = issues.filter((i) => i.assignedDepartment === dept);
      const resolved = deptIssues.filter((i) => i.status === 'Resolved').length;
      const inProgress = deptIssues.filter(
        (i) => i.status === 'In Progress'
      ).length;
      const efficiency =
        deptIssues.length > 0
          ? Math.round((resolved / deptIssues.length) * 100)
          : 0;
      return {
        department: dept
          .replace(' Dept.', '')
          .replace('Municipal ', ''),
        fullDepartment: dept,
        total: deptIssues.length,
        resolved,
        inProgress,
        efficiency,
      };
    });
  }, [issues]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Civic Insights
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Municipal Analytics & Performance
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Live breakdown computed from reported complaints, resolution statuses, and department workloads.
        </p>
      </div>

      {/* Top KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Logged"
          value={stats.total}
          icon={<FileText className="h-5 w-5" />}
          accent="slate"
        />
        <StatCard
          label="Open Backlog"
          value={stats.reported + stats.inProgress}
          helper={`${stats.inProgress} active in field`}
          icon={<Clock className="h-5 w-5" />}
          accent="amber"
        />
        <StatCard
          label="Resolved Cases"
          value={stats.resolved}
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          label="Resolution Rate"
          value={`${stats.resolutionRate}%`}
          helper="Overall city performance"
          icon={<Award className="h-5 w-5" />}
          accent="sky"
        />
      </div>

      {/* Charts Grid 1 */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Complaints by Category */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-base font-bold text-slate-900">
            Complaints by Category
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Comparing resolved vs pending volume across civic categories
          </p>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData} margin={{ top: 8, right: 16, left: -12, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="resolved" name="Resolved" stackId="a" fill="#059669" radius={[0, 0, 0, 0]} />
                <Bar dataKey="pending" name="Open / In Progress" stackId="a" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Resolution Status Breakdown */}
        <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-base font-bold text-slate-900">
            Resolution Statistics
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Distribution of current issue lifecycle states
          </p>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusPieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="48%"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={4}
                >
                  {statusPieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Grid 2 */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Monthly Complaint Trends */}
        <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-base font-bold text-slate-900">
            Monthly Complaint Trends
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            6-month trend of reported vs resolved issues (Dec reflects live store)
          </p>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendData} margin={{ top: 8, right: 16, left: -12, bottom: 8 }}>
                <defs>
                  <linearGradient id="reportedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area
                  type="monotone"
                  dataKey="reported"
                  name="Reported"
                  stroke="#0284c7"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#reportedGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="resolved"
                  name="Resolved"
                  stroke="#059669"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#resolvedGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department-wise Performance */}
        <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-base font-bold text-slate-900">
            Department-Wise Performance
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Total assigned vs resolved cases per municipal department
          </p>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={departmentPerformance}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 24, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis
                  dataKey="department"
                  type="category"
                  width={130}
                  tick={{ fontSize: 11, fill: '#334155' }}
                />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="total" name="Total Assigned" fill="#cbd5e1" radius={[0, 4, 4, 0]} />
                <Bar dataKey="resolved" name="Resolved" fill="#059669" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
