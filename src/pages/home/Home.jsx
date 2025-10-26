import React, { useEffect, useState } from "react";
import "./home.scss";
import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";
import Widget from "../../components/widget/Widget";
import Chart from "../../components/chart/Chart";
import Featured from "../../components/featured/Featured";
import List from "../../components/list/List";

const Home = () => {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalAdmins, setTotalAdmins] = useState(0);
  const [totalDepartments, setTotalDepartments] = useState(0);
  const [totalDirectories, setTotalDirectories] = useState(0);
  const [totalBranches, setTotalBranches] = useState(0);
  const [totalTeams, setTotalTeams] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simple fetch helper without auth
  const fetchJson = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch all data in parallel
        const [users, departments, directories, branches, teams] = await Promise.all([
          fetchJson("http://localhost:3001/users"),
          fetchJson("http://localhost:3001/departments"),
          fetchJson("http://localhost:3001/directories"),
          fetchJson("http://localhost:3001/branches"),
          fetchJson("http://localhost:3001/teams"),
        ]);

        const usersList = Array.isArray(users) ? users : [];

        setTotalUsers(
          usersList.filter(
            (user) => !user.role || user.role === "" || user.role === "user"
          ).length
        );
        setTotalAdmins(usersList.filter((user) => user.role === "admin").length);

        setTotalDepartments(Array.isArray(departments) ? departments.length : 0);
        setTotalDirectories(Array.isArray(directories) ? directories.length : 0);
        setTotalBranches(Array.isArray(branches) ? branches.length : 0);
        setTotalTeams(Array.isArray(teams) ? teams.length : 0);
      } catch (fetchError) {
        console.error("Error fetching data:", fetchError);
        setError(fetchError.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="home">
        <Sidebar />
        <div className="homeContainer">
          <Navbar />
          <div className="loading">
            <p>Loading dashboard data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home">
        <Sidebar />
        <div className="homeContainer">
          <Navbar />
          <div className="error">
            <p>Error loading data: {error}</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      <Sidebar />
      <div className="homeContainer">
        <Navbar />
        <div className="widgets">
          <Widget type="users" count={totalUsers} />
          <Widget type="admins" count={totalAdmins} />
          <Widget type="departments" count={totalDepartments} />
          <Widget type="directories" count={totalDirectories} />
          <Widget type="branches" count={totalBranches} />
          <Widget type="teams" count={totalTeams} />
        </div>

        {/* <div className="charts">
          <Featured />
          <Chart title="Last 6 months (Revenue)" aspect={2 / 1} />
        </div> */}

        {/* Uncomment when you want to show latest transactions */}
        {/* <div className="listContainer">
          <div className="listTitle">Latest Transactions</div>
          <List />
        </div> */}
      </div>
    </div>
  );
};

export default Home;
