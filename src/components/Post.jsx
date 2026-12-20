import { useDispatch, useSelector } from 'react-redux'
import { postRemoved, selectPost } from '../store/postsSlice'
import { editorOpened, commentsToggled } from '../store/uiSlice'
import Comments from './Comments'

export default function Post({ id }) {
  const dispatch = useDispatch()
  const post = useSelector(state => selectPost(state, id))
  const expanded = useSelector(state => Boolean(state.ui.expanded[id]))

  function toggle() {
    dispatch(commentsToggled(id))
  }

  return (
    <article className="post card">
      <p className="post-text">{post.text}</p>
      {expanded ? (
        <Comments post={post} onHide={toggle} />
      ) : (
        <div className="controls">
          <button onClick={toggle} aria-expanded={false}>Комментарии</button>
          <span>Количество комментариев - {post.comments.length}</span>
          <button onClick={() => dispatch(editorOpened({ id, text: post.text }))}>Изменить</button>
          <button className="remove" onClick={() => dispatch(postRemoved(id))}>Удалить</button>
        </div>
      )}
    </article>
  )
}
