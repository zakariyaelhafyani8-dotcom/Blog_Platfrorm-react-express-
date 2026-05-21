import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button, } from '../../design/style-components';
import { useAuth } from '../../context/AuthContext';
import { User, LogIn, LogOut, HomeIcon, CheckCircle,} from 'lucide-react'


export function LiveDot() {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: "#4ade80",
        }}
      />
      <span style={{ fontSize: 11, color: "#4ade80" }}>LIVE</span>
    </span>
  );
}
export default function Navbar() {
  const { user, logoutUser, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };
  const [scrolled, setScrolled] = useState(false)
  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const initials = user?.name?.[0]?.toUpperCase() || '?';
  const firstName = user?.name?.split(' ')[0] || 'User';
  return (

    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: scrolled ? "rgba(10,10,15,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled
        ? "1px solid var(--border)"
        : "1px solid transparent",
      transition: "all 0.4s ease",
      padding: "0 clamp(16px, 4vw, 48px)",
    }}>
      <div className="container" style={{
        maxWidth: 1400,
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
      }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: "var(--accent)",
              clipPath:
                "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "float 3s ease-in-out infinite",
            }}
          />
          <Link to="/" >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--text)",
              }}
            >
              Verba
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--accent)",
                border: "1px solid var(--accent)",
                padding: "1px 5px",
                borderRadius: 2,
                letterSpacing: "0.1em",
              }}
            >
              β
            </span>



          </Link>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.4rem' }}>
          <div
            style={{
              flex: 1,
              maxWidth: 400,
              margin: "0 32px",
              display: "flex",
              alignItems: "center",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 100,
              padding: "8px 16px",
              gap: 10,
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search articles…"
              style={{
                background: "none",
                border: "none",
                outline: "none",
                color: "var(--text)",
                fontFamily: "var(--font-body)",
                fontSize: 14,
                flex: 1,
                width: "100%",
              }}
            />
            <Button type="submit" className="btn btn-outline btn-sm"><svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--text-muted)"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg></Button>
          </div>
        </form>
        <LiveDot />

        {/* Right links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/" style={{
            fontSize: '0.88rem', fontWeight: 500, color: 'var(--ink-soft)',
            borderBottom: location.pathname === '/' ? '2px solid var(--accent)' : 'none',
          }}><Button><HomeIcon size={16}/>Home</Button></Link>

          {isAdmin && (
            <Link to="/admin" style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--ink-soft)' }}>
              <Button><CheckCircle size={16}/>Admin</Button>
            </Link>
          )}


          {user ? (
            <div style={{ position: 'relative' }}>
              <Button
                onClick={() => setMenuOpen(o => !o)}

              ><User size={16}/>
                <span >
                  {initials}.
                  {firstName} ▾
                </span>

              </Button>

              {menuOpen && (
                <div style={{
                  position: 'absolute', right: 0, top: '110%',
                  background: 'transparant', border: '1px solid var(--border)',
                  borderRadius: 10, padding: '0.5rem',
                  minWidth: 160, boxShadow: 'var(--shadow)',
                  zIndex: 200,
                }}>
                  <Link to="/profile" onClick={() => setMenuOpen(false)}
                  ><Button><User size={16}/> Profile</Button></Link>

                  <Button onClick={handleLogout} ><LogOut size={16}/>Logout</Button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Link to="/login" className="btn btn-outline btn-sm"><Button><LogIn size={18}/>Login</Button></Link>
              <Link to="/register" className="btn  btn-sm"><Button><User size={18}/>Sign up</Button></Link>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
}