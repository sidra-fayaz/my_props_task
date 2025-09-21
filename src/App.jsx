import './App.css'
import UserProfile from './components/UserProfile'
import Button from './components/button'
import Card from './components/card'
function App() {
  return (
    <>
    <div>
      {/* userProfile */}
        <div>
          <UserProfile name="Sidra" age={20}/>
          <UserProfile name="Ali" age={28}/>
          <UserProfile name="Hassan" age={19}/>
        </div>

        {/* button */}
        <div>
          <Button text="my First props Task"  color="bg-blue-500"/>
          <Button text="my First props Task"  color="bg-pink-700"/>
          <Button text="my First props Task"  color="bg-lime-200"/>
        </div>

        {/* cards */}
        <div>
          <Card title="html" description="hyper text markup language is used to describe structure of webpage"/>
          <Card title="CSS" description="Cascading Style Sheet is used to Style webpage"/>
          <Card title="JS" description="Java Script is used to Enable interactive behaviour"/>
        </div>
    </div>
    </>
  )
}

export default App
