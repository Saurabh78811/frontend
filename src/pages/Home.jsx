
import Nav from '../components/Nav'
import Banner from '../components/Banner'
import SpecialOffer from '../components/SpecialOffer'

import OurHomeMenu from '../components/ourHomeMenu/OurHomeMenu'
import Footer from '../components/Footer/Footer'
import AboutPage from '../components/aboutPage/AboutPage'

const Home = () => {
  return (
    <div>
        <Nav/>
        <Banner/>
        <SpecialOffer/>
        <AboutPage/>
        <OurHomeMenu/>
        <Footer/>
    </div>
  )
}

export default Home