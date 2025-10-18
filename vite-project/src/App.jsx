import Main from './Main';

import ContactsState from './components/ContactsState';
import Reserve from './components/Reserve';
import Menu from './components/Menu';
import Blog from './components/Blog';
import AddTheme from './components/AddBlog';
import BlogState from './components/BlogState';

import './App.css';
import {Route, Routes} from 'react-router-dom';

function App() {
  return (

 <div>
      <Routes>
          <Route path='/' exact element={<Main/>} />

          <Route path='/contacts' exact element={<ContactsState/>} />
          <Route path='/reserve' exact element={<Reserve/>} />
          <Route path='/menu' exact element={<Menu/>} />
          <Route path='/blog' exact element={<Blog/>} />
          <Route path='/addtheme' exact element={<AddTheme/>} />
        <Route path='/blogstate' exact element={<BlogState/>} />
      </Routes>
  </div>

  )
}

export default App
