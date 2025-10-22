const TaskElement =({task, onDelete}) =>{
    return (
        <div className=" bg-black/20 p-4 rounded-lg mb-4 flex flex-col justify-between items-center">
        <p className="text-2xl"><span className="">Contenu:</span>{task.text}</p>
        <button onClick={()=>onDelete(task.id) } className="bg-red-500 rounded-3xl p-2"> Supprimer </button>
        </div>
    )
}
export default TaskElement