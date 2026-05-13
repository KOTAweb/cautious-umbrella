import Hero from './components/Hero'
import Features from './components/Features'
import CoachProfile from './components/CoachProfile'
import Schedule from './components/Schedule'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import './index.css'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <Hero />
      <Features />
      <CoachProfile />
      <Schedule />
      <CtaBanner />
      <Footer />
    </div>
  )
}
