import { useState } from 'react'
import UserContext from './context/UserContext';
import Counter from './components/Counter'
import NestedChild from './components/NestedChild'
function App() {
  return(
  <>
      <Counter/>
      <NestedChild/>
      <UserContext/>
  </>
  )
}


export default App
