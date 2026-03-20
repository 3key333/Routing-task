import {
    BrowserRouter,    // обертка для всего приложения
    Routes,          // контейнер для маршрутов
    Route,           // отдельный маршрут
    Link,            // ссылка без перезагрузки (как <a>)
    useNavigate,     // хук для программной навигации
    useParams,       // хук для получения параметров из URL
    useLocation      // хук для информации о текущем URL
} from 'react-router-dom'
import App from '../App'
import { TaskPage } from '../Tasks/TaskPage'

export const AppRouter = () => {
    return(
        <Routes>
            <Route path='/' element={<p>главная</p>}/>
            <Route path='/task/:id' element={<TaskPage/>}/>
            <Route path='*' element={<h2>Задача не найдена</h2>}/>
        </Routes>
    )
}