import { Suspense, useState } from 'react'
import './App.css'
import Banner from './components/homepage/Banner'
import Navbar from './components/navbar/Navbar'
import Players from './components/homepage/players/Players'

const fetchPlayer = async () => {
  const res = await fetch('/data.json')
  return res.json();
}

function App() {
  const playersPromise = fetchPlayer()
  const [coin, setCoin] = useState(500)
  return (
    <div className='container mx-auto'>
      <Navbar coin={coin}></Navbar>
      <Banner></Banner>
      <Suspense fallback={<div className='flex justify-center m-40'><span className="loading loading-bars loading-xl w-20"></span></div>}>
        <Players playersPromise={playersPromise} setCoin={setCoin} coin={coin}></Players>
      </Suspense>
    </div>
  )
}

export default App
