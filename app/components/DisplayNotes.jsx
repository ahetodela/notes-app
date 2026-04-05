import React from "react";

const DisplayNotes = ({
  allnotes,
  setAllNotes,
  note,
  setNote,
  defaultNote,
  buttonText,

  setButtonText,
}) => {
  const deleteCleanUp = () => {
    setNote(defaultNote);
    setButtonText("Submit");
  };
  const deleteAll = () => {
    localStorage.clear();
    setAllNotes([]);
    deleteCleanUp();
  };

  const deleteNote = (id) => {
    const newList = allnotes.filter((note) => note.id !== id);
    localStorage.setItem("notes", JSON.stringify(newList));
    setAllNotes(newList);
    if (buttonText !== "Submit") {
      deleteCleanUp();
    }
  };

  const editNote = (id) => {
    const noteToEdit = allnotes.filter((note) => note.id === id);
    setNote(noteToEdit[0]);

    setButtonText("Save edit");
  };

  return (
    <div className="tableContainer">
      <style jsx>{`
        .tableContainer {
          max-width: 900px;
          margin: 40px auto;
          font-family: Arial, sans-serif;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          background: #ffffff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        thead {
          background-color: #0070f3;
          color: white;
        }

        th {
          text-align: left;
          padding: 12px;
          font-size: 14px;
        }

        td {
          padding: 12px;
          border-top: 1px solid #eee;
          font-size: 14px;
        }

        tbody tr:hover {
          background-color: #f5faff;
          transition: background 0.2s ease;
        }

        tbody tr:nth-child(even) {
          background-color: #fafafa;
        }

        td:first-child {
          font-weight: bold;
          color: #555;
        }

        .actions {
          display: flex;
          gap: 8px;
        }

        .btn {
          padding: 6px 10px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
        }

        .edit {
          background-color: #f0ad4e;
          color: white;
        }

        .delete {
          background-color: #d9534f;
          color: white;
        }

        .btn:hover {
          opacity: 0.85;
        }
      `}</style>

      {allnotes.length > 0 && (
        <div>
          <button
            className="btn delete"
            style={{ float: "right", marginBottom: "20px" }}
            onClick={() => deleteAll()}
          >
            Delete all
          </button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Note title</th>
            <th>Description</th>
            <th>Date Created</th>
            <th>Updated on</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {allnotes && allnotes.length > 0 ? (
            <>
              {allnotes.map((n, index) => (
                <tr key={n.id}>
                  <td>{index + 1}</td>
                  <td>{n.title}</td>
                  <td>{n.description}</td>
                  <td>
                    {new Date(n.createdAt).toLocaleDateString()}{" "}
                    {new Date(n.createdAt).toLocaleTimeString()}
                  </td>
                  <td>
                    {n.updatedOn && new Date(n.updatedOn).toLocaleDateString()}{" "}
                    {n.updatedOn && new Date(n.updatedOn).toLocaleTimeString()}
                  </td>
                  <td>
                    <div className="actions">
                      <button
                        className="btn edit"
                        id={`edit-${n.id}`}
                        onClick={() => editNote(n.id)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn delete"
                        onClick={() => deleteNote(n.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </>
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No notes to display
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DisplayNotes;
