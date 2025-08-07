

import React from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './stores/pages/LandingPage';
import Kitchen from './stores/components/Kitchen';
import MobilePage from './stores/pages/MobilePage';
import ComputerPage from './stores/pages/ComputerPage';
import AcPage from './stores/pages/AcPage';
import BooksPage from './stores/pages/BooksPage';
import FridgePage from './stores/pages/FridgePage';
import FurniturePage from './stores/pages/FurniturePage';
import MenPage from './stores/pages/MenPage';
import SpeakerPage from './stores/pages/SpeakerPage';
import TvPage from './stores/pages/TvPage';
import WatchPage from './stores/pages/WatchPage';
import WomanPage from './stores/pages/WomanPage';
import MobileSingle from './stores/singles/MobileSingle';
import ComputerSingle from './stores/singles/ComputerSingle';
import AcSingle from './stores/singles/AcSingle';
import BooksSingle from './stores/singles/BooksSingle';
import FridgeSingle from './stores/singles/FridgeSingle';
import KitchenSingle from './stores/singles/KitchenSingle';
import MenSingle from './stores/singles/MenSingle';
import UserCart from './stores/UserCart'
import FurnitureSingle from './stores/singles/FurnitureSingle';
import SpeakerSingle from './stores/singles/SpeakerSingle';
import TvSingle from './stores/singles/TvSingle';
import WatchSingle from './stores/singles/WatchSingle';
import WomanSingle from './stores/components/Watch';


const App = () => {
  return (
    <div>
      <Routes>
         <Route path='/' element={<LandingPage/>}/>
         <Route path='/kitchen' element={<Kitchen />}/>
         <Route path='/mobiles' element={<MobilePage/>}/>
         <Route path='/computers' element={<ComputerPage/>}/>
         <Route path='/ac' element={<AcPage/>}/>
         <Route path='/books' element={<BooksPage/>}/>
         <Route path='/fridge' element={<FridgePage/>}/>
         <Route path='/furniture' element={<FurniturePage/>}/>
         <Route path='/men' element={<MenPage/>}/>
         <Route path='/speaker' element={<SpeakerPage/>}/>
         <Route path='/tv' element={<TvPage/>}/>
         <Route path='/watch' element={<WatchPage/>}/>
         <Route path='/woman' element={<WomanPage/>}/>
             <Route path='/mobiles/:id' element={<MobileSingle/>}/>
             <Route path='/computers/:id' element={<ComputerSingle/>}/>
             <Route path='/ac/:id' element= {<AcSingle/>}/>
             <Route path='/books/:id' element= {<BooksSingle/>}/>
             <Route path='/fridge/:id' element= {<FridgeSingle/>}/>
             <Route path='/furniture/:id' element= {<FurnitureSingle/>}/>
             <Route path='/kitchen/:id' element= {<KitchenSingle/>}/>
             <Route path='/men/:id' element= {<MenSingle/>}/>
             <Route path='/speaker/:id' element={<SpeakerSingle/>}/>
             <Route path='/tv/:id' element={<TvSingle />}/>
             <Route path='/watch/:id' element={<WatchSingle />}/>
             <Route path='/woman/:id' element={<WomanSingle />}/>
             <Route path='/cart' element= {<UserCart/>}/>  
         
      
         
    


     </Routes>
    </div>
  )
}

export default App
