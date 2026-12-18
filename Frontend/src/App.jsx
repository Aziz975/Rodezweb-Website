import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import AppDevelopment from "./Pages/AppDevelopmentPage";
import WebDevelopment from "./components/Services/WebDevelopmentt";
import DigitalPage from "./Pages/DigitalPage";
import WordpressPage from "./Pages/WordpressPage";

import Home from "./Pages/HomePage";
import ContactPage from "./components/Contact/ContactPage";
import AboutUs from "./components/AboutUs/AboutUs";

import AllServices from "./components/Services/AllServices";
import Navbar from "./components/Navbar/Navbar";
import Blog from "./components/blog1/Blog";
import Footer from "./components/Footer/Footer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import AdminLogin from "./Pages/AdminLogin";
import AdminBlog from "./Pages/AdminBlog";
import BlogPost from "./Pages/BlogPost";
import Careers from "./Pages/Careers";
import AdminCareers from "./Pages/AdminCareers";
import AdminHome from "./Pages/AdminHome";
import AdminMessages from "./Pages/AdminMessages";
import RouteSeo from "./components/Seo/RouteSeo";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import WebDevelopmentt from "./components/Services/WebDevelopmentt";
import ShopifyDevelopment from "./Pages/ShopifyDevelopmentPage";
import usePageMotion from "./lib/usePageMotion";

// The admin area has its own full-screen layout, so the public website's
// navbar, footer and WhatsApp button are hidden on /admin pages.
const AppLayout = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  usePageMotion(pathname); // scroll reveals, hover spotlight, page fade-in

  return (
    <>
      <ScrollToTop />
      <RouteSeo />
      {!isAdmin && <Navbar />}
      {!isAdmin && <WhatsAppButton />}

      {/* .site-main pulls each page up behind the floating navbar (see index.css) */}
      <div className={isAdmin ? undefined : "site-main"}>
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:slug" element={<Careers />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminBlog />} />
        <Route path="/admin/home" element={<AdminHome />} />
        <Route path="/admin/careers" element={<AdminCareers />} />
        <Route path="/admin/messages" element={<AdminMessages />} />

        {/* Services */}
        <Route path="/services" element={<AllServices />} />
        <Route path="/services/app-development" element={<AppDevelopment />} />
        <Route path="/services/web-development" element={<WebDevelopmentt />} />
        <Route path="/services/digital-marketing" element={<DigitalPage />} />
        <Route path="/services/wordpress-development" element={<WordpressPage />} />
        <Route path="/services/shopify-development" element={<ShopifyDevelopment />} />
      </Routes>
      </div>

      {!isAdmin && <Footer />}
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <AppLayout />
  </BrowserRouter>
);

export default App;
