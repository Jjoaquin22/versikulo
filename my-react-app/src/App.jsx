import Header from './Header.jsx'
import { useState } from 'react'

const VERSION = "en-kjv"

const booksAndChapters = {
  genesis: 50, exodus: 40, leviticus: 27, numbers: 36, deuteronomy: 34,
  joshua: 24, judges: 21, ruth: 4, "1samuel": 31, "2samuel": 24,
  "1kings": 22, "2kings": 25, "1chronicles": 29, "2chronicles": 36,
  ezra: 10, nehemiah: 13, esther: 10, job: 42, psalms: 150,
  proverbs: 31, ecclesiastes: 12, songofsolomon: 8, isaiah: 66,
  jeremiah: 52, lamentations: 5, ezekiel: 48, daniel: 12, hosea: 14,
  joel: 3, amos: 9, obadiah: 1, jonah: 4, micah: 7, nahum: 3,
  habakkuk: 3, zephaniah: 3, haggai: 2, zechariah: 14, malachi: 4,
  matthew: 28, mark: 16, luke: 24, john: 21, acts: 28,
  romans: 16, "1corinthians": 16, "2corinthians": 13, galatians: 6,
  ephesians: 6, philippians: 4, colossians: 4, "1thessalonians": 5,
  "2thessalonians": 3, "1timothy": 6, "2timothy": 4, titus: 3,
  philemon: 1, hebrews: 13, james: 5, "1peter": 5, "2peter": 3,
  "1john": 5, "2john": 1, "3john": 1, jude: 1, revelation: 22,
}

const bookNames = Object.keys(booksAndChapters)

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function App() {
  const [verse, setVerse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function generateRandomVerse() {
    setLoading(true)
    setError(null)

    const book = bookNames[getRandomInt(0, bookNames.length - 1)]
    const chapter = getRandomInt(1, booksAndChapters[book])

    try {
      const url = `https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/${VERSION}/books/${book}/chapters/${chapter}.json`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Unable to load a chapter right now.')
      }

      const { data } = await response.json()
      const selectedVerse = data[getRandomInt(0, data.length - 1)]
      setVerse(selectedVerse)
    } catch {
      setError('Unable to load a verse. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="app-shell">
      <Header />
      <p className="subtitle">A moment of scripture, chosen for you.</p>

     

      {verse && (
        <article className="verse-card" aria-live="polite">
          <span className="verse-label">Today&apos;s reading</span>
          <p className="verse-text">&ldquo;{verse.text}&rdquo;</p>
          <p className="verse-reference">
            {verse.book} {verse.chapter}:{verse.verse}
          </p>
        </article>
      )}


      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
      
       <button className="generate-button" onClick={generateRandomVerse} disabled={loading}>
        {loading ? 'Loading...' : 'Generate Random Verse'}
      </button>
    </main>
  )
}

export default App
