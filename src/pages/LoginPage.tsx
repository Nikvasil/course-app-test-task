import React, {useState} from 'react';
import {useDispatch} from 'react-redux';
import type {AppDispatch} from '../stores/store.ts';
import {login} from '../features/authSlice';

const styles = {
    container: { display: 'flex', flexDirection: 'column' as 'column', gap: '10px', maxWidth: '300px', margin: '50px auto' },
    input: { padding: '8px' },
    error: { color: 'red', fontSize: '12px' },
};

export const LoginPage: React.FC = () => {
    const dispatch: AppDispatch = useDispatch();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({ email: '', password: '' });

    const validate = (): boolean => {
        const newErrors = { email: '', password: '' };
        let isValid = true;

        if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Incorrect email format.';
            isValid = false;
        }

        if (password.length < 6) {
            newErrors.password = 'Password must contain at least 6 characters.';
            isValid = false;
        } else if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            newErrors.password = 'Password must contain at least one upper case, one lower case and special symbol.';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            dispatch(login({ email }));
        }
    };

    return (
        <form onSubmit={handleSubmit} style={styles.container}>
            <h2>Sign In / Registration</h2>
            <div>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.input}
                />
                {errors.email && <p style={styles.error}>{errors.email}</p>}
            </div>
            <div>
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                />
                {errors.password && <p style={styles.error}>{errors.password}</p>}
            </div>
            <button type="submit">Log In</button>
        </form>
    );
};