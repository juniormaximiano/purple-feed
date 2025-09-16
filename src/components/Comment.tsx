import { useState } from 'react';
import { Avatar } from './Avatar';
import styles from './Comment.module.css';
import { TrashSimpleIcon } from "@phosphor-icons/react";


interface CommentProps {
    content: string;
    onDeleteComment: (comment: string) => void;
}

export function Comment({ content, onDeleteComment }: CommentProps) {

    const [likeCount, setLikeCount] = useState(0);

    function handleDeleteComment() {
        onDeleteComment(content)
    }

    function handleLikeComment() {
        setLikeCount((state) => {
            return state + 1;
        })
    }


    return (
        <div className={styles.Comment}>
            <Avatar
                hasBorder={false}
                src="https://en.idei.club/uploads/posts/2023-06/1687793326_en-idei-club-p-neo-matrix-dizain-instagram-1.jpg"
                alt="Cyber"
            />

            <div className={styles.commentBox}>
                <header>

                    <div className={styles.authorAndTime}>
                        <strong>Neo</strong>
                        <time title="03 de agosto ás 12:38" dateTime='2025-08-03 12:37:32'>Cerca de 1 min atrás</time>
                    </div>

                    <button onClick={handleDeleteComment} title="Deletar comentário">
                        <TrashSimpleIcon size={24} />
                    </button>

                </header>

                <p>{content}</p>

                <div>
                    <footer>
                        <button onClick={handleLikeComment}>
                            💜
                            Curtir  <span>{likeCount}</span>
                        </button>
                    </footer>
                </div>

            </div>

        </div>
    )
} 