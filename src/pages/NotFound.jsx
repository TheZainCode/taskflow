function NotFound(){
    return(
        <div className="flex flex-col items-center justify-center gap-3">
            <h1 className="text-[var(--color-danger)] font-bold text-3xl">404</h1>
            <h2 className="text-xl font-bold text-blue-600">Page Not Found</h2>
        </div>
    )
}
export default NotFound;