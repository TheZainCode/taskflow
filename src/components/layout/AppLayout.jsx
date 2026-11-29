import Sidebar from "./Sidebar";
import Header from "./Header";
function AppLayout({title, children}){
    return(
        <div className="bg-[var(--color-bg)] min-h-screen">
            <Sidebar />
            <div className="ml-64">
                <Header title={title} />
                <main className="mt-16 p-[var(--spacing-lg)]">
                    {children}
                </main>
            </div>
        </div>
    )
}
export default AppLayout;