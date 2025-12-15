import { FormEvent, useRef } from 'react';
import styles from '../app.module.scss';

export default function Login({setValidUser}: {setValidUser?: (validUser: boolean) => void}) {
    /** We can use state here to store the entered username and password. 
     * But this causes rerendering of the app.
     * So, Instead use refs for 
     * Having refs and using there values instead of creating the state and setting state  */
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        if (usernameRef.current && passwordRef.current) {
            const fromData = {
                username: usernameRef.current.value,
                password: passwordRef.current.value
            };
            console.log('fromData = ', fromData);

            if (setValidUser) {
                console.log('inside');
                setValidUser(true);
            }
        }
        
    }

    return (
        <div className={styles["signup-form-container"]}>
            <div className={styles["signup-form-container-border"]}>
                <h2 className={styles["signup-form-header"]}> Login </h2>
                <form onSubmit={handleSubmit} >
                    <div className={styles["login-input-container"]}>
                        <label htmlFor="username"> Username: </label>
                        <input type="text" id="username" name="username" autoComplete="off" ref={usernameRef}
                            className={styles["login-input-box"]}
                        />
                    </div>
                    <div className={styles["login-input-container"]}>
                        <label htmlFor="password"> Password: </label>
                        <input type="password" id="password" name="password" ref={passwordRef} 
                            className={styles["login-input-box"]}
                        />
                    </div>
                    <div className={styles["register-btn"]}>
                        <button type="submit"> Login </button>
                    </div>
                </form>
            </div>
        </div>
    );
}