import Background from './components/Background'
import Cmf from './components/Cmf'
import Concept from './components/Concept'
import CoreFeatures from './components/CoreFeatures'
import DesignOpportunity from './components/DesignOpportunity'
import FinalSummary from './components/FinalSummary'
import FinalForm from './components/FinalForm'
import Hero from './components/Hero'
import Interaction from './components/Interaction'
import Navigation from './components/Navigation'
import ProductValue from './components/ProductValue'
import ProjectOverview from './components/ProjectOverview'
import UserInsight from './components/UserInsight'

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-grain">
      <Navigation />
      <main>
        <Hero />
        <ProjectOverview />
        <Background />
        <UserInsight />
        <DesignOpportunity />
        <Concept />
        <FinalForm />
        <CoreFeatures />
        <Interaction />
        <Cmf />
        <ProductValue />
        <FinalSummary />
      </main>
    </div>
  )
}

export default App
