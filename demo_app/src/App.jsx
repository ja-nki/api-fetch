
import { BrowserRouter, Routes,Route } from 'react-router-dom';
import Registration from './components/project.jsx';
import Movie from './components/apiapi.jsx';
import Movieinfo from './components/movieinfo.jsx';
import Signup from './components/Signup.jsx'
import Login from './components/Login.jsx'
function App() {
//     let user={
//         userName:"Abhishek",
// userAge:21,
// userPlace:"Kollam"
    // }
    // function show(uname ,uage){
    //   alert(Name:${ uname}, Age:${uage});


    // }
    return (
        <BrowserRouter>
        <Routes>
      
            <Route path="/movie" element={<Movie/>}/>
            <Route path="/" element={<Signup/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/reg" element={<Registration/>}/>
            <Route path="/movieinfo" element={<Movieinfo/>}/>
             <Route path="/favourites" element={<Movie />} />
            {/* <Route path="/login" element={<Login/> }/> */}
            {/* <Route path="/" element={<Register/>
            }/>
            <Route path="/view" element={<View/>}/>
            <Route path="/*" element={<Error/>}/> */}
            </Routes>
        </BrowserRouter>
      )
      }
    
export default App;














// Color Changer

// const [color, setColor] = useState('white');
// const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
//   <div
//     style={{
//       backgroundColor: color,
//       minHeight: '100vh',
//       textAlign: 'center',
//       paddingTop: '50px',
//       transition: 'background-color 0.3s ease'
//     }}
//   >
//     <h1>🎨 Color Changer App</h1>
//     <p>Current Color: <strong>{color}</strong></p>
//     <div style={{ marginTop: '20px' }}>
//       {colors.map((c) => (
//         <button
//           key={c}
//           onClick={() => setColor(c)}
//           style={{
//             margin: '10px',
//             padding: '10px 20px',
//             backgroundColor: c,
//             border: 'none',
//             borderRadius: '8px',
//             color: 'white',
//             cursor: 'pointer'
//           }}
//         >
//           {c}
//         </button>
//       ))}
//     </div>
//   </div>
// );