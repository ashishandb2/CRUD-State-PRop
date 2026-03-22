// import State from './app/components/state';
import './App.css';
import User from './app/components/user';
import New from "./app/components/new";
import Map from "./app/components/map";
import Crud from "./app/components/crud"
function App() {

  return (
<div>
  {/* <State/> */}
  <User name="Ashish"/>
  <New age= {28}/>
  <Map/>
  <Crud/>
</div>
  );
}

export default App;
