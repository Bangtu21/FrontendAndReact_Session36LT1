export interface Task{
    id:number,
    taskName:string,
    completed:boolean,
    priority:'low' | 'medium' | 'high'
}