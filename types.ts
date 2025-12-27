
export interface Plan {
  id: string;
  name: string;
  price: number;
  color: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
  webhookEvents: string[];
}

export interface ProrationResult {
  remainingCurrentPlanCredit: number;
  costNewPlanRemainder: number;
  totalDueNow: number;
  daysPassed: number;
  daysRemaining: number;
}
