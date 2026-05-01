import { useQuery } from '@tanstack/react-query'

async function fetchBreedById(id) {
  const res = await fetch(`https://dogapi.dog/api/v2/breeds/${id}`)
  if (!res.ok) throw new Error(`Failed to fetch breed details: ${res.status}`)
  return res.json()
}

export default function BreedDetails({ breedId, onClose }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['breed', breedId],
    queryFn: () => fetchBreedById(breedId),
    enabled: !!breedId,
  })

  if (isPending) {
    return (
      <div className="state-container">
        <div className="spinner" />
        <p className="state-text">Loading details...</p>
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

  const breed = data?.data
  const attrs = breed?.attributes ?? {}

  return (
    <div className="breed-card">
      <button className="close-btn" onClick={onClose} aria-label="Close details">
        ✕
      </button>

      <h3 className="breed-card-name">{attrs.name}</h3>

      {attrs.description && (
        <p className="breed-card-description">{attrs.description}</p>
      )}

      <div className="breed-card-stats">
        {attrs.life?.min != null && (
          <div className="stat">
            <span className="stat-label">Lifespan</span>
            <span className="stat-value">{attrs.life.min}–{attrs.life.max} years</span>
          </div>
        )}
        {attrs.male_weight?.min != null && (
          <div className="stat">
            <span className="stat-label">Male weight</span>
            <span className="stat-value">{attrs.male_weight.min}–{attrs.male_weight.max} kg</span>
          </div>
        )}
        {attrs.female_weight?.min != null && (
          <div className="stat">
            <span className="stat-label">Female weight</span>
            <span className="stat-value">{attrs.female_weight.min}–{attrs.female_weight.max} kg</span>
          </div>
        )}
        {attrs.hypoallergenic != null && (
          <div className="stat">
            <span className="stat-label">Hypoallergenic</span>
            <span className="stat-value">{attrs.hypoallergenic ? 'Yes' : 'No'}</span>
          </div>
        )}
      </div>
    </div>
  )
}
