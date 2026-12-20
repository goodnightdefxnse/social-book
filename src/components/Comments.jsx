import { useDispatch, useSelector } from 'react-redux'
import { commentAdded, commentRemoved } from '../store/postsSlice'
import { commentDraftChanged } from '../store/uiSlice'
import AddForm from './AddForm'

export default function Comments({ post, onHide }) {
  const dispatch = useDispatch()
  const postId = post.id
  const draft = useSelector(state => state.ui.commentDrafts[postId] ?? '')

  return (
    <section className="comments" aria-label="Комментарии">
      <AddForm
        className="comment-form"
        placeholder="Новый комментарий ..."
        value={draft}
        onChange={text => dispatch(commentDraftChanged({ postId, text }))}
        onAdd={() => dispatch(commentAdded(postId, draft))}
      />
      {post.comments.map(comment => (
        <div className="comment" key={comment.id}>
          <p className="card">{comment.text}</p>
          <button
            className="remove"
            aria-label="Удалить комментарий"
            onClick={() => dispatch(commentRemoved({ postId, commentId: comment.id }))}
          >
            Удалить
          </button>
        </div>
      ))}
      <button onClick={onHide} aria-expanded={true}>Спрятать</button>
    </section>
  )
}
