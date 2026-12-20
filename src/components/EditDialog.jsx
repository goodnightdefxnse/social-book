import { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { postUpdated, postRemoved } from '../store/postsSlice'
import { editChanged, editorClosed } from '../store/uiSlice'

export default function EditDialog({ editor }) {
  const dialog = useRef(null)
  const dispatch = useDispatch()

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  function save(event) {
    event.preventDefault()
    if (editor.text.trim()) dispatch(postUpdated(editor))
  }

  return (
    <dialog
      className="editor card"
      aria-label="Редактирование поста"
      ref={dialog}
      onCancel={() => dispatch(editorClosed())}
      onClick={event => {
        if (event.target === dialog.current) dispatch(editorClosed())
      }}
    >
      <form onSubmit={save}>
        <textarea
          aria-label="Текст поста"
          value={editor.text}
          onChange={event => dispatch(editChanged(event.target.value))}
        />
        <div className="editor-buttons">
          <button disabled={!editor.text.trim()}>Изменить</button>
          <button type="button" className="remove" onClick={() => dispatch(postRemoved(editor.id))}>
            Удалить
          </button>
        </div>
      </form>
    </dialog>
  )
}
