import { routes } from "@/lib/utils/routes";
import { CityOption, MenuItem } from "./types";
import { Variants, easeIn, easeOut } from "framer-motion";

export const countryOptions = [
  { value: 'BE', label: 'Belgium' },
  { value: 'CO', label: 'Colombia' },
  { value: 'MX', label: 'Mexico' },
  { value: 'ES', label: 'Spain' },
  { value: 'US', label: 'United States' },
];

export const allCountryOptions = [
  { value: '', label: 'All' },
  { value: 'BE', label: 'Belgium' },
  { value: 'CO', label: 'Colombia' },
  { value: 'MX', label: 'Mexico' },
  { value: 'ES', label: 'Spain' },
  { value: 'US', label: 'United States' },
];

export const citiesByCountry: Record<string, CityOption[]> = {
  UK: [
    { value: 'Birmingham', label: 'Birmingham', latitude: 52.4862, longitude: -1.8904 },
    { value: 'Bradford', label: 'Bradford', latitude: 53.795, longitude: -1.759 },
    { value: 'Bristol', label: 'Bristol', latitude: 51.4545, longitude: -2.5879 },
    { value: 'Coventry', label: 'Coventry', latitude: 52.4068, longitude: -1.5197 },
    { value: 'Derby', label: 'Derby', latitude: 52.9225, longitude: -1.4746 },
    { value: 'Kingston upon Hull', label: 'Hull', latitude: 53.7457, longitude: -0.3367 },
    { value: 'Leeds', label: 'Leeds', latitude: 53.8008, longitude: -1.5491 },
    { value: 'Leicester', label: 'Leicester', latitude: 52.6369, longitude: -1.1398 },
    { value: 'Liverpool', label: 'Liverpool', latitude: 53.4084, longitude: -2.9916 },
    { value: 'London', label: 'London', latitude: 51.5074, longitude: -0.1278 },
    { value: 'Luton', label: 'Luton', latitude: 51.8787, longitude: -0.4201 },
    { value: 'Manchester', label: 'Manchester', latitude: 53.4808, longitude: -2.2426 },
    { value: 'Newcastle', label: 'Newcastle', latitude: 54.9784, longitude: -1.6174 },
    { value: 'Nottingham', label: 'Nottingham', latitude: 52.9548, longitude: -1.1581 },
    { value: 'Portsmouth', label: 'Portsmouth', latitude: 50.8198, longitude: -1.088 },
    { value: 'Reading', label: 'Reading', latitude: 51.4543, longitude: -0.9781 },
    { value: 'Sheffield', label: 'Sheffield', latitude: 53.3811, longitude: -1.4701 },
    { value: 'Southampton', label: 'Southampton', latitude: 50.9097, longitude: -1.4044 },
    { value: 'Stoke-on-Trent', label: 'Stoke-on-Trent', latitude: 53.0027, longitude: -2.1794 },
    { value: 'Wolverhampton', label: 'Wolverhampton', latitude: 52.5862, longitude: -2.1286 },
  ],
  
  US: [
    { value: 'Austin', label: 'Austin', latitude: 30.2672, longitude: -97.7431 },
    { value: 'Charlotte', label: 'Charlotte', latitude: 35.2271, longitude: -80.8431 },
    { value: 'Chicago', label: 'Chicago', latitude: 41.8781, longitude: -87.6298 },
    { value: 'Columbus', label: 'Columbus', latitude: 39.9612, longitude: -82.9988 },
    { value: 'Dallas', label: 'Dallas', latitude: 32.7767, longitude: -96.797 },
    { value: 'Denver', label: 'Denver', latitude: 39.7392, longitude: -104.9903 },
    { value: 'Fort Worth', label: 'Fort Worth', latitude: 32.7555, longitude: -97.3308 },
    { value: 'Houston', label: 'Houston', latitude: 29.7604, longitude: -95.3698 },
    { value: 'Indianapolis', label: 'Indianapolis', latitude: 39.7684, longitude: -86.1581 },
    { value: 'Jacksonville', label: 'Jacksonville', latitude: 30.3322, longitude: -81.6557 },
    { value: 'Los Angeles', label: 'Los Angeles', latitude: 34.0522, longitude: -118.2437 },
    { value: 'Miami', label: 'Miami', latitude: 25.7617, longitude: -80.1918 },
    { value: 'New York', label: 'New York', latitude: 40.7128, longitude: -74.006 },
    { value: 'Philadelphia', label: 'Philadelphia', latitude: 39.9526, longitude: -75.1652 },
    { value: 'Phoenix', label: 'Phoenix', latitude: 33.4484, longitude: -112.074 },
    { value: 'San Antonio', label: 'San Antonio', latitude: 29.4241, longitude: -98.4936 },
    { value: 'San Diego', label: 'San Diego', latitude: 32.7157, longitude: -117.1611 },
    { value: 'San Francisco', label: 'San Francisco', latitude: 37.7749, longitude: -122.4194 },
    { value: 'San Jose', label: 'San Jose', latitude: 37.3382, longitude: -121.8863 },
    { value: 'Seattle', label: 'Seattle', latitude: 47.6062, longitude: -122.3321 },
    { value: 'Washington', label: 'Washington', latitude: 38.9072, longitude: -77.0369 },
  ],
  
  BE: [
    { value: 'Aalst', label: 'Aalst', latitude: 50.936, longitude: 4.0355 },
    { value: 'Antwerp', label: 'Antwerp', latitude: 51.2194, longitude: 4.4025 },
    { value: 'Bruges', label: 'Bruges', latitude: 51.2093, longitude: 3.2247 },
    { value: 'Brussels', label: 'Brussels', latitude: 50.8503, longitude: 4.3517 },
    { value: 'Charleroi', label: 'Charleroi', latitude: 50.4114, longitude: 4.4447 },
    { value: 'Genk', label: 'Genk', latitude: 50.965, longitude: 5.5005 },
    { value: 'Ghent', label: 'Ghent', latitude: 51.0543, longitude: 3.7174 },
    { value: 'Hasselt', label: 'Hasselt', latitude: 50.9307, longitude: 5.3324 },
    { value: 'Kortrijk', label: 'Kortrijk', latitude: 50.8276, longitude: 3.2649 },
    { value: 'La Louvière', label: 'La Louvière', latitude: 50.474, longitude: 4.1879 },
    { value: 'Leuven', label: 'Leuven', latitude: 50.8796, longitude: 4.7009 },
    { value: 'Liège', label: 'Liège', latitude: 50.6326, longitude: 5.5797 },
    { value: 'Mechelen', label: 'Mechelen', latitude: 51.0259, longitude: 4.4776 },
    { value: 'Mons', label: 'Mons', latitude: 50.4542, longitude: 3.95 },
    { value: 'Namur', label: 'Namur', latitude: 50.4674, longitude: 4.8718 },
    { value: 'Ostend', label: 'Ostend', latitude: 51.231, longitude: 2.9126 },
    { value: 'Roeselare', label: 'Roeselare', latitude: 50.946, longitude: 3.1226 },
    { value: 'Seraing', label: 'Seraing', latitude: 50.6065, longitude: 5.5201 },
    { value: 'Sint-Niklaas', label: 'Sint-Niklaas', latitude: 51.165, longitude: 4.1437 },
    { value: 'Tournai', label: 'Tournai', latitude: 50.605, longitude: 3.3878 },
  ],
  
  MX: [
    { value: 'Aguascalientes', label: 'Aguascalientes', latitude: 21.8853, longitude: -102.2916 },
    { value: 'Cancún', label: 'Cancún', latitude: 21.1619, longitude: -86.8515 },
    { value: 'Chihuahua', label: 'Chihuahua', latitude: 28.6353, longitude: -106.0889 },
    { value: 'Ciudad Juárez', label: 'Ciudad Juárez', latitude: 31.6904, longitude: -106.4245 },
    { value: 'Culiacán', label: 'Culiacán', latitude: 24.8091, longitude: -107.394 },
    { value: 'Ecatepec', label: 'Ecatepec', latitude: 19.6011, longitude: -99.0506 },
    { value: 'Guadalajara', label: 'Guadalajara', latitude: 20.6597, longitude: -103.3496 },
    { value: 'Hermosillo', label: 'Hermosillo', latitude: 29.0729, longitude: -110.9559 },
    { value: 'León', label: 'León', latitude: 21.1619, longitude: -101.686 },
    { value: 'Mérida', label: 'Mérida', latitude: 20.9674, longitude: -89.5926 },
    { value: 'Mexico City', label: 'Mexico City', latitude: 19.4326, longitude: -99.1332 },
    { value: 'Monterrey', label: 'Monterrey', latitude: 25.6866, longitude: -100.3161 },
    { value: 'Morelia', label: 'Morelia', latitude: 19.706, longitude: -101.195 },
    { value: 'Puebla', label: 'Puebla', latitude: 19.0414, longitude: -98.2063 },
    { value: 'Querétaro', label: 'Querétaro', latitude: 20.5888, longitude: -100.3899 },
    { value: 'Saltillo', label: 'Saltillo', latitude: 25.4383, longitude: -100.9737 },
    { value: 'San Luis Potosí', label: 'San Luis Potosí', latitude: 22.1565, longitude: -100.9855 },
    { value: 'Tampico', label: 'Tampico', latitude: 22.2202778, longitude: -97.8486111 },
    { value: 'Tijuana', label: 'Tijuana', latitude: 32.5149, longitude: -117.0382 },
    { value: 'Toluca', label: 'Toluca', latitude: 19.2826, longitude: -99.6557 },
    { value: 'Zapopan', label: 'Zapopan', latitude: 20.7236, longitude: -103.3848 },
  ],
  

  CO: [
    { value: 'Armenia', label: 'Armenia', latitude: 4.5339, longitude: -75.6811 },
    { value: 'Barranquilla', label: 'Barranquilla', latitude: 10.9685, longitude: -74.7813 },
    { value: 'Bogotá', label: 'Bogotá', latitude: 4.711, longitude: -74.0721 },
    { value: 'Bucaramanga', label: 'Bucaramanga', latitude: 7.1254, longitude: -73.1198 },
    { value: 'Cali', label: 'Cali', latitude: 3.4516, longitude: -76.532 },
    { value: 'Cartagena', label: 'Cartagena', latitude: 10.391, longitude: -75.4794 },
    { value: 'Cúcuta', label: 'Cúcuta', latitude: 7.8942, longitude: -72.505 },
    { value: 'Ibagué', label: 'Ibagué', latitude: 4.4389, longitude: -75.2322 },
    { value: 'Manizales', label: 'Manizales', latitude: 5.0689, longitude: -75.5174 },
    { value: 'Medellín', label: 'Medellín', latitude: 6.2442, longitude: -75.5812 },
    { value: 'Montería', label: 'Montería', latitude: 8.7479, longitude: -75.8814 },
    { value: 'Neiva', label: 'Neiva', latitude: 2.9359, longitude: -75.289 },
    { value: 'Pasto', label: 'Pasto', latitude: 1.2136, longitude: -77.2811 },
    { value: 'Pereira', label: 'Pereira', latitude: 4.8087, longitude: -75.6906 },
    { value: 'Popayán', label: 'Popayán', latitude: 2.4448, longitude: -76.6147 },
    { value: 'Riohacha', label: 'Riohacha', latitude: 11.5444, longitude: -72.9072 },
    { value: 'Santa Marta', label: 'Santa Marta', latitude: 11.2408, longitude: -74.199 },
    { value: 'Sincelejo', label: 'Sincelejo', latitude: 9.3047, longitude: -75.3978 },
    { value: 'Valledupar', label: 'Valledupar', latitude: 10.4631, longitude: -73.2532 },
    { value: 'Villavicencio', label: 'Villavicencio', latitude: 4.15, longitude: -73.6333 },
  ],
  

  ES: [
    { value: 'A Coruña', label: 'A Coruña', latitude: 43.3623, longitude: -8.4115 },
    { value: 'Alicante', label: 'Alicante', latitude: 38.3452, longitude: -0.481 },
    { value: 'Barcelona', label: 'Barcelona', latitude: 41.3851, longitude: 2.1734 },
    { value: 'Bilbao', label: 'Bilbao', latitude: 43.263, longitude: -2.935 },
    { value: 'Córdoba', label: 'Córdoba', latitude: 37.8882, longitude: -4.7794 },
    { value: 'Elche', label: 'Elche', latitude: 38.2699, longitude: -0.7126 },
    { value: 'Gijón', label: 'Gijón', latitude: 43.5322, longitude: -5.6611 },
    { value: 'Granada', label: 'Granada', latitude: 37.1773, longitude: -3.5986 },
    { value: 'Hospitalet', label: 'Hospitalet', latitude: 41.3662, longitude: 2.1169 },
    { value: 'Las Palmas', label: 'Las Palmas', latitude: 28.1235, longitude: -15.4363 },
    { value: 'Madrid', label: 'Madrid', latitude: 40.4168, longitude: -3.7038 },
    { value: 'Málaga', label: 'Málaga', latitude: 36.7213, longitude: -4.4214 },
    { value: 'Murcia', label: 'Murcia', latitude: 37.9834, longitude: -1.1299 },
    { value: 'Palma', label: 'Palma', latitude: 39.5696, longitude: 2.6502 },
    { value: 'Seville', label: 'Seville', latitude: 37.3891, longitude: -5.9845 },
    { value: 'Valencia', label: 'Valencia', latitude: 39.4699, longitude: -0.3763 },
    { value: 'Valladolid', label: 'Valladolid', latitude: 41.6528, longitude: -4.7244 },
    { value: 'Vigo', label: 'Vigo', latitude: 42.2406, longitude: -8.7207 },
    { value: 'Vitoria-Gasteiz', label: 'Vitoria-Gasteiz', latitude: 42.8467, longitude: -2.6716 },
    { value: 'Zaragoza', label: 'Zaragoza', latitude: 41.6488, longitude: -0.8891 },
  ],
};

