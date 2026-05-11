import { Otp } from './otp.jsx'
import './App.css'

function App() {

  return (
    <div className="bg-blue-400 min-h-screen flex justify-center text-center">
      <div>
        <div className="flex justify-center text-3xl pt-10">
          <span className="text-blue-200">Webinar</span>
          <span className="text-white">.gg</span>
        </div>

        <div className="text-white pt-24 text-4xl font-semibold">
          Verify Your Age
        </div>

        <div className="text-gray-300 pt-6">
          Please confirm your birth year. This data will not be stored.
        </div>

        <div className="pt-10">
          <input
            className="bg-gray-600 text-white px-4 py-2 rounded"
            type="text"
            placeholder="Your Birth Year"
          />
        </div>

        <div className="pt-10">
          <button className="bg-gray-200 px-6 py-2 rounded">
            Continue
          </button>
        </div>

        <div className="pt-10">
          <Otp />
        </div>
      </div>
    </div>
  )
}

export default App
