// components/rows/RowActions.tsx
import ActionMenu from "../actions/ActionMenu";

export default function RowMenu({item}) {
  const items = [
    { id: "edit", label: "Edit", onClick: () => console.log("Edit", item._id) },
    { id: "view", label: "View", onClick: () => console.log("View", item._id) },
    { id: "delete", label: "Delete", onClick: () => console.log("Delete", item._id) },
  ];
  return <ActionMenu items={items} />;
}
