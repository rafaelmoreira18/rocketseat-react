import Button from "../components/button";
import PlusIcon from "../assets/plus.svg?react"
import TaskItem from "./task-item";
import useTasks from "../hook/use-tasks";

export default function TaskList(){
    const { tasks } = useTasks()
    
    console.log(tasks);

    return (
    <>
    <section>
        <Button icon={PlusIcon} className="w-full">
            Nova tarefa
        </Button>
    </section>
    <section className="space-y-2">
        <TaskItem/>
        <TaskItem/>
        <TaskItem/>
        <TaskItem/>
    </section>
    </>
    )
}