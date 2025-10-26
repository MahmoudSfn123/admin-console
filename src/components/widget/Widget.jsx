import "./widget.scss";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import ApartmentIcon from "@mui/icons-material/Apartment";
import FolderIcon from "@mui/icons-material/Folder";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import GroupWorkIcon from "@mui/icons-material/GroupWork";

const Widget = ({ type, count }) => {
  let data;

  // Setup widget data based on the type
  switch (type) {
    case "users":
      data = {
        title: "USERS",
        icon: <PersonOutlinedIcon className="icon" style={{ color: "crimson", backgroundColor: "#ffe0e0" }} />,
      };
      break;
    case "admins":
      data = {
        title: "ADMINS",
        icon: <AdminPanelSettingsIcon className="icon" style={{ color: "darkblue", backgroundColor: "#d0e4ff" }} />,
      };
      break;
    case "departments":
      data = {
        title: "DEPARTMENTS",
        icon: <ApartmentIcon className="icon" style={{ color: "#1976d2", backgroundColor: "#e3f2fd" }} />,
      };
      break;
    case "directories":
      data = {
        title: "DIRECTORIES",
        icon: <FolderIcon className="icon" style={{ color: "#ff9800", backgroundColor: "#fff3e0" }} />,
      };
      break;
    case "branches":
      data = {
        title: "BRANCHES",
        icon: <AccountTreeIcon className="icon" style={{ color: "#4caf50", backgroundColor: "#e8f5e9" }} />,
      };
      break;
    case "teams":
      data = {
        title: "TEAMS",
        icon: <GroupWorkIcon className="icon" style={{ color: "#9c27b0", backgroundColor: "#f3e5f5" }} />,
      };
      break;
    default:
      data = {
        title: "UNKNOWN",
        icon: null,
      };
  }

  return (
    <div className="widget">
      <div className="left">
        <span className="title">{data.title}</span>
        <span className="counter">{count}</span>
      </div>
      <div className="right">
        {data.icon}
      </div>
    </div>
  );
};

export default Widget;
