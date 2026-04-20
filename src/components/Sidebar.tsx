import { LayoutDashboard, History, BellRing, Settings } from "lucide-react"

export function Sidebar() {
  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: History, label: "History", active: false },
    { icon: BellRing, label: "Alerts", active: false },
    { icon: Settings, label: "Settings", active: false },
  ]

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card/50 backdrop-blur-xl">
      <div className="flex h-full flex-col px-4 py-8">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <LayoutDashboard size={20} />
          </div>
          <span className="text-xl font-bold tracking-wider">SOLARIS</span>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all hover:bg-white/10 ${
                item.active ? "bg-primary text-primary-foreground hover:bg-primary/90" : "text-muted-foreground"
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto px-4 text-xs text-muted-foreground">
          <p>© 2026 Solaris Systems.</p>
          <p>System v2.4.1</p>
        </div>
      </div>
    </aside>
  )
}
