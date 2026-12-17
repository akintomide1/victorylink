
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, MapPin, Phone, Clock } from "lucide-react";
import { Brand } from "./Brand";
import { company, navigation } from "../../data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Topbar - scrolls normally */}
      <div className="topbar">
        <div className="container topbar__inner">
          <span>
            <MapPin size={14} />
            {company.address}
          </span>

          <a href={`tel:${company.phone.replace(/[^0-9+]/g, "")}`}>
            <Phone size={14} />
            {company.phone}
          </a>

          <span>
            <Clock size={14} />
            {company.hours}
          </span>
        </div>
      </div>

      {/* Sticky Navigation */}
      <header className="site-header">
        <div className="nav-wrap">
          <div className="container nav">
            <Brand />

            <button
              className="menu-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>

            <nav
              className={open ? "nav__links is-open" : "nav__links"}
              aria-label="Main navigation"
            >
              {navigation.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}

              <Link
                className="button button--small"
                to="#" // /contact
                onClick={() => setOpen(false)}
              >
                Get support
              </Link>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
