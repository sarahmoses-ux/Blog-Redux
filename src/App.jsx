import { useEffect, useState } from 'react'
import './App.css'

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users'

export default function App() {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadUsers() {
      try {
        setIsLoading(true)
        setError('')

        const response = await fetch(USERS_API_URL, { signal: controller.signal })

        if (!response.ok) {
          throw new Error('Failed to fetch users. Please try again.')
        }

        const data = await response.json()
        setUsers(data.slice(0, 5))
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Something went wrong while fetching users.')
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadUsers()

    return () => controller.abort()
  }, [])

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">Student Exercise</p>
        <h1>User Directory</h1>
        <p className="hero-copy">
          Fetches users from the JSONPlaceholder API, limits results to the first five, and
          filters them by name.
        </p>
      </section>

      <section className="directory-panel">
        <div className="toolbar">
          <div>
            <p className="panel-kicker">Search Users</p>
            <h2>Names and emails</h2>
          </div>

          <label className="search-field" htmlFor="user-search">
            <span className="sr-only">Search users by name</span>
            <input
              id="user-search"
              type="search"
              placeholder="Search by name"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>
        </div>

        {isLoading ? <p className="status-message">Loading users...</p> : null}

        {!isLoading && error ? <p className="status-message error-message">{error}</p> : null}

        {!isLoading && !error && filteredUsers.length === 0 ? (
          <p className="status-message">No users match your search.</p>
        ) : null}

        {!isLoading && !error && filteredUsers.length > 0 ? (
          <div className="user-list">
            {filteredUsers.map((user) => (
              <article className="user-card" key={user.id}>
                <p className="user-label">User {user.id}</p>
                <h3>{user.name}</h3>
                <a href={`mailto:${user.email}`}>{user.email}</a>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  )
}
