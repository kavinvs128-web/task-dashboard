import { useEffect, useState } from 'react'

export default function Home() {
  const [advice, setAdvice] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://api.adviceslip.com/advice')
      .then(res => res.json())
      .then(data => {
        setAdvice(data.slip.advice)
        setLoading(false)
      })
  }, [])

  return (
    <div style={{padding:20}}>
      <h1>Home</h1>
      {loading ? <p>Loading...</p> : <p>{advice}</p>}
    </div>
  )
}
