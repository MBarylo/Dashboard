import React, { useState, useEffect, useContext } from 'react'
import styles from './Quote.module.css'
import { ThemeContext } from './ThemeContext'

const Quote = () => {
  const [quote, setQuote] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [author, setAuthor] = useState('')
  const [copied, setCopied] = useState(false)
  const { theme } = useContext(ThemeContext)

  const fetchQuote = async () => {
    try {
      setError(null)
      setQuote(null)
      setLoading(true)

      const res = await fetch('https://dummyjson.com/quotes/random')
      const data = await res.json()

      setQuote(data.quote)
      setAuthor(data.author)
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const text = `${quote} — ${author}`

  const copy = () => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
      .catch((err) => {
        console.log('Error', err)
      })
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <div
      className={`${styles.wrapper} ${
        theme === 'dark' ? styles.dark : styles.light
      }`}
    >
      <h1 className={styles.title}>Daily quote</h1>

      <div className={`${styles.quoteCard} ${styles.fadeIn}`}>
        {loading ? (
          <p className={styles.loading}>Loading...</p>
        ) : (
          <div key={quote}>
            <p className={styles.quote}>"{quote}"</p>
            <p className={styles.author}>— {author}</p>
          </div>
        )}
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <button className={styles.button} onClick={fetchQuote}>
        New Quote
      </button>

      <div className={styles.shareButtons}>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
            `"${quote}" — ${author}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.twitter}
        >
          Share to Twitter (X)
        </a>

        <a
          href="https://www.facebook.com/sharer/sharer.php?u=https://example.com"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.facebook}
        >
          Share to Facebook
        </a>

        <button onClick={copy} className={styles.copy}>
          Copy to clipboard
        </button>
      </div>

      {copied && <p className={styles.copied}>Copied!</p>}
    </div>
  )
}

export default Quote
