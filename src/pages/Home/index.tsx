import Intro from './components/Intro'
import Contacts from './components/Contacts'
import Projects from './components/Projects'
import FAQ from './components/FAQ'
import type { TokenProps } from './home.type'

function Home({ infoToken }: TokenProps) {
  return (
    <>
      <Intro />
      <Projects infoToken={infoToken} />
      <Contacts infoToken={infoToken} />
      <FAQ />
    </>
  )
}

export default Home