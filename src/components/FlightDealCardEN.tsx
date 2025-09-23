import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { type FlightDeal } from "@/services/flightDealsService";
import { Clock, MapPin, Plane, ExternalLink } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface FlightDealCardENProps {
  deal: FlightDeal;
}

export const FlightDealCardEN = ({ deal }: FlightDealCardENProps) => {
  const { toast } = useToast();

  const handleBookClick = () => {
    toast({
      title: "Redirecting to booking",
      description: `Opening ${deal.airline} booking page...`,
    });
    window.open(deal.bookingUrl, '_blank');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getDiscountColor = (discount: number) => {
    if (discount >= 70) return "bg-destructive text-destructive-foreground";
    if (discount >= 50) return "bg-warning text-warning-foreground";
    return "bg-success text-success-foreground";
  };

  const timeLeft = Math.ceil((new Date(deal.expiresAt).getTime() - new Date().getTime()) / (1000 * 60 * 60));

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20 bg-card/80 backdrop-blur-sm overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10">
              <Plane className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">{deal.airline}</p>
              <p className="text-xs text-muted-foreground">
                {deal.origin} → {deal.destination}
              </p>
            </div>
          </div>
          <Badge className={`${getDiscountColor(deal.discount)} font-bold text-xs px-2 py-1`}>
            -{deal.discount}%
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-2xl font-bold text-primary">${deal.price}</span>
            <span className="text-sm text-muted-foreground line-through">${deal.originalPrice}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">per person</p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground">Departure:</span>
            <span className="font-medium">{formatDate(deal.departure)}</span>
          </div>
          
          {deal.return && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3 w-3 text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground">Return:</span>
              <span className="font-medium">{formatDate(deal.return)}</span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground">Expires in:</span>
            <span className="font-medium text-warning">
              {timeLeft > 0 ? `${timeLeft}h` : 'Expired'}
            </span>
          </div>
        </div>

        {deal.discount >= 70 && (
          <div className="text-center p-3 bg-destructive/10 rounded-lg border border-destructive/20">
            <p className="text-xs font-medium text-destructive">⚡ PRICE ERROR</p>
            <p className="text-xs text-destructive/80">Book immediately!</p>
          </div>
        )}
      </CardContent>

      <CardFooter>
        <Button 
          onClick={handleBookClick}
          className="w-full gradient-primary hover:opacity-90 transition-opacity"
          size="sm"
        >
          <ExternalLink className="h-4 w-4 mr-2" />
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
};