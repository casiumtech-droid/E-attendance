export default function Actions({ onDelete, onEdit }) {
  return (
    <div className="table-actions">
      {onEdit && (
        <button onClick={onEdit} type="button">
          Edit
        </button>
      )}
      <button onClick={onDelete} type="button">
        Delete
      </button>
    </div>
  );
}
