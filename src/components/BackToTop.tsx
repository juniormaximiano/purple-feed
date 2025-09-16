import styles from './BackToTop.module.css'
import { CaretUpIcon } from '@phosphor-icons/react';

export function BackToTop() {
    const handleClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    return (
        <button title='Voltar ao topo da página'
         className={styles.backToTop} onClick={handleClick}>
            <CaretUpIcon size={15} />
        </button>
    );
}