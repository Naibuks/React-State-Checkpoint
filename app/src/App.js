import logo from './logo.svg';
import './App.css';
import UserInfo from './userinfo';
import HOC from './hoc';
function App() {
  
  let name = "Naimat Bukoye";
  const email = "Naimat.bukoye@outlook.com";
  const styleTypeH1 = { color:"red", fontSize:"56px"};
  const styleTypeP = { color:"blue", fontSize:"16px"};

  return (
    <>
     <h1>Hello world </h1>
     {1==1 ? "This is a True statement" : "This is a False statement"}
     <p className="">My name is {name}</p>
     <p className="" style={1==1 ? styleTypeP : styleTypeH1 }>My email is {email}</p>
     <img src={logo} className="App-logo" alt="logo" />
     <UserInfo />

     <HOC>
       <p>This is my HOC component</p>
     </HOC>

     <HOC>
       <h4>This should show a heading</h4>
     </HOC>
    </>
  )

}

export default App;
