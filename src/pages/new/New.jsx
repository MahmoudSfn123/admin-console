import React, { useState } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import "./new.scss";
import { DriveFolderUploadOutlined } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const New = ({ inputs, title }) => {
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({});
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // here we add the image file name if exists
    const fullData = {
      ...formData,
      img: file ? file.name : "/assets/person/DefaultProfile.jpg",
    };

    setIsPending(true);

    fetch("http://localhost:3001/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fullData),
    })
      .then(() => {
        console.log("New user added");
        setIsPending(false);
        navigate("/users");
      })
      .catch((err) => {
        console.error(err);
        setIsPending(false);
      });
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <div className="top">
          <h1>{title}</h1>
        </div>
        <div className="bottom">
          <div className="left">
            <img
              src={
                file
                  ? URL.createObjectURL(file)
                  : "/assets/person/DefaultProfile.jpg"
              }
              alt=""
              className="image"
            />
          </div>
          <div className="right">
            <form onSubmit={handleSubmit}>
              <div className="formInput">
                <label htmlFor="file">
                  Image: <DriveFolderUploadOutlined className="icon" />
                </label>
                <input
                  type="file"
                  id="file"
                  style={{ display: "none" }}
                  onChange={(e) => setFile(e.target.files[0])}
                />
              </div>

              {inputs.map((input) => (
                <div className="formInput" key={input.id}>
                  <label>{input.label}</label>
                  <input
                    type={input.type}
                    name={input.name}
                    placeholder={input.placeholder}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}

              <div className="formInput">
                <label>Role</label>
                <select name="role" onChange={handleChange} required>
                  <option value="">Select Role</option>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </select>
              </div>

              {!isPending && <button type="submit">Add User</button>}
              {isPending && <button disabled>Adding User...</button>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default New;
