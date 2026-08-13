import { useNavigate } from 'react-router-dom'
import './Proposal.css'
import { useState } from 'react'

function Proposal() {
  const [negative, setNegative] = useState(false);
  const navigate = useNavigate()

  return (
    <div className="proposal-page">
      <img src={negative ? `${import.meta.env.BASE_URL}media/contemplating.jpg` :  `${import.meta.env.BASE_URL}media/proposal.png`} alt="Proposal" className="proposal-corner-image" />
      <p className="proposal-text">Aleeyah, Will you be my girlfriend?😣</p>
      {negative== true? <p className="optionless-text">Why did you think that would even be an option???😊</p>: <p></p>}
      <div className="proposal-choices">
        <button className="choice-btn yes" onClick={() => navigate('/date')}>Yes</button> 
        {negative==false?<button className="choice-btn no" onClick={()=> setNegative(true)}>No</button>: <div></div> }
      </div>
    </div>
  )
}

export default Proposal
