"use client";
import { useEffect, useState } from "react";
import DisplayNotes from "./components/DisplayNotes";

export default function Home() {
  const defaultNote = {
    id: "",
    title: "",
    description: "",
    createdAt: "",
    updatedOn: "",
  };
  const [allNotes, setAllNotes] = useState([]);

  const [buttonText, setButtonText] = useState("Submit");
  const [note, setNote] = useState(defaultNote);

  const handleSubmit = (e) => {
    e.preventDefault();

    const { title, description } = note;

    const id = Date.now();
    const newNote = {
      id,
      title: title,
      description: description,
      createdAt: id,
      updatedOn: "",
    };
    const currentNotes = allNotes || [];

    if (buttonText === "Submit") {
      const updatedNotes = [...currentNotes, newNote];
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
      setAllNotes(updatedNotes);
    } else {
      // Logic for Edit/Update

      //const updatedNotes = allNotes.filter((n) => n.id !== note.id);
      const updatedNotes = allNotes.map((n) => {
        if (n.id === note.id) {
          // Return a new object with the updated values
          return {
            ...n,
            title: note.title,
            description: note.description,
            updatedOn: Date.now(),
          };
        }
        // Return the original note unchanged
        return n;
      });
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
      setAllNotes(updatedNotes);
    }

    setNote(defaultNote);
    setButtonText("Submit");
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setNote({
      ...note,
      [name]: value,
    });
  };

  const cancel = () => {
    setNote(defaultNote);
    setButtonText("Submit");
  };

  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    const parsedNotes = savedNotes ? JSON.parse(savedNotes) : [];
    setAllNotes(parsedNotes);
  }, []);
  return (
    <>
      <style jsx>{`
        form {
          max-width: 400px;
          margin: 40px auto;
          padding: 20px;
          border-radius: 12px;
          background: #ffffff;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          font-family: Arial, sans-serif;
        }

        label {
          font-weight: bold;
          display: block;
          margin-bottom: 8px;
        }

        input,
        textarea {
          width: 100%;
          padding: 10px;
          margin-bottom: 15px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
          transition: border 0.2s ease;
        }

        input:focus,
        textarea:focus {
          border-color: #0070f3;
          outline: none;
        }

        textarea {
          min-height: 100px;
          resize: vertical;
        }

        button {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 8px;
          background-color: #0070f3;
          color: white;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        button:hover {
          background-color: #005bb5;
        }

        .cancel-btn {
          background-color: #6c757d;
        }
        .cancel-btn:hover {
          background-color: #5a6268;
        }
      `}</style>

      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <form onSubmit={handleSubmit}>
          <label>Note title</label>
          <br></br>
          <input
            type="text"
            id="title"
            name="title"
            value={note.title || ""}
            onChange={handleInputChange}
            required
          />
          <br></br>
          <br></br>
          <label>Note description</label>
          <textarea
            name="description"
            id="description"
            value={note.description || ""}
            onChange={handleInputChange}
            required
          ></textarea>
          <br></br>
          <div>
            <button type={"submit"} style={{ marginBottom: "10px" }}>
              {buttonText}
            </button>

            {buttonText !== "Submit" && (
              <button className={"cancel-btn"} onClick={cancel}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <DisplayNotes
          allnotes={allNotes}
          setAllNotes={setAllNotes}
          note={note}
          setNote={setNote}
          setButtonText={setButtonText}
          defaultNote={defaultNote}
          buttonText={buttonText}
        />
      </div>
    </>
  );
}
