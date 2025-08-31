import './App.css'
import {CourseList} from './components/CourseList.tsx'
import {LoginPage} from './pages/LoginPage';
import {useDispatch, useSelector} from 'react-redux';
import {logout, selectIsAuthenticated, selectUser} from './features/authSlice';
import type {AppDispatch} from './stores/store.ts';

function App() {
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const user = useSelector(selectUser);
    const dispatch: AppDispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <>
            {isAuthenticated ? (
                <div>
                    <header style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '10px'
                    }}>
                        <div>
                            <span>Welcome, {user?.email}!</span>
                            <button onClick={handleLogout} style={{marginLeft: '10px'}}>Sign Out</button>
                        </div>
                    </header>
                    <h1>Our Courses</h1>
                    <CourseList/>
                </div>
            ) : (
                <LoginPage/>
            )}
        </>
    )
}

export default App
