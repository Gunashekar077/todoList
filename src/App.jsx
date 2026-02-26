import {useState} from 'react'
import Form from './components/Form'
import './App.css'
import TaskItem from './components/TaskItem'

const App = () => {
  const [isLight, setIsLight] = useState(true)
  

  const onbtnButton = () => {
    setIsLight(prev => !prev)
  }
   return (
    <div className='Total-container'>
         <div className={isLight ? 'app-container light' : 'app-container dark'}>
      <div className="task-container">
        <h1 className="title">TODO LIST</h1>
        <button className="mode-btn" onClick={onbtnButton}>
          {isLight ? 'LIGHT' : 'DARK'}
        </button>
      </div>

      <Form />


       
    </div>
    </div>
    
  )
}

export default App
