import { useState } from "react"
import "./App.css"

function App() {
  const [lastPeriod, setLastPeriod] = useState("")
  const [results, setResults] = useState(null)

  const formatDate = (date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })

  const calculate = () => {
    const lastDate = new Date(lastPeriod)
    const nextPeriod = new Date(lastDate)
    nextPeriod.setDate(lastDate.getDate() + 28)

    const ovulation = new Date(nextPeriod)
    ovulation.setDate(nextPeriod.getDate() - 14)

    const safeStart = new Date(lastDate)
    safeStart.setDate(lastDate.getDate() + 7)

    const safeEnd = new Date(ovulation)
    safeEnd.setDate(ovulation.getDate() - 4)

    setResults({
      nextPeriod: formatDate(nextPeriod),
      ovulationDate: formatDate(ovulation),
      safeStart: formatDate(safeStart),
      safeEnd: formatDate(safeEnd),
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    calculate()
  }

  return (
    <div className="wrapper">
      <div className="card">
        <h1>🩸 Period Tracker</h1>
        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="lastPeriod">Last Period Date:</label>
          <input
            id="lastPeriod"
            type="date"
            value={lastPeriod}
            onChange={(e) => setLastPeriod(e.target.value)}
            required
          />
          <button type="submit">Calculate</button>
        </form>

        {results && (
          <div className="results">
            <h2>Prediction Results</h2>
            <p><strong>Next Period:</strong> {results.nextPeriod}</p>
            <p><strong>Ovulation Date:</strong> {results.ovulationDate}</p>
            <p><strong>Safe Period:</strong> {results.safeStart} to {results.safeEnd}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
