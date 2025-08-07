import React from 'react'
import { tvData } from '../data/data/tv'

const Tvs = () => {

      const firstFiveImages = tvData.slice(0,5)

  return (
    <>
     <div className='proTitle'> 
      <h2>Tvs</h2>
      </div>
    <div className='proSection'>
      {
         firstFiveImages.map((item) => {
        return(
            <div className='imgBox'>
                <img className="proImage" src={item.image} alt=''/>
            </div>
        )
       })
      }
    </div>
    </>
  )
}

export default Tvs
