export const TRANSPORT_FACTORS = {
  carKm: 0.192,
  publicTransitKm: 0.082,
  rideshareKm: 0.208,
  bikeKm: 0,
  walkKm: 0,
  flightKm: 0.255
};

export const ENERGY_FACTORS = {
  electricityKwh: 0.82,
  acHour: 1.35,
  waterLiter: 0.00035
};

export const LIFESTYLE_FACTORS = {
  vegan: 1.5,
  vegetarian: 2.2,
  pescatarian: 2.7,
  omnivore: 3.6,
  highMeat: 4.8
};

export const CONSUMPTION_FACTORS = {
  shoppingTrip: 4.2,
  wasteKg: 1.65
};

export const IMPACT_THRESHOLDS = {
  lowMonthlyKg: 100,
  moderateMonthlyKg: 225,
  highMonthlyKg: 375
};

export const RECOMMENDATION_IMPACTS = {
  transportOptimization: 0.18,
  energyEfficiency: 0.14,
  acReduction: 0.08,
  dietShift: 0.26,
  waterConservation: 0.04,
  shoppingReduction: 0.12,
  wasteReduction: 0.10
};
