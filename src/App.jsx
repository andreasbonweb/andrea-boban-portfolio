import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import { categoryKeyFromPathname } from './routes/routes.jsx'

function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'
  const categoryKey = categoryKeyFromPathname(pathname)
  const isHome = pathname === '/' || !categoryKey

  return (
    <div>
      <Navbar />

      <main style={{ marginTop: '64px' }}>
        {isHome ? <HomePage /> : <CategoryPage categoryKey={categoryKey} />}
      </main>
      <Footer />
    </div>
  )
}

export default App
