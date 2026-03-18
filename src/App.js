import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import TagItem from './components/TagItem'
import TaskItem from './components/TaskItem'
import './App.css'

const tagsList = [
  {optionId: 'HEALTH', displayText: 'Health'},
  {optionId: 'EDUCATION', displayText: 'Education'},
  {optionId: 'ENTERTAINMENT', displayText: 'Entertainment'},
  {optionId: 'SPORTS', displayText: 'Sports'},
  {optionId: 'TRAVEL', displayText: 'Travel'},
  {optionId: 'OTHERS', displayText: 'Others'},
]

const App = () => {
  const [taskInput, setTaskInput] = useState('')
  const [tasksList, setTasksList] = useState([])
  const [activeTag, setActiveTag] = useState('')
  const [activeTagOption, setActiveTagOption] = useState(tagsList[0].optionId)

  const onChangeTaskInput = event => {
    setTaskInput(event.target.value)
  }

  const onChangeTagOption = event => {
    setActiveTagOption(event.target.value)
  }

  const onAddTask = event => {
    event.preventDefault()

    if (taskInput.trim() === '') {
      return
    }

    const newTask = {
      id: uuidv4(),
      task: taskInput,
      tag: activeTagOption,
    }

    setTasksList(prevState => [...prevState, newTask])
    setTaskInput('')
    setActiveTagOption(tagsList[0].optionId)
  }

  const onClickTag = optionId => {
    if (activeTag === optionId) {
      setActiveTag('')
    } else {
      setActiveTag(optionId)
    }
  }

  const filteredTasks =
    activeTag === ''
      ? tasksList
      : tasksList.filter(each => each.tag === activeTag)

  return (
    <div className="app-container">
      <div className="left-container">
        <h1 className="main-heading">Create a task!</h1>

        <form onSubmit={onAddTask}>
          <label htmlFor="task" className="label">
            Task
          </label>
          <input
            id="task"
            type="text"
            className="input"
            value={taskInput}
            onChange={onChangeTaskInput}
          />

          <label htmlFor="tag" className="label">
            Tags
          </label>
          <select
            id="tag"
            className="select"
            value={activeTagOption}
            onChange={onChangeTagOption}
          >
            {tagsList.map(each => (
              <option key={each.optionId} value={each.optionId}>
                {each.displayText}
              </option>
            ))}
          </select>

          <button type="submit" className="add-button">
            Add Task
          </button>
        </form>
      </div>

      <div className="right-container">
        <h1 className="tags-heading">Tags</h1>

        <ul className="tags-list">
          {tagsList.map(each => (
            <TagItem
              key={each.optionId}
              tagDetails={each}
              isActive={activeTag === each.optionId}
              onClickTag={onClickTag}
            />
          ))}
        </ul>

        <h1 className="tasks-heading">Tasks</h1>

        {filteredTasks.length === 0 ? (
          <p className="no-tasks">No Tasks Added Yet</p>
        ) : (
          <ul className="tasks-list">
            {filteredTasks.map(each => (
              <TaskItem key={each.id} taskDetails={each} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
