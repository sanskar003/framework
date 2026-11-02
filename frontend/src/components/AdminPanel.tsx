import { Link } from "react-router-dom"

export default function AdminPanel(){
    return(
        <div>
            <h1>Admin Panel</h1>
            <div>
                <h2>Users</h2>
                <Link to={"/admin-assembly-dashboard"}>
                <h2 className="rounded-xl bg-blue-200 w-fit px-2 py-1 shadow-sm border-2 border-blue-500 hover:bg-blue-100">Assembly dashboard</h2>
                </Link>
            </div>
        </div>
    )
}

