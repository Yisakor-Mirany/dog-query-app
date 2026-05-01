import { useQuery } from '@tanstack/react-query'

async function fetchGroups() {
  const res = await fetch('https://dogapi.dog/api/v2/groups')
  if (!res.ok) throw new Error(`Failed to fetch groups: ${res.status}`)
  return res.json()
}

export default function DogGroups() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['groups'],
    queryFn: fetchGroups,
  })

  if (isPending) {
    return (
      <div className="state-container">
        <div className="spinner" />
        <p className="state-text">Loading groups...</p>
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

  const groups = data?.data ?? []

  return (
    <ul className="groups-list">
      {groups.map((group) => (
        <li key={group.id} className="group-card">
          <h3 className="group-name">{group.attributes.name}</h3>
        </li>
      ))}
    </ul>
  )
}
