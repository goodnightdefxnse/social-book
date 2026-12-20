import { useDispatch, useSelector } from 'react-redux'
import { postAdded, selectPostIds } from './store/postsSlice'
import { postDraftChanged } from './store/uiSlice'
import AddForm from './components/AddForm'
import Post from './components/Post'
import EditDialog from './components/EditDialog'

export default function App() {
  const dispatch = useDispatch()
  const draft = useSelector(state => state.ui.postDraft)
  const ids = useSelector(selectPostIds)
  const editor = useSelector(state => state.ui.editor)

  return (
    <main className="feed" aria-label="Лента постов">
      <AddForm
        className="composer card"
        placeholder="Новый пост ..."
        value={draft}
        onChange={text => dispatch(postDraftChanged(text))}
        onAdd={() => dispatch(postAdded(draft))}
      />
      <section className="posts" aria-label="Посты">
        {[...ids].reverse().map(id => <Post key={id} id={id} />)}
        {!ids.length && <p className="empty">Пока нет постов</p>}
      </section>
      {editor && <EditDialog editor={editor} />}
    </main>
  )
}
