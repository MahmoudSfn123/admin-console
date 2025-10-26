import React from 'react'
import Datatable from '../../components/datatable/Datatable';
import Navbar from '../../components/navbar/Navbar';
import "./users.scss";
import Sidebar from '../../components/sidebar/Sidebar';
const Users = () => {
  return (
    <div className='customers'>
      <Sidebar />
      <div className="customersContainer">
        <Navbar />
        <Datatable />
      </div>
    </div>
  )
}

export default Users
