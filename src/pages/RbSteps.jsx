import { useLocation, Navigate } from 'react-router-dom'
import { useBuild } from '../context/BuildContext'
import { StepPage } from '../components/StepPage'

const PATH_TO_STEP = {
  '/rb/01-problem': 1,
  '/rb/02-market': 2,
  '/rb/03-architecture': 3,
  '/rb/04-hld': 4,
  '/rb/05-lld': 5,
  '/rb/06-build': 6,
  '/rb/07-test': 7,
  '/rb/08-ship': 8,
}

export function RbSteps() {
  const { pathname } = useLocation()
  const { STEP_ROUTES, hasArtifactForStep } = useBuild()
  const stepNumber = PATH_TO_STEP[pathname]
  if (!stepNumber) return <Navigate to="/rb/01-problem" replace />

  const stepIndex = stepNumber - 1
  const firstIncomplete = STEP_ROUTES.findIndex((_, i) => !hasArtifactForStep(i))

  if (firstIncomplete !== -1 && stepIndex > firstIncomplete) {
    return <Navigate to={STEP_ROUTES[firstIncomplete]} replace />
  }

  return <StepPage stepNumber={stepNumber} />
}
