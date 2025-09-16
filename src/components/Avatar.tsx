import type { ImgHTMLAttributes } from 'react';
import styles from './Avatar.module.css';

interface AvatarProps extends ImgHTMLAttributes<HTMLImageElement>{
   hasBorder?: boolean;

}

export function Avatar({hasBorder = true, src, title}: AvatarProps){
     return (
        <img
         className={hasBorder ? styles.avatarWithBorder : styles.Avatar}
          src={src} alt={src} title={title}
         />
     );
}


