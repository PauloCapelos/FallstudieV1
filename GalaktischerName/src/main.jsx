import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.jsx"

import { createBrowserRouter, RouterProvider } from "react-router"

import ChronicleListRoute from "./routes/ChronicleListRoute"
import ChronicleDetailRoute from "./routes/ChronicleDetailRoute"
import ChronicleCreateRoute from "./routes/ChronicleCreateRoute"
import ChronicleEditRoute from "./routes/ChronicleEditRoute"
import MyErrorPage from "@/components/MyErrorPage"

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <ChronicleListRoute />,
                loader: ChronicleListRoute.loader,
            },
            {
                path: "/chronicles/:id",
                element: <ChronicleDetailRoute />,
                loader: ChronicleDetailRoute.loader,
            },
            {
                path: "/chronicles/:id/edit",
                element: <ChronicleEditRoute />,
                loader: ChronicleEditRoute.loader,
                action: ChronicleEditRoute.action,
                errorElement: <MyErrorPage />,
            },
            {
                path: "/chronicles/create",
                element: <ChronicleCreateRoute />,
                action: ChronicleCreateRoute.action,
                errorElement: <div>Oh no</div>,
            },
        ],
    },
])

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
)
