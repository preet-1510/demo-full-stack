import React from 'react'
import { Route, Routes } from 'react-router-dom'
import List from './List'
import Edit from './Edit'
import Create from './Create'
import View from './View'

const index = () => {
  return (
    <Routes>
        <Route index path='/' element={<List/>}/>
        <Route index path='/:id' element={<View/>}/>
        <Route index path='/edit/:id' element={<Edit/>}/>
        <Route index path='/create' element={<Create/>}/>
    </Routes>
  )
}

export default index