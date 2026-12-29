import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Blogs from './components/Blogs';
import NewBlog from './components/NewBlog';
import Navbar from './components/Navbar';
import RouteFallbackComponent from './components/RouteFallbackComponent';
import ReadBlog from './components/ReadBlog';
import Login from './components/Login';
import SignUp from './components/SignUp';
import ProtectedLayoutLogin from './components/ProtectedLayoutLogin';
import ProtectedLayout from './components/ProtectedLayout';
import Optimisation from './Memo/Optimisation';

const App = () => {
  return (
    <div className=''>
      <BrowserRouter>
        <Navbar />

        <Routes>

          <Route element={<ProtectedLayoutLogin />}>
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<SignUp />} />
          </Route>

          <Route element={<ProtectedLayout />}>
            <Route path='/' element={<Blogs />} />
            <Route path='/new-blog' element={<NewBlog />} />
            <Route path='/read-blog/:id' element={<ReadBlog />} />
          </Route>
          <Route path="*" element={<RouteFallbackComponent />} />

        </Routes>
      </BrowserRouter>

      {/* <Optimisation /> */}

    </div>
  )
}

export default App