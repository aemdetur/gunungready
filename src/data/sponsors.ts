export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  url?: string;
  category?: 'Official Partner' | 'Equipment Partner' | 'Supported By' | 'Community Partner';
  isActive: boolean;
  order?: number;
}

export const DEFAULT_SPONSORS: Sponsor[] = [
  {
    id: 'eiger',
    name: 'EIGER Tropical Adventure',
    logo: '/images/sponsors/eiger.svg',
    url: 'https://eigeradventure.com',
    category: 'Official Partner',
    isActive: true,
    order: 1
  },
  {
    id: 'arei',
    name: 'AREI Outdoorgear',
    logo: '/images/sponsors/arei.svg',
    url: 'https://areingebuts.com',
    category: 'Equipment Partner',
    isActive: true,
    order: 2
  },
  {
    id: 'consina',
    name: 'Consina The Outdoor Lifestyle',
    logo: '/images/sponsors/consina.svg',
    url: 'https://shop.consina.com',
    category: 'Equipment Partner',
    isActive: true,
    order: 3
  },
  {
    id: 'avtech',
    name: 'AVTECH Adventure Technology',
    logo: '/images/sponsors/avtech.svg',
    url: 'https://avtech.co.id',
    category: 'Supported By',
    isActive: true,
    order: 4
  }
];
