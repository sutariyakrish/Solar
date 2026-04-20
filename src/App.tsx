import { useState, useEffect } from "react"
import { Sidebar } from "@/components/Sidebar"
import { MetricCard } from "@/components/MetricCard"
import { Charts } from "@/components/Charts"
import { Alerts } from "@/components/Alerts"
import { Zap, Activity, Battery, Sun, Thermometer, Droplets, ShieldAlert, Wind } from "lucide-react"

export default function App() {
  const [metrics, setMetrics] = useState({
    voltage: 24.5,
    current: 4.2,
    power: 102.9,
    lux: 45000,
    temperature: 32.5,
    humidity: 45,
    obstacle: "Clear",
    dust: "Clean",
  })

  // Pre-fill initial chart data
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    // Generate initial history
    const initialData = []
    const now = new Date()
    for (let i = 10; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 3000)
      initialData.push({
        time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        power: 95 + Math.random() * 15,
        lux: 40000 + Math.random() * 10000,
        voltage: 23 + Math.random() * 3,
        current: 3.5 + Math.random() * 2,
        temperature: 30 + Math.random() * 5,
        humidity: 40 + Math.random() * 10,
      })
    }
    setChartData(initialData)

    const interval = setInterval(() => {
      setMetrics((prev) => {
        const newVoltage = prev.voltage + (Math.random() - 0.5) * 0.5
        const newCurrent = prev.current + (Math.random() - 0.5) * 0.3
        
        return {
          voltage: Number(newVoltage.toFixed(1)),
          current: Number(newCurrent.toFixed(1)),
          power: Number((newVoltage * newCurrent).toFixed(1)),
          lux: Math.floor(prev.lux + (Math.random() - 0.5) * 1000),
          temperature: Number((prev.temperature + (Math.random() - 0.5) * 0.2).toFixed(1)),
          humidity: Math.floor(prev.humidity + (Math.random() - 0.5) * 2),
          obstacle: Math.random() > 0.95 ? "Detected" : "Clear",
          dust: Math.random() > 0.9 ? "Dust Detected" : "Clean",
        }
      })

      setChartData((prev) => {
        const newData = [...prev.slice(1)]
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        
        // Use the newly calculated metrics to sync chart
        setMetrics((latestMetrics) => {
          newData.push({
            time,
            power: latestMetrics.power,
            lux: latestMetrics.lux,
            voltage: latestMetrics.voltage,
            current: latestMetrics.current,
            temperature: latestMetrics.temperature,
            humidity: latestMetrics.humidity,
          })
          return latestMetrics
        })
        return newData
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground flex dark">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard overview</h1>
          <p className="text-muted-foreground mt-1">Real-time solar panel analytics</p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <MetricCard
            title="Voltage"
            value={metrics.voltage}
            unit="V"
            icon={Zap}
            status={metrics.voltage < 22 ? "warning" : "normal"}
          />
          <MetricCard
            title="Current"
            value={metrics.current}
            unit="A"
            icon={Activity}
            status={metrics.current > 6 ? "warning" : "normal"}
          />
          <MetricCard
            title="Power"
            value={metrics.power}
            unit="W"
            icon={Battery}
            status={metrics.power < 50 ? "critical" : "normal"}
          />
          <MetricCard
            title="Lux"
            value={metrics.lux}
            unit="lx"
            icon={Sun}
            status="normal"
          />
          <MetricCard
            title="Temperature"
            value={metrics.temperature}
            unit="°C"
            icon={Thermometer}
            status={metrics.temperature > 40 ? "warning" : "normal"}
          />
          <MetricCard
            title="Humidity"
            value={metrics.humidity}
            unit="%"
            icon={Droplets}
            status="normal"
          />
          <MetricCard
            title="Obstacle Status"
            value={metrics.obstacle}
            unit=""
            icon={ShieldAlert}
            status={metrics.obstacle === "Detected" ? "critical" : "normal"}
          />
          <MetricCard
            title="Dust Status"
            value={metrics.dust}
            unit=""
            icon={Wind}
            status={metrics.dust === "Dust Detected" ? "warning" : "normal"}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Charts data={chartData} />
          </div>
          <div>
            <Alerts />
          </div>
        </div>
      </main>
    </div>
  )
}
