import { useState } from 'react'
import axios from 'axios'
import SearchPage from './components/SearchPage'
import ProcessingScreen from './components/ProcessingScreen'
import ResultsPage from './components/ResultsPage'

function App() {
  const [view, setView] = useState('search') // 'search' | 'processing' | 'results'
  const [input, setInput] = useState('')
  const [results, setResults] = useState([])

  const handleRunPipeline = async () => {
    if (!input.trim()) return

    setView('processing')

    try {
      const response = await axios.post('http://localhost:5000/run-pipeline', {
        keyword: input
      })

      // Map the data to match the expected format
      const mappedResults = response.data.map(item => ({
        title: item.title,
        source: item.source,
        published: item.published_at,
        summary: item.summary,
        image: item.image,
        flashcard: {
          question: item.question,
          answer: item.answer
        },
        entity: item.entity,
        contact: item.person_of_contact
      }))

      setResults(mappedResults)
      setView('results')
    } catch (error) {
      console.error('Error running pipeline:', error)
      alert('Error running pipeline. Please try again.')
      setView('search')
    }
  }

  const handleResetSearch = () => {
    setInput('')
    setResults([])
    setView('search')
  }

  return (
    <>
      {view === 'search' && (
        <SearchPage input={input} setInput={setInput} onRun={handleRunPipeline} />
      )}
      {view === 'processing' && <ProcessingScreen />}
      {view === 'results' && (
        <ResultsPage topic={input} cards={results} onNewSearch={handleResetSearch} />
      )}
    </>
  )
}

export default App
