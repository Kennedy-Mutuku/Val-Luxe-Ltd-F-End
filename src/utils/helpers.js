// Kenyan Counties & Popular Areas
export const COUNTIES = [
  'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Kiambu', 'Machakos',
  'Kajiado', 'Nyeri', 'Muranga', 'Kirinyaga', 'Nyandarua', 'Laikipia',
  'Samburu', 'Trans Nzoia', 'Uasin Gishu', 'Elgeyo Marakwet', 'Nandi',
  'Baringo', 'Kericho', 'Bomet', 'Kakamega', 'Vihiga', 'Bungoma',
  'Busia', 'Siaya', 'Kisumu', 'Homa Bay', 'Migori', 'Nyamira', 'Kisii',
  'West Pokot', 'Turkana', 'Marsabit', 'Moyale', 'Isiolo', 'Meru',
  'Tharaka Nithi', 'Embu', 'Kitui', 'Makueni', 'Garissa', 'Wajir',
  'Mandera', 'Kwale', 'Kilifi', 'Taita Taveta', 'Lamu', 'Tana River',
];

export const NAIROBI_AREAS = [
  'Westlands', 'Kilimani', 'Kileleshwa', 'Lavington', 'Karen', 'Runda',
  'Muthaiga', 'Spring Valley', 'Riverside', 'Parklands', 'Gigiri',
  'Ridgeways', 'Ruaka', 'Ruiru', 'Rongai', 'Ngong Road', 'Upper Hill',
  'CBD', 'Industrial Area', 'South B', 'South C', 'Langata', 'Dagoretti',
  'Embakasi', 'Donholm', 'Umoja', 'Buru Buru', 'Kasarani', 'Roysambu',
  'Zimmerman', 'Pipeline', 'Eastleigh', 'Pangani', 'Ngara', 'Hurlingham',
  'Adams Arcade', 'Nairobi West', 'Ngumo', 'Lower Kabete', 'Ndenderu',
];

export const CATEGORIES = [
  { value: 'apartment', label: 'Apartment', icon: '🏢' },
  { value: 'house', label: 'House', icon: '🏠' },
  { value: 'bungalow', label: 'Bungalow', icon: '🏡' },
  { value: 'maisonette', label: 'Maisonette', icon: '🏘️' },
  { value: 'townhouse', label: 'Townhouse', icon: '🏙️' },
  { value: 'villa', label: 'Villa', icon: '🏰' },
  { value: 'bedsitter', label: 'Bedsitter', icon: '🛏️' },
  { value: 'studio', label: 'Studio', icon: '🪟' },
  { value: 'servant_quarter', label: 'Servant Quarter', icon: '🔑' },
  { value: 'land', label: 'Land / Plot', icon: '🌿' },
  { value: 'commercial', label: 'Commercial', icon: '🏪' },
  { value: 'office', label: 'Office', icon: '💼' },
  { value: 'warehouse', label: 'Warehouse', icon: '🏭' },
  { value: 'shop', label: 'Shop', icon: '🛍️' },
];

export const INTERNAL_FEATURES = [
  'En Suite', 'Walk-in Closet', 'Aircon', 'Fibre Internet', 'Backup Generator',
  'DSTV', 'Fully Furnished', 'KPLC Prepaid Meter', 'American Kitchen',
  'Open Plan Kitchen', 'Fireplace', 'Home Theater', 'Wine Cellar', 'Servant Quarter',
];

export const EXTERNAL_FEATURES = [
  'Parking', 'Swimming Pool', 'Gym', 'CCTV', 'Borehole', 'Lift/Elevator',
  'Electric Fence', 'Guard House', 'Garden', 'BBQ', 'Kids Play Area',
  'Pet Friendly', 'Rooftop Terrace', 'Backup Water Tank',
];

export const NEARBY_FEATURES = [
  'Shopping Centre', 'Supermarket', 'Hospital', 'School', 'Bus Stop',
  'Scenic View', 'Restaurant', 'Bank', 'Pharmacy', 'Gym Nearby',
];

// Format price to Kenyan shillings
export const formatPrice = (price, unit = '') => {
  if (!price && price !== 0) return 'Price on request';
  if (price >= 1_000_000) {
    const m = (price / 1_000_000).toFixed(price % 1_000_000 === 0 ? 0 : 1);
    return `KSh ${m}M`;
  }
  if (price >= 1_000) {
    return `KSh ${price.toLocaleString('en-KE')}`;
  }
  return `KSh ${price}`;
};

export const formatPriceUnit = (unit) => {
  const map = { per_month: '/mo', per_year: '/yr', per_sqft: '/sqft', total: '' };
  return map[unit] || '';
};

// Build WhatsApp link with pre-filled message
export const buildWhatsAppLink = (phone, listingTitle, location) => {
  const num = phone?.replace(/[^0-9]/g, '').replace(/^0/, '254').replace(/^254/, '254');
  const msg = encodeURIComponent(
    `Hello, I saw your property listing on Val Luxe Ltd:\n"${listingTitle}" in ${location}\n\nIs it still available?`
  );
  return `https://wa.me/${num}?text=${msg}`;
};

// Truncate text
export const truncate = (str, n = 100) => (str?.length > n ? str.slice(0, n) + '...' : str || '');

// Time ago
export const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const categoryLabel = (val) => CATEGORIES.find(c => c.value === val)?.label || val;
export const categoryIcon = (val) => CATEGORIES.find(c => c.value === val)?.icon || '🏠';
