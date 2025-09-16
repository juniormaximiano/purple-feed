import styles from './Sidebar.module.css'
import { Avatar } from './Avatar';

export function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <img className={styles.cover} src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt=""></img>
            <div className={styles.profile}>
                <Avatar src="https://github.com/juniormaximiano.png" />
                <strong> Junior Maximiano </strong>
                <span> Web Developer </span>
                <span> Online 🟢 </span>
            </div>

            <footer>
                <a href="#">
                    ✏️
                    Editar seu perfil
                </a>
            </footer>

        </aside>
    );
}

