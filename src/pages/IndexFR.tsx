import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FlightDealCard } from "@/components/FlightDealCard";
import { AlertSubscription } from "@/components/AlertSubscription";
import { StatsSection } from "@/components/StatsSection";
import { LanguageSelector } from "@/components/LanguageSelector";
import { FlightDealsService, type FlightDeal } from "@/services/flightDealsService";
import { Search, Filter, Plane, Star, Zap } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const IndexFR = () => {
  const { toast } = useToast();
  const [deals, setDeals] = useState<FlightDeal[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [minDiscount, setMinDiscount] = useState(30);

  useEffect(() => {
    loadDeals();
  }, []);

  const loadDeals = async () => {
    try {
      setLoading(true);
      const dealsData = await FlightDealsService.getActiveDeals();
      setDeals(dealsData);
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de charger les aubaines",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredDeals = deals.filter(deal => {
    const matchesSearch = searchTerm === "" || 
      deal.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.origin.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiscount = deal.discount >= minDiscount;
    return matchesSearch && matchesDiscount;
  });

  const extremeDeals = deals.filter(deal => deal.discount >= 70);
  const greatDeals = deals.filter(deal => deal.discount >= 50 && deal.discount < 70);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl gradient-primary">
                <Plane className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Meilleurs Vols à Rabais</h1>
                <p className="text-sm text-muted-foreground">Aubaines de vols exceptionnelles</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSelector />
              <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                <Zap className="h-3 w-3 mr-1" />
                {deals.length} aubaines actives
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero Section */}
        <section className="text-center py-12 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl backdrop-blur-sm">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Aubaines de Vols Exceptionnelles
          </h2>
          <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            Découvrez des erreurs de prix et des promotions éclair avec des rabais de 30% à 90% 
            sur vos vols préférés
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Badge className="gradient-primary text-primary-foreground px-4 py-2">
              <Star className="h-4 w-4 mr-2" />
              Rabais jusqu'à 90%
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              <Zap className="h-4 w-4 mr-2" />
              Alertes en temps réel
            </Badge>
          </div>
        </section>

        {/* Stats Section */}
        <StatsSection />

        {/* Search and Filters */}
        <section className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par destination ou origine..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-card/80 backdrop-blur-sm"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Rabais min:</span>
            </div>
            <div className="flex gap-2">
              {[30, 50, 70].map(discount => (
                <Button
                  key={discount}
                  variant={minDiscount === discount ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMinDiscount(discount)}
                  className={minDiscount === discount ? "gradient-primary" : ""}
                >
                  {discount}%+
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Error Fares Section */}
        {extremeDeals.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-destructive/10">
                <Zap className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Erreurs de Prix Extrêmes</h3>
                <p className="text-muted-foreground">Rabais de 70% et plus - Quantités très limitées!</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {extremeDeals.map(deal => (
                <FlightDealCard key={deal.id} deal={deal} />
              ))}
            </div>
          </section>
        )}

        {/* Great Deals Section */}
        {greatDeals.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-warning/10">
                <Star className="h-5 w-5 text-warning" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Excellentes Aubaines</h3>
                <p className="text-muted-foreground">Rabais de 50% à 69% - Encore quelques places!</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {greatDeals.map(deal => (
                <FlightDealCard key={deal.id} deal={deal} />
              ))}
            </div>
          </section>
        )}

        {/* All Deals Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold">Toutes les Aubaines</h3>
              <p className="text-muted-foreground">
                {filteredDeals.length} aubaine{filteredDeals.length !== 1 ? 's' : ''} trouvée{filteredDeals.length !== 1 ? 's' : ''}
              </p>
            </div>
            <Button 
              onClick={loadDeals} 
              variant="outline"
              className="hover:bg-accent"
              disabled={loading}
            >
              {loading ? "Chargement..." : "Actualiser"}
            </Button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-muted/20 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : filteredDeals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDeals.map(deal => (
                <FlightDealCard key={deal.id} deal={deal} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Plane className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl font-medium text-muted-foreground">Aucune aubaine trouvée</p>
              <p className="text-muted-foreground">Essayez de modifier vos critères de recherche</p>
            </div>
          )}
        </section>

        {/* Newsletter Subscription */}
        <section className="py-8">
          <div className="max-w-2xl mx-auto">
            <AlertSubscription />
          </div>
        </section>
      </div>
    </div>
  );
};

export default IndexFR;