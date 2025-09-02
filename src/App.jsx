import { Hero } from "./components/Hero"
import { Navbar } from "./components/Navbar"
import { SecondPage } from "./components/SecondPage"
import { ThirdPage } from "./components/ThirdPage"
export default function App() {
  return (
    <div className='max-w-7xl m-auto h-screen  pt-3 font-main ' >
      <Navbar/>
      <Hero/>
      <SecondPage/>
      <ThirdPage/>
    </div>
  )
}
