import './App.css'
import {CourseList} from './components/CourseList.tsx'
import {LoginPage} from './pages/LoginPage';
import {useDispatch, useSelector} from 'react-redux';
import {logout, selectIsAuthenticated, selectUser} from './features/authSlice';
import type {AppDispatch} from './stores/store.ts';
import React from "react";

const headerStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    backgroundColor: '#242424',
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 24px',
    borderBottom: '1px solid #eaeaea',
};

const userInfoStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
};

function App() {
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const user = useSelector(selectUser);
    const dispatch: AppDispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };

    if (!isAuthenticated) {
        return <LoginPage/>;
    }

    return (
        <div>
            <header style={headerStyle}>
                <div style={userInfoStyle}>
                    <span>Welcome, {user?.email}!</span>
                    <button onClick={handleLogout}>Sign Out</button>
                </div>
            </header>
            <main>
                <CourseList/>
            </main>
        </div>
    )
}

export default App;
