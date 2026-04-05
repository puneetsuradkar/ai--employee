import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import AIEmployees from './components/AIEmployees'
import Industries from './components/Industries'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import HireForm from './components/HireForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Stats />
      <AIEmployees />
      <Industries />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <HireForm />
      <Footer />
    </div>
  )
}

export default App
