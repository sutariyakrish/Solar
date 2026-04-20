import { type LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface MetricCardProps {
  title: string
  value: string | number
  unit: string
  icon: LucideIcon
  status?: "normal" | "warning" | "critical"
}

export function MetricCard({ title, value, unit, icon: Icon, status = "normal" }: MetricCardProps) {
  const statusColors = {
    normal: "bg-green-500",
    warning: "bg-yellow-500",
    critical: "bg-red-500",
  }

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 bg-card/60 backdrop-blur-sm border-border/50">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Icon size={18} className="text-primary group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-sm font-medium tracking-wide">{title}</h3>
          </div>
          <div className="relative flex h-3 w-3">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${statusColors[status]}`}></span>
            <span className={`relative inline-flex rounded-full h-3 w-3 ${statusColors[status]}`}></span>
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold tracking-tight text-foreground transition-all duration-300">{value}</span>
          <span className="text-sm font-medium text-muted-foreground">{unit}</span>
        </div>
      </CardContent>
      {/* Decorative gradient blur */}
      <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-all duration-500 group-hover:bg-primary/20" />
    </Card>
  )
}
