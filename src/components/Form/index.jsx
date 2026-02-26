import {useState,useEffect} from 'react'
import TaskItem from '../TaskItem'
import './index.css'

const Form = () => {
  const [nameInput, setNameInput] = useState('')
  
  
  const [inputList, setInputList] = useState([])
  const [searchValue, setSearchValue] = useState('')

  const submitInput = event => {
    event.preventDefault()

    console.log(typeof(JSON.parse(localStorage.getItem("height"))))

    const newTask = {
      id: inputList.length + 1,
      title: nameInput,
      
    }

    
    setInputList([...inputList, newTask])
    setNameInput('')
    
  }

  const Delete = id => {
    const afterDelete = inputList.filter(each => each.id !== id)
    setInputList(afterDelete)
  }

  const filteredList = inputList.filter(each =>
    each.title.toLowerCase().includes(searchValue.toLowerCase()),
  )





  return (
    <div>
      <form className="input-form" onSubmit={submitInput}>
        <input
          className="heading-text"
          placeholder="add Note..."
          type="text"
          value={nameInput}
          onChange={e => setNameInput(e.target.value)}
        />

        <button className="input-button" type="submit">
          ADD
        </button>
        </form>

      <input
        className="search-input"
        type="search"
        placeholder="Search..."
        onChange={e => setSearchValue(e.target.value)}
      />

      {filteredList.map(each => (
        <TaskItem key={each.id} value={each} Delete={Delete} />
      ))}
    </div>
  )
}

export default Form
