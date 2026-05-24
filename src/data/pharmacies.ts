export interface PharmacyPartner {
  id: string;
  name: string;
  chain: 'Apollo' | 'MedPlus' | '1mg' | 'Wellness Forever' | 'Jan Aushadhi' | 'Netmeds';
  city: string;
  state: string;
  zone: 'North' | 'South' | 'East' | 'West' | 'Central';
  address: string;
  activeDrones: number;
  contact: string;
  safetyRating: string;
  isColdChainReady: boolean;
}

export const PHARMACIES: PharmacyPartner[] = [
  // West India
  {
    id: 'ph-mum1',
    name: 'Apollo Pharmacy - Mumbai South GPO',
    chain: 'Apollo',
    city: 'Mumbai',
    state: 'Maharashtra',
    zone: 'West',
    address: 'Mint Road, opposite GPO, Fort, Mumbai 400001',
    activeDrones: 18,
    contact: '+91 22 2261 4545',
    safetyRating: 'A+',
    isColdChainReady: true
  },
  {
    id: 'ph-mum2',
    name: 'Wellness Forever - Juhu Tara Road 24/7',
    chain: 'Wellness Forever',
    city: 'Mumbai',
    state: 'Maharashtra',
    zone: 'West',
    address: 'Sea Lord Building, Juhu Tara Rd, Santacruz West, Mumbai 400049',
    activeDrones: 22,
    contact: '+91 22 6600 8989',
    safetyRating: 'A++',
    isColdChainReady: true
  },
  {
    id: 'ph-pune1',
    name: 'Wellness Forever - Ghole Road Sector 5',
    chain: 'Wellness Forever',
    city: 'Pune',
    state: 'Maharashtra',
    zone: 'West',
    address: '1194/2, Shivajinagar, Ghole Road, Pune 411005',
    activeDrones: 15,
    contact: '+91 20 2553 1020',
    safetyRating: 'A',
    isColdChainReady: true
  },
  {
    id: 'ph-ahm1',
    name: 'MedPlus Pharmacy - CG Road Navrangpura',
    chain: 'MedPlus',
    city: 'Ahmedabad',
    state: 'Gujarat',
    zone: 'West',
    address: 'CG Road, near Lal Bungalow, Navrangpura, Ahmedabad 380009',
    activeDrones: 12,
    contact: '+91 79 4004 8820',
    safetyRating: 'A+',
    isColdChainReady: false
  },

  // South India
  {
    id: 'ph-blr1',
    name: 'MedPlus Pharmacy - Indiranagar 100ft Rd',
    chain: 'MedPlus',
    city: 'Bengaluru',
    state: 'Karnataka',
    zone: 'South',
    address: '884, 100 Feet Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    activeDrones: 25,
    contact: '+91 80 4114 5612',
    safetyRating: 'A++',
    isColdChainReady: true
  },
  {
    id: 'ph-blr2',
    name: 'Apollo Pharmacy - Koramangala 80ft Hub',
    chain: 'Apollo',
    city: 'Bengaluru',
    state: 'Karnataka',
    zone: 'South',
    address: '421, 80 Feet Road, 6th Block, Koramangala, Bengaluru 560095',
    activeDrones: 19,
    contact: '+91 80 2552 1100',
    safetyRating: 'A++',
    isColdChainReady: true
  },
  {
    id: 'ph-hyd1',
    name: 'Pradhan Mantri Jan Aushadhi Kendra - Gachibowli',
    chain: 'Jan Aushadhi',
    city: 'Hyderabad',
    state: 'Telangana',
    zone: 'South',
    address: 'Raidurgam Road, near DLF Cybercity, Gachibowli, Hyderabad 500032',
    activeDrones: 30,
    contact: '+91 40 4567 1122',
    safetyRating: 'A+',
    isColdChainReady: true
  },
  {
    id: 'ph-hyd2',
    name: 'Apollo Pharmacy - Jubilee Hills Checkpost',
    chain: 'Apollo',
    city: 'Hyderabad',
    state: 'Telangana',
    zone: 'South',
    address: 'Road No. 36, near Jubilee Hills Checkpost, Hyderabad 500033',
    activeDrones: 24,
    contact: '+91 40 2360 8111',
    safetyRating: 'A++',
    isColdChainReady: true
  },
  {
    id: 'ph-chn1',
    name: 'Netmeds Dispatch Hub - Adyar Chennai S.',
    chain: 'Netmeds',
    city: 'Chennai',
    state: 'Tamil Nadu',
    zone: 'South',
    address: 'Nawab Habibullah Ave, Adyar, Chennai 600020',
    activeDrones: 17,
    contact: '+91 44 4299 1800',
    safetyRating: 'A',
    isColdChainReady: true
  },
  {
    id: 'ph-coch1',
    name: 'MedPlus Pharmacy - MG Road Kochi',
    chain: 'MedPlus',
    city: 'Kochi',
    state: 'Kerala',
    zone: 'South',
    address: 'Jos Junction, MG Road, Ernakulam, Kochi 682016',
    activeDrones: 11,
    contact: '+91 484 238 2911',
    safetyRating: 'A+',
    isColdChainReady: true
  },

  // North India
  {
    id: 'ph-del1',
    name: 'Tata 1mg Clinic Hub - Connaught Place CP',
    chain: '1mg',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    address: 'E-Block, Inner Circle, Connaught Place, New Delhi 110001',
    activeDrones: 35,
    contact: '+91 11 4355 8890',
    safetyRating: 'A++',
    isColdChainReady: true
  },
  {
    id: 'ph-del2',
    name: 'Apollo Pharmacy - South Extension Part II',
    chain: 'Apollo',
    city: 'New Delhi',
    state: 'Delhi NCR',
    zone: 'North',
    address: 'E-14, Ring Road, South Extension II, New Delhi 110049',
    activeDrones: 28,
    contact: '+91 11 2625 3344',
    safetyRating: 'A+',
    isColdChainReady: true
  },
  {
    id: 'ph-noida1',
    name: 'Jan Aushadhi Store - Noida Sector 62',
    chain: 'Jan Aushadhi',
    city: 'Noida',
    state: 'Delhi NCR',
    zone: 'North',
    address: 'C-21, Sector 62, opposite Fortis Hospital, Noida 201301',
    activeDrones: 16,
    contact: '+91 120 422 9182',
    safetyRating: 'A',
    isColdChainReady: false
  },
  {
    id: 'ph-chd1',
    name: 'Apollo Pharmacy - Sector 17-D Chandigarh',
    chain: 'Apollo',
    city: 'Chandigarh',
    state: 'Punjab / Haryana',
    zone: 'North',
    address: 'SCO 112, Plaza level, Sector 17-D, Chandigarh 160017',
    activeDrones: 14,
    contact: '+91 172 272 5600',
    safetyRating: 'A+',
    isColdChainReady: true
  },
  {
    id: 'ph-jpr1',
    name: 'Netmeds Hub - Malviya Nagar Jaipur',
    chain: 'Netmeds',
    city: 'Jaipur',
    state: 'Rajasthan',
    zone: 'North',
    address: 'Sector 3, principal road, Malviya Nagar, Jaipur 302017',
    activeDrones: 10,
    contact: '+91 141 272 0909',
    safetyRating: 'A',
    isColdChainReady: false
  },

  // East India
  {
    id: 'ph-kol1',
    name: 'Guardian Lifecare - Salt Lake Sector III',
    chain: 'Netmeds',
    city: 'Kolkata',
    state: 'West Bengal',
    zone: 'East',
    address: 'IB-182, Sector III, Salt Lake City, Kolkata 700091',
    activeDrones: 20,
    contact: '+91 33 2335 4402',
    safetyRating: 'A++',
    isColdChainReady: true
  },
  {
    id: 'ph-kol2',
    name: 'Apollo Pharmacy - Park Street Crossing',
    chain: 'Apollo',
    city: 'Kolkata',
    state: 'West Bengal',
    zone: 'East',
    address: '56A, Park Street (near Mullick Bazar), Kolkata 700016',
    activeDrones: 21,
    contact: '+91 33 2229 0288',
    safetyRating: 'A+',
    isColdChainReady: true
  },
  {
    id: 'ph-patna1',
    name: 'MedPlus Pharmacy - Fraser Road Patna',
    chain: 'MedPlus',
    city: 'Patna',
    state: 'Bihar',
    zone: 'East',
    address: 'Dak Bungalow Crossing, Fraser Road, Patna 800001',
    activeDrones: 9,
    contact: '+91 612 220 8820',
    safetyRating: 'A',
    isColdChainReady: false
  },

  // Central India
  {
    id: 'ph-bho1',
    name: 'Apollo Pharmacy - MP Nagar Zone-I',
    chain: 'Apollo',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    zone: 'Central',
    address: '137, Zone-I, MP Nagar, Bhopal 462011',
    activeDrones: 13,
    contact: '+91 755 429 3355',
    safetyRating: 'A',
    isColdChainReady: true
  },
  {
    id: 'ph-ind1',
    name: 'MedPlus Pharmacy - Vijay Nagar Indore',
    chain: 'MedPlus',
    city: 'Indore',
    state: 'Madhya Pradesh',
    zone: 'Central',
    address: 'Ground Floor, Scheme No 54, Vijay Nagar, Indore 452010',
    activeDrones: 16,
    contact: '+91 731 405 6010',
    safetyRating: 'A+',
    isColdChainReady: true
  }
];
