import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from './pages/Home';
import DiscoverPage from './pages/DiscoverPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import CreateCommunityPage from './pages/CreateCommunityPage';
import CommunityDashboard from './pages/CommunityDahsboard';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/discover",
        element: <DiscoverPage />,
      },
      {
        path: "/signin",
        element: <SignInPage />,
      },
      {
        path: "/signup",
        element: <SignUpPage />,
      },
      {
        path: "/create-thrivecircle",
        element: <CreateCommunityPage />,
      },
      {
        path: "/dashboard/:slug",
        element: <CommunityDashboard />,
      },
    ],
  },
]);

export default router;