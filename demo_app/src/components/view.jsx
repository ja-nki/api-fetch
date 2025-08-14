import { useEffect, useState } from "react";
import { Button, Card, CardBody, CardHeader, FormControl, Table } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import Modal from 'react-bootstrap/Modal';

const View = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);
  const [editUser, setEditUser] = useState({});

  useEffect(() => {
    if (location.state?.users?.length >= 1) {
      setUsers(location.state.users);
    }
  }, []);

  function handleBack() {
    navigate("/", {
      state: {
        users: users
      }
    });
  }

  function handleEdit(user, index) {
    setEditIndex(index);
    setEditUser(user);
  }

  function handleChange(event) {
    if (event.target.name === "userAge") {
      setEditUser({ ...editUser, [event.target.name]: Number(event.target.value) });
    } else {
      setEditUser({ ...editUser, [event.target.name]: event.target.value });
    }
  }

  function handleSave() {
    const updatedUsers = users.map((user, index) => {
      if (index === editIndex) {
        return editUser;
      } else {
        return user;
      }
    });
    setUsers(updatedUsers);
    setEditUser({});
    setEditIndex(-1);
  }

  function handleCancel() {
    setEditIndex(-1);
    setEditUser({});
  }

  function handleDelete(index) {
  // const updatedUsers=
  setUsers(users.filter((_,id)=> id!==index));
  }

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
 const [modalUser, setmodalUser]=useState({});
 const [modalId , setmodalId]=useState({});
  function handleShow(index,user){
    setmodalUser(user);
    setmodalId(index);

  setShow(true);
  }

  return (
    <div className="container-fluid w-75">
      <Card>
        <CardHeader className="d-flex align-items-center">
          <i className="btn btn-warning bi bi-arrow-left me-3" onClick={handleBack}></i>
          <h1>View Details Here</h1>
        </CardHeader>
        <CardBody>
          <Table bordered hover striped responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Age</th>
                <th>Place</th>
                <th colSpan={3}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>
                      {index === editIndex ? (
                        <FormControl
                          value={editUser.userName}
                          onChange={handleChange}
                          name="userName"
                        />
                      ) : (
                        user.userName
                      )}
                    </td>
                    <td>
                      {index === editIndex ? (
                        <FormControl
                          type="number"
                          value={editUser.userAge}
                          onChange={handleChange}
                          name="userAge"
                        />
                      ) : (
                        user.userAge
                      )}
                    </td>
                    <td>
                      {index === editIndex ? (
                        <FormControl
                          value={editUser.userPlace}
                          onChange={handleChange}
                          name="userPlace"
                        />
                      ) : (
                        user.userPlace
                      )}
                    </td>
                    <td>
                      {index === editIndex ? (
                        <Button className="btn-info bi-floppy" onClick={handleSave}></Button>
                      ) : (
                        <Button className="btn-primary" onClick={() => handleEdit(user, index)}>
                          Edit
                        </Button>
                      )}
                    </td>
                    <td>
                      {index === editIndex ? (
                        <Button className="btn-secondary" onClick={handleCancel}>
                          Cancel
                        </Button>
                      ) : (
                        <Button className="btn-danger" onClick={() => handleDelete(index)}>
                          Delete
                        </Button>
                      )}
                    </td>
                    <td>
                      <Button className="bi bi-eye btn-success" onClick={() => handleShow(index,user)}></Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </CardBody>
      </Card>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Details of {modalId+1} user</Modal.Title>
        </Modal.Header>
        <Modal.Body><pre>The user is {modalUser.userName} and</pre>
           <pre>she/he is {modalUser.userAge} years old ,</pre>
          <pre>
          hailing from {modalUser.userPlace}
          </pre>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default View;
