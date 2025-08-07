import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plane, Clock, MapPin, Percent } from "lucide-react";

interface FlightDeal {
  id: string;
  origin: string;
  destination: string;
  departure: string;
  return?: string;
  price: number;
  originalPrice: number;
  discount: number;
  airline: string;
  expiresAt: string;
  bookingUrl: string;
}

interface FlightDealCardProps {
  deal: FlightDeal;
}

export function FlightDealCard({ deal }: FlightDealCardProps) {
  const discountColor = deal.discount >= 70 ? "text-destructive" : 
                       deal.discount >= 50 ? "text-warning" : "text-success";
  
  const timeLeft = new Date(deal.expiresAt).getTime() - Date.now();
  const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-0 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <Plane className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{deal.origin} → {deal.destination}</h3>
              <p className="text-sm text-muted-foreground">{deal.airline}</p>
            </div>
          </div>
          <Badge variant="destructive" className={`${discountColor} bg-destructive/10 hover:bg-destructive/20 text-destructive border-destructive/20`}>
            <Percent className="h-3 w-3 mr-1" />
            -{deal.discount}%
          </Badge>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>Départ: {new Date(deal.departure).toLocaleDateString('fr-FR')}</span>
          </div>
          
          {deal.return && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Retour: {new Date(deal.return).toLocaleDateString('fr-FR')}</span>
            </div>
          )}
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span className={hoursLeft <= 6 ? "text-destructive font-medium" : ""}>
              Expire dans {hoursLeft}h
            </span>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">${deal.price}</span>
              <span className="text-sm text-muted-foreground line-through">${deal.originalPrice}</span>
            </div>
            <p className="text-xs text-muted-foreground">par personne</p>
          </div>
          
          <Button 
            className="gradient-primary hover:opacity-90 transition-opacity"
            onClick={() => window.open(deal.bookingUrl, '_blank')}
          >
            Réserver
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}