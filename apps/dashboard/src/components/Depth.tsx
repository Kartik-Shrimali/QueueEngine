import type { Stats } from "@queueengine/shared";
import Panel from "./Panel";

export default function Depth({ stats }: { stats: Stats | null }) {
    const big = [
        {
            label: "Waiting",
            value: stats?.queueDepth.total,
            hint: "All pending jobs that are ready to run now",
            color: ""
        },
        {
            label: "Active",
            value: stats?.active,
            hint: "Running on a worker right now",
            color: (stats?.active ?? 0) > 0 ? "text-green-500 dark:text-green-400" : ""
        },
        {
            label: "Dead",
            value: stats?.deadTotal,
            hint: "Every dead job in the database",
            color: (stats?.deadTotal ?? 0) > 0 ? "text-red-500 dark:text-red-400" : ""
        }
    ];

    const small = [
        { label: "Critical", value: stats?.queueDepth.critical, hint: "Ready to run now, critical priority" },
        { label: "High", value: stats?.queueDepth.high, hint: "Ready to run now, high priority" },
        { label: "Normal", value: stats?.queueDepth.normal, hint: "Ready to run now, normal priority" },
        { label: "Low", value: stats?.queueDepth.low, hint: "Ready to run now, low priority" },
        { label: "Delayed", value: stats?.delayed, hint: "Waiting out a retry delay or a schedule" }
    ];

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {big.map((item) => (
                    <Panel key={item.label}>
                        <p title={item.hint} className="text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
                        <p className={`mt-1 text-4xl font-semibold tabular-nums ${item.color}`}>{item.value ?? "-"}</p>
                    </Panel>
                ))}
            </div>
            <Panel>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
                    {small.map((item) => (
                        <div key={item.label}>
                            <p title={item.hint} className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
                            <p className="mt-0.5 text-xl font-medium tabular-nums">{item.value ?? "-"}</p>
                        </div>
                    ))}
                </div>
            </Panel>
        </div>
    );
}