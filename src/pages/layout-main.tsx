import { NavLink, Outlet } from "react-router";
import Container from "../components/container";
import Text from "../components/text"
import Header from "../core-components/header";

export default function LayoutMain(){
    return(
    <>
        <Header/>    
        <main className="mt-4 md:mt-8">
            <Outlet/>
        </main>
        <footer className="my-5 md:my-10">
            <nav className="flex items-center justify-center gap-4">
                <NavLink to="/componentes">
                    <Text variant="body-sm-bold" className="text-gray-300">
                        componentes
                    </Text>
                </NavLink>
                <NavLink to="/">
                    <Text variant="body-sm-bold" className="text-gray-300">
                        tarefas
                    </Text>
                </NavLink>
            </nav>
        </footer>
    </>)
}