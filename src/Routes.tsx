import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom"
import Home from "./components/Pages/Home"
import Project from "./components/Pages/Project"
// import { AxiosSetup } from "./services/DefaultAxios"

const MainRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="" element={
                    <>
                        {/* <AxiosSetup /> */}
                        <Outlet />
                    </>
                }>
                    <Route>
                        <Route path="/" element={<Home />}/>
                        <Route path="/project" element={<Project />}/>
                    </Route>
             
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default MainRoutes