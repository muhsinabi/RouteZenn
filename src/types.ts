export interface MobilityInsights {
  trafficPrediction: string;
  routeOptimizations: string[];
  publicTransportTips: string[];
  safetyAlerts: string[];
  nearbyServices?: {
    name: string;
    type: string;
    address: string;
    rating?: string;
    description?: string;
  }[];
  summary: string;
}

export interface TrafficData {
  time: string;
  congestion: number;
}
