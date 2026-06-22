import { useState, useEffect } from "react";
import { FaUserCheck } from "react-icons/fa";
import { CiShoppingTag } from "react-icons/ci";
import { IoIosCart } from "react-icons/io";
import Navbar from "./assets/Navbar";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";

const User = () => {
  const [users, setUser] = useState(null);
  const [products, setProducts] = useState(null);

  const getProducts = async () => {
    try {
      const response = await fetch(`${API}/product`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  const getUsers = async () => {
    try {
      const response = await fetch(`${API}/users`);
      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
    getUsers();
  }, []);

  if (users && products)
    return (
      <>
        <Navbar />
        <div
          className="dashbaord-head bg-primary p-2"
          style={{ height: "100px", color: "white" }}
        >
          <h1>Dashboard</h1>
          <div className="row d-flex">
            <div className="col d-flex gap-2">
              <div
                className="card p-2 w-50 bg-dark"
                style={{ height: "100px", color: "white" }}
              >
                <div className="d-flex justify-content-between">
                  <h3>Total Products</h3>
                  <IoIosCart className="px-1" style={{ fontSize: "40px" }} />
                </div>
                <p>{products && products.length}</p>
              </div>
              <div className="card p-2 w-50 bg-dark" style={{ color: "white" }}>
                <div className="d-flex justify-content-between">
                  <h3 className="px-2">Total Users</h3>
                  <CiShoppingTag className="px-1" style={{ fontSize: "40px" }} />
                </div>
                <p>{products && products.length}</p>
              </div>
              <div className="card w-50 p-2 bg-dark" style={{ color: "white" }}>
                <div className="d-flex justify-content-between">
                  <h3 className="px-2">Total Employee</h3>
                  <FaUserCheck className="px-1" style={{ fontSize: "40px" }} />
                </div>
                <p>{users && users.length}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div
            className="Container fluid position-relative px-5"
            style={{ top: "150px" }}
          >
            <table className="table border border-dark">
              <thead>
                <tr className="border-dark">
                  <th scope="col">User Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Role</th>
                </tr>
              </thead>
              <tbody>
                {users &&
                  users.map((user) => (
                    <tr key={user._id} className="border-dark">
                      <th>{user.firstName}</th>
                      <th>{user.email}</th>
                      <th>{user.role}</th>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
};

export default User;
