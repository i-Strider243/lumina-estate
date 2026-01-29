import {items} from '@wix/data';
import { createClient, OAuthStrategy } from '@wix/sdk';

// Initialize Wix SDK Client
const myWixClient = createClient({
  modules: { items },
  auth: OAuthStrategy({
    clientId: import.meta.env.VITE_WIX_STUDIO_HEADLESS_CMS_CLIENT_ID,
  }),
});

export const dataItemsList = await myWixClient.items.query("LuminaEstatesCms").find();


export const TEAM_MEMBERS = [
  {
    id: '1',
    name: 'Alex Morgan',
    role: 'Senior Broker',
    image: '/images/team_images/alex-morgan-real-estate.jpg',
    bio: 'With over 15 years in the real estate industry, Alex specializes in luxury properties and has a keen eye for market trends.'
  },
  {
    id: '2',
    name: 'Clay Elliot',
    role: 'Lead Developer',
    image: '/images/team_images/clay-elliot-real-estate.jpg',
    bio: 'Clay is the mastermind behind our cutting-edge platform, ensuring a seamless user experience through innovative technology solutions.'
  },
  {
    id: '3',
    name: 'Samantha Green',
    role: 'Client Relations Manager',
    image: '/images/team_images/samantha-green-real-estate.jpg',
    bio: 'Samantha has a passion for helping first-time homebuyers find their perfect match, combining empathy with market expertise.'
  },
  {
    id: '4',
    name: 'Cristina Brown',
    role: 'Marketing Director',
    image: '/images/team_images/christina-brown-real-estate.jpg',
    bio: 'Cristina leads our marketing efforts with innovative strategies that highlight our unique value proposition in the real estate market.'
  }
];

export const PROPERTIES = [
  {
    id: '1',
    title: 'Modern Glass Villa',
    address: '1200 Highland Ave, Beverly Hills, CA',
    price: 4500000,
    beds: 4,
    baths: 5,
    sqft: 4200,
    type: 'Villa',
    image: 'https://picsum.photos/id/122/800/600',
    images: ['https://picsum.photos/id/122/800/600', 'https://picsum.photos/id/123/800/600', 'https://picsum.photos/id/124/800/600'],
    description: 'A stunning architectural masterpiece with panoramic city views, featuring floor-to-ceiling glass walls and an infinity pool.',
    amenities: ['Pool', 'Gym', 'Smart Home', 'Garage'],
    coordinates: { x: 25, y: 30 },
    featured: true,
    agent: { name: 'Sarah Miller', phone: '(555) 123-4567', image: 'https://picsum.photos/id/64/100/100' }
  },
  {
    id: '2',
    title: 'Urban Loft in Downtown',
    address: '405 Main St, Seattle, WA',
    price: 850000,
    beds: 2,
    baths: 2,
    sqft: 1400,
    type: 'Apartment',
    image: 'https://picsum.photos/id/234/800/600',
    images: ['https://picsum.photos/id/234/800/600', 'https://picsum.photos/id/235/800/600'],
    description: 'Industrial-chic loft with exposed brick walls, high ceilings, and easy access to the best coffee shops in the city.',
    amenities: ['Roof Deck', 'Concierge', 'Pet Friendly'],
    coordinates: { x: 55, y: 60 },
    featured: true,
    agent: { name: 'David Chen', phone: '(555) 987-6543', image: 'https://picsum.photos/id/91/100/100' }
  },
  {
    id: '3',
    title: 'Cozy Cottage Retreat',
    address: '78 Maple Ln, Portland, OR',
    price: 650000,
    beds: 3,
    baths: 2,
    sqft: 1800,
    type: 'House',
    image: 'https://picsum.photos/id/444/800/600',
    images: ['https://picsum.photos/id/444/800/600', 'https://picsum.photos/id/445/800/600'],
    description: 'Charming vintage cottage surrounded by lush gardens. Recently renovated kitchen with modern appliances.',
    amenities: ['Garden', 'Fireplace', 'Hardwood Floors'],
    coordinates: { x: 75, y: 25 },
    featured: false
  },
  {
    id: '4',
    title: 'Luxury Skyline Penthouse',
    address: '1010 5th Ave, New York, NY',
    price: 12000000,
    beds: 5,
    baths: 6,
    sqft: 6000,
    type: 'Condo',
    image: 'https://picsum.photos/id/345/800/600',
    images: ['https://picsum.photos/id/345/800/600', 'https://picsum.photos/id/346/800/600'],
    description: 'Experience the pinnacle of luxury living with 360-degree views of the skyline and central park access.',
    amenities: ['Doorman', 'Private Elevator', 'Spa', 'Pool', 'Gym'],
    coordinates: { x: 40, y: 45 },
    featured: true
  },
  {
    id: '5',
    title: 'Suburban Family Home',
    address: '55 Oak Drive, Austin, TX',
    price: 950000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    type: 'House',
    image: 'https://picsum.photos/id/155/800/600',
    images: ['https://picsum.photos/id/155/800/600', 'https://picsum.photos/id/156/800/600'],
    description: 'Spacious family home located in a top-rated school district with a large backyard and patio.',
    amenities: ['Garage', 'Backyard', 'Security System'],
    coordinates: { x: 15, y: 70 },
    featured: false
  },
  {
    id: '6',
    title: 'Waterfront Condo',
    address: '88 Bay View, Miami, FL',
    price: 1500000,
    beds: 3,
    baths: 3,
    sqft: 2100,
    type: 'Condo',
    image: 'https://picsum.photos/id/167/800/600',
    images: ['https://picsum.photos/id/167/800/600', 'https://picsum.photos/id/168/800/600'],
    description: 'Wake up to the sound of waves in this pristine waterfront unit. Includes private boat slip.',
    amenities: ['Waterfront', 'Pool', 'Boat Slip'],
    coordinates: { x: 85, y: 80 },
    featured: true
  }
];

export const PROPERTY_TYPES = ['House', 'Apartment', 'Condo', 'Villa'];
export const AMENITIES_LIST = ['Pool', 'Gym', 'Garage', 'Garden', 'Fireplace', 'Waterfront', 'Doorman', 'Smart Home'];
