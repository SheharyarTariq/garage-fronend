import { config } from "../../../../config";

interface AddressComponent {
  long_name: string;
  short_name: string;
  types: string[];
}
interface GeocodeResult {
  address_components: AddressComponent[];
}
interface GeocodeResponse {
  results: GeocodeResult[];
}

export const getCountryFromLatLng = async (
  lat: number,
  lng: number
): Promise<string> => {
  const response = await fetch(
    `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${config.apiGoogle}`
  );
  const data: GeocodeResponse = await response.json();

  if (!data.results || data.results.length === 0) {
    return "ES";
  }

  const countryComponent = data.results[0].address_components.find(
    (component: AddressComponent) => component.types.includes("country")
  );

  let countryCode = countryComponent?.short_name || "ES";

  if (countryCode === "GB") {
    countryCode = "UK";
  }

  const allowedCountries = ["MX", "CO", "BE", "US", "UK", "ES"];

  return allowedCountries.includes(countryCode) ? countryCode : "ES";
};
