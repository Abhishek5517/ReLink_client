import { useEffect, useState } from "react";
import DynamicTable from "./DynamicTable";
import Popup from "./HandleCreatePopup";
import { IconButton } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import "../style/CreateUrl.css";
import api from "../api";

const CreateUrl: React.FC<any> = () => {
  const [data, setData] = useState<any>([]);
  const [created, setCreated] = useState<any>(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.post(`/user`);
        if (res.data.success) {
          setData(res.data.data);
        } else {
          setData([]);
        }
      } catch (err: any) {
        console.log(err);
      }
    };
    fetchData();
  }, [created]);

  const columns = [
    { key: "short_url", label: "Short URL" },
    { key: "actual_url", label: "Actual URL" },
    { key: "created_at", label: "Created At" },
    { key: "hits", label: "Hits" },
  ];

  const tableData = data.map((value: any, index: number) => {
    return {
      id: index,
      short_url: import.meta.env.VITE_SERVER + "/" + value.shortCode,
      actual_url: value.actualUrl,
      created_at: value.createdAt.split("T")[0],
      hits: value.hits,
      short_code: value.shortCode,
    };
  });

  const [isPopupOpen, setPopupOpen] = useState(false);

  const handleCreate = async (value: string) => {
    try {
      const res = await api.post("/create", { url: value });
      if (res.data.success) {
        setCreated((prev: number) => prev + 1);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="create-url-container">
      <IconButton
        aria-label="delete"
        onClick={() => handleLogout()}
        size="large"
      >
        <LogoutIcon fontSize="inherit" sx={{ color: "white" }} />
      </IconButton>

      <div className="table-container">
        <DynamicTable columns={columns} data={tableData} />
      </div>
      <div className="button-container">
        <button className="add-url-button" onClick={() => setPopupOpen(true)}>
          Add New URL
        </button>
      </div>
      <Popup
        isOpen={isPopupOpen}
        onClose={() => setPopupOpen(false)}
        onCreate={handleCreate}
        title="Add URL"
        placeholder="Enter url.."
      />
    </div>
  );
};

export default CreateUrl;
