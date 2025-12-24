import './App.css'
import useFetchUsers from './Hooks/customHook'

function App() {
  const {user, error, loading} = useFetchUsers()                                                                                 
  return (
    <>
    <div className="App">
      <h1 className="text-3xl font-bold underline">User List</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      <ul>
        {user.map((usr, index) => (
          <li key={index} className="border-b border-gray-300 py-2">
            <p className="font-semibold">{usr.firstName} {usr.lastName}</p>
            <p className="text-gray-600">{usr.email}</p>
          </li>
        ))}
      </ul>
    </div>
    </>
  )
}


export default App
