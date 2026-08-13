import './Date.css'

function DatePage() {
  return (
    <div className="date-page">
      
      <div className="date-columns"> 
        <img src={`${import.meta.env.BASE_URL}media/date.png`}  alt="Date" className="date-corner-image" />
        <div className="date-column"> 
          <p>In the times like this I wish I was a better writer but to make up for it I will try my best to be an authentic writer.
            Aleeyah, you are such an amazing person, you are beautiful, intelligent, smart, thoughtful, considerate, and I could keep
            going on and on. More than all those amazing qualities, you are my rock, you are one of the most important people that made
            Toronto start to feel like home, you are a listening ear, you are a teacher. For me you are so so much, and I want to be just as much to you,that's why
            I want to start this journey of being boyfriend and girlfriend, because in this journey of life I want you to be my partner that I travel with. I love you.
          </p>
        </div>
        <div className="date-column">
          <img src={`${import.meta.env.BASE_URL}media/together.png`}  alt="Together" className="date-together-image" />
        </div>
      </div>
    </div>
  )
}

export default DatePage
