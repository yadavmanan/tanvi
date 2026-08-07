import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { ServicesHub } from './pages/ServicesHub'
import { ServiceCategory } from './pages/ServiceCategory'
import { ServiceDetail } from './pages/ServiceDetail'
import { About } from './pages/About'
import { PractitionerProfile } from './pages/PractitionerProfile'
import { Technology } from './pages/Technology'
import { Safety } from './pages/Safety'
import { Gallery } from './pages/Gallery'
import { Testimonials } from './pages/Testimonials'
import { ClinicTour } from './pages/ClinicTour'
import { Contact } from './pages/Contact'
import { BookingPage } from './pages/BookingPage'
import { Pricing } from './pages/Pricing'
import { Blog } from './pages/Blog'
import { BlogArticle } from './pages/BlogArticle'
import { FAQPage } from './pages/FAQPage'
import { PrivacyPolicy, Terms } from './pages/LegalPages'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/services" element={<ServicesHub />} />
        <Route path="/services/:category" element={<ServiceCategory />} />
        <Route path="/services/:category/:slug" element={<ServiceDetail />} />

        <Route path="/about" element={<About />} />
        <Route path="/about/dr-tanvi-yadav" element={<PractitionerProfile />} />
        <Route path="/about/technology" element={<Technology />} />
        <Route path="/about/safety-and-sterilisation" element={<Safety />} />

        <Route path="/smile-gallery" element={<Gallery />} />
        <Route path="/patient-stories" element={<Testimonials />} />
        <Route path="/clinic-tour" element={<ClinicTour />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/book-appointment" element={<BookingPage />} />
        <Route path="/pricing" element={<Pricing />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />

        <Route path="/faq" element={<FAQPage />} />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default App
