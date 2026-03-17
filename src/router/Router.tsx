import React from 'react'
import { Route, Routes } from 'react-router-dom'
import WelcomePage from '../pages/WelcomePage'
import CountriesPage from '../pages/CountriesPage'

const Router:React.FC = () => {
  return (
    <Routes>
        <Route path='/' element={<WelcomePage/>}/>
        <Route path='/countries' element={<CountriesPage/>}/>
    </Routes>
  )
}

export default Router