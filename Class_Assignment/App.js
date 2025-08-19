// import logo from './logo.svg';
import './App.css';
import First from './components/First';
import Header from './components/Header';
import { Footer } from './components/Footer';
import Event from './components/Event';
import Second from './components/Second';
import Third from './components/Third';
import Fourth from './components/Fourth';
import Fifth from './components/Fifth';
import Sixth from './components/Sixth';
import Employee from './components/Employee';
import Product from './components/Product';
import Student from './components/Student';
import ClothStore from './components/ClothStore';

function App() {
  return (
    <div className="App">
      {/* <h1>Welcome to React First App</h1>
      <p>Working with React is a fun</p> */}

      <Header />
      <First />
      <Event />
      <Second />
      <Third />
      <Fourth/>
      <Fifth/>
      <Sixth/>
      <Employee/>
      <Product/>
      <Student/>
      <ClothStore/>
      <Footer />
    </div>
  );
}

export default App;
