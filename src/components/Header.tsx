import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const location = useLocation();

  // Scroll to top when location changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { 
      name: 'Services', 
      href: '/services',
      dropdown: [
        { name: 'Custom Software Development', href: '/services#custom-development' },
        { name: 'AI & Machine Learning', href: '/services#ai-ml' },
        { name: 'Digital Transformation', href: '/services#digital-transformation' },
        { name: 'Staff Augmentation', href: '/services#staff-augmentation' },
        { name: 'IT Consulting', href: '/services#it-consulting' },
        { name: 'Digital Marketing', href: '/services#digital-marketing' }
      ]
    },
    { 
      name: 'Products', 
      href: '/products',
      dropdown: [
        { name: 'VanSales - AI Mobile Sales', href: '/products#vansales' },
        { name: 'Merchandising Platform', href: '/products#merchandising' },
        { name: 'HRMS Solution', href: '/products#hrms' },
        { name: 'Admission & Fees Management', href: '/products#admission-fees' },
        { name: 'CRM Platform', href: '/products#crm' },
        { name: 'Billing Software', href: '/products#billing' }
      ]
    },
    { name: 'Industries', href: '/industries' },
    { name: 'Technologies', href: '/technologies' },
    { name: 'Careers', href: '/careers' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLinkClick = (e?: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
    setIsProductsOpen(false);
    
    // Get the href from the clicked element
    const href = e?.currentTarget?.getAttribute('href');
    
    // Only scroll to top if it's not an anchor link
    if (!href || !href.includes('#')) {
      window.scrollTo(0, 0);
    } else {
      // For anchor links, wait a moment then scroll to the element
      setTimeout(() => {
        const id = href.split('#')[1];
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center group" onClick={handleLinkClick}>
            <div className="relative">
              {/* Custom PriFab Logo */}
              <div className="flex items-center space-x-2">
                {/* Logo Icon - Stylized PF */}
                <div className="relative w-12 h-12 group-hover:scale-105 transition-all duration-300">
                  {/* Background gradient circle */}
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 rounded-xl shadow-lg"></div>
                  
                  {/* PF Letters */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    <svg viewBox="0 0 48 48" className="w-10 h-10">
                      {/* P Letter */}
                      <path
                        d="M8 8 L8 40 M8 8 L20 8 Q26 8 26 16 Q26 24 20 24 L8 24"
                        stroke="white"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* F Letter */}
                      <path
                        d="M30 8 L30 40 M30 8 L42 8 M30 24 L38 24"
                        stroke="white"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  
                  {/* Animated dot */}
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full animate-pulse"></div>
                </div>
                
                {/* Text Logo */}
                <div className="flex flex-col">
                  <div className="flex items-baseline">
                    <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-blue-600 to-purple-600 tracking-tight">
                      Pri
                    </span>
                    <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 tracking-tight">
                      Fab
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider -mt-1">
                    IT Solutions
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  to={item.href}
                  onClick={handleLinkClick}
                  className={`flex items-center px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                    isActive(item.href)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                  {item.dropdown && <ChevronDown className="ml-1 h-4 w-4" />}
                </Link>
                
                {item.dropdown && (
                  <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-gray-100">
                    <div className="py-2">
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          to={dropdownItem.href}
                          onClick={handleLinkClick}
                          className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50/80 backdrop-blur-sm rounded-xl mb-4 border border-gray-100">
              {navigation.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.href}
                      className={`block px-4 py-3 text-base font-semibold transition-colors duration-200 rounded-lg flex-1 ${
                        isActive(item.href)
                          ? 'text-blue-600 bg-blue-50'
                          : 'text-gray-700 hover:text-blue-600 hover:bg-white'
                      }`}
                      onClick={handleLinkClick}
                    >
                      {item.name}
                    </Link>
                    {item.dropdown && (
                      <button
                        onClick={() => {
                          if (item.name === 'Services') {
                            setIsServicesOpen(!isServicesOpen);
                          } else if (item.name === 'Products') {
                            setIsProductsOpen(!isProductsOpen);
                          }
                        }}
                        className="p-2 text-gray-500 hover:text-blue-600"
                      >
                        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
                          (item.name === 'Services' && isServicesOpen) || (item.name === 'Products' && isProductsOpen) 
                            ? 'rotate-180' 
                            : ''
                        }`} />
                      </button>
                    )}
                  </div>
                  {item.dropdown && (
                    <div className={`ml-4 space-y-1 mt-2 transition-all duration-200 ${
                      (item.name === 'Services' && isServicesOpen) || (item.name === 'Products' && isProductsOpen)
                        ? 'block' 
                        : 'hidden'
                    }`}>
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          to={dropdownItem.href}
                          className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-white rounded-lg transition-colors duration-150"
                          onClick={handleLinkClick}
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;