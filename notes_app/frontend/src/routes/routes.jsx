
import { createBrowserRouter, Navigate } from "react-router-dom";

import NotesPage from "../features/notes/pages/NotesPage.jsx";
import NotePage from "../features/notes/pages/NotePage.jsx";
import CreateNotePage from "../features/notes/pages/CreateNotePage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/notes" replace />,
  },
  {
    path: "/notes",
    element: <NotesPage />,
  },
  {
    path: "/notes/:id",
    element: <NotePage />,
  },
  {
    path: "/notes/create",
    element: <CreateNotePage />,
  },
]);

export default router;
