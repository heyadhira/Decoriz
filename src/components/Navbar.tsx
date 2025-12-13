import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Heart } from 'lucide-react';
import { wishlistEvents } from '../utils/wishlistEvents';
import { AuthContext } from '../context/AuthContext';
import { cartEvents } from '../utils/cartEvents';
import logo from "../assets/logo-r.png";
import { TopMarquee } from "./TopMarquee";


export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [showDecorDropdown, setShowDecorDropdown] = useState(false);
  const [showMobileDecorDropdown, setShowMobileDecorDropdown] = useState(false);
  const [showMobileProfileDropdown, setShowMobileProfileDropdown] = useState(false);
  const [showFramesDropdown, setShowFramesDropdown] = useState(false);
  const { user, logout, accessToken } = useContext(AuthContext);
  const navigate = useNavigate();
  const [atTop, setAtTop] = useState(true);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  const [isMobile, setIsMobile] = useState<boolean>(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    if (user && accessToken) {
      fetchCartCount();
      const unsubscribe = cartEvents.subscribe(() => {
        fetchCartCount();
      });
      fetchWishlistCount();
      const unWish = wishlistEvents.subscribe(() => fetchWishlistCount());
      const onFocus = () => fetchWishlistCount();
      window.addEventListener('visibilitychange', onFocus);
      return unsubscribe;
    }
  }, [user, accessToken]);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const fetchCartCount = async () => {
    try {
      const response = await fetch(
        `https://wievhaxedotrhktkjupg.supabase.co/functions/v1/make-server-52d68140/cart`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      const data = await response.json();
      const count = data.cart?.items?.reduce((sum: number, item: any) => sum + item.quantity, 0) || 0;
      setCartCount(count);
    } catch (error) {
      console.error('Cart count error:', error);
    }
  };

  const fetchWishlistCount = async () => {
    try {
      const response = await fetch(
        `https://wievhaxedotrhktkjupg.supabase.co/functions/v1/make-server-52d68140/wishlist`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      const data = await response.json();
      const count = (data.wishlist?.items?.length) || 0;
      setWishlistCount(count);
    } catch (error) {
      console.error('Wishlist count error:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const transparent = !isMobile && atTop && location.pathname === '/';
  const isDarkTheme = typeof document !== 'undefined' && !!document.querySelector('.dark-theme');

  return (
    <>
      <TopMarquee />
    <nav className={`fixed top-8 left-0 right-0 z-50 ${transparent ? '' : 'shadow-sm'}`} style={{ backgroundColor: transparent ? (isDarkTheme ? '#0f172a' : '#ffffff') : (isDarkTheme ? '#0f172a' : '#ffffff'), borderBottom: transparent ? 'none' : (isDarkTheme ? '1px solid #334155' : '1px solid #e5e7eb') }}>
    
      
      <div className="w-full px-4 sm:px-6 xl:px-8">

        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div
                // className="w-10 h-10 rounded flex items-center justify-center"
                // style={{
                //   backgroundColor: '#14b8a6',
                //   color: 'white'
                // }}
              >
                <img 
                  src={logo} 
                  alt="Logo"
                  className="w-10 h-10 object-contain" 
                />
              </div>

            <span 
              className="text-xl" 
              style={{ 
                fontWeight: 700,
                color: isDarkTheme ? '#e5e7eb' : '#1f2937'
              }}
            >
              DECORIZZ
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About us' },
              { to: '/gallery', label: 'Gallery' },
              { to: '/contact', label: 'Contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-4 py-2 text-sm"
                style={{
                  backgroundColor: isActive(item.to) ? (isDarkTheme ? '#111827' : 'white') : (isDarkTheme ? '#1f2937' : '#e9e5dc'),
                  boxShadow: isActive(item.to) ? '0 0 0 2px #14b8a6' : 'none',
                  fontWeight: 600,
                }}
              >
                {item.label}
              </Link>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setShowFramesDropdown(true)}
              onMouseLeave={() => setShowFramesDropdown(false)}
            >
              <button
                className="rounded-full px-4 py-2 text-sm transition hover:text-teal-600"
                style={{
                  backgroundColor: isActive('/shop') ? (isDarkTheme ? '#111827' : 'white') : (isDarkTheme ? '#1f2937' : '#e9e5dc'),
                  boxShadow: isActive('/shop') ? '0 0 0 2px #14b8a6' : 'none',
                  fontWeight: 600,
                }}
              >
                <span className='text-white'>Frames
                <svg className={`ml-1 inline-block w-4 h-4 transition-transform ${showFramesDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                </span>
              </button>
              {showFramesDropdown && (
                <div className="absolute left-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 animate-fadeIn z-50">
                  <div className="p-4">
                    <div className="flex items-center gap-2">
                      <Link
                        to="/shop"
                        className="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:from-teal-600 hover:to-blue-600 transition-all shadow-md hover:shadow-lg font-semibold whitespace-nowrap text-sm"
                      >
                        All Frames
                      </Link>
                      <div className="w-px h-8 bg-gray-200"></div>
                      <Link to="/shop?category=Home Decor" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">Home Decor</Link>
                      <Link to="/shop?category=Wall Art" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">Wall Art</Link>
                      <Link to="/shop?category=Bestselling" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">Bestselling</Link>
                      <Link to="/shop?category=Hot & Fresh" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">Hot & Fresh</Link>
                      <Link to="/shop?category=Gen Z" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">Gen Z</Link>
                      <Link to="/shop?category=Graffiti Art" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">Graffiti Art</Link>
                      <Link to="/shop?category=Modern Art" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">Modern Art</Link>
                      <Link to="/shop?category=Animal" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">Animal</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
              <Link
                to="/shop-by-videos"
                className="rounded-full px-4 py-2 text-sm"
                style={{
                  backgroundColor: isActive('/shop-by-videos') ? (isDarkTheme ? '#111827' : 'white') : (isDarkTheme ? '#1f2937' : '#e9e5dc'),
                  boxShadow: isActive('/shop-by-videos') ? '0 0 0 2px #14b8a6' : 'none',
                  fontWeight: 600,
                }}
              >
                Shop by Videos
              </Link>
            
            {/* Decor by Room Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowDecorDropdown(true)}
              onMouseLeave={() => setShowDecorDropdown(false)}
            >
              <button
                className="text-gray-700 transition flex items-center gap-1 hover:text-teal-600"
                style={{ fontWeight: 500 }}
              >
                Decor by Room
                <svg className={`w-4 h-4 transition-transform ${showDecorDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

             
              {showDecorDropdown && (
              <div className="absolute left-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 animate-fadeIn z-50">
                <div className="p-4">
                  <div className="flex items-center gap-2">
                    <Link
                      to="/decor-by-room"
                      className="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:from-teal-600 hover:to-blue-600 transition-all shadow-md hover:shadow-lg font-semibold whitespace-nowrap"
                    >
                      All Rooms
                    </Link>
                    <div className="w-px h-8 bg-gray-200"></div>
                    <Link to="/decor-by-room?room=Living Area" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">
                      Living Area
                    </Link>
                    <Link to="/decor-by-room?room=Bedroom" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">
                      Bedroom
                    </Link>
                    <Link to="/decor-by-room?room=Kitchen" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">
                      Kitchen
                    </Link>
                    <Link to="/decor-by-room?room=Dining Area" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">
                      Dining
                    </Link>
                    <Link to="/decor-by-room?room=Office / Study Zone" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">
                      Office
                    </Link>
                    <Link to="/decor-by-room?room=Kids Space" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">
                      Kids
                    </Link>
                    <Link to="/decor-by-room?room=Bath Space" className="px-3 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-all font-medium whitespace-nowrap text-sm">
                      Bath
                    </Link>
                  </div>
                </div>
              </div>
              )}
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative" style={{ zIndex: 50 }}>
            <div className="relative">
              <input
                type="text"
                placeholder="Search frames..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 pr-12 py-2 border rounded-lg focus:outline-none"
                style={{ 
                  borderColor: isDarkTheme ? '#334155' : '#d1d5db',
                  backgroundColor: isDarkTheme ? '#0b1220' : '#ffffff',
                  color: isDarkTheme ? '#e5e7eb' : '#1f2937',
                  width: '240px',
                  fontSize: '14px'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#14b8a6';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(20, 184, 166, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = isDarkTheme ? '#334155' : '#d1d5db';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
              <Search
                className="absolute right-2 top-1/2 w-5 h-5 pointer-events-none"
                style={{ transform: 'translateY(-50%)', color: isDarkTheme ? '#94a3b8' : '#6b7280' }}
              />
            </div>
          </form>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4 relative" style={{ zIndex: 50 }}>

            {/* Wishlist Icon */}
            <Link to="/wishlist" className="relative transition" style={{ color: isDarkTheme ? '#e5e7eb' : '#374151' }}>
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 transform -translate-y-1/2 translate-x-1/2 min-w-[1.25rem] h-5 px-1.5 text-[10px] rounded-full flex items-center justify-center font-bold shadow-lg border-2 border-white z-10 bg-[#14b8a6] text-black">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link 
              to="/cart" 
              className="relative transition"
              style={{ color: isDarkTheme ? '#e5e7eb' : '#374151' }}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 transform -translate-y-1/2 translate-x-1/2 min-w-[1.25rem] h-5 px-1.5  from-red-500 to-red-600 text-balck text-[10px] rounded-full flex items-center justify-center font-bold shadow-lg border-2 border-white z-10  bg-[#ff3d00]">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {/* User/Login - Desktop Only */}
            {user ? (
              <div className="relative group hidden md:flex">
                <button
                  className="inline-flex items-center gap-2  p-2 rounded-md transition"
                  style={{ color: isDarkTheme ? '#e5e7eb' : '#1f2937' }}
                >
                  <User className="w-5 h-5" />
                  <span style={{ fontWeight: 500 }}>
                    {user.name}
                  </span>
                </button>
                
                {/* Dropdown Menu */}
                <div
                  className="absolute right-50px top-1/2 mt-2 w-48 rounded-lg shadow-lg py-2 hidden group-hover:block"
                  style={{ backgroundColor: isDarkTheme ? '#0f172a' : '#ffffff', border: isDarkTheme ? '1px solid #334155' : '1px solid #e5e7eb', zIndex: 100 }}
                >
                  <Link
                    to="/account"
                    className="block px-4 py-2 transition"
                    style={{ fontWeight: 500, color: isDarkTheme ? '#cbd5e1' : '#374151' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = isDarkTheme ? '#1f2937' : '#f3f4f6';
                      e.currentTarget.style.color = '#14b8a6';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = isDarkTheme ? '#cbd5e1' : '#374151';
                    }}
                  >
                    My Account
                  </Link>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="block px-4 py-2 transition"
                      style={{ fontWeight: 500, color: isDarkTheme ? '#cbd5e1' : '#374151' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = isDarkTheme ? '#1f2937' : '#f3f4f6';
                        e.currentTarget.style.color = '#14b8a6';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = isDarkTheme ? '#cbd5e1' : '#374151';
                      }}
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 transition"
                    style={{ fontWeight: 500, color: isDarkTheme ? '#cbd5e1' : '#374151' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = isDarkTheme ? '#1f2937' : '#f3f4f6';
                      e.currentTarget.style.color = '#14b8a6';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = isDarkTheme ? '#cbd5e1' : '#374151';
                    }}
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                aria-label="Login"
                title="Login"
                className="hidden md:flex items-center justify-center rounded-full px-6 py-2 transition"
                style={{ backgroundColor: '#14b8a6', color: 'white', fontWeight: 700 }}
              >
                Log In
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
              style={{ color: isDarkTheme ? '#e5e7eb' : '#374151' }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
  className="lg:hidden py-4  px-6 space-y-3"
  style={{ borderTop: isDarkTheme ? '1px solid #334155' : '1px solid #e5e7eb', zIndex: 1000, backgroundColor: isDarkTheme ? '#0f172a' : '#ffffff', position: 'relative' }}
>

            <Link
              to="/"
              className="block py-2 transition"
              style={{ fontWeight: 500, color: isDarkTheme ? '#e5e7eb' : '#374151' }}
              onClick={() => setIsMenuOpen(false)}
              onMouseEnter={(e) => e.currentTarget.style.color = '#14b8a6'}
              onMouseLeave={(e) => e.currentTarget.style.color = isDarkTheme ? '#e5e7eb' : '#374151'}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="block py-2 transition"
              style={{ fontWeight: 500, color: isDarkTheme ? '#e5e7eb' : '#374151' }}
              onClick={() => setIsMenuOpen(false)}
              onMouseEnter={(e) => e.currentTarget.style.color = '#14b8a6'}
              onMouseLeave={(e) => e.currentTarget.style.color = isDarkTheme ? '#e5e7eb' : '#374151'}
            >
              Frames
            </Link>

            {/* Decor by Room - Mobile Collapsible */}
            <div className="py-2">
              <button
                onClick={() => setShowMobileDecorDropdown(!showMobileDecorDropdown)}
                className="w-full flex items-center justify-between text-gray-700 font-semibold transition hover:text-teal-600"
              >
                <span>Decor by Room</span>
                <svg
                  className={`w-4 h-4 transition-transform ${showMobileDecorDropdown ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showMobileDecorDropdown && (
              <div className="pl-4 space-y-2 mt-2">
                <Link
                  to="/decor-by-room"
                  className="block text-gray-600 py-1 text-sm transition hover:text-teal-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  All Rooms
                </Link>
                <Link
                  to="/decor-by-room?room=Living Area"
                  className="block text-gray-600 py-1 text-sm transition hover:text-teal-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Living Area
                </Link>
                <Link
                  to="/decor-by-room?room=Bedroom"
                  className="block text-gray-600 py-1 text-sm transition hover:text-teal-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Bedroom
                </Link>
                <Link
                  to="/decor-by-room?room=Kitchen"
                  className="block text-gray-600 py-1 text-sm transition hover:text-teal-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Kitchen
                </Link>
                <Link
                  to="/decor-by-room?room=Dining Area"
                  className="block text-gray-600 py-1 text-sm transition hover:text-teal-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dining Area
                </Link>
                <Link
                  to="/decor-by-room?room=Office / Study Zone"
                  className="block text-gray-600 py-1 text-sm transition hover:text-teal-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Office / Study Zone
                </Link>
                <Link
                  to="/decor-by-room?room=Kids Space"
                  className="block text-gray-600 py-1 text-sm transition hover:text-teal-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Kids Space
                </Link>
                <Link
                  to="/decor-by-room?room=Bath Space"
                  className="block text-gray-600 py-1 text-sm transition hover:text-teal-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Bath Space
                </Link>
              </div>
              )}
            </div>

            <Link
              to="/about"
              className="block text-gray-700 py-2 transition"
              style={{ fontWeight: 500 }}
              onClick={() => setIsMenuOpen(false)}
              onMouseEnter={(e) => e.currentTarget.style.color = '#14b8a6'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
            >
              About
            </Link>
            <Link
              to="/gallery"
              className="block text-gray-700 py-2 transition"
              style={{ fontWeight: 500 }}
              onClick={() => setIsMenuOpen(false)}
              onMouseEnter={(e) => e.currentTarget.style.color = '#14b8a6'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
            >
              Gallery
            </Link>
            <Link
              to="/shop-by-videos"
              className="block text-gray-700 py-2 transition"
              style={{ fontWeight: 500 }}
              onClick={() => setIsMenuOpen(false)}
              onMouseEnter={(e) => e.currentTarget.style.color = '#14b8a6'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
            >
              Shop by Videos
            </Link>

            <Link
              to="/contact"
              className="block text-gray-700 py-2 transition"
              style={{ fontWeight: 500 }}
              onClick={() => setIsMenuOpen(false)}
              onMouseEnter={(e) => e.currentTarget.style.color = '#14b8a6'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
            >
              Contact
            </Link>

            {/* Profile Section - Mobile Collapsible */}
            {user ? (
              <div className="py-2 border-t border-gray-200 mt-2 pt-4">
                <button
                  onClick={() => setShowMobileProfileDropdown(!showMobileProfileDropdown)}
                  className="w-full flex items-center justify-between text-gray-700 font-semibold transition hover:text-teal-600"
                >
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    <span>{user.name}</span>
                  </div>
                  <svg
                    className={`w-4 h-4 transition-transform ${showMobileProfileDropdown ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {showMobileProfileDropdown && (
                <div className="pl-4 space-y-2 mt-2">
                  <Link
                    to="/account"
                    className="block text-gray-600 py-2 text-sm transition hover:text-teal-600"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setShowMobileProfileDropdown(false);
                    }}
                  >
                    My Account
                  </Link>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="block text-gray-600 py-2 text-sm transition hover:text-teal-600"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setShowMobileProfileDropdown(false);
                      }}
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                      setShowMobileProfileDropdown(false);
                    }}
                    className="block w-full text-left text-red-600 py-2 text-sm transition hover:text-red-700"
                  >
                    Logout
                  </button>
                </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="block text-gray-700 py-2 transition border-t border-gray-200 mt-2 pt-4"
                style={{ fontWeight: 500 }}
                onClick={() => setIsMenuOpen(false)}
                onMouseEnter={(e) => e.currentTarget.style.color = '#14b8a6'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
              >
                Login
              </Link>
            )}

            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="pt-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search frames..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-12 py-2 border rounded-lg focus:outline-none"
                  style={{ 
                    borderColor: '#d1d5db',
                    fontSize: '14px'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#14b8a6';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(20, 184, 166, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#d1d5db';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
                <Search
                  className="absolute right-2 top-1/2 w-5 h-5 text-gray-500 pointer-events-none"
                  style={{ transform: 'translateY(-50%)' }}
                />
              </div>
            </form>
          </div>
        )}
      </div>
    
    </nav>
    </>
  );
}
