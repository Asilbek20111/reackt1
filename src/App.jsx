import './App.css'
import { useState } from "react"
import { ToastContainer, toast } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';

function HideModal() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({ email: "", password: "" })

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const regexPassword = /^[a-zA-Z0-9!@#$%^&*]{6,16}$/

  const handleChange = (e) => {
    e.preventDefault()
    let emailError = ""
    let passwordError = ""

    if (!regexEmail.test(email)) {
      emailError = "Email noto‘g‘ri!"
    }

    if (!regexPassword.test(password)) {
      passwordError = "Parol noto‘g‘ri!"
    }

    setErrors({ email: emailError, password: passwordError })

    // Toast notification
    if (!emailError && !passwordError) {
      toast.success("Siz muvaffaqiyatli ruyhatdan o'tdingiz!")
    } else {
      toast.error("Iltimos, xatolarni tuzating!")
    }
  }

  return (
    <div id='ipman' className="flex items-center justify-center w-full h-screen">
      <form onSubmit={handleChange} className="w-[500px] p-5 rounded-xl bg-white/30 backdrop-blur-md">
        <h5 className="mb-5 text-center text-[20px] font-bold">Login</h5>

        <article className="flex flex-col justify-center mb-5">
          <label className="mb-2">Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email kiriting"
            className={`w-full py-2 px-3 border border-transparent rounded-[5px] outline-none bg-slate-50`}
          />
          {errors.email && <span className="text-red-600 text-sm mt-1">{errors.email}</span>}
        </article>

        <article className="flex flex-col justify-center mb-10">
          <label className="mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Parol kiriting"
            className="w-full py-2 px-3 rounded-[5px] outline-none bg-slate-50"
          />
          {errors.password && <span className="text-red-600 text-sm mt-1">{errors.password}</span>}
        </article>

        <button className="block px-5 py-2 m-auto bg-green-200 rounded-lg cursor-pointer">Send</button>
      </form>

      {/* Toast container */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </div>
  )
}

function App() {
  return <HideModal />
}

export default App
