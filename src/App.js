
import './GedPro.css';
//import "@progress/kendo-theme-default/dist/all.css";
import './App.css';
import 'primeicons/primeicons.css';
import 'primereact/resources/themes/saga-orange/theme.css';
import 'primereact/resources/primereact.css';
import 'primeflex/primeflex.css';
import{BrowserRouter as Router,Route, Routes} from 'react-router-dom';
import Connexion from './Connexion';
import Home from './Home';
import Transition from './Transition';

function App() {
  return (
      <Router basename={'/gedcourrier'}>
      <div className="App">
        <div className='Contenu'>
          <Routes>
            <Route  path='/' exact element={<Transition/>}/>
            <Route  path='/connexion'  element={<Connexion/>}/>
            <Route  path='/home'  element={<Home/>}/>
          </Routes>
        </div>
      </div>
      </Router>
    
  );
}

export default App;
