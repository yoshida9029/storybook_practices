import './App.css'
import MyButton from './components/MyButton/MyButton'
import {Button} from './stories/Button'

function App() {

  return (
    <>
    <h1>Storybook</h1>
    <Button
  backgroundColor="#adfa9e"
  label="Button"
  onClick={() => {}}
  size="large"
/>
    <MyButton />
    </>
  )
}

export default App
