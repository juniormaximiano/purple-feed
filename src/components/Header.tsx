import styles from './Header.module.css';

import Logo from '/src/assets/LogoHeader.svg';

export function Header() {
    return (
        <header className={styles.header}>
        <img src={Logo} alt="Logo Feed"/>
        </header>
    );
}
