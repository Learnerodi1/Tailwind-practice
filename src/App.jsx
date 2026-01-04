import { useState } from 'react'
import './App.css'
import { First } from './component/firststyle'
import { Second } from './component/tailwindpaddingandmargin'
import { Third } from './component/flexbox'
import { Fourth } from './component/newflex'
import { BodyInside } from './component/bodyInside'
import { Fifth } from './component/button'

function App() {
  return (
    <>
      <First />
      <Second/>

      <Third/>

      <Fourth/>
      <div className='text-green-800'>
        hello
      </div>
      <button className='px-8 py-4 border-3 m-3 round-10' > Help me</button>

      <BodyInside/>

      <Fifth/>
    </>
  )
}

export default App
