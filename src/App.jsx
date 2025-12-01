import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NewListing from './pages/NewListing.jsx'

export default function App() {
  return (
    <HashRouter>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '16px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#111' }}>
            <h1 style={{ margin: 0 }}>세종리셀마켓</h1>
          </Link>
          <nav style={{ display: 'flex', gap: 12 }}>
            <Link to="/">홈</Link>
            <Link to="/new">매물 등록</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new" element={<NewListing />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  )
}
