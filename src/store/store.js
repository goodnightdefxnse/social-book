import { configureStore } from '@reduxjs/toolkit'
import posts, { initialPosts } from './postsSlice.js'
import ui from './uiSlice.js'

const key = 'social-book.posts.v1'

function readPosts() {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(saved?.ids) && saved.ids.every(id => {
      const post = saved.entities[id]
      return post.id === id && typeof post.text === 'string'
        && Array.isArray(post.comments)
        && post.comments.every(comment => typeof comment.text === 'string')
    })) return saved
  } catch {
    // Если хранилище недоступно, работаем в памяти.
  }
  return initialPosts
}

export function createStore(data = initialPosts) {
  return configureStore({
    reducer: { posts, ui },
    preloadedState: { posts: data },
  })
}

export const store = createStore(readPosts())

// Черновики и открытые окна нужны только до перезагрузки страницы.
let previousPosts = store.getState().posts
store.subscribe(() => {
  const current = store.getState().posts
  if (current === previousPosts) return
  previousPosts = current
  try {
    localStorage.setItem(key, JSON.stringify(current))
  } catch {
    console.warn('Не удалось сохранить записи в браузере')
  }
})
