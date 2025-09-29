import { useState, useEffect } from "react";
import "../style/DynamicTable.css";
import { IconButton, Snackbar } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import Tooltip from "@mui/material/Tooltip";
import api from "../api";
import OpenInNewIcon from '@mui/icons-material/OpenInNew';


interface Column {
  key: string;
  label: string;
}

interface DynamicTableProps {
  columns: Column[];
  data: Record<string, any>[];
}


async function deleteUrl(id: string) {
  try {
    const res = await api.delete(`/delete/${id}`);
    if (res.data.success) {
      return { success: true, message: "Deleted successfully" };
    } else {
      return { success: false, message: "Delete failed" };
    }
  } catch (err) {
    return { success: false, message: "Delete failed" };
  }
}

export default function DynamicTable({ columns, data }: DynamicTableProps) {
  const [tableData, setTableData] = useState<Record<string, any>[]>([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");


  useEffect(() => {
    setTableData(data);
  }, [data]);


  useEffect(() => {
    const evtSource = new EventSource(`${import.meta.env.VITE_SERVER}/events`);

    evtSource.onmessage = (e) => {
      const [shortCode, countStr] = e.data.split(":");
      const count = parseInt(countStr);

      setTableData((prev) =>
        prev.map((row) =>
          row.short_code === shortCode ? { ...row, hits: count } : row
        )
      );
    };

    evtSource.onerror = () => {
      console.error("SSE connection error, closing stream.");
      evtSource.close();
    };

    return () => {
      evtSource.close();
    };
  }, []);

  const handleDelete = async (index: number) => {
    const shortCode = tableData[index].short_code;
    const result = await deleteUrl(shortCode);

    if (result.success) {
      setTableData((prev) => prev.filter((_, i) => i !== index));
    }

    setSnackbarMessage(result.message);
    setSnackbarOpen(true);
  };


  const handleCopy = (shortUrl: string) => {
    const URL = `${import.meta.env.VITE_SERVER}/${shortUrl}`;
    navigator.clipboard
      .writeText(URL)
      .then(() => {
        setSnackbarMessage("URL copied to clipboard!");
        setSnackbarOpen(true);
      })
      .catch(() => {
        setSnackbarMessage("Failed to copy URL");
        setSnackbarOpen(true);
      });
  };

  const handleRedirection = ( shortCode: string) =>{
    const URL = `${import.meta.env.VITE_SERVER}/${shortCode}`;
    window.open(URL, "_blank");

  }

  const handleSnackbarClose = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  return (
    <>
      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tableData.length > 0 ? (
              tableData.map((row, i) => (
                <tr key={i}>
                  {columns.map((col) =>
                      <Tooltip key={col.key} title={row[col.key]}>
                        <td>{row[col.key]}</td>
                      </Tooltip> 
                  )}

                  <td className="tableColumn">
                  <Tooltip title="redirect">
                      <IconButton
                        aria-label="redirect"
                        onClick={() => handleRedirection(row.short_code)}
                        size="large"
                      >
                      <OpenInNewIcon fontSize="inherit" sx={{ color: "white" }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="copy">
                      <IconButton
                        aria-label="copy"
                        onClick={() => handleCopy(row.short_code)}
                        size="large"
                      >
                      <ContentCopyIcon fontSize="inherit" sx={{ color: "white" }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="delete">
                      <IconButton
                        aria-label="delete"
                        onClick={() => handleDelete(i)}
                        size="large"
                      >
                        <DeleteIcon fontSize="inherit" sx={{ color: "white" }} />
                      </IconButton>
                    </Tooltip>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="no-data">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        message={snackbarMessage}
      />
    </>
  );
}
