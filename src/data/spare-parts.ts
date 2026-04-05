export interface SparePart {
  id: string;
  name: string;
  category: string;
  vehicle: string;
  brand: string;
  price: number;
  rating: number;
  stock: number;
  image: string;
  description: string;
  features: string[];
}

export const spareParts: SparePart[] = [
  {
    id: "brake-pad-set",
    name: "Ceramic Brake Pad Set",
    category: "Braking",
    vehicle: "Sedan / Hatchback",
    brand: "Bosch",
    price: 2499,
    rating: 4.8,
    stock: 18,
    image: "https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=900&q=80",
    description: "Low-noise ceramic pads built for daily driving and clean braking performance.",
    features: ["Heat resistant", "Dust reduced", "Easy replacement"],
  },
  {
    id: "engine-oil-filter",
    name: "Premium Engine Oil Filter",
    category: "Engine Care",
    vehicle: "Universal Fit",
    brand: "Mobil",
    price: 699,
    rating: 4.6,
    stock: 34,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80",
    description: "High-flow filter media that helps protect engines during long service intervals.",
    features: ["Leak resistant", "Long service life", "OEM-compatible"],
  },
  {
    id: "led-headlamp-pair",
    name: "LED Headlamp Pair",
    category: "Lighting",
    vehicle: "SUV / Pickup",
    brand: "Philips",
    price: 4599,
    rating: 4.9,
    stock: 11,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    description: "Bright white projection lamps for safer night driving and sharper road visibility.",
    features: ["High lumen output", "Water resistant", "Plug and play"],
  },
  {
    id: "car-battery-65ah",
    name: "65Ah Maintenance-Free Battery",
    category: "Electrical",
    vehicle: "Sedan / SUV",
    brand: "Amaron",
    price: 6299,
    rating: 4.7,
    stock: 9,
    image: "https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=900&q=80",
    description: "Reliable cold-start power with sealed maintenance-free construction.",
    features: ["Fast start", "Long backup", "Warranty support"],
  },
  {
    id: "radiator-coolant",
    name: "Long-Life Radiator Coolant",
    category: "Cooling",
    vehicle: "Universal Fit",
    brand: "Castrol",
    price: 899,
    rating: 4.5,
    stock: 27,
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
    description: "Pre-mixed coolant designed to reduce corrosion and stabilize engine temperature.",
    features: ["Ready to use", "Anti-corrosion", "Extended protection"],
  },
  {
    id: "air-filter-pro",
    name: "Performance Air Filter",
    category: "Engine Care",
    vehicle: "Compact / Sedan",
    brand: "K&N",
    price: 1199,
    rating: 4.4,
    stock: 22,
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
    description: "Improves intake airflow while trapping dust for cleaner engine performance.",
    features: ["Washable design", "Improved airflow", "Strong frame"],
  },
  {
    id: "clutch-plate-kit",
    name: "Heavy Duty Clutch Plate Kit",
    category: "Transmission",
    vehicle: "Hatchback / Sedan",
    brand: "Valeo",
    price: 3899,
    rating: 4.6,
    stock: 14,
    image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=900&q=80",
    description: "Smooth clutch engagement kit designed for durability in city and highway use.",
    features: ["OEM fit", "Strong grip", "Low vibration"],
  },
  {
    id: "shock-absorber-front",
    name: "Front Shock Absorber Set",
    category: "Suspension",
    vehicle: "SUV / MPV",
    brand: "Monroe",
    price: 5299,
    rating: 4.7,
    stock: 10,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
    description: "Improves ride comfort and front-end stability on rough and uneven roads.",
    features: ["Gas charged", "Balanced handling", "Long service life"],
  },
];
