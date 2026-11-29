import { LayoutDashboard, CheckSquare, FolderKanban } from "lucide-react";
import { NavLink } from "react-router-dom";
function Sidebar(){
    const navItems=[
        { name: "Dashboard", to: "/dashboard", icon: LayoutDashboard},
        { name: "Tasks", to: "/tasks", icon: CheckSquare},
        { name: "Projects", to: "/projects", icon: FolderKanban}
    ];
    return(
        <aside className="fixed top-0 left-0 w-64 h-screen bg-[var(--color-surface)] border-r border-[var(--color-border)] transition-all flex flex-col gap-6 items-center">
            <div className="h-16 px-6 border-b border-[var(--color-border)] flex items-center w-full">
                <span className="text-lg font-bold text-[var(--color-text)]">TaskFlow</span>
            </div>
            <nav className="flex flex-col space-y-1.5 items-start w-full">
                {navItems.map((item)=>{
                    const IconComponent=item.icon;
                    const isDashboard = item.to === "/dashboard";
                    return(
                        <NavLink end={isDashboard} className={({isActive})=>`flex items-center px-3 py-3 gap-3 w-full font-semibold rounded-[var(--radius-md)] transition-colors ${isActive ? "bg-[var(--color-primary)] text-white" : "text-[var(--color-muted-text)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)]"}`} to={item.to} key={item.to}>
                            <IconComponent className="w-5 h-5 shrink-0" />
                            <span>{item.name}</span>
                        </NavLink>
                    )
})}
            </nav>
        </aside>
    )
}
export default Sidebar;