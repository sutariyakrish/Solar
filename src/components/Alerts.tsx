import { AlertTriangle, Info, AlertOctagon } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Alerts() {
  const alerts = [
    {
      id: 1,
      title: "Dust detected on panel",
      time: "2 mins ago",
      type: "warning",
      icon: AlertTriangle,
    },
    {
      id: 2,
      title: "Low power output",
      time: "15 mins ago",
      type: "critical",
      icon: AlertOctagon,
    },
    {
      id: 3,
      title: "System operating normally",
      time: "1 hour ago",
      type: "success",
      icon: Info,
    },
  ]

  return (
    <Card className="h-full bg-card/60 backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <BellIcon className="text-primary" size={20} />
          System Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-start gap-4 rounded-xl border border-border/50 bg-background/50 p-4 transition-all hover:bg-white/5">
              <div className={`mt-0.5 rounded-full p-1.5 ${alert.type === "warning" ? "bg-yellow-500/20 text-yellow-500" : alert.type === "critical" ? "bg-red-500/20 text-red-500" : "bg-green-500/20 text-green-500"}`}>
                <alert.icon size={16} />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{alert.title}</p>
                <p className="text-xs text-muted-foreground">{alert.time}</p>
              </div>
              <Badge variant={alert.type as any} className="capitalize">
                {alert.type}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function BellIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  )
}
