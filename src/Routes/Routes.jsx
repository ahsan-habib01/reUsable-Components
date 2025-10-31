import { createBrowserRouter } from 'react-router';
import RootLayout from '../Layouts/RootLayout';
import Login from '../Components/Login/Login';
import Register from '../Components/Register/Register';
import ErrorPage from '../Components/Error/ErrorPage';
import Loading from '../Components/Loading/Loading';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    hydrateFallbackElement: <Loading></Loading>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: 'login',
        Component: Login,
      },
      {
        path: 'register',
        Component: Register,
      },
    ],
  },
]);
export default router;
