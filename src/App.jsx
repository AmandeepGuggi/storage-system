import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DirectoryView from "./DirectoryView";
import Register from "./Register";
// import "./App.css";
import Login from "./Login";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/signUp";
import Dashboard from "./pages/Dashboard";


const router = createBrowserRouter([
  {
    path: "/directoryView",
    element: <DirectoryView />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  // {
  //   path: "/directory/:dirId",
  //   element: <DirectoryView />,
  // },
  {
    path: "/directory/:dirId",
    element: <Dashboard />,
  },
  {
    path: "/signIn",
    element: <SignIn />,
  },
  {
    path: "/signUp",
    element: <SignUp />,
  },
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/:page",
    element: <Dashboard />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
