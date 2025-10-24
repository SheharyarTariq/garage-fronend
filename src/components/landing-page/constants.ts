import { FilterOptionType } from "../common/types";

export const services = [
  { name: 'Cleaning', image: '/assets/landing-page/cleaning.svg' },
  { name: 'Carwash', image: '/assets/landing-page/carWash.svg' },
  { name: 'Car Electric', image: '/assets/landing-page/carElectric.svg' },
  { name: 'Air-Conditioning', image: '/assets/landing-page/airConditioning.svg' },
  { name: 'Light', image: '/assets/landing-page/light.svg' },
  { name: 'Battery', image: '/assets/landing-page/battery.svg' },
  { name: 'Sound Systems', image: '/assets/landing-page/sound.svg' },
  { name: 'Radiators', image: '/assets/landing-page/radiators.svg' },
  { name: 'Suspension', image: '/assets/landing-page/suspension.svg' },
];

const START_YEAR = 1990;
const CURRENT_YEAR = new Date().getFullYear();

export const yearOptions: FilterOptionType[] = Array.from(
  { length: CURRENT_YEAR - START_YEAR + 1 },
  (_, idx) => {
    const y = START_YEAR + idx;
    const s = String(y);
    return { value: s, label: s };
  }
);

export const blogPosts = [
  {
    id: 1,
    image: '/assets/landing-page/blog1.svg',
    tagKey: 'blogPosts.1.tag',
    author: 'Admin',
    date: '2023-11-22',
    titleKey: 'blogPosts.1.title',
  },
  {
    id: 2,
    image: '/assets/landing-page/blog2.svg',
    tagKey: 'blogPosts.2.tag',
    author: 'Admin',
    date: '2023-12-05',
    titleKey: 'blogPosts.2.title',
  },{
    id: 3,
    image: '/assets/landing-page/blog3.svg',
    tagKey: 'blogPosts.3.tag',
    author: 'Admin',
    date: '2023-12-05',
    titleKey: 'blogPosts.3.title',
  },
];


export const chooseUsItems = [
  {
    id: 1,
    icon: "/assets/landing-page/finance.svg",
    titleKey: "whyChooseUs.items.1.title",
    descriptionKey: "whyChooseUs.items.1.description",
  },
  {
    id: 2,
    icon: "/assets/landing-page/trust.svg",
    titleKey: "whyChooseUs.items.2.title",
    descriptionKey: "whyChooseUs.items.2.description",
  },
  {
    id: 3,
    icon: "/assets/landing-page/pricing.svg",
    titleKey: "whyChooseUs.items.3.title",
    descriptionKey: "whyChooseUs.items.3.description",
  },
  {
    id: 4,
    icon: "/assets/landing-page/service.svg",
    titleKey: "whyChooseUs.items.4.title",
    descriptionKey: "whyChooseUs.items.4.description",
  },
];

export const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 1440 },
    items: 10.5,
  },
  largeDesktop: {
    breakpoint: { max: 1440, min: 1290 },
    items: 9.5,
  },
  desktop: {
    breakpoint: { max: 1290, min: 900 },
    items: 8.5,
  },
  smallDesktop: {
    breakpoint: { max: 900, min: 800 },
    items: 7.5,
  },
  tablet: {
    breakpoint: { max: 800, min: 640 },
    items: 6.5,
  },
  smallTablet: {
    breakpoint: { max: 640, min: 500 },
    items: 5,
  },
  largeMobile: {
    breakpoint: { max: 500, min: 400 },
    items: 3.5,
  },
  mobile: {
    breakpoint: { max: 400, min: 0 },
    items: 3,
  },
};
