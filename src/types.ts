export interface ServiceItem {
  id: string;
  name: string;
  price?: string; // Optional, can use "Contact for pricing" or premium look without specific price lists unless requested
  description: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  services: ServiceItem[];
}

export interface GalleryItem {
  id: string;
  category: 'interior' | 'hair' | 'bridal' | 'party' | 'henna' | 'transform';
  image: string;
  title: string;
  description?: string;
}

export interface ProjectCardItem {
  id: string;
  image: string;
  serviceName: string;
  description: string;
  date: string;
  satisfaction: string; // e.g. "100% Satisfied" or "Glowing Skin"
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  tag?: string; // e.g. "Bridal Client"
  date?: string;
}

export interface AppointmentBooking {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message?: string;
}
