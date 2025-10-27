import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Main from './Components/Main/Main.jsx'
import Phones from './Components/Phones/Phones.jsx'
import Phone from './Components/Phone/Phone.jsx'

const router = createBrowserRouter([
  {
    path:"/",
    Component: Main,
    children:[
      {

      path:'/',
      loader:()=>fetch('http://localhost:4000/phones'),
      hydrateFallbackElement: <p>Loading...</p>,
      Component: Phones

    },
    {
      path:"/phone/:id",
      Component: Phone,
      loader: ({params})=>{
        return fetch(`http://localhost:4000/phones/${params.id}`)


      }
    }
  ]

  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
