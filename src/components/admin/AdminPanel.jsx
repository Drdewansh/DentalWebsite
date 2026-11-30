import React, { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  CalendarCheck,
  FileText,
  Sparkles,
  Layers,
  Globe,
  Stethoscope,
  Images,
  FolderKanban,
  LogOut,
  ExternalLink,
  Menu,
  X,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { api, getAdminToken, setAdminToken } from '../../utils/api';
import { useSiteData } from '../../context/SiteDataContext';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import AppointmentsManager from './AppointmentsManager';
import BlogsManager from './BlogsManager';
import OffersManager from './OffersManager';
import CustomSectionsManager from './CustomSectionsManager';
import PageContentManager from './PageContentManager';
import TreatmentsManager from './TreatmentsManager';
import GalleryTestimonialsManager from './GalleryTestimonialsManager';
import MediaLibraryManager from './MediaLibraryManager';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard size={18} /> },
  { id: 'appointments', label: 'Appointments', icon: <CalendarCheck size={18} /> },
  { id: 'blogs', label: 'Blog & Cases', icon: <FileText size={18} /> },
  { id: 'offers', label: 'Festival Offers', icon: <Sparkles size={18} /> },
  { id: 'custom-sections', label: 'Custom Sections', icon: <Layers size={18} /> },
  { id: 'pages', label: 'All Pages & Text', icon: <Globe size={18} /> },
  { id: 'treatments', label: 'Treatments', icon: <Stethoscope size={18} /> },
  { id: 'gallery', label: 'Gallery & Reviews', icon: <Images size={18} /> },
  { id: 'media', label: 'Media & Sizes', icon: <FolderKanban size={18} /> }
];

export default function AdminPanel({ onExitAdmin }) {
  const { refreshSiteData } = useSiteData();
  const [adminUser, setAdminUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [adminData, setAdminData] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const loadAdminBootstrap = useCallback(async () => {
    try {
      const data = await api.getAdminBootstrap();
      setAdminData(data);
      refreshSiteData();
    } catch (err) {
      if (err.status === 401) {
        setAdminToken('');
        setAdminUser(null);
      } else {
        notify(err.message || 'Failed to load admin data', 'error');
      }
    }
  }, [notify, refreshSiteData]);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    api
      .getMe()
      .then((res) => {
        setAdminUser(res.admin);
        return loadAdminBootstrap();
      })
      .catch(() => {
        setAdminToken('');
        setAdminUser(null);
      })
      .finally(() => setCheckingAuth(false));
  }, [loadAdminBootstrap]);

  const handleLoginSuccess = async (admin) => {
    setAdminUser(admin);
    await loadAdminBootstrap();
  };

  const handleLogout = () => {
    setAdminToken('');
    setAdminUser(null);
    setAdminData(null);
  };

  const handleAssetUploaded = (newAsset) => {
    setAdminData((prev) =>
      prev
        ? { ...prev, mediaAssets: [newAsset, ...(prev.mediaAssets || [])] }
        : prev
    );
  };

  if (checkingAuth) {
    return (
      <div className="adm-loading-screen">
        <p>Checking doctor admin session...</p>
      </div>
    );
  }

  if (!adminUser) {
    return <AdminLogin onSuccess={handleLoginSuccess} onExitAdmin={onExitAdmin} />;
  }

  const newLeadsCount = (adminData?.appointments || []).filter((a) => a.status === 'new').length;

  return (
    <div className="adm-shell">
      {toast && (
        <div className={`adm-toast ${toast.type === 'error' ? 'error' : 'success'}`}>
          {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className={`adm-sidebar ${mobileNavOpen ? 'open' : ''}`}>
        <div className="adm-sidebar-brand">
          <img src="/assets/clinic-logo.png" alt="Logo" />
          <div>
            <strong>Dr. Aditi&apos;s CMS</strong>
            <span>Full Website Control</span>
          </div>
          <button
            type="button"
            className="adm-mobile-close"
            onClick={() => setMobileNavOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="adm-sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`adm-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(item.id);
                setMobileNavOpen(false);
              }}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.id === 'appointments' && newLeadsCount > 0 && (
                <span className="adm-nav-badge">{newLeadsCount}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="adm-sidebar-footer">
          <button type="button" className="adm-nav-item" onClick={onExitAdmin}>
            <ExternalLink size={18} />
            <span>View Live Website</span>
          </button>
          <button type="button" className="adm-nav-item danger" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="adm-main">
        <header className="adm-topbar">
          <div className="adm-topbar-left">
            <button
              type="button"
              className="adm-hamburger"
              onClick={() => setMobileNavOpen(true)}
            >
              <Menu size={22} />
            </button>
            <div>
              <strong>{adminUser.name || 'Dr. Aditi Mishra'}</strong>
              <span className="adm-muted-sm" style={{ marginLeft: '8px' }}>
                {adminUser.email}
              </span>
            </div>
          </div>

          <button type="button" className="adm-btn adm-btn-outline" onClick={onExitAdmin}>
            <ExternalLink size={15} />
            <span>Open Public Site</span>
          </button>
        </header>

        <div className="adm-content">
          {!adminData ? (
            <div className="adm-card">Loading clinic workspace...</div>
          ) : activeTab === 'dashboard' ? (
            <AdminDashboard data={adminData} onNavigateTab={setActiveTab} />
          ) : activeTab === 'appointments' ? (
            <AppointmentsManager
              items={adminData.appointments || []}
              onReload={loadAdminBootstrap}
              notify={notify}
            />
          ) : activeTab === 'blogs' ? (
            <BlogsManager
              items={adminData.blogs || []}
              mediaAssets={adminData.mediaAssets || []}
              onAssetUploaded={handleAssetUploaded}
              onReload={loadAdminBootstrap}
              notify={notify}
            />
          ) : activeTab === 'offers' ? (
            <OffersManager
              items={adminData.offers || []}
              treatments={adminData.treatments || []}
              mediaAssets={adminData.mediaAssets || []}
              onAssetUploaded={handleAssetUploaded}
              onReload={loadAdminBootstrap}
              notify={notify}
            />
          ) : activeTab === 'custom-sections' ? (
            <CustomSectionsManager
              items={adminData.customSections || []}
              mediaAssets={adminData.mediaAssets || []}
              onAssetUploaded={handleAssetUploaded}
              onReload={loadAdminBootstrap}
              notify={notify}
            />
          ) : activeTab === 'pages' ? (
            <PageContentManager
              siteConfig={adminData.siteConfig}
              mediaAssets={adminData.mediaAssets || []}
              onAssetUploaded={handleAssetUploaded}
              onReload={loadAdminBootstrap}
              notify={notify}
            />
          ) : activeTab === 'treatments' ? (
            <TreatmentsManager
              items={adminData.treatments || []}
              mediaAssets={adminData.mediaAssets || []}
              onAssetUploaded={handleAssetUploaded}
              onReload={loadAdminBootstrap}
              notify={notify}
            />
          ) : activeTab === 'gallery' ? (
            <GalleryTestimonialsManager
              showcaseItems={adminData.showcaseItems || []}
              testimonials={adminData.testimonials || []}
              mediaAssets={adminData.mediaAssets || []}
              onAssetUploaded={handleAssetUploaded}
              onReload={loadAdminBootstrap}
              notify={notify}
            />
          ) : (
            <MediaLibraryManager
              mediaAssets={adminData.mediaAssets || []}
              onAssetUploaded={handleAssetUploaded}
              onReload={loadAdminBootstrap}
              notify={notify}
            />
          )}
        </div>
      </div>
    </div>
  );
}
