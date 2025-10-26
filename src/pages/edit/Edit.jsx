import React, { useState, useEffect } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import "./edit.scss";
import { DriveFolderUploadOutlined } from "@mui/icons-material";
import { useParams, useNavigate } from "react-router-dom";

const Edit = ({ inputs, title }) => {
  const { userId } = useParams();
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({});
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  // Fetch existing user data
  useEffect(() => {
    fetch(`http://localhost:3001/users/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then((data) => {
        setFormData(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prepare updated data (keep previous image if no new one selected)
    const updatedData = {
      ...formData,
      img: file ? file.name : formData.img || "/assets/person/DefaultProfile.jpg",
    };

    setIsPending(true);

    fetch(`http://localhost:3001/users/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    })
      .then(() => {
        console.log("User updated");
        setIsPending(false);
        navigate("/users");
      })
      .catch((err) => {
        console.error(err);
        setIsPending(false);
      });
  };

  return (
    <div className="edit">
      <Sidebar />
      <div className="editContainer">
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
                  : formData.img
                  ? `/assets/person/${formData.img}`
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
                    value={formData[input.name] || ""}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}

              <div className="formInput">
                <label>Role</label>
                <select name="role" value={formData.role || ""} onChange={handleChange} required>
                  <option value="">Select Role</option>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </select>
              </div>

              {!isPending && <button type="submit">Update User</button>}
              {isPending && <button disabled>Updating...</button>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit;

