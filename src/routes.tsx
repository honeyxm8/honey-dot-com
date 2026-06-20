import { createBrowserRouter } from "react-router";
import Home from "./home/home";

function Root() {
    return <h1>Hello world!!</h1>;
}

export const router = createBrowserRouter([
    { 
        path: "/", 
        Component: Home,
        children: [
            { index: true, Component: Home}
        ],
    },
]);
