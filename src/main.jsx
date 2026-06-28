// React Dependencies

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


//React-Router-DOm dependencies 

import { createBrowserRouter, RouterProvider } from 'react-router-dom'



// React Components

import Header from './header.jsx'
import Footer from './footer.jsx'
import UserCount from './usercount.jsx'
import UserName from './username.jsx'
import Form from './form.jsx'
import Table from './table.jsx'
import Piechart from './piechart.jsx'
import ChartError from './chartError.jsx'
import Error from './error.jsx'



const router = createBrowserRouter([
  {
    path: '/',
    element: <UserCount />,
    errorElement:<Error />
  },
  {
    path: '/username',
    element: <UserName />
  },
  {
    path: '/form',
    element: <Form />
  },
  {
    path: '/table',
    element: <Table />
  },
  {
    path: '/piechart',
    element: <Piechart />
  },
  {
    path: '/chartError',
    element: <ChartError />
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <RouterProvider  router={router} />
    <Footer />
  </StrictMode>,
)
