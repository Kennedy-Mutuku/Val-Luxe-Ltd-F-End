import { useNavigate } from 'react-router-dom';
import { FiMaximize2, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaWhatsapp, FaBed, FaBath } from 'react-icons/fa';
import { formatPrice, formatPriceUnit, buildWhatsAppLink, categoryLabel, categoryIcon, timeAgo } from '../utils/helpers';

export default function PropertyCard({ listing, saved, onSave }) {
  const navigate = useNavigate();

  const {
    _id, title, type, category, price, priceUnit, negotiable,
    location, bedrooms, bathrooms, size_sqft, images, phone, whatsapp,
    featured, urgent, isRecentlyAdded, createdAt, postedBy,
  } = listing;

  const mainImage = images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=75';
  const waLink = buildWhatsAppLink(whatsapp || phone, title, `${location?.area}, ${location?.county}`);

  const typeColor = { sale: 'badge-sale', rent: 'badge-rent', project: 'badge-project' };

  return (
    <div className="card property-card">
      {/* Image */}
      <div className="img-wrap" onClick={() => navigate(`/listings/${_id}`)} style={{ cursor: 'pointer' }}>
        <img src={mainImage} alt={title} loading="lazy" />

        {/* Badges */}
        <div className="badge-row">
          {featured && <span className="badge badge-featured">⭐ Featured</span>}
          {urgent && <span className="badge badge-urgent">🔥 Urgent</span>}
          {isRecentlyAdded && <span className="badge badge-new">NEW</span>}
          <span className={`badge ${typeColor[type] || 'badge-sale'}`}>
            {type === 'sale' ? 'For Sale' : type === 'rent' ? 'For Rent' : 'Project'}
          </span>
        </div>

        {/* Save Button */}
        <button
          className={`save-btn ${saved ? 'saved' : ''}`}
          onClick={(e) => { e.stopPropagation(); onSave?.(_id); }}
          title={saved ? 'Remove from saved' : 'Save property'}
        >
          {saved ? '❤️' : '🤍'}
        </button>
      </div>

      {/* Body */}
      <div className="card-body">
        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
          <span className="price">{formatPrice(price)}</span>
          <span className="price-unit">{formatPriceUnit(priceUnit)}</span>
          {negotiable && <span style={{ fontSize: '0.7rem', color: 'var(--success)', fontWeight: 600, marginLeft: '4px' }}>Neg.</span>}
        </div>

        {/* Title */}
        <div className="title" onClick={() => navigate(`/listings/${_id}`)} style={{ cursor: 'pointer' }}>
          {title}
        </div>

        {/* Location */}
        <div className="location">
          <FiMapPin size={12} />
          {location?.area}, {location?.county}
        </div>

        {/* Meta */}
        <div className="meta-row">
          <span className="meta-item">{categoryIcon(category)} {categoryLabel(category)}</span>
          {bedrooms > 0 && <span className="meta-item"><FaBed size={13} /> {bedrooms === 0 ? 'Bedsitter' : bedrooms} bd</span>}
          {bathrooms > 0 && <span className="meta-item"><FaBath size={13} /> {bathrooms} ba</span>}
          {size_sqft && <span className="meta-item"><FiMaximize2 size={13} /> {size_sqft.toLocaleString()} ft²</span>}
          <span className="meta-item" style={{ marginLeft: 'auto', color: 'var(--text-light)', fontSize: '0.75rem' }}>
            {timeAgo(createdAt)}
          </span>
        </div>

        {/* Contact Buttons */}
        <div className="contact-row">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <FaWhatsapp size={15} /> WhatsApp
          </a>
          <a
            href={`tel:${phone || whatsapp}`}
            className="btn btn-outline btn-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <FiPhone size={13} /> Call
          </a>
        </div>
      </div>
    </div>
  );
}
