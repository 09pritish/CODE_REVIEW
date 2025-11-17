import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from 'react-simple-code-editor'
import prism from 'prismjs'
import axios from 'axios'
import Markdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import './App.css'
import 'highlight.js/styles/github.css'

function App() {
  const [count, setCount] = useState(0)
  const [code, setCode] = useState(` function sum(){
  return 1+1
}`)

const [review, setReview] = useState("");

  useEffect(() => {
    prism.highlightAll()
  }, []); 

  async function reviewCode() {
    try {
      console.log('Sending code to backend for review...')
      const response = await axios.post('http://localhost:3000/ai/get-review', { code })
      console.log('Raw response.data:', response.data)
      // backend sends { response: string }
      const text = response && response.data && typeof response.data.response === 'string'
        ? response.data.response
        : JSON.stringify(response.data)
      setReview(text)
    } catch (err) {
      console.error('Error requesting review:', err)
      setReview('Error getting review. Check the server or console for details.')
    }

  }

  return (
    <>
    <main>
      <div className="left">
        <div className="code">
          <Editor
            value={code}
            onValueChange={code => setCode(code)}
            highlight={code => prism.highlight(code, prism.languages.javascript, 'javascript')}
            padding={10}
            style={{
              fontFamily: '"Fira code", "Fira Mono", monospace',
              fontSize: 16,
              border: "1px solid #ddd",
              borderRadius: "5px",
              height: "100%",
              width: "100%"
            }}
          />
        </div>
        <div onClick={reviewCode}
         className="review">Review</div>
      </div>
      <div className="right">
        <div><Markdown

            rehypePlugins={[ rehypeHighlight ]}

          >{review}</Markdown>
        </div>
      </div>
    </main>
    </>
  )
}



export default App
