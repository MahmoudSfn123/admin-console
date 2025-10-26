import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/home/Home";
import Single from "./pages/single/Single";
import New from "./pages/new/New";
import Login from "./pages/login/Login";
import Hierarchy from "./pages/hierarchy/Hierarchy";
import Users from "./pages/users/Users";
import Edit from "./pages/edit/Edit";
import { userInputs } from "./formData";
import EntityForm from "./pages/hierarchy/EntityForm";
import "./style/dark.scss";
import NestedHierarchy from "./pages/hierarchy/NestedHierarchy";
import { useContext } from "react";
import { DarkModeContext } from "./context/darkModeContext";
import ProtectedRoute from "./ProtectedRoute";


const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    ),
  },
  {
    path: "users",
    element: (
      <ProtectedRoute>
        <Users />
      </ProtectedRoute>
    ),
  },

  {
    path: "users/new",
    element: (
      <ProtectedRoute>
        <New inputs={userInputs} title={"Add New User"} />
      </ProtectedRoute>
    ),
  },
  {
    path: "/hierarchy",
    element: <Hierarchy />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "users/:userId/edit",
    element: (
      <ProtectedRoute>
        <Edit inputs={userInputs} title={"Edit User"} />
      </ProtectedRoute>
    ),
  },
  {
    path: "users/:userId",
    element: (
      <ProtectedRoute>
        <Single />
      </ProtectedRoute>
    ),
  },
  {
  path: "/departments/new",
  element: (
    <ProtectedRoute>
      <EntityForm />
    </ProtectedRoute>
  ),
},
{
  path: "/directories/new",
  element: (
    <ProtectedRoute>
      <EntityForm />
    </ProtectedRoute>
  ),
},
{
  path: "/branches/new",
  element: (
    <ProtectedRoute>
      <EntityForm />
    </ProtectedRoute>
  ),
},
{
  path:"/hierarchy/:entityType/new" ,
  element:<EntityForm />
},
{
  path: "/teams/new",
  element: (
    <ProtectedRoute>
     <EntityForm />
    </ProtectedRoute>
  ),
},

  {
    path: "/hierarchy/nested",
    element: <NestedHierarchy />,
  },
  
]);

function App() {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
