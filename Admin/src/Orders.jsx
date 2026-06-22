import Navbar from "./assets/Navbar";

const Orders = () => {
  return (
    <>
      <Navbar />
      <div
        className="dashbaord-head bg-primary p-2"
        style={{ height: "100px", color: "white" }}
      >
        <h1>Employee</h1>
        <div className="row d-flex">
          <div className="col d-flex">
            <div className="card p-2 w-50" style={{ height: "100px" }}>
              <h3>Total Employee</h3>
              <p>20</p>
            </div>
            <div className="card w-50">
              <h3>Active Employee</h3>
            </div>
            <div className="card w-50">
              <h3>Deliverd Order</h3>
            </div>
          </div>
        </div>
      </div>
      <div
        className="Container fluid position-relative px-5"
        style={{ top: "150px" }}
      >
        <table className="table border border-dark">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">First</th>
              <th scope="col">Last</th>
              <th scope="col">Handle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1</th>
              <td>Mark</td>
              <td>Otto</td>
              <td>@mdo</td>
            </tr>
            <tr>
              <th scope="row">2</th>
              <td>Jacob</td>
              <td>Thornton</td>
              <td>@fat</td>
            </tr>
            <tr>
              <th scope="row">3</th>
              <td colSpan="2">Larry the Bird</td>
              <td>@twitter</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Orders;
