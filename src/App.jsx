import React from "react";

const App = () => {
  return (
    <div className="App">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <form>
              <div>
                <label>UserName</label>
                <input type="text" className="form-control" />
              </div>
              <div>
                <label>Password</label>
                <input type="text" className="form-control" />
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
