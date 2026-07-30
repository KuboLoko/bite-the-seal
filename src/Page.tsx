import { useDocumentHead } from '@/i18n/useDocumentHead'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Difference } from '@/components/sections/Difference'
import { WhereTheNightHappens } from '@/components/sections/WhereTheNightHappens'
import { Gallery } from '@/components/sections/Gallery'
import { Videos } from '@/components/sections/Videos'
import { MusicalUniverse } from '@/components/sections/MusicalUniverse'
import { Events } from '@/components/sections/Events'
import { Contact } from '@/components/sections/Contact'

export function Page() {
  useDocumentHead()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Difference />
        <WhereTheNightHappens />
        <Gallery />
        <Videos />
        <MusicalUniverse />
        <Events />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
