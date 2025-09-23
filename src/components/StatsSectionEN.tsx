import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingDown, Users, Clock, Zap } from "lucide-react";

export const StatsSectionEN = () => {
  const [stats, setStats] = useState({
    activeDeals: 0,
    avgDiscount: 0,
    extremeDeals: 0,
    subscribers: 0
  });

  useEffect(() => {
    // Simulate loading stats with animation
    const timer = setTimeout(() => {
      setStats({
        activeDeals: 10,
        avgDiscount: 62.3,
        extremeDeals: 2,
        subscribers: 15420
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const statItems = [
    {
      icon: Zap,
      label: "Active Deals",
      value: stats.activeDeals,
      suffix: "",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: TrendingDown,
      label: "Avg. Discount",
      value: stats.avgDiscount,
      suffix: "%",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      icon: Clock,
      label: "Extreme Deals",
      value: stats.extremeDeals,
      suffix: "",
      color: "text-destructive",
      bgColor: "bg-destructive/10"
    },
    {
      icon: Users,
      label: "Subscribers",
      value: stats.subscribers,
      suffix: "",
      color: "text-accent",
      bgColor: "bg-accent/10"
    }
  ];

  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {statItems.map(({ icon: Icon, label, value, suffix, color, bgColor }, index) => (
        <Card key={index} className="bg-card/80 backdrop-blur-sm hover:bg-card/90 transition-colors">
          <CardContent className="p-4 text-center">
            <div className={`inline-flex p-2 rounded-lg ${bgColor} mb-2`}>
              <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <div className="text-2xl font-bold mb-1">
              {value > 0 ? `${value.toLocaleString()}${suffix}` : "..."}
            </div>
            <div className="text-xs text-muted-foreground font-medium">
              {label}
            </div>
            {index === 2 && value > 0 && (
              <Badge variant="outline" className="mt-2 text-xs bg-destructive/10 text-destructive border-destructive/20">
                70%+ OFF
              </Badge>
            )}
          </CardContent>
        </Card>
      ))}
    </section>
  );
};