import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Capabilities from "./pages/Capabilities.jsx";
import Operations from "./pages/Operations.jsx";
import Quality from "./pages/Quality.jsx";
import Contact from "./pages/Contact.jsx";
import Landing from "./pages/Landing.jsx";
import { LANDING_PAGES } from "./landingPages.js";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="operations" element={<Operations />} />
        <Route path="capabilities" element={<Capabilities />} />
        <Route path="quality" element={<Quality />} />
        <Route path="contact" element={<Contact />} />
        {LANDING_PAGES.map((p) => (
          <Route key={p.slug} path={p.slug} element={<Landing page={p} />} />
        ))}
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
