import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { ScoreChart } from "../components/ScoreChart";
import { adminApi, type AnalyticsPayload } from "../api/adminApi";

export const Route = createFileRoute("/_admin/admin/analytics")({
  component: Analytics,
});

const ranges = ["7d", "30d", "90d", "Custom"] as const;

function Analytics() {
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [range, setRange] = useState<(typeof ranges)[number]>("30d");

  useEffect(() => {
    adminApi.getAnalytics().then(setData);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-[#02F5A1]">console › analytics</div>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#E6FDF6]">Analytics</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex overflow-hidden rounded-xl border border-[#1C3A40]">
            {ranges.map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-2 font-mono text-xs uppercase ${range === r ? "bg-[#02F5A1] text-[#07191E]" : "bg-[#0F2A2F] text-[#8FB5AE] hover:text-[#E6FDF6]"}`}
              >
                {r}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-1 rounded-xl border border-[#1C3A40] bg-[#0F2A2F] px-3 py-2 text-xs font-semibold text-[#E6FDF6] hover:border-[#02F5A1]/50">
            <Download className="h-3.5 w-3.5" /> Export
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Daily signups" subtitle="new users / day">
          {data && <ScoreChart data={data.dailySignups} yKey="count" xKey="date" color="#02F5A1" theme="admin" type="bar" />}
        </Card>
        <Card title="Top analyzed roles" subtitle="last 30 days">
          {data && <ScoreChart data={data.topRoles} yKey="count" xKey="role" color="#02F5A1" theme="admin" type="bar" />}
        </Card>
        <Card title="Average ATS score" subtitle="all users">
          {data && <ScoreChart data={data.atsOverTime} yKey="score" xKey="date" color="#02F5A1" theme="admin" />}
        </Card>
        <Card title="Interview completion" subtitle="funnel state">
          {data && <ScoreChart data={data.interviewCompletion} yKey="value" xKey="name" color="#02F5A1" theme="admin" type="pie" />}
        </Card>
      </div>
    </div>
  );
}

function Card({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#1C3A40] bg-[#0F2A2F] p-6">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-[#E6FDF6]">{title}</h3>
          <p className="text-xs uppercase tracking-widest text-[#8FB5AE]">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}
