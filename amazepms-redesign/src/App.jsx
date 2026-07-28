import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { Layout } from "./layout/Layout";
import { Home } from "./pages/Home";
import { AboutUs } from "./pages/AboutUs";
import { ServicesPage } from "./pages/ServicesPage";
import { RecruitmentsPage } from "./pages/RecruitmentsPage";
import { ClientsPage } from "./pages/ClientsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { CareersPage } from "./pages/CareersPage";
import { ContactUs } from "./pages/ContactUs";
import { StrengthPage } from "./pages/StrengthPage";
import { Demo } from "./pages/Demo";

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="recruitments" element={<RecruitmentsPage />} />
          <Route path="strength" element={<StrengthPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="demo" element={<Demo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;