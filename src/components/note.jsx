



// import React, { useEffect, useState } from "react";
// import "../App.css";
// import { Buffer } from "buffer";


// const Note = () => {
//   const [notes, setNotes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [deleting, setDeleting] = useState(null);

//   // Fetch all notes
//   const fetchNotes = async () => {
//     setLoading(true);
//     setError("");

//     try {
//       const response = await fetch("http://localhost:5151/data/getnote", {
//         method: "GET",
//         credentials: "include",
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setNotes(data);
//       } else {
//         setError(data.error || "Failed to fetch notes.");
//       }
//     } catch (err) {
//       setError("Something went wrong, check your connection.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Delete a note
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this note?")) return;

//     setDeleting(id);
//     try {
//       const response = await fetch(`http://localhost:5151/data/deletenote/${id}`, {
//         method: "DELETE",
//         credentials: "include",
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setNotes(notes.filter((note) => note._id !== id));
//       } else {
//         alert(data.error || "Failed to delete note.");
//       }
//     } catch (err) {
//       alert("Something went wrong while deleting.");
//     } finally {
//       setDeleting(null);
//     }
//   };

//   useEffect(() => {
//     fetchNotes();
//   }, []);

//   return (
//     <div className="notes-container">
//       <h2 className="notes-title">Your Notes</h2>

//       {loading && <p className="info-text blue">Loading notes...</p>}
//       {error && <p className="info-text red">{error}</p>}

//       <div className="notes-grid">
//         {notes.length > 0 ? (
//           notes.map((note) => (
//             <div
//               key={note._id}
//               className="note-card"
//               style={{ backgroundColor: note.color || "#fefefe" }}
//             >
//               <div className="note-header">
//                 <h3 className="note-title">{note.title}</h3>
//                 <button
//                   className="delete-btn"
//                   onClick={() => handleDelete(note._id)}
//                   disabled={deleting === note._id}
//                 >
//                   {deleting === note._id ? "..." : "×"}
//                 </button>
//               </div>

//               <p className="note-content">{note.content}</p>

//               {note.img && note.img.data && (
//                 <img
//                   src={`data:${note.img.contentType};base64,${Buffer.from(
//                     note.img.data.data
//                   ).toString("base64")}`}
//                   alt="Note"
//                   className="note-image"
//                 />
//               )}

//               <p className="note-date">
//                 Created: {new Date(note.createdAt).toLocaleString()}
//               </p>
//             </div>
//           ))
//         ) : (
//           !loading && <p className="info-text gray">No notes found. Create one!</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Note;


import React, { useState } from "react";
import "../App.css";
import { Buffer } from "buffer";

const Note = ({ notes, fetchNotes }) => {
  const [deleting, setDeleting] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    setDeleting(id);
    try {
      const response = await fetch(`http://localhost:5151/data/deletenote/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (response.ok) {
        fetchNotes();
      } else {
        alert("Failed to delete note.");
      }
    } catch (err) {
      alert("Something went wrong while deleting.");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="notes-container">
      <h2 className="notes-title">Your Notes</h2>

      <div className="notes-grid">
        {notes.length > 0 ? (
          notes.map((note) => (
            <div
              key={note._id}
              className="note-card"
              style={{ backgroundColor: note.color || "#fefefe" }}
            >
              <div className="note-header">
                <h3 className="note-title">{note.title}</h3>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(note._id)}
                  disabled={deleting === note._id}
                >
                  {deleting === note._id ? "..." : "×"}
                </button>
              </div>

              <p className="note-content">{note.content}</p>

              {note.img && note.img.data && (
                <img
                  src={`data:${note.img.contentType};base64,${Buffer.from(
                    note.img.data.data
                  ).toString("base64")}`}
                  alt="Note"
                  className="note-image"
                />
              )}

              <p className="note-date">
                Created: {new Date(note.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        ) : (
          <p className="info-text gray">No notes found. Create one!</p>
        )}
      </div>
    </div>
  );
};

export default Note;
