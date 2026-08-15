import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAdminData } from '../../context/AdminDataContext';
import { useAnalysisDatasets } from '../../context/analysisSelectors';
import { formatAmount } from './customer-management/types';
import './user-management/UserManagement.css';
import './BusinessAnalysis.css';

const MIX_COLORS = ['#6d725e', '#6b7f9c'];
const RATING_COLOR = '#c4a15a';

const BusinessAnalysisPanel = () => {
  const { state } = useAdminData();
  const { daily, mix, ratings, summary } = useAnalysisDatasets(
    state.registryEntries,
  );

  if (state.registryEntries.length === 0) {
    return (
      <div className="admin-panel um-panel">
        <section className="um-section">
          <h3 className="um-section-title">Business analysis</h3>
          <p className="um-section-hint">
            Charts appear here once visits are logged in Customer Management.
          </p>
          <div className="um-empty">
            No registry data yet. Add visits to unlock earnings, footfall, and
            rating insights.
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="admin-panel um-panel ba-panel">
      <section className="um-section">
        <h3 className="um-section-title">Business analysis</h3>
        <p className="um-section-hint">
          Live view of earnings, visits, enquiries, footfall, and ratings from
          the shared registry.
        </p>

        <div className="ba-kpi-grid">
          <article className="ba-kpi">
            <span>Total earned</span>
            <strong>{formatAmount(summary.earned)}</strong>
          </article>
          <article className="ba-kpi">
            <span>Total visits / footfall</span>
            <strong>{summary.visitCount}</strong>
          </article>
          <article className="ba-kpi">
            <span>Services</span>
            <strong>{summary.serviceCount}</strong>
          </article>
          <article className="ba-kpi">
            <span>Enquiries</span>
            <strong>{summary.enquiryCount}</strong>
          </article>
          <article className="ba-kpi">
            <span>Avg rating</span>
            <strong>{summary.avgRating.toFixed(1)}</strong>
          </article>
          <article className="ba-kpi">
            <span>Unique customers</span>
            <strong>{summary.uniqueCustomers}</strong>
          </article>
          <article className="ba-kpi">
            <span>Avg ticket (service)</span>
            <strong>{formatAmount(summary.avgTicket)}</strong>
          </article>
          <article className="ba-kpi">
            <span>Service conversion</span>
            <strong>{summary.conversionRate}%</strong>
          </article>
        </div>
      </section>

      <section className="um-section ba-chart-card ba-stock-card">
        <div className="ba-stock-head">
          <div>
            <h4 className="ba-chart-title">Market trend · earnings & footfall</h4>
            <p className="ba-stock-sub">
              Cumulative earnings with daily footfall overlay
            </p>
          </div>
          <div className="ba-stock- bid">
            <span>Last close</span>
            <strong>{formatAmount(summary.earned)}</strong>
          </div>
        </div>
        <div className="ba-chart-wrap ba-stock-wrap">
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={daily} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="baEarnedFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2f9e6b" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#2f9e6b" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="baFootfallFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6b7f9c" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#6b7f9c" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="2 6"
                stroke="rgba(107, 94, 82, 0.16)"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fill: '#6b5e52', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                tick={{ fill: '#6b5e52', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={42}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fill: '#6b5e52', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={48}
                tickFormatter={(value) => `₹${value}`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid rgba(74, 58, 45, 0.12)',
                  background: 'rgba(255, 253, 249, 0.96)',
                }}
                formatter={(value, name) => {
                  const numeric = typeof value === 'number' ? value : Number(value);
                  if (name === 'cumulativeEarned' || name === 'earned') {
                    return [formatAmount(numeric || 0), name === 'earned' ? 'Day earned' : 'Cumulative'];
                  }
                  return [numeric, String(name)];
                }}
              />
              <Legend />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="cumulativeEarned"
                name="Cumulative"
                stroke="#2f9e6b"
                strokeWidth={2.6}
                fill="url(#baEarnedFill)"
                dot={false}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="footfall"
                name="Footfall"
                stroke="#6b7f9c"
                strokeWidth={2}
                fill="url(#baFootfallFill)"
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="earned"
                name="Day earned"
                stroke="#e39498"
                strokeWidth={1.8}
                strokeDasharray="4 4"
                dot={{ r: 2.5 }}
                activeDot={{ r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="ba-chart-grid">
        <section className="um-section ba-chart-card">
          <h4 className="ba-chart-title">Services vs enquiries</h4>
          <div className="ba-chart-wrap ba-chart-wrap--square">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={mix}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                >
                  {mix.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={
                        entry.name === 'Services' ? MIX_COLORS[0] : MIX_COLORS[1]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="um-section ba-chart-card">
          <h4 className="ba-chart-title">Rating distribution</h4>
          <div className="ba-chart-wrap ba-chart-wrap--square">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={ratings}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5ddd4" />
                <XAxis dataKey="rating" tick={{ fill: '#6b5e52', fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fill: '#6b5e52', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" name="Visits" fill={RATING_COLOR} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="um-section ba-chart-card">
        <h4 className="ba-chart-title">Daily visits · services · enquiries · rating</h4>
        <div className="ba-chart-wrap">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={daily}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5ddd4" />
              <XAxis dataKey="label" tick={{ fill: '#6b5e52', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6b5e52', fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="visits"
                name="Visits"
                stroke="#6d725e"
                fill="rgba(109, 114, 94, 0.22)"
              />
              <Area
                type="monotone"
                dataKey="services"
                name="Services"
                stroke="#e39498"
                fill="rgba(227, 148, 152, 0.18)"
              />
              <Area
                type="monotone"
                dataKey="enquiries"
                name="Enquiries"
                stroke="#6b7f9c"
                fill="rgba(107, 127, 156, 0.18)"
              />
              <Line
                type="monotone"
                dataKey="avgRating"
                name="Avg rating"
                stroke="#c4a15a"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};

export default BusinessAnalysisPanel;
