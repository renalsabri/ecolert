import { useState } from 'react'
import Header from './components/layout/Header'
import PageContainer from './components/layout/PageContainer'
import Dashboard from './components/Dashboard'
import CekRisiko from './components/CekRisiko'
import Laporan from './components/Laporan'
import CekStatusLaporan from './components/CekStatusLaporan'
import Edukasi from './components/Edukasi'

const VIEWS = {
  dashboard: Dashboard,
  risiko: CekRisiko,
  laporan: Laporan,
  status: CekStatusLaporan,
  edukasi: Edukasi,
}

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [reports, setReports] = useState([])

  function navigate(view) {
    setCurrentView(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleReportSubmit(report) {
    setReports((prev) => [...prev, report])
  }

  const ActiveView = VIEWS[currentView]

  const viewProps = {
    dashboard: { onNavigate: navigate },
    risiko: { onBack: () => navigate('dashboard') },
    laporan: { onBack: () => navigate('dashboard'), onReportSubmit: handleReportSubmit },
    status: { onBack: () => navigate('dashboard'), reports },
    edukasi: { onBack: () => navigate('dashboard') },
  }

  return (
    <div className="min-h-screen">
      <Header />
      <PageContainer>
        <ActiveView {...viewProps[currentView]} />
      </PageContainer>
    </div>
  )
}
