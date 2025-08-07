import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Bell, Mail, Percent, MapPin } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface SubscriptionForm {
  email: string;
  departures: string[];
  destinations: string[];
  minDiscount: number;
}

const popularDepartures = [
  { code: "YUL", name: "Montréal" },
  { code: "YYZ", name: "Toronto" },
  { code: "YVR", name: "Vancouver" },
  { code: "YOW", name: "Ottawa" },
  { code: "YYC", name: "Calgary" }
];

const popularDestinations = [
  { code: "CDG", name: "Paris" },
  { code: "LHR", name: "Londres" },
  { code: "FCO", name: "Rome" },
  { code: "NRT", name: "Tokyo" },
  { code: "LAX", name: "Los Angeles" },
  { code: "JFK", name: "New York" }
];

export function AlertSubscription() {
  const { toast } = useToast();
  const [form, setForm] = useState<SubscriptionForm>({
    email: "",
    departures: [],
    destinations: [],
    minDiscount: 30
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Alerte créée avec succès!",
      description: `Vous recevrez des notifications pour les aubaines de ${form.minDiscount}% et plus.`,
    });

    setIsSubmitting(false);
    setForm({
      email: "",
      departures: [],
      destinations: [],
      minDiscount: 30
    });
  };

  const toggleSelection = (item: string, array: string[], setter: (value: string[]) => void) => {
    if (array.includes(item)) {
      setter(array.filter(i => i !== item));
    } else {
      setter([...array, item]);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-card to-card/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <div className="p-2 rounded-lg gradient-primary">
            <Bell className="h-5 w-5 text-primary-foreground" />
          </div>
          Créer une alerte personnalisée
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="votre@email.com"
              required
              className="bg-background/50"
            />
          </div>

          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Aéroports de départ
            </Label>
            <div className="flex flex-wrap gap-2">
              {popularDepartures.map((airport) => (
                <Badge
                  key={airport.code}
                  variant={form.departures.includes(airport.code) ? "default" : "outline"}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    form.departures.includes(airport.code) 
                      ? "gradient-primary text-primary-foreground" 
                      : "hover:bg-accent"
                  }`}
                  onClick={() => toggleSelection(
                    airport.code, 
                    form.departures, 
                    (departures) => setForm({ ...form, departures })
                  )}
                >
                  {airport.code} - {airport.name}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label>Destinations favorites</Label>
            <div className="flex flex-wrap gap-2">
              {popularDestinations.map((destination) => (
                <Badge
                  key={destination.code}
                  variant={form.destinations.includes(destination.code) ? "default" : "outline"}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    form.destinations.includes(destination.code) 
                      ? "gradient-primary text-primary-foreground" 
                      : "hover:bg-accent"
                  }`}
                  onClick={() => toggleSelection(
                    destination.code, 
                    form.destinations, 
                    (destinations) => setForm({ ...form, destinations })
                  )}
                >
                  {destination.code} - {destination.name}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Percent className="h-4 w-4" />
              Rabais minimum
            </Label>
            <Select 
              value={form.minDiscount.toString()} 
              onValueChange={(value) => setForm({ ...form, minDiscount: parseInt(value) })}
            >
              <SelectTrigger className="bg-background/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30% - Bonnes aubaines</SelectItem>
                <SelectItem value="50">50% - Excellentes aubaines</SelectItem>
                <SelectItem value="70">70% - Aubaines exceptionnelles</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            type="submit" 
            className="w-full gradient-primary hover:opacity-90 transition-opacity"
            disabled={isSubmitting || !form.email || form.departures.length === 0}
          >
            {isSubmitting ? "Création..." : "Créer l'alerte"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}