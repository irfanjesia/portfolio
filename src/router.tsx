import { createHashRouter } from 'react-router'

import App from './App'
import { HomePage } from './pages/home-page'
import { NotFoundPage } from './pages/not-found-page'

export const router = createHashRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
