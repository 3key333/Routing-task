import { useLocation, useNavigate, useParams } from "react-router-dom"
import { tasks } from "../data"

export const TaskPage = () => {

    const navigate = useNavigate()
    const location = useLocation()
    const { id } = useParams()

    // данные из navigate('/task/:id', { state: { task } })
    const taskFromState = location.state.task 

    return(
        <>
          <h1>{taskFromState.title}</h1>

          <p>id: {id}</p>
          <p>info: {taskFromState.info}</p>

          <hr />

          <p>данные которые передаются в location при навигации:</p>

          <div className="text-state" style={{marginBottom: 20}}>
            {JSON.stringify(location.state.task)}
          </div>

          <hr />

          <button onClick={() => navigate(`/`)}>ВЕРНУТЬСЯ НА ГЛАВНУЮ</button>

        </>
    )
}