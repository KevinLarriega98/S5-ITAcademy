import './App.css'

import { Download, FAQs, Footer, Header, Hero, Tabs } from './components/organisms'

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