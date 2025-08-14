import axios from "axios";
import { useEffect, useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Modal,
  Table,
} from "react-bootstrap";

const Test3 = () => {
  const [users, setUsers] = useState([]);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [del, setDel] = useState(false);
  const handleClosee = () => setDel(false);
  const [edt, setEdt] = useState(false);
  const handleCloseee = () => setEdt(false);
  const [add, setAdd] = useState(false);
  const handleCloseeee = () => setAdd(false);

  async function getData() {
    const response = await axios.get("https://dummyjson.com/users?limit=5");
    setUsers(response.data.users);
  }

  useEffect(() => {
    getData();
  }, []);

  const [user, setUser] = useState({
    id: "",
    firstName: "",
    lastName: "",
    maidenName: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
    username: "",
    password: "",
    birthDate: "",
    image: "",
    bloodGroup: "",
    height: "",
    weight: "",
    eyeColor: "",
    hair: {
      color: "",
      type: "",
    },
    ip: "",
    address: {
      address: "",
      city: "",
      state: "",
      stateCode: "",
      postalCode: "",
      coordinates: {
        lat: "",
        lng: "",
      },
      country: "",
    },
    macAddress: "",
    university: "",
    bank: {
      cardExpire: "",
      cardNumber: "",
      cardType: "",
      currency: "",
      iban: "",
    },
    company: {
      department: "",
      name: "",
      title: "",
      address: {
        address: "",
        city: "",
        state: "",
        stateCode: "",
        postalCode: "",
        coordinates: {
          lat: "",
          lng: "",
        },
        country: "",
      },
    },
    ein: "",
    ssn: "",
    userAgent: "",
    crypto: {
      coin: "",
      wallet: "",
      network: "",
    },
    role: "",
  });

  async function handleDelete(user) {
    setDel(false);
    const response = await axios.delete(
      "https://dummyjson.com/users/" + user.id
    );
    console.log(response.status);
    if (response.status === 200) {
      alert("The user " + user.firstName + " " + user.lastName + " is deleted");
    }
  }

  function handleDeleteModal(user) {
    setUser(user);
    setDel(true);
  }

  async function handleEdit(u) {
    setEdt(false);
    const response = await axios.put("https://dummyjson.com/users/" + u.id, {
      firstName: "Janaki",
      company: { name: "CEK" },
    });
    console.log(response.status);
    if (response.status === 200) {
      alert(
        "Old user " +
          u.firstName +
          " of " +
          u.company.name +
          " has been updated to " +
          response.data.firstName +
          " of " +
          response.data.company.name +
          "!"
      );
    }
  }

  function handleEdtModal(user) {
    setUser(user);
    setEdt(true);
  }
  async function handleAdd(userr) {
    setAdd(false);
    const rep = await axios.post("https://dummyjson.com/users/add", {
      firstName: "Janaki",
    });
    console.log(rep.status);

    if (rep.status === 201) {
      alert(
        "A new user " +
          rep.data.firstName +
          " has been added after user " +
          userr.firstName
      );
    }
  }

  function handleAddModal(user) {
    setUser(user);
    setAdd(true);
  }
  async function handleShow(user) {
    const res = await axios.get("https://dummyjson.com/users/" + user.id);
    console.log(res.status);
    if (res.status === 200) {
      setShow(true);
      setUser(user);
    }
  }

  return (
    <>
      <div className="container-fluid">
        <Card>
          <CardHeader className="d-flex align-items-center justify-content-between px-5">
            <h1>View Users Here</h1>
          </CardHeader>
          <CardBody>
            <Table responsive bordered hover striped>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>P. City</th>
                  <th>P. P. Code</th>
                  <th>P. Card Exp</th>
                  <th>C. State</th>
                  <th>C. Latitude</th>
                  <th>C. Longitude</th>
                  <th>Add</th>
                  <th>Edit</th>
                  <th>Delete</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, key) => {
                  return (
                    <tr key={key}>
                      <td>{key + 1}</td>
                      <td>
                        <img
                          src={user.image}
                          width={"100px"}
                          onClick={() => handleViewOne(user.id)}
                        />
                      </td>
                      <td>{user.firstName}</td>
                      <td>{user.lastName}</td>
                      <td>{user.address.city}</td>
                      <td>{user.address.postalCode}</td>
                      <td>{user.bank.cardExpire}</td>
                      <td>{user.company.address.state}</td>
                      <td>{user.company.address.coordinates.lat}</td>
                      <td>{user.company.address.coordinates.lng}</td>
                      <td>
                        <Button
                          className="bi-plus btn-success"
                          onClick={() => handleAddModal(user)}
                        ></Button>
                      </td>
                      <td>
                        {" "}
                        <Button
                          className="bi-pencil btn-info"
                          onClick={() => handleEdtModal(user)}
                        ></Button>
                      </td>
                      <td>
                        {" "}
                        <Button
                          className="bi-trash btn-danger"
                          onClick={() => handleDeleteModal(user)}
                        ></Button>
                      </td>
                      <td>
                        {" "}
                        <Button
                          className="bi-eye btn-warning"
                          onClick={() => handleShow(user)}
                        ></Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </CardBody>
        </Card>
      </div>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            <img src={user.image} width={"100px"} />
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Table>
            <thead>
              <tr>
                <th>Name</th>
                <td>
                  {user.firstName} {user.lastName}
                </td>
              </tr>
              <tr>
                <th>City</th>
                <td>{user.address.city}</td>
              </tr>
              <tr>
                <th>Postal Code</th>
                <td>{user.address.postalCode}</td>
              </tr>
              <tr>
                <th>Card Exp</th>
                <td>{user.bank.cardExpire}</td>
              </tr>
              <tr>
                <th>C. State</th>
                <td>{user.company.address.state}</td>
              </tr>
              <tr>
                <th>C. Latitude</th>
                <td>{user.company.address.coordinates.lat}</td>
              </tr>
              <tr>
                <th>C. Longitude</th>
                <td>{user.company.address.coordinates.lng}</td>
              </tr>
            </thead>
          </Table>
        </Modal.Body>
      </Modal>

      <Modal show={del} onHide={handleClosee}>
        <Modal.Header closeButton>
          <Modal.Title>Please confirm !!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete {user.firstName}
        </Modal.Body>
        <Modal.Footer>
          <Button
            className="bi-trash btn-danger"
            onClick={() => handleDelete(user)}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={edt} onHide={handleCloseee}>
        <Modal.Header closeButton>
          <Modal.Title>Please confirm !!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to edit {user.firstName}</Modal.Body>
        <Modal.Footer>
          <Button
            className="bi-pencil btn-info"
            onClick={() => handleEdit(user)}
          >
            Edit
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={add} onHide={handleCloseee}>
        <Modal.Header closeButton>
          <Modal.Title>Please confirm !!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to add an user</Modal.Body>
        <Modal.Footer>
          <Button
            className="bi-eye btn-warning"
            onClick={() => handleAdd(user)}
          >
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
export default Test3;
