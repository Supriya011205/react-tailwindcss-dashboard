import { SideBar } from './components/SideBar/SideBar'
import { DashBoard } from './components/DashBoard/DashBoard'

const Home = () => {
  return (
    <main className='grid gap-4 p-4 grid-cols-[220px_1fr]'>
      <SideBar />
      <DashBoard />
    </main>
  )
}

export default Home;
