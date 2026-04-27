import './App.css'
import UserList from './UserList.jsx'

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>JSONPlaceholder User Directory</h1>
      </header>
      <UserList />
    </div>
  )
}

export default App
