import StatCard from "../features/tasks/components/StatCard";
import { Layers, CheckCircle2, Clock, CircleDot } from "lucide-react";
import Button from "../components/ui/Button";
import { useTasks } from "../features/tasks/context/TasksContext";
function Dashboard(){
    const { tasks } =useTasks()
    return(
        <div className="flex flex-col gap-6">
                <section className="flex flex-col gap-3">
                    <h1 className="page-title">Overview</h1>
                    <p>Total Tasks: {tasks.length}</p>
                    <p className="text-sm font-medium text-[var(--color-muted-text)]">Track your tasks and progress at a glance.</p>
                </section>
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard label="Total Tasks" icon={Layers} value="8" color="primary"/>
                    <StatCard label="Completed" icon={CheckCircle2} value="4" color="success" />
                    <StatCard label="In Progress" icon={Clock} value="2" color="info" />
                    <StatCard label="Pending" icon={CircleDot} value="2" color="warning" />
                </section>
                <section className="flex flex-col gap-6">
                    <h2 className="section-heading">Task Overview</h2>
                    <p className="text-sm font-medium text-[var(--color-muted-text)]">Monitor your task progress and overall productivity at a glance.</p>
                </section>
                <section className="flex flex-col gap-6 items-start sm:flex-row sm:items-center  sm:justify-between">
                    <div className="flex flex-col justify-center items-start gap-3">
                    <h2 className="section-heading">Recent Tasks</h2>
                    <p className="text-sm font-medium text-[var(--color-muted-text)]">View and manage your recently added or updated tasks.</p>
                    </div>
                    <Button type="button" variant="secondary" size="md">View All</Button>
                </section>
        </div>
    )
}
export default Dashboard;