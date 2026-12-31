import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import ScrollManager from './components/ScrollManager'
import { CvDownloadProvider } from './cv/CvDownloadContext'
import { LanguageProvider } from './i18n/LanguageContext'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <CvDownloadProvider>
          <ScrollManager />
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/proyectos/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </CvDownloadProvider>
      </BrowserRouter>
    </LanguageProvider>
  )
}
