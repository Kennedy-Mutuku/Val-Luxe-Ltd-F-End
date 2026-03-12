import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiGrid, FiList, FiSliders } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import PropertyCard from '../components/PropertyCard';
import FilterPanel from '../components/FilterPanel';
import api from '../utils/api';

export default function ListingsPage() {
  const [searchParams] = useSearchParams();
  const [listings, setListings] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilters, setActiveFilters] = useState({});
  const [view, setView] = useState('grid');

  // Parse initial URL params
  useEffect(() => {
    const init = {};
    for (const [k, v] of searchParams.entries()) init[k] = v;
    setActiveFilters(init);
    setPage(1);
  }, []);

  const fetchListings = useCallback(async (filters = {}, pg = 1) => {
    setLoading(true);
    try {
      const params = { ...filters, page: pg, limit: 12 };
      const { data } = await api.get('/listings', { params });
      setListings(data.listings);
      setTotal(data.total);
      setPages(data.pages);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    fetchListings(activeFilters, page);
  }, [activeFilters, page]);

  const handleFilter = (f) => {
    setActiveFilters(f);
    setPage(1);
  };

  const typeLabel = { sale: 'For Sale', rent: 'For Rent', project: 'New Projects' };
  const pageTitle = activeFilters.type ? `Properties ${typeLabel[activeFilters.type] || ''}` : 'All Properties';

  return (
    <main style={{ marginTop: '68px' }}>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1 className="heading-1" style={{ color: '#fff' }}>{pageTitle}</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '6px' }}>
            {total} {total === 1 ? 'listing' : 'listings'} found
            {activeFilters.county && ` in ${activeFilters.county}`}
            {activeFilters.area && `, ${activeFilters.area}`}
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '28px', alignItems: 'start' }}>
          {/* Filter Sidebar — Desktop */}
          <div style={{ display: 'block' }} className="desktop-filter">
            <FilterPanel onFilter={handleFilter} initialFilters={activeFilters} />
          </div>

          {/* Listings */}
          <div>
            {/* Toolbar */}
            <div className="flex-between" style={{ marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                Showing <strong style={{ color: 'var(--text-primary)' }}>{listings.length}</strong> of {total} results
              </span>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                {/* Mobile Filter Toggle */}
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => setShowFilter(!showFilter)}
                  style={{ display: 'none' }}
                  id="filter-toggle"
                >
                  <FiSliders size={14} /> Filter
                </button>
                <button
                  className={`btn btn-sm ${view === 'grid' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setView('grid')} title="Grid view"
                ><FiGrid size={14} /></button>
                <button
                  className={`btn btn-sm ${view === 'list' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setView('list')} title="List view"
                ><FiList size={14} /></button>
              </div>
            </div>

            {loading ? (
              <div className="loader-center" style={{ minHeight: '400px' }}><div className="spinner" /></div>
            ) : listings.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🏠</div>
                <h3>No Properties Found</h3>
                <p>Try adjusting your filters or search in a different location.</p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={JSON.stringify(activeFilters) + page}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className={view === 'grid' ? 'grid-3' : ''}
                  style={view === 'list' ? { display: 'flex', flexDirection: 'column', gap: '16px' } : {}}
                >
                  {listings.map((l, i) => (
                    <motion.div key={l._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                      <PropertyCard listing={l} />
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            )}

            {/* Pagination */}
            {pages > 1 && (
              <div className="pagination">
                <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
                {Array.from({ length: Math.min(pages, 7) }, (_, i) => {
                  const pg = i + 1;
                  return (
                    <button key={pg} className={`page-btn ${page === pg ? 'active' : ''}`} onClick={() => setPage(pg)}>
                      {pg}
                    </button>
                  );
                })}
                <button className="page-btn" onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}>›</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {showFilter && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 800 }}
              onClick={() => setShowFilter(false)}
            />
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: '300px', zIndex: 900, overflowY: 'auto', background: 'var(--bg)', padding: '20px' }}
            >
              <FilterPanel onFilter={(f) => { handleFilter(f); setShowFilter(false); }} initialFilters={activeFilters} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