export const initialPostGarageData = {
  name: '',
  type: '',
  phone_number: '',
  whatsapp_number: '',
  email: '',
  tax_number: '',
  location: {
    address: '',
    city: '',
    state: '',
    postal_code: '',
    latitude: 31.23232323,
    longitude: 73.23234243,
  },
  open_time: '09:00',
  opening_hours: [
    {
      day_of_week: null,
      start_time: "",
      end_time: ""
    }
  ],
  close_time: '18:00',
  description: '<h4>Mi Taller Premium Garage – Executive Car Service</h4><br/><p>Mi Taller Premium Garage offers top-tier automotive services for cars, bikes, and electric vehicles. The garage is equipped with modern tools, diagnostic systems, and experienced technicians. Customers enjoy seamless booking, free Wi-Fi in the waiting area, and a comfortable lounge with city views.</p><br/><h4>Reliable Auto Care:</h4><br/><p>Mi Taller Premium Garage – Executive Car Service in Lahore offers top-tier automotive services for cars, bikes, and electric vehicles. The garage is equipped with modern tools, diagnostic systems, and experienced technicians. Customers enjoy seamless booking, free Wi-Fi in the waiting area, and a comfortable lounge with city views.</p><br/><h4>Prime Location:</h4><br/><p>Conveniently located 7 km from Allama Iqbal International Airport, the garage is close to Packages Mall (5 km), Gaddafi Stadium (11 km), and major service roads. Nearby points of interest include Army Museum Lahore and Ayub Stadium, making it easy to plan your visit around errands.<br /><em>Distance estimates in this description are calculated using © OpenStreetMap.</em></p>',
  highlights: 'Facilities Include<br/>🔇 Located on a quiet street for hassle-free entry/exit<br/>🌆 City view lounge for guests waiting during long services<br/>🏞️ Open-air terrace or rooftop waiting area (select garages)<br/>🅿️ Free private parking available on-site',
  is_universal: true,
  vehicle_makes: [],
  services: [],
  images: [] as File[]
}

export const containerStyle = { width: '100%', height: '18rem', borderRadius: '6px' };

//Framer motion for small screen hamburger menu
export const variants: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.2, ease: easeIn },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.2, ease: easeIn },
  },
};

export const roleMenuItems: Record<string, MenuItem[]> = {
  admin: [
    { label: "Dashboard", href: routes.ui.adminDashboard },
    { label: "Advertisements", href: routes.ui.adminAdvertisement },
    { label: "Users", href: routes.ui.adminUsers },
  ],
  customer: [
    { label: "Dashboard", href: routes.ui.userDashboard },
    { label: "Add Vehicle", href: routes.ui.userVehicle },
    { label: "Profile", href: routes.ui.userProfile },
  ],
  workshop_owner: [
    { label: "Dashboard", href: routes.ui.garageDashboard },
    { label: "Add Garage", href: routes.ui.garageForm },
    { label: "Profile", href: routes.ui.garageProfile },
  ],
};

export const globalMenuItems: MenuItem[] = [
  { label: "Home", href: routes.ui.root },
];
