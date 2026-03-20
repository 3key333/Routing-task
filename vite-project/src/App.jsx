import {
  BrowserRouter,    // обертка для всего приложения
  Routes,          // контейнер для маршрутов
  Route,           // отдельный маршрут
  Link,            // ссылка без перезагрузки (как <a>)
  useNavigate,     // хук для программной навигации
  useParams,       // хук для получения параметров из URL
  useLocation      // хук для информации о текущем URL
} from 'react-router-dom'
import './App.css'
import { AppRouter } from './AppRout/AppRouter'
import { tasks } from './data.js'


function TasksContainer() {

  const navigate = useNavigate()
  const location = useLocation()

  if(location.pathname !== '/') return null

  return(
    <>
      <h2>Задачи</h2>

      <div className="task-container">

        {tasks.map( (task) => (
          <div key={task.id} className='task'> 
            {task.title} <button onClick={() => navigate( `/task/${task.id}` , {state:{task}} )}>Информация</button>
                                                          {/*переход        передача данных*/}
          </div>
        ))}

      </div>
    </>
  )
}

function App() {
  

  return (
    <BrowserRouter>

      <AppRouter/>
      <TasksContainer/>

    </BrowserRouter>
  )
}

export default App
