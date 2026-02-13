import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [userData, setUserData] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    const response = await axios.get(
      'https://picsum.photos/v2/list?page=2&limit=30'
    )
    setUserData(response.data) 
    console.log(response.data)
    setLoading(false)
  }


  useEffect(() => {

    fetchData()
  }, [])


  return (
    <div className='p-4 bg-black min-h-screen mb-0.5 text-white'>
     

      {loading && <p>Loading...</p>}

      {!loading && userData.length === 0 && <p>No data loaded</p>}

      <div className='flex flex-wrap gap-4'>
        {userData.map((elem, idx) => (
          <div key={idx}>
            <a href={elem.url} target='_blank' rel='noreferrer'>
              <div className='h-40 w-44 overflow-hidden rounded-xl'>
                <img
                  className='h-full w-full object-cover'
                  src={elem.download_url}
                  alt={elem.author}
                />
              </div>
              <h2 className='font-bold text-lg'>{elem.author}</h2>
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
