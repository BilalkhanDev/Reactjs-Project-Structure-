// components/common/ActionMenu.tsx
import { useState, useRef, useEffect } from "react";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";

const ActionMenu = ({ items = [] }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left overflow-visible" ref={menuRef}>
    <button
      type="button"
      onClick={() => setOpen((prev) => !prev)}
    >
      <EllipsisVerticalIcon className="h-5 w-5 text-gray-600" />
    </button>

    {open && (
      <div
        className="absolute w-40 rounded-md border border-gray-200 bg-white shadow-lg z-50"
      >
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              item.onClick();
              setOpen(false);
            }}
            className="block w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
          >
            {item.label}
          </button>
        ))}
      </div>
    )}
  </div>
  );
};

export default ActionMenu;
