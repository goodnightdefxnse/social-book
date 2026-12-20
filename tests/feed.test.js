import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createStore } from '../src/store/store.js'
import {
  postAdded, postUpdated, postRemoved, commentAdded, commentRemoved, selectPost,
} from '../src/store/postsSlice.js'
import {
  postDraftChanged, commentDraftChanged, commentsToggled, editorOpened, editorClosed, editChanged,
} from '../src/store/uiSlice.js'

test('Новый пост получает свой id, черновик очищается', () => {
  const { dispatch, getState } = createStore()
  dispatch(postDraftChanged('  Привет!  '))
  const { payload } = dispatch(postAdded(getState().ui.postDraft))
  assert.equal(getState().ui.postDraft, '')
  assert.equal(selectPost(getState(), payload.id).text, 'Привет!')
  assert.deepEqual(selectPost(getState(), payload.id).comments, [])
  assert.equal(getState().posts.ids.length, 3)
})

test('Пустые посты, правки и комментарии не сохраняются', () => {
  const { dispatch, getState } = createStore()
  const before = getState().posts
  dispatch(postAdded('  '))
  dispatch(postUpdated({ id: 'first', text: '\n' }))
  dispatch(commentAdded('first', ' '))
  assert.equal(getState().posts, before)
})

test('Комментарии и черновики у разных постов независимы', () => {
  const { dispatch, getState } = createStore()
  const second = selectPost(getState(), 'second')
  dispatch(commentDraftChanged({ postId: 'second', text: 'Текст' }))
  dispatch(commentsToggled('first'))
  const { payload } = dispatch(commentAdded('first', 'Ещё один'))
  assert.equal(selectPost(getState(), 'first').comments.length, 3)
  assert.equal(getState().ui.commentDrafts.second, 'Текст')
  dispatch(commentRemoved({ postId: 'first', commentId: payload.comment.id }))
  assert.equal(selectPost(getState(), 'first').comments.length, 2)
  assert.equal(selectPost(getState(), 'second'), second)
})

test('Отмена сохраняет старый текст, правка не затрагивает комментарии', () => {
  const { dispatch, getState } = createStore()
  const post = selectPost(getState(), 'first')
  dispatch(editorOpened(post))
  dispatch(editChanged('Передумал'))
  dispatch(editorClosed())
  assert.equal(selectPost(getState(), post.id), post)
  dispatch(editorOpened(post))
  dispatch(editChanged('Новый текст'))
  dispatch(postUpdated(getState().ui.editor))
  assert.equal(getState().ui.editor, null)
  const updated = selectPost(getState(), post.id)
  assert.equal(updated.text, 'Новый текст')
  assert.deepEqual(updated.comments, post.comments)
})

test('При удалении убираются пост, его комментарии и состояние формы', () => {
  const { dispatch, getState } = createStore()
  dispatch(editorOpened(selectPost(getState(), 'second')))
  dispatch(commentDraftChanged({ postId: 'second', text: 'Черновик' }))
  dispatch(postRemoved('second'))
  assert.equal(selectPost(getState(), 'second'), undefined)
  assert.deepEqual(getState().posts.ids, ['first'])
  assert.deepEqual(getState().ui.expanded, {})
  assert.deepEqual(getState().ui.commentDrafts, {})
  assert.equal(getState().ui.editor, null)
})
