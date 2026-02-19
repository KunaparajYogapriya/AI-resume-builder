import { Routes, Route, Navigate } from 'react-router-dom'
import { BuildProvider } from './context/BuildContext'
import { ResumeProvider } from './context/ResumeContext'
import { TemplateProvider } from './context/TemplateContext'
import { Home } from './pages/Home'
import { Builder } from './pages/Builder'
import { Preview } from './pages/Preview'
import { ProofPage } from './pages/ProofPage'
import { RbSteps } from './pages/RbSteps'
import { RbProof } from './pages/RbProof'

export default function App() {
  return (
    <ResumeProvider>
      <TemplateProvider>
      <BuildProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/proof" element={<ProofPage />} />
          <Route path="/rb" element={<Navigate to="/rb/01-problem" replace />} />
          <Route path="/rb/01-problem" element={<RbSteps />} />
          <Route path="/rb/02-market" element={<RbSteps />} />
          <Route path="/rb/03-architecture" element={<RbSteps />} />
          <Route path="/rb/04-hld" element={<RbSteps />} />
          <Route path="/rb/05-lld" element={<RbSteps />} />
          <Route path="/rb/06-build" element={<RbSteps />} />
          <Route path="/rb/07-test" element={<RbSteps />} />
          <Route path="/rb/08-ship" element={<RbSteps />} />
          <Route path="/rb/proof" element={<RbProof />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BuildProvider>
      </TemplateProvider>
    </ResumeProvider>
  )
}
