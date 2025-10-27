import React from 'react'
import Card from "./components/Card.jsx";

const App = () => {
  return (
    < div className='parent'>
     <Card user = 'Rohit' age = {18} img = "https://images.unsplash.com/photo-1731762524352-b5663f83a830?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDMxMnxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600"/>
     <Card user = 'Sumit' age = {20} img ="https://images.unsplash.com/photo-1752801516481-cfb8c47ee9a3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQxOXxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600"/>
     <Card user = 'Pari' age = {19} img ="https://plus.unsplash.com/premium_photo-1761351451892-18a0178908da?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDV8SnBnNktpZGwtSGt8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600"/>
  
    </div>
  )
}

export default App
