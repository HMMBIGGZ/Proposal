import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Question from './question/Question'
import Proposal from './proposal/Proposal'
import DatePage from './date/Date'

function App() {
  return (
    <BrowserRouter basename="/Proposal">
      <Routes>
        <Route path="/" element={<Question />} />
        <Route path="/propose/" element={<Proposal />} />
        <Route path="/date/" element={<DatePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
