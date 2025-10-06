import './App.css'

import Download from './components/Download/Download'
import FAQs from './components/FAQs/FAQs'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Tabs from './components/Tabs/Tabs'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Tabs />
        <Download />
        <FAQs />
      </main>
      <Footer />
    </>
  )
}

export default App