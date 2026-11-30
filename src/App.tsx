import Header from './components/Header/Header';
import LeftSideBar from './components/LeftSideBar/LeftSideBar';
import MainBar from './components/MainBar/MainBar';
import './App.css';


function App(){
  return (
    <div>
      <Header />
      <div className="main-container">
        <LeftSideBar  />
        <MainBar />
      </div>
    </div>
  );

}
export default App;