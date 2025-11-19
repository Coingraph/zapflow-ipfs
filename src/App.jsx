import React, { useState } from 'react'
import { StorachaClient } from '@storacha/client'

function App() {
  const [file, setFile] = useState(null)
  const [cid, setCid] = useState(null)
  const [gatewayUrl, setGatewayUrl] = useState('')
  const [files, setFiles] = useState(JSON.parse(localStorage.getItem('storachaFiles') || '[]'))
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e) => setFile(e.target.files[0])

  const uploadFile = async () => {
    if (!file) return
    setLoading(true)
    try {
      const client = await StorachaClient.create()
      const cid = await client.uploadFile(file)
      const url = `https://storacha.link/ipfs/${cid}`
      setCid(cid.toString())
      setGatewayUrl(url)

      const newFiles = [...files, { name: file.name, cid: cid.toString(), url, date: new Date().toISOString() }]
      setFiles(newFiles)
      localStorage.setItem('storachaFiles', JSON.stringify(newFiles))
    } catch (error) {
      console.error(error)
      alert('Upload failed: ' + error.message)
    }
    setLoading(false)
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial', maxWidth: '800px', margin: '0 auto' }}>
      <h1>� Storacha Mini DApp</h1>
      <p>Upload any file/image and get a permanent IPFS link</p>
      
      <input type="file" onChange={handleFileChange} style={{ margin: '10px 0' }} />
      <br />
      <button onClick={uploadFile} disabled={!file || loading} style={{ padding: '10px 20px', fontSize: '16px' }}>
        {loading ? 'Uploading...' : 'Upload to Storacha'}
      </button>

      {cid && (
        <div style={{ marginTop: '30px', padding: '20px', background: '#f0f0f0', borderRadius: '8px' }}>
          <h3>Upload successful!</h3>
          <p><strong>CID:</strong> {cid}</p>
          <p><strong>Share link:</strong> <a href={gatewayUrl} target="_blank" rel="noopener noreferrer">{gatewayUrl}</a></p>
        </div>
      )}

      {files.length > 0 && (
        <div style={{ marginTop: '40px' }}>
          <h3>Previously uploaded files (Bonus)</h3>
          <ul>
            {files.map((f, i) => (
              <li key={i} style={{ margin: '10px 0' }}>
                <strong>{f.name}</strong> → <a href={f.url} target="_blank" rel="noopener noreferrer">{f.url}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default App
