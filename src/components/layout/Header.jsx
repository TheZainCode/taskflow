import { Menu, Bell } from "lucide-react"
function Header({title = "Dashboard"}){
    return(
        <header className="flex justify-between items-center left-64 right-0 h-16 fixed top-0 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6 transition-all">
            <div className="flex items-center justify-center gap-8">
                <p className="font-bold text-xl text-[var(--color-text)]">{title}</p>
                <button type="button" aria-label="Toggle Menu" className="cursor-pointer hover:bg-[var(--color-border)] px-3 py-2 rounded-[var(--radius-md)]"><Menu className="w-5 h-5 shrink-0" /></button>
            </div>
            <div className="flex items-center justify-center gap-3">
                <button type="button" aria-label="Notifications" className="rounded-full h-10 w-10 flex items-center justify-center hover:bg-[var(--color-border)] border border-[var(--color-border)] cursor-pointer"><Bell className="w-5 h-5 shrink-0" /></button>
                <button type="button" aria-label="User Profile" className="rounded-full h-10 w-10 flex items-center justify-center hover:bg-[var(--color-border)] border border-[var(--color-border)] font-semibold text-lg cursor-pointer">U</button>
            </div>
        </header>
    )
}
export default Header;