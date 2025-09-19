import { useState } from 'react'
import Card from '../components/Card.jsx'
import { imgMap } from '../data/data.js'


function Game() {
  return (
    <>
        <div className='p-5 flex flex-wrap'>
          {imgMap.map((card, index) => (
            <Card 
              key = {index}
              title = {card.title}
              image = {card.image}
            />
          ))}
        </div>
    </>
  )
}

export default Game
