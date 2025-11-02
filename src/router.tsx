import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Plan from './pages/Plan'
import Saved from './pages/Saved'
import Settings from './pages/Settings'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'plan', element: <Plan /> },
      { path: 'saved', element: <Saved /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
])
