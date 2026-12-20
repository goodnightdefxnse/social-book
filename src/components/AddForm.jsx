export default function AddForm({ className, placeholder, value, onChange, onAdd }) {
  function handleSubmit(event) {
    event.preventDefault()
    if (value.trim()) onAdd()
  }

  return (
    <form className={className} onSubmit={handleSubmit}>
      <input
        aria-label={placeholder.replace(' ...', '')}
        placeholder={placeholder}
        value={value}
        onChange={event => onChange(event.target.value)}
      />
      <button disabled={!value.trim()}>Добавить</button>
    </form>
  )
}
