import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Rooftop from './components/Rooftop'
import LiveMusic from './components/LiveMusic'
import Menu from './components/Menu'
import ReservationForm from './components/ReservationForm'
import Takeaway from './components/Takeaway'
import Reviews from './components/Reviews'
import Location from './components/Location'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Rooftop />
        <LiveMusic />
        <Menu />
        <ReservationForm />
        <Takeaway />
        <Reviews />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
