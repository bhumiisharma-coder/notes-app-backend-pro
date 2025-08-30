// import React, { useState } from "react";
// import "../App.css";

// const CreateNote = () => {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [color, setColor] = useState("#ffffff");
//   const [image, setImage] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {
//       const formData = new FormData();
//       formData.append("title", title);
//       formData.append("content", content);
//       formData.append("color", color);
//       if (image) {
//         formData.append("img", image);
//       }

//       const response = await fetch("http://localhost:5151/data/createnote", {
//         method: "POST",
//         credentials: "include",
//         body: formData,
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setMessage("Note created successfully!");
//         setTitle("");
//         setContent("");
//         setColor("#ffffff");
//         setImage(null);
//       } else {
//         setMessage(data.error || "Failed to create note.");
//       }
//     } catch (error) {
//       setMessage("Something went wrong, try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="create-container">
//       <div className="create-card">
//         <h2 className="create-title">Create New Note</h2>

//         {message && (
//           <p className={`message ${message.includes("successfully") ? "success" : "error"}`}>
//             {message}
//           </p>
//         )}

//         <form onSubmit={handleSubmit} className="create-form" encType="multipart/form-data">
//           <input
//             type="text"
//             placeholder="Title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             className="input"
//             required
//           />

//           <textarea
//             placeholder="Write your note..."
//             value={content}
//             onChange={(e) => setContent(e.target.value)}
//             rows="4"
//             className="textarea"
//             required
//           ></textarea>

//           <div className="color-picker">
//             <label>Choose Color:</label>
//             <input
//               type="color"
//               value={color}
//               onChange={(e) => setColor(e.target.value)}
//               className="color-input"
//             />
//           </div>

//           <div className="file-upload">
//             <label>Upload Image (optional):</label>
//             <input
//               type="file"
//               accept="image/*"
//               onChange={(e) => setImage(e.target.files[0])}
//             />
//           </div>

//           <button type="submit" disabled={loading} className="submit-btn">
//             {loading ? "Saving..." : "Create Note"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CreateNote;



import React, { useState } from "react";
import "../App.css";

const CreateNote = ({ onNoteCreated }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("#ffffff");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      formData.append("color", color);
      if (image) {
        formData.append("img", image);
      }

      const response = await fetch("http://localhost:5151/data/createnote", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Note created successfully!");
        setTitle("");
        setContent("");
        setColor("#ffffff");
        setImage(null);

        // Refresh notes in parent
        if (onNoteCreated) onNoteCreated();
      } else {
        setMessage(data.error || "Failed to create note.");
      }
    } catch (error) {
      setMessage("Something went wrong, try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-container">
      <div className="create-card">
        <h2 className="create-title">Create New Note</h2>

        {message && (
          <p className={`message ${message.includes("successfully") ? "success" : "error"}`}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="create-form" encType="multipart/form-data">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input"
            required
          />

          <textarea
            placeholder="Write your note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="4"
            className="textarea"
            required
          ></textarea>

          <div className="color-picker">
            <label>Choose Color:</label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="color-input"
            />
          </div>

          <div className="file-upload">
            <label>Upload Image (optional):</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? "Saving..." : "Create Note"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateNote;
