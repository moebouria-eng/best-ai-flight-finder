// Service de simulation pour les aubaines de vols
// En production, ceci serait connecté à des APIs réelles de surveillance de vols

export interface FlightDeal {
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
  type: 'error_fare' | 'flash_sale' | 'promotion';
}

// Simulation de données d'aubaines réalistes
const generateMockDeals = (): FlightDeal[] => {
  const routes = [
    { origin: "YUL", destination: "CDG", destName: "Paris" },
    { origin: "YYZ", destination: "LHR", destName: "Londres" },
    { origin: "YVR", destination: "NRT", destName: "Tokyo" },
    { origin: "YUL", destination: "FCO", destName: "Rome" },
    { origin: "YYZ", destination: "LAX", destName: "Los Angeles" },
    { origin: "YOW", destination: "JFK", destName: "New York" },
    { origin: "YYC", destination: "AMS", destName: "Amsterdam" },
    { origin: "YUL", destination: "BCN", destName: "Barcelone" },
    { origin: "YVR", destination: "ICN", destName: "Séoul" },
    { origin: "YYZ", destination: "HNL", destName: "Honolulu" }
  ];

  const airlines = ["Air Canada", "WestJet", "Air France", "British Airways", "Lufthansa", "Emirates"];
  
  return routes.slice(0, 10).map((route, index) => {
    const originalPrice = Math.floor(Math.random() * 1500) + 500;
    const discountPercent = Math.floor(Math.random() * 60) + 30; // 30-90% discount
    const price = Math.floor(originalPrice * (1 - discountPercent / 100));
    
    const departureDate = new Date();
    departureDate.setDate(departureDate.getDate() + Math.floor(Math.random() * 180) + 30);
    
    const returnDate = new Date(departureDate);
    returnDate.setDate(returnDate.getDate() + Math.floor(Math.random() * 14) + 3);
    
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + Math.floor(Math.random() * 48) + 1);

    return {
      id: `deal-${index + 1}`,
      origin: route.origin,
      destination: route.destination,
      departure: departureDate.toISOString(),
      return: Math.random() > 0.3 ? returnDate.toISOString() : undefined,
      price,
      originalPrice,
      discount: discountPercent,
      airline: airlines[Math.floor(Math.random() * airlines.length)],
      expiresAt: expiresAt.toISOString(),
      bookingUrl: `https://www.example-booking.com/book/${route.origin}-${route.destination}`,
      type: discountPercent >= 70 ? 'error_fare' : discountPercent >= 50 ? 'flash_sale' : 'promotion'
    };
  });
};

export class FlightDealsService {
  private static deals: FlightDeal[] = generateMockDeals();

  static async getActiveDeals(): Promise<FlightDeal[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Filter out expired deals
    const now = new Date();
    const activeDeals = this.deals.filter(deal => new Date(deal.expiresAt) > now);
    
    // Regenerate deals if all expired
    if (activeDeals.length === 0) {
      this.deals = generateMockDeals();
      return this.deals;
    }
    
    return activeDeals;
  }

  static async getDealsByDiscount(minDiscount: number): Promise<FlightDeal[]> {
    const activeDeals = await this.getActiveDeals();
    return activeDeals.filter(deal => deal.discount >= minDiscount);
  }

  static async getErrorFares(): Promise<FlightDeal[]> {
    const activeDeals = await this.getActiveDeals();
    return activeDeals.filter(deal => deal.type === 'error_fare');
  }

  static async searchDeals(params: {
    origin?: string;
    destination?: string;
    minDiscount?: number;
  }): Promise<FlightDeal[]> {
    const activeDeals = await this.getActiveDeals();
    
    return activeDeals.filter(deal => {
      if (params.origin && deal.origin !== params.origin) return false;
      if (params.destination && deal.destination !== params.destination) return false;
      if (params.minDiscount && deal.discount < params.minDiscount) return false;
      return true;
    });
  }

  static async getStats() {
    const activeDeals = await this.getActiveDeals();
    
    return {
      totalDeals: activeDeals.length,
      averageDiscount: Math.round(
        activeDeals.reduce((sum, deal) => sum + deal.discount, 0) / activeDeals.length
      ),
      averageSavings: Math.round(
        activeDeals.reduce((sum, deal) => sum + (deal.originalPrice - deal.price), 0) / activeDeals.length
      ),
      errorFares: activeDeals.filter(deal => deal.type === 'error_fare').length,
      topDiscount: Math.max(...activeDeals.map(deal => deal.discount))
    };
  }
}