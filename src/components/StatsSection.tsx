import { Card, CardContent } from "@/components/ui/card";
import { TrendingDown, Users, Plane, DollarSign } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  trend?: string;
}

function StatCard({ icon, title, value, description, trend }: StatCardProps) {
  return (
    <Card className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-primary">{value}</p>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
            {trend && (
              <p className="text-xs text-success mt-1 font-medium">{trend}</p>
            )}
          </div>
          <div className="p-3 rounded-xl gradient-primary">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function StatsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        icon={<TrendingDown className="h-6 w-6 text-primary-foreground" />}
        title="Rabais moyen"
        value="62.3%"
        description="Cette semaine"
        trend="↑ +5.2% vs semaine dernière"
      />
      
      <StatCard
        icon={<Plane className="h-6 w-6 text-primary-foreground" />}
        title="Aubaines actives"
        value="10"
        description="Disponibles maintenant"
        trend="↑ 3 nouvelles aujourd'hui"
      />
      
      <StatCard
        icon={<Users className="h-6 w-6 text-primary-foreground" />}
        title="Abonnés alertés"
        value="2,847"
        description="Ce mois-ci"
        trend="↑ +234 nouveaux abonnés"
      />
      
      <StatCard
        icon={<DollarSign className="h-6 w-6 text-primary-foreground" />}
        title="Économies moyennes"
        value="$1,249"
        description="Par réservation"
        trend="↑ Maximum: $2,830"
      />
    </div>
  );
}