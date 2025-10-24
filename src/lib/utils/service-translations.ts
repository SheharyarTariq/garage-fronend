/**
 * Service name to translation key mapping
 * Maps the exact service names from the API to their corresponding translation keys
 */
export const serviceNameToTranslationKey: Record<string, string> = {
  'Air Conditioning & Heating': 'airConditioningHeating',
  'Battery Service': 'batteryService',
  'Body Repair & Paint': 'bodyRepairPaint',
  'Brakes': 'brakes',
  'Cooling & Radiator System': 'coolingRadiatorSystem',
  'Dent Removal': 'dentRemoval',
  'Detailing & Car Wash': 'detailingCarWash',
  'Car Electricity': 'electrical',
  'Electronics & Multimedia': 'electronicsMultimedia',
  'Diagnostics': 'diagnostics',
  'Exhaust System': 'exhaustSystem',
  'Fuel System': 'fuelSystem',
  'General Maintenance': 'generalMaintenance',
  'Headlight Restoration': 'headlightRestoration',
  'Inspections & Emissions': 'inspectionsEmissions',
  'Oil & Fluid Service': 'oilFluidService',
  'Performance Upgrades': 'performanceUpgrades',
  'Sensors & Cameras': 'sensorsCameras',
  'Shop / Car Parts': 'shopCarParts',
  'Steering & Power Steering': 'steeringPowerSteering',
  'Suspension': 'suspension',
  'Tow Truck': 'towTruck',
  'Transmission Service': 'transmissionService',
  'Upholstery & Interior': 'upholsteryInterior',
  'Wheels Balancing & Alignment': 'wheelsBalancingAlignment',
  'Window Tinting': 'windowTinting',
  'Windshield & Glass': 'windshieldGlass'
};

/**
 * Get the translation key for a service name
 * @param serviceName - The service name from the API
 * @returns The translation key or the original service name if no mapping exists
 */
export const getServiceTranslationKey = (serviceName: string): string => {
  return serviceNameToTranslationKey[serviceName] || serviceName;
};
