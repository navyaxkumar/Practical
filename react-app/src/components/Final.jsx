import { useState } from 'react'
import UserContext from './context/UserContext';
import NestedChild from './components/NestedChild'
function Final(){
const user = { name: "Alice", age: 22 };

  return (
    <UserContext.Provider value={user}>
      <h1>Context API Demo</h1>
      <p>Parent provides: name & age</p>
      <NestedChild />
    </UserContext.Provider>
  );
}

export default Final

