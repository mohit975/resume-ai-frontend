import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import GeneratorPage from './pages/GeneratorPage'
import HistoryPage from './pages/HistoryPage'
import ProfilePage from './pages/ProfilePage'
import ImportPage from './pages/ImportPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<GeneratorPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/import" element={<ImportPage />} />
      </Routes>
    </Layout>
  )
}
