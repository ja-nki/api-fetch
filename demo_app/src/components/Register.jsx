import { useEffect, useState } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { useLocation, useNavigate } from 'react-router-dom';
function Register() {
const [user,setUser]=useState(
    {
        userName:"",
        userAge:"",
        userPlace:""
    });
const [users,setUsers]=useState([]);
const navigate=useNavigate();
function handleChange(event){
  if(event.target.name==="userAge"){
  setUser({...user,[event.target.name]:Number(event.target.value)});}
  else{
  setUser({...user,[event.target.name]:event.target.value});
}
}
function handle(event){
  event.preventDefault();
        setUsers([...users, user]);
        setUser({
            userName: "",
            userAge: "",
            userPlace: ""
        });
         }
function view(){ 
          
navigate('/view',{
  state:{
    users:users
  }
});
 }
 const location=useLocation();
 useEffect(() => {
  if (location.state?.users?.length >= 1) {
      setUsers(location.state.users);
  }
}, []);

     
  return (
    <>
      <div className="card   text-center mt-5 w-25 m-auto">
        <div
          className="card-header"
         
        >
          <h2 className="text-light">Data Form</h2>
</div>
          <div
            className="card-body bg-dark-gradient d-flex justify-content-center"
           
          >
            <form onSubmit={handle}>
              <FloatingLabel
                controlId="floatingInput"
                label="Name"
                className="mb-3"
              > 
                
                <Form.Control type="text" onChange={handleChange}  value={user.userName} name="userName" placeholder="Enter your name"  />

              </FloatingLabel>
              <FloatingLabel controlId="floatingAge" label="Age" className="mb-3">
                <Form.Control type="number"onChange={handleChange}  value={user.userAge} name="userAge"  placeholder="Enter your age" />
              </FloatingLabel>
              <FloatingLabel controlId="floatingPlace" label="Place">
                <Form.Control type="text"onChange={handleChange}  value={user.userPlace}name="userPlace" placeholder="Enter your place" />
              </FloatingLabel>

              <button type="submit" className="btn btn-primary w-75 mt-2">
                Submit
              </button>
              <button type="button" onClick={view}className="btn btn-primary ms-2 mt-2">
                <i className="bi bi-table"><sup>{users.length}</sup></i>
              </button>
            </form>
          </div>
        </div>
      </>
      )
}

      export default Register;