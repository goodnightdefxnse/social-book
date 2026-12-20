import { createSlice } from '@reduxjs/toolkit'
import { commentAdded, postAdded, postRemoved, postUpdated } from './postsSlice.js'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    postDraft: '',
    commentDrafts: {},
    expanded: { second: true },
    editor: null,
  },
  reducers: {
    postDraftChanged(state, action) {
      state.postDraft = action.payload
    },
    commentDraftChanged(state, { payload: { postId, text } }) {
      state.commentDrafts[postId] = text
    },
    commentsToggled(state, { payload: id }) {
      state.expanded[id] = !state.expanded[id]
    },
    editorOpened(state, { payload: { id, text } }) {
      state.editor = { id, text }
    },
    editChanged(state, action) {
      if (state.editor) state.editor.text = action.payload
    },
    editorClosed(state) {
      state.editor = null
    },
  },
  extraReducers: builder => {
    builder
      .addCase(postAdded, state => {
        state.postDraft = ''
      })
      .addCase(commentAdded, (state, { payload }) => {
        delete state.commentDrafts[payload.postId]
      })
      .addCase(postUpdated, (state, { payload }) => {
        if (state.editor?.id === payload.id && payload.text.trim()) state.editor = null
      })
      .addCase(postRemoved, (state, { payload: id }) => {
        delete state.expanded[id]
        delete state.commentDrafts[id]
        if (state.editor?.id === id) state.editor = null
      })
  },
})

export const {
  postDraftChanged, commentDraftChanged, commentsToggled,
  editorOpened, editChanged, editorClosed,
} = uiSlice.actions

export default uiSlice.reducer
