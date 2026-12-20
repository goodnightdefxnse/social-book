import { createEntityAdapter, createSlice, nanoid } from '@reduxjs/toolkit'

const posts = createEntityAdapter()

const examples = ['second', 'first'].map(id => ({
  id,
  text: 'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.',
  comments: [
    { id: id + '-1', text: 'Первый комментарий о выше сказанном посте ...' },
    { id: id + '-2', text: 'Второй комментарий о выше сказанном посте ...' },
  ],
}))

export const initialPosts = posts.setAll(posts.getInitialState(), examples)

const postsSlice = createSlice({
  name: 'posts',
  initialState: initialPosts,
  reducers: {
    postAdded: {
      prepare(text) {
        return { payload: { id: nanoid(), text: text.trim(), comments: [] } }
      },
      reducer(state, { payload }) {
        if (payload.text) posts.addOne(state, payload)
      },
    },
    postUpdated(state, { payload: { id, text } }) {
      if (text.trim()) posts.updateOne(state, { id, changes: { text: text.trim() } })
    },
    postRemoved: posts.removeOne,
    commentAdded: {
      prepare(postId, text) {
        return { payload: { postId, comment: { id: nanoid(), text: text.trim() } } }
      },
      reducer(state, { payload: { postId, comment } }) {
        const post = state.entities[postId]
        if (post && comment.text) post.comments.push(comment)
      },
    },
    commentRemoved(state, { payload: { postId, commentId } }) {
      const post = state.entities[postId]
      if (post) post.comments = post.comments.filter(comment => comment.id !== commentId)
    },
  },
})

export const { postAdded, postUpdated, postRemoved, commentAdded, commentRemoved } = postsSlice.actions

export const { selectById: selectPost, selectIds: selectPostIds } = posts.getSelectors(
  state => state.posts,
)

export default postsSlice.reducer
