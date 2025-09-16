import styles from './App.module.css';
import { Post, type Content } from './components/Post';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer'
import './global.css';



type Author = {
  avatarUrl: string
  name: string
  role: string
}

type PostType = {
  id: number
  author: Author
  content: Content[]
  publishedAt: Date
}

const posts: PostType[] = [
  {

    id: 1,
    author: {
      avatarUrl: 'https://github.com/juniormaximiano.png', 
      name: 'Junior Maximiano',
      role: 'Web Developer'
    },

    content: [
      { type: "paragraph", content: 'Fala, pessoal! 👋' },
      { type: "paragraph", content: 'Hoje finalizei a primeira versão do meu feed com React.js. Tô aprendendo bastante sobre componentes, props e estado! 🚀' },
      { type: "paragraph", content: 'Se quiser ver o repositório, dá um pulo lá no  GitHub:' },
      { type: "link", content: 'https://github.com/juniormaximiano' } 
    ],
    publishedAt: new Date('2025-08-12 15:32:00'),
  },
  {
    id: 2,
    author: {
      avatarUrl: 'https://github.com/juniormaximiano.png',
      name: 'Junior Maximiano',
      role: 'Web Developer'
    },
    content: [
      { type: "paragraph", content: 'Fala, pessoal! 👋' },
      { type: "paragraph", content: 'Esse é o meu primeiro projeto com Vue e React.js! Tô animado demais em compartilhar com vocês 🚀' },
      { type: "link", content: '🤟🤟🤟' }
    ],
    publishedAt: new Date('2025-08-12 15:32:00'),
  }
]

export function App() {
  return (
    <div>
      <Header />
      <div className={styles.wrapper}>
        <Sidebar />
        <main>
          {posts.map(post => (
            <Post
              key={post.id}
              author={post.author}
              content={post.content}
              publishedAt={post.publishedAt}
            />
          ))}
        </main>
      </div>
      <Footer
       />
    </div>
  )
}