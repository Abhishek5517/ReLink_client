import { motion, AnimatePresence } from "framer-motion";
import React from "react";
import "../style/HandleCreatePopup.css";

interface PopupProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (value: string) => void;
  title?: string;
  placeholder?: string;
}

export default function Popup({
  isOpen,
  onClose,
  onCreate,
  title = "Enter Value",
  placeholder = "Type here...",
}: PopupProps) {
  const [value, setValue] = React.useState("");

  const handleCreate = () => {
    if (value.trim() === "") return;
    onCreate(value);
    setValue("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="popup-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="popup-card"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2>{title}</h2>
            <input
              type="text"
              placeholder={placeholder}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <div className="popup-actions">
              <button className="create-btn" onClick={handleCreate}>
                Create
              </button>
              <button className="cancel-btn" onClick={onClose}>
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
