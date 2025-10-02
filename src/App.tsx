import './App.css'
import Download from './components/Download/Download'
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
      </main>
    </>
  )
}

export default App