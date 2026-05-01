import { useQuery } from '@tanstack/react-query'

async function fetchBreeds() {
  const res = await fetch('https://dogapi.dog/api/v2/breeds')
  if (!res.ok) throw new Error(`Failed to fetch breeds: ${res.status}`)
  return res.json()
}

export default function BreedsList({ selectedBreedId, onSelectBreed }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['breeds'],
    queryFn: fetchBreeds,
  })

  if (isPending) {
    return (
      <div className="state-container">
        <div className="spinner" />
        <p className="state-text">Loading breeds...</p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="state-container error">
        <p className="state-text">⚠️ {error.message}</p>
      </div>
    )
  }

  const breeds = data?.data ?? []

  return (
    <ul className="breeds-list">
      {breeds.map((breed) => (
        <li
          key={breed.id}
          className={`breed-item ${selectedBreedId === breed.id ? 'active' : ''}`}
          onClick={() => onSelectBreed(breed.id)}
        >
          <span className="breed-name">{breed.attributes.name}</span>
          {breed.attributes.life?.min && (
            <span className="breed-life">
              {breed.attributes.life.min}–{breed.attributes.life.max} yrs
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}
