export interface Zone {
  id: string;
  name: string;
  label: string;
  price: number;
  available: number;
  color: string;
}

export interface Event {
  id: string;
  artist: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  image: string;
  zones: Zone[];
}

export const events: Event[] = [
  {
    id: 'bodyslam-2025',
    artist: 'BODYSLAM',
    title: 'THE NEXT ERA',
    subtitle: 'CONCERT 2025',
    date: '12 ก.ค. 2568',
    time: '19:00 น.',
    venue: 'IMPACT ARENA, MUANG THONG THANI',
    image: '/events/bodyslam.jpg',
    zones: [
      { id: 'zone-3500', name: 'Zone C1 / Front Wings', label: 'C1', price: 3500, available: 120, color: '#2323f0' },
      { id: 'zone-3000', name: 'Zone C2', label: 'C2', price: 3000, available: 85,  color: '#ffe600' },
      { id: 'zone-2500', name: 'Zone L1A / R1A', label: 'L1A', price: 2500, available: 160, color: '#ff9500' },
      { id: 'zone-2300', name: 'Zone L1B / R1B / L2B / R2B / C3', label: 'L1B', price: 2300, available: 200, color: '#ffc7ef' },
      { id: 'zone-1800', name: 'Zone L2C / R2C / L3C / R3C', label: 'L2C', price: 1800, available: 310, color: '#9a6cf0' },
      { id: 'zone-1500', name: 'Zone L4 / C4 / R4', label: 'L4', price: 1500, available: 240, color: '#2ee6e6' },
      { id: 'zone-1000', name: 'Zone L5 / C5 / R5', label: 'L5', price: 1000, available: 450, color: '#b6ee4a' },
      { id: 'zone-600',  name: 'Zone L5 Back / R5 Back', label: 'L5B', price: 600,  available: 180, color: '#8a5a2b' },
    ],
  },
  {
    id: 'jeff-satur-2025',
    artist: 'JEFF SATUR',
    title: 'RED GIANT',
    subtitle: 'LIVE IN BANGKOK 2025',
    date: '2 ส.ค. 2568',
    time: '19:00 น.',
    venue: 'THUNDER DOME, MUANG THONG THANI',
    image: '/events/jeff-satur.jpg',
    zones: [
      { id: 'vip-gold', name: 'VIP GOLD', label: 'A', price: 3500, available: 60,  color: '#f59e0b' },
      { id: 'vip',      name: 'VIP',      label: 'B', price: 2800, available: 120, color: '#ef4444' },
      { id: 'gold',     name: 'GOLD',     label: 'C', price: 2000, available: 300, color: '#8b5cf6' },
      { id: 'silver',   name: 'SILVER',   label: 'D', price: 1200, available: 500, color: '#3b82f6' },
      { id: 'general',  name: 'GENERAL',  label: 'E', price: 600,  available: 800, color: '#6b7280' },
    ],
  },
  {
    id: 'bruno-mars-2025',
    artist: 'BRUNO MARS',
    title: 'LIVE IN BANGKOK',
    subtitle: 'WORLD TOUR 2025',
    date: '5 ต.ค. 2568',
    time: '19:00 น.',
    venue: 'IMPACT ARENA, MUANG THONG THANI',
    image: '/events/bruno-mars.jpg',
    zones: [
      { id: 'vip-gold', name: 'VIP GOLD', label: 'A', price: 6500, available: 50,  color: '#f59e0b' },
      { id: 'vip',      name: 'VIP',      label: 'B', price: 5000, available: 100, color: '#ef4444' },
      { id: 'gold',     name: 'GOLD',     label: 'C', price: 3500, available: 200, color: '#8b5cf6' },
      { id: 'silver',   name: 'SILVER',   label: 'D', price: 2000, available: 350, color: '#3b82f6' },
      { id: 'general',  name: 'GENERAL',  label: 'E', price: 1200, available: 500, color: '#6b7280' },
    ],
  },
];

export function getEvent(id: string): Event | undefined {
  return events.find(e => e.id === id);
}
