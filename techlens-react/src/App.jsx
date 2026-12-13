import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import { useApp } from "./context/AppContext";
import devices from "./data";
import "./App.css";

// Code splitting: each page is downloaded only when it is first visited
const DeviceList = lazy(() => import("./components/DeviceList"));
const CategoriesSection = lazy(() => import("./components/CategoriesSection"));
const DeviceDetail = lazy(() => import("./components/DeviceDetail"));
const ComponentDetail = lazy(() => import("./components/ComponentDetail"));
const About = lazy(() => import("./components/About"));
const Troubleshoot = lazy(() => import("./components/Troubleshoot"));
const SuggestDevice = lazy(() => import("./components/SuggestDevice"));
const CartPage = lazy(() => import("./components/CartPage"));

const PAGE_PATHS = {
  home: "/",
  explore: "/explore",
  categories: "/categories",
  troubleshoot: "/troubleshoot",
  suggest: "/suggest",
  cart: "/cart",
  about: "/about",
};

function getCurrentPage(pathname) {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/device")) return "explore";
  return pathname.slice(1);
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

function TroubleshootPage() {
  const { state } = useLocation();
  return <Troubleshoot devices={devices} initialDeviceId={state?.deviceId} />;
}

function NotFoundPage() {
  return (
    <div className="container text-center" style={{ padding: "9rem 1.5rem 6rem" }}>
      <h1>Page not found</h1>
      <p style={{ margin: "1rem 0 2rem" }}>The page you are looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}

function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { darkMode, toggleTheme, recentlyViewed, addRecentlyViewed } = useApp();
  const [searchTerm, setSearchTerm] = useState("");

  function handleSearchSubmit(term) {
    const trimmed = term.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();

    let match = devices.find((d) => d.name.toLowerCase() === lower);
    if (!match) {
      const partial = devices.filter((d) => d.name.toLowerCase().includes(lower));
      if (partial.length === 1) match = partial[0];
    }

    if (match) {
      setSearchTerm("");
      navigate(`/device/${match.id}`);
    } else {
      setSearchTerm(trimmed);
      navigate("/explore");
    }
  }

  function handleNavigate(page) {
    if (page !== "explore") setSearchTerm("");
    navigate(PAGE_PATHS[page] ?? "/");
  }

  // stable reference so memoized DeviceCards don't re-render needlessly
  const handleSelectDevice = useCallback(
    (device) => navigate(`/device/${device.id}`),
    [navigate]
  );

  return (
    <div data-theme={darkMode ? "dark" : "light"}>
      <ScrollToTop />
      <Navbar
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        currentPage={getCurrentPage(pathname)}
        onNavigate={handleNavigate}
      />

      <Suspense fallback={<div className="page-loading">Loading...</div>}>
        <Routes>
          <Route
            path="/"
            element={
              <Hero
                searchTerm={searchTerm}
                onSearch={setSearchTerm}
                onSearchSubmit={handleSearchSubmit}
              />
            }
          />
          <Route
            path="/explore"
            element={
              <DeviceList
                searchTerm={searchTerm}
                onSelectDevice={handleSelectDevice}
                onSearch={setSearchTerm}
                recentlyViewed={recentlyViewed}
              />
            }
          />
          <Route path="/categories" element={<CategoriesSection />} />
          <Route path="/device/:deviceId" element={<DeviceDetail onView={addRecentlyViewed} />} />
          <Route path="/device/:deviceId/:componentId" element={<ComponentDetail />} />
          <Route path="/suggest" element={<SuggestDevice />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<About onNavigate={handleNavigate} />} />
          <Route path="/troubleshoot" element={<TroubleshootPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
}

export default App;