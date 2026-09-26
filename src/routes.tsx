import { createBrowserRouter, Outlet } from "react-router";
import Home from "./home/home";
import Stream from "./stream/stream";
import OWChallenges from "./owchallenges/owchallenges";
import DLGallery from "./dlgallery/dlgallery";

function Root() {
    return <Outlet />;
}

export const router = createBrowserRouter([
    { 
        path: "/",  
        Component: Root,
        children: [
            { index: true, Component: Home},
            { path: "stream", Component: Stream},
            { path: "owchallenges", Component: OWChallenges},
            { path: "dlgallery", Component: DLGallery}
        ],
    },
]);
