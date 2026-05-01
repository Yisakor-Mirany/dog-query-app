import { useQuery } from '@tanstack/react-query'

async function fetchFacts() {
  const res = await fetch('https://dogapi.dog/api/v2/facts?limit=5')
  if (!res.ok) throw new Error(`Failed to fetch facts: ${res.status}`)
  return res.json()
}

export default function DogFacts() {
  const { data, isPending, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['facts'],
    queryFn: fetchFacts,
  })

  if (isPending) {
    return (
      <div className="state-container">
        <div className="spinner" />
        <p className="state-text">Loading facts...</p>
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

  const facts = data?.data ?? []

  return (
    <div className="facts-container">
      <ul className="facts-list">
        {facts.map((fact) => (
          <li key={fact.id} className="fact-item">
            <span className="fact-icon">🐾</span>
            <p className="fact-text">{fact.attributes.body}</p>
          </li>
        ))}
      </ul>

      <button
        className="refresh-btn"
        onClick={() => refetch()}
        disabled={isFetching}
      >
        {isFetching ? 'Refreshing...' : '🔄 Refresh Facts'}
      </button>
    </div>
  )
}
