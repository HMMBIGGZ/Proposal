import { useNavigate } from 'react-router-dom'
import './Question.css'

function Question() {
  const navigate = useNavigate()

  return (
    <div className="question-page">
      
      <p className="question-text">I have a question to ask you🥀</p>
      <button className="continue-btn" onClick={() => navigate('/propose')}>
        Continue
      </button> 
      <img src={`${import.meta.env.BASE_URL}media/question.png`} alt="Question" className="question-corner-image" />
    </div>
  )
}

export default Question
