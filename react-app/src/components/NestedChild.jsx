import { useContext } from 'react';
import UserContext from '../context/UserContext';

function NestedChild() {
  const user = useContext(UserContext);
  return (
    <div>
      <h3>Nested Child Component</h3>
      <p>Name from context: {user.name}</p>
      <p>Age from context: {user.age}</p>
    </div>
  );
}
export default NestedChild;

