import { useState } from 'react'
import BreedsList from './components/BreedsList.jsx'
import BreedDetails from './components/BreedDetails.jsx'
import DogFacts from './components/DogFacts.jsx'
import DogGroups from './components/DogGroups.jsx'

export default function App() {
  const [selectedBreedId, setSelectedBreedId] = useState(null)

  return (
    <div className="app">
      <header className="app-header">
        <h1>🐶 Dog Query App</h1>
        <p className="app-subtitle">Explore breeds, facts, and groups powered by the Dog API</p>
      </header>

      <main className="app-main">
        <div className="top-section">
          <section className="section breeds-section">
            <h2 className="section-title">Dog Breeds</h2>
            <BreedsList
              selectedBreedId={selectedBreedId}
              onSelectBreed={setSelectedBreedId}
            />
          </section>

          {selectedBreedId && (
            <section className="section details-section">
              <h2 className="section-title">Breed Details</h2>
              <BreedDetails
                breedId={selectedBreedId}
                onClose={() => setSelectedBreedId(null)}
              />
            </section>
          )}
        </div>

        <div className="bottom-section">
          <section className="section facts-section">
            <h2 className="section-title">Dog Facts</h2>
            <DogFacts />
          </section>

          <section className="section groups-section">
            <h2 className="section-title">Dog Groups</h2>
            <DogGroups />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>Data from <a href="https://dogapi.dog" target="_blank" rel="noreferrer">dogapi.dog</a></p>
      </footer>
    </div>
  )
}
