import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUser } from '@clerk/react';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { AdminTopNav } from '../components/admin/AdminTopNav';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { User, Lock, Save, Check, Zap, Shield } from 'lucide-react';

import { updateUserProfile, fetchCurrentUser } from '../services/authService';
import { StudentSettings } from '../components/student/settings/StudentSettings';
import { SecuritySettings } from '../components/student/settings/SecuritySettings';
import { UserAvatar } from '../components/common/UserAvatar';
import { SUPPORTED_LANGUAGES } from '../constants/languages';

const PREDEFINED_AVATARS = ['👨‍🎓', '👩‍🎓', '🚀', '🌟', '🧠', '🦉', '🎯', '📚'];

function StaffProfile() {
  const navigate = useNavigate();
  const openAdminView = (view: string) => navigate('/admin', { state: { view } });
  const { user: clerkUser, isLoaded: isClerkLoaded } = useUser();
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem('user') || '{}');
  });

  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'personal' | 'security'>(() => (searchParams.get('tab') === 'security' ? 'security' : 'personal'));
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  // AdminSidebar turns into a drawer at this width, so the menu button and content margin follow it.
  const { isTabletOrBelow } = useBreakpoint();
  const isSuperAdmin = user.role === 'SUPER_ADMIN';
  const isAdmin = user.role === 'ADMIN';

  // Form Fields
  const [fullName, setFullName] = useState(user.full_name || 'Aspirant');
  const [profileImage, setProfileImage] = useState(user.profile_image || '👨‍🎓');
  const [phone, setPhone] = useState(user.phone || '');
  const [bio, setBio] = useState(user.bio || 'Determined UPSC CSE 2026 aspirant focused on Prelims General Studies & Answer Writing.');

  // Secondary question language ('en' = none). English is always primary: tests and practice open in it
  // and the exam header switches to this language and back.
  const [activeLanguage, setActiveLanguage] = useState<string>(
    () => localStorage.getItem('preferred_language') || user.preferred_language || 'en'
  );
  const [switchingLanguage, setSwitchingLanguage] = useState(false);

  const handleLanguageChange = async (nextLang: string) => {
    if (nextLang === activeLanguage) return;
    const previousLang = activeLanguage;
    setActiveLanguage(nextLang);
    setSwitchingLanguage(true);
    try {
      await updateUserProfile({ preferred_language: nextLang });
      localStorage.setItem('preferred_language', nextLang);
    } catch (err) {
      console.error('Failed to update language preference:', err);
      setActiveLanguage(previousLang);
    } finally {
      setSwitchingLanguage(false);
    }
  };

  // Sync Clerk user details if logged in via Clerk
  useEffect(() => {
    if (isClerkLoaded && clerkUser) {
      const email = clerkUser.primaryEmailAddress?.emailAddress;
      const name = clerkUser.fullName || `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim();
      const phoneNum = clerkUser.primaryPhoneNumber?.phoneNumber || clerkUser.phoneNumbers?.[0]?.phoneNumber;

      setUser((prev: any) => {
        const updated = {
          ...prev,
          email: email || prev?.email || '',
          full_name: name || prev?.full_name || 'Aspirant',
          phone: phoneNum || prev?.phone || '',
          clerk_id: clerkUser.id,
        };
        localStorage.setItem('user', JSON.stringify(updated));
        return updated;
      });

      if (name && (!fullName || fullName === 'Aspirant')) {
        setFullName(name);
      }
      if (phoneNum && !phone) {
        setPhone(phoneNum);
      }

      // Proactively sync actual email and name to backend
      if (name || (email && !email.includes('@clerk.local')) || clerkUser.imageUrl) {
        updateUserProfile({
          full_name: name || undefined,
          email: (email && !email.includes('@clerk.local')) ? email : undefined,
          profile_image: clerkUser.imageUrl || undefined,
        }).catch(err => {
          console.warn('Failed to auto-sync Clerk profile to backend:', err);
        });
      }
    }
  }, [clerkUser, isClerkLoaded]);
  
  useEffect(() => {
    document.title = 'Profile Settings - Uttirna';
    fetchCurrentUser().then(data => {
      setUser((prev: any) => {
        const merged = { ...prev, ...data };
        localStorage.setItem('user', JSON.stringify(merged));
        return merged;
      });
    }).catch(err => {
      console.error("Failed to fetch live user profile stats:", err);
    });
  }, []);

  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setIsSaving(true);
    try {
      const saved = await updateUserProfile({ full_name: fullName, profile_image: profileImage, phone });
      const updatedUser = { ...user, ...saved, bio };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      // Trigger window events so header picks up changes
      window.dispatchEvent(new Event('user_profile_updated'));
      window.dispatchEvent(new Event('storage'));
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err: any) {
      console.error('Failed to save profile:', err);
      setSaveError(err?.message || 'Could not save your changes. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const availableTabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'security', label: 'Security & Password', icon: Lock },
  ];

  const profileContent = (
    <>
      {/* ─── Profile Hero Banner Card ─────────────────────────────────────────── */}
      <div
        style={{
          backgroundColor: 'var(--bg-card, #ffffff)',
          borderRadius: 'var(--radius)',
          border: '1px solid var(--border-default, #DCE5EA)',
          boxShadow: 'var(--shadow-color-base, 0 4px 20px rgba(0,0,0,0.04))',
          padding: isMobile ? 20 : 32,
          marginBottom: isMobile ? 20 : 28,
          backgroundImage: 'linear-gradient(135deg, rgba(var(--primary-red-rgb), 0.06) 0%, rgba(91,92,235,0.04) 100%)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24
        }}
      >
        <div style={{ display: 'flex', alignItems: isMobile ? 'flex-start' : 'center', gap: isMobile ? 14 : 20, minWidth: 0, flex: isMobile ? '1 1 100%' : undefined }}>
          {/* Avatar Display */}
          <UserAvatar
            userOrImage={clerkUser?.imageUrl || profileImage || user}
            size={isMobile ? 56 : 84}
            fullName={fullName}
            style={{
              borderRadius: 'var(--radius)',
              border: '2px solid var(--accent-primary, var(--primary-red))',
              boxShadow: '0 4px 16px var(--shadow-color-accent, rgba(var(--primary-red-rgb), 0.25))'
            }}
          />

          {/* User Details */}
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: isMobile ? 6 : 10, marginBottom: 4 }}>
              <h1 style={{ fontSize: isMobile ? 19 : 24, fontWeight: 800, color: 'var(--text-primary, #10222C)', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.25, overflowWrap: 'anywhere' }}>
                {fullName}
              </h1>
              {isSuperAdmin ? (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '4px 12px',
                    borderRadius: 'var(--radius)',
                    backgroundColor: 'rgba(249, 115, 22, 0.15)',
                    color: '#ea580c',
                    border: '1px solid rgba(249, 115, 22, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4
                  }}
                >
                  👑 SUPER ADMIN
                </span>
              ) : (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '4px 12px',
                    borderRadius: 'var(--radius)',
                    backgroundColor: 'rgba(var(--primary-red-rgb), 0.15)',
                    color: 'var(--primary-red)',
                    border: '1px solid rgba(var(--primary-red-rgb), 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4
                  }}
                >
                  🛡️ INSTITUTIONAL ADMIN
                </span>
              )}
            </div>

            <div style={{ fontSize: isMobile ? 13 : 14, color: 'var(--text-muted, #5B6E7B)', marginBottom: 12, overflowWrap: 'anywhere' }}>
              {clerkUser?.primaryEmailAddress?.emailAddress || user.email || 'superadmin@uttirna.app'}
              <> • <strong style={{ color: 'var(--primary-red)' }}>Administrative Console Access</strong></>
            </div>

            {/* Quick Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: isMobile ? 6 : 10 }}>
              {isSuperAdmin ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 'var(--radius)', backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#ea580c', border: '1px solid rgba(249, 115, 22, 0.25)' }}>
                    <Shield size={13} color="#ea580c" />
                    <span>Executive Security Clearance</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 'var(--radius)', backgroundColor: 'rgba(var(--primary-red-rgb), 0.1)', color: 'var(--primary-red)', border: '1px solid rgba(var(--primary-red-rgb), 0.25)' }}>
                    <Zap size={13} color="var(--primary-red)" fill="var(--primary-red)" />
                    <span>Full Platform Control</span>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 'var(--radius)', backgroundColor: 'rgba(var(--primary-red-rgb), 0.1)', color: 'var(--primary-red)', border: '1px solid rgba(var(--primary-red-rgb), 0.25)' }}>
                    <Shield size={13} color="var(--primary-red)" />
                    <span>Institutional Admin Clearance</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Navigation Tabs Bar ─────────────────────────────────────────────── */}
      <div
        style={{
          display: 'flex',
          gap: isMobile ? 4 : 8,
          marginBottom: isMobile ? 16 : 24,
          borderBottom: '1px solid var(--border-default, #DCE5EA)',
          paddingBottom: 4,
          // On phones the tabs wrap into a grid; a hidden-scrollbar strip cut off the last tab.
          flexWrap: isMobile ? 'wrap' : 'nowrap',
          overflowX: isMobile ? 'visible' : 'auto',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none'
        }}
      >
        {availableTabs.map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: isMobile ? 6 : 8,
                padding: isMobile ? '9px 10px' : '10px 18px',
                flex: isMobile ? '1 1 calc(50% - 4px)' : '0 0 auto',
                justifyContent: isMobile ? 'center' : undefined,
                minWidth: 0,
                whiteSpace: isMobile ? 'normal' : 'nowrap',
                textAlign: 'center',
                borderRadius: 'var(--radius)',
                border: 'none',
                backgroundColor: isActive ? 'var(--accent-bg, rgba(var(--primary-red-rgb), 0.1))' : 'transparent',
                color: isActive ? 'var(--accent-primary, var(--primary-red))' : 'var(--text-muted, #5B6E7B)',
                fontSize: isMobile ? 13 : 14,
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                borderBottom: isActive ? '2px solid var(--accent-primary, var(--primary-red))' : '2px solid transparent'
              }}
            >
              <TabIcon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ─── Settings Form & Content Body ───────────────────────────────────── */}
      {activeTab === 'security' && (
        <div className="st-main" style={{ maxWidth: 840 }}>
          <SecuritySettings user={user} />
        </div>
      )}
      <form onSubmit={handleSaveChanges} hidden={activeTab === 'security'} style={{ maxWidth: 840 }}>
        
        {/* Tab 1: Personal Info */}
        {activeTab === 'personal' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            
            {/* Avatar Selector */}
            <div
              style={{
                backgroundColor: 'var(--bg-card)',
                padding: isMobile ? 16 : 24,
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border-default)',
                boxShadow: 'var(--shadow-color-base)'
              }}
            >
              <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: 12 }}>
                Choose Profile Avatar
              </label>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {PREDEFINED_AVATARS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setProfileImage(emoji)}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 'var(--radius)',
                      fontSize: 26,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      border: profileImage === emoji ? '2px solid var(--accent-primary)' : '1px solid var(--border-default)',
                      backgroundColor: profileImage === emoji ? 'var(--accent-bg)' : 'var(--bg-subtle)',
                      transition: 'transform 0.15s ease'
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs Grid */}
            <div
              style={{
                backgroundColor: 'var(--bg-card)',
                padding: isMobile ? 16 : 24,
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border-default)',
                boxShadow: 'var(--shadow-color-base)',
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                gap: isMobile ? 16 : 20
              }}
            >
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: 6 }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border-default)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: 14,
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: 6 }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={clerkUser?.primaryEmailAddress?.emailAddress || user.email || ''}
                  disabled
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border-default)',
                    backgroundColor: 'var(--bg-disabled, rgba(0,0,0,0.05))',
                    color: 'var(--text-muted)',
                    fontSize: 14,
                    outline: 'none',
                    boxSizing: 'border-box',
                    cursor: 'not-allowed'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: 6 }}>
                  Phone Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border-default)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: 14,
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Role is only shown to staff accounts; students don't see it */}
              {(isSuperAdmin || isAdmin) && (
                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: 6 }}>
                    User Role
                  </label>
                  <input
                    type="text"
                    value={user.role ? user.role.toUpperCase() : ''}
                    disabled
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius)',
                      border: '1px solid var(--border-default)',
                      backgroundColor: 'var(--bg-disabled, rgba(0,0,0,0.05))',
                      color: 'var(--text-muted)',
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box',
                      cursor: 'not-allowed'
                    }}
                  />
                </div>
              )}

              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: 6 }}>
                  Primary Language
                </label>
                <input
                  type="text"
                  value="English"
                  disabled
                  data-testid="primary-language"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border-default)',
                    backgroundColor: 'var(--bg-disabled, rgba(0,0,0,0.05))',
                    color: 'var(--text-muted)',
                    fontSize: 14,
                    outline: 'none',
                    boxSizing: 'border-box',
                    cursor: 'not-allowed'
                  }}
                />
                <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '6px 0 0 0' }}>
                  Every mock test and practice session opens in English.
                </p>
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: 6 }}>
                  Secondary Language
                </label>
                <select
                  data-testid="secondary-language"
                  value={activeLanguage}
                  disabled={switchingLanguage}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border-default)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: 14,
                    outline: 'none',
                    boxSizing: 'border-box',
                    cursor: switchingLanguage ? 'not-allowed' : 'pointer',
                    opacity: switchingLanguage ? 0.7 : 1,
                  }}
                >
                  <option value="en">None (English only)</option>
                  {SUPPORTED_LANGUAGES.filter((lang) => lang.code !== 'en').map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name} ({lang.nativeName})
                    </option>
                  ))}
                </select>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '6px 0 0 0' }}>
                  Switch questions and solutions to this language from the exam header during a test or practice session.
                </p>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: 6 }}>
                  Personal Goal / Aspirant Motto
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border-default)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: 14,
                    outline: 'none',
                    boxSizing: 'border-box',
                    resize: 'vertical',
                    fontFamily: 'inherit'
                  }}
                />
              </div>
            </div>

          </div>
        )}

        {/* ─── Save Changes Sticky Action Bar ───────── */}
        <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: isMobile ? 12 : 16 }}>
          <button
            type="submit"
            disabled={isSaving}
            style={{
              padding: '12px 24px',
              width: isMobile ? '100%' : undefined,
              justifyContent: 'center',
              borderRadius: 'var(--radius)',
              border: 'none',
              backgroundColor: 'var(--primary-red)',
              color: 'var(--bg-card)',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 14px rgba(var(--primary-red-rgb), 0.4)',
              transition: 'transform 0.2s'
            }}
          >
            <Save size={18} />
            <span>{isSaving ? 'Saving…' : 'Save Profile Settings'}</span>
          </button>

          {saveError && (
            <div role="alert" style={{ color: 'var(--primary-red)', fontSize: 13, fontWeight: 700 }}>
              {saveError}
            </div>
          )}
          {savedSuccess && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#1E7A4C', fontSize: 13, fontWeight: 700 }}>
              <Check size={18} />
              <span>Settings updated successfully!</span>
            </div>
          )}
        </div>

      </form>
    </>
  );

  return (
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#F7F7F5', fontFamily: 'Manrope, Mukta, sans-serif', color: 'var(--deep-navy)', overflowX: 'hidden' }}>
        <AdminTopNav
          user={user}
          activeView="dashboard"
          onNavigate={openAdminView}
          onToggleSidebar={() => (isTabletOrBelow ? setMobileOpen(prev => !prev) : setSidebarCollapsed(prev => !prev))}
        />
        <div style={{ display: 'flex', flex: 1, marginTop: '60px' }}>
          <AdminSidebar
            activeView="profile"
            onNavigate={openAdminView}
            collapsed={sidebarCollapsed}
            mobileOpen={mobileOpen}
            onCloseMobile={() => setMobileOpen(false)}
            permissions={user?.admin_permissions}
          />
          <div
            style={{
              flex: 1,
              marginLeft: isTabletOrBelow ? 0 : (sidebarCollapsed ? '68px' : '240px'),
              display: 'flex',
              flexDirection: 'column',
              minWidth: 0,
              transition: 'margin-left 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              width: '100%'
            }}
          >
            <main style={{ flex: 1, overflowY: 'auto', background: '#F7F7F5', padding: isMobile ? '16px 20px' : '24px 32px', boxSizing: 'border-box' }}>
              <div style={{ maxWidth: 1000, margin: '0 auto' }}>
                {profileContent}
              </div>
            </main>
          </div>
        </div>
      </div>
    );
}

/** Students get the settings screens; staff keep the console profile page. */
export function ProfilePage() {
  const role = JSON.parse(localStorage.getItem('user') || '{}').role;
  return role === 'ADMIN' || role === 'SUPER_ADMIN' ? <StaffProfile /> : <StudentSettings />;
}
