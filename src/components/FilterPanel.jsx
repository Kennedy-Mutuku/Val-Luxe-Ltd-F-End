import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import { COUNTIES, CATEGORIES } from '../utils/helpers';

export default function FilterPanel({ onFilter, initialFilters = {} }) {
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState({
    type: params.get('type') || '',
    category: params.get('category') || '',
    county: params.get('county') || '',
    area: params.get('area') || '',
    minPrice: params.get('minPrice') || '',
    maxPrice: params.get('maxPrice') || '',
    bedrooms: params.get('bedrooms') || '',
    search: params.get('search') || '',
    ...initialFilters,
  });

  const types = [
    { value: '', label: 'All' },
    { value: 'rent', label: 'For Rent' },
    { value: 'sale', label: 'For Sale' },
    { value: 'project', label: 'Projects' },
  ];

  const bedroomOpts = ['Any', '1', '2', '3', '4', '5+'];

  const apply = (newF) => {
    const merged = { ...filters, ...newF };
    setFilters(merged);
    const clean = Object.fromEntries(Object.entries(merged).filter(([, v]) => v !== '' && v !== null));
    onFilter(clean);
  };

  const clear = () => {
    const reset = { type: '', category: '', county: '', area: '', minPrice: '', maxPrice: '', bedrooms: '', search: '' };
    setFilters(reset);
    onFilter({});
  };

  const hasActive = Object.values(filters).some(v => v !== '');

  return (
    <aside className="filter-card">
      <div className="filter-title">
        <FiFilter size={16} /> Filters
        {hasActive && (
          <button onClick={clear} style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
            Clear all
          </button>
        )}
      </div>

      {/* Keyword Search */}
      <div className="filter-section">
        <div className="filter-section-label">Keyword</div>
        <div className="input-icon-wrap">
          <FiSearch className="input-icon" size={15} />
          <input
            className="form-input"
            placeholder="e.g. Karen, 3 bedroom..."
            value={filters.search}
            onChange={e => apply({ search: e.target.value })}
          />
        </div>
      </div>

      {/* Type */}
      <div className="filter-section">
        <div className="filter-section-label">Listing Type</div>
        <div className="filter-options">
          {types.map(t => (
            <button key={t.value} className={`filter-pill ${filters.type === t.value ? 'active' : ''}`}
              onClick={() => apply({ type: t.value })}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="filter-section">
        <div className="filter-section-label">Property Type</div>
        <div className="filter-options">
          {[{ value: '', label: 'Any' }, ...CATEGORIES.slice(0, 8)].map(c => (
            <button key={c.value} className={`filter-pill ${filters.category === c.value ? 'active' : ''}`}
              onClick={() => apply({ category: c.value })}>
              {c.icon && <span>{c.icon}</span>} {c.label || 'Any'}
            </button>
          ))}
        </div>
      </div>

      {/* County */}
      <div className="filter-section">
        <div className="filter-section-label">County</div>
        <select className="form-select" value={filters.county} onChange={e => apply({ county: e.target.value })}>
          <option value="">All Counties</option>
          {COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Area */}
      <div className="filter-section">
        <div className="filter-section-label">Area / Neighborhood</div>
        <input className="form-input" placeholder="e.g. Kilimani, Karen..." value={filters.area}
          onChange={e => apply({ area: e.target.value })} />
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <div className="filter-section-label">Price Range (KSh)</div>
        <div className="price-range">
          <input className="form-input" type="number" placeholder="Min" value={filters.minPrice}
            onChange={e => apply({ minPrice: e.target.value })} />
          <input className="form-input" type="number" placeholder="Max" value={filters.maxPrice}
            onChange={e => apply({ maxPrice: e.target.value })} />
        </div>
      </div>

      {/* Bedrooms */}
      <div className="filter-section">
        <div className="filter-section-label">Bedrooms</div>
        <div className="filter-options">
          {bedroomOpts.map((b, i) => {
            const val = i === 0 ? '' : b === '5+' ? '5' : b;
            return (
              <button key={b} className={`filter-pill ${filters.bedrooms === val ? 'active' : ''}`}
                onClick={() => apply({ bedrooms: val })}>
                {b}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
