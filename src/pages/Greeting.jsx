import { useRef } from "react"

export default function Greeting({ users, setUsers }) {

  const input = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()

    const value = input.current.value
    if (!value) return

    const updated = [...users, value]

    setUsers(updated)
    localStorage.setItem("contacts", JSON.stringify(updated))

    input.current.value = ""
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" ref={input} placeholder="Enter name" />
      <button type="submit">Send</button>
    </form>
  )
}