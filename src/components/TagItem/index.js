import './index.css'

const TagItem = props => {
  const {tagDetails, isActive, onClickTag} = props
  const {optionId, displayText} = tagDetails

  const activeClass = isActive ? 'active-tag' : ''

  const onClickButton = () => {
    onClickTag(optionId)
  }

  return (
    <li>
      <button
        type="button"
        className={`tag-button ${activeClass}`}
        onClick={onClickButton}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TagItem
