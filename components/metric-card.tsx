import { ArrowUp, ArrowDown } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface MetricCardProps {
  label: string
  value: string
  change: string
  trend: "up" | "down"
  subtitle?: string
  additional?: string
}

export function MetricCard({ label, value, change, trend, subtitle, additional }: MetricCardProps) {
  const isPositive = trend === "up"

  return (
    <Card className="p-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
        <p className="text-3xl font-bold tracking-tight">{value}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {isPositive ? (
              <ArrowUp className="h-3 w-3 text-success" />
            ) : (
              <ArrowDown className="h-3 w-3 text-destructive" />
            )}
            <span className={cn("text-xs font-medium", isPositive ? "text-success" : "text-destructive")}>
              {change}
            </span>
            {subtitle && <span className="text-xs text-muted-foreground ml-1">{subtitle}</span>}
          </div>
          {additional && <span className="text-xs text-muted-foreground">{additional}</span>}
        </div>
      </div>
    </Card>
  )
}
