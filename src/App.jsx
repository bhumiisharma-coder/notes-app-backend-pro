// import React, { useState, useEffect } from "react";
// import Login from "./components/login";
// import Signup from "./components/signup";
// import CreateNote from "./components/createnote";
// import Note from "./components/note";

// export default function App() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState("login"); // "login" | "signup" | "dashboard"

//   // ✅ Check if user is logged in on page load using backend cookie
//   useEffect(() => {
//     const checkLogin = async () => {
//       try {
//         const response = await fetch("http://localhost:5151/check-auth", {
//           method: "GET",
//           credentials: "include", // Send cookies with request
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setUser(data.user);
//           setPage("dashboard");
//         } else {
//           setUser(null);
//           setPage("login");
//         }
//       } catch (err) {
//         console.error("Auth check failed:", err);
//         setPage("login");
//       } finally {
//         setLoading(false);
//       }
//     };

//     checkLogin();
//   }, []);

//   // ✅ Login success handler
//   const handleLogin = (data) => {
//     setUser(data.user);
//     setPage("dashboard");
//   };

//   const handleSignUp = (data) => {
//     setUser(data.user);
//     setPage("dashboard");
//   };

//   // ✅ Logout handler
//   const handleLogout = async () => {
//     await fetch("http://localhost:5151/logout", {
//       method: "POST",
//       credentials: "include",
//     });
//     setUser(null);
//     setPage("login");
//   };

//   if (loading) {
//     return <p className="text-center mt-6 text-blue-500">Checking login status...</p>;
//   }

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {page === "login" && (
//         <div>
//           <Login onLogin={handleLogin} />
//           <p className="text-center mt-4">
//             Don't have an account?{" "}
//             <button
//               onClick={() => setPage("signup")}
//               className="text-blue-500 hover:underline"
//             >
//               Sign Up
//             </button>
//           </p>
//         </div>
//       )}

//       {page === "signup" && (
//         <div>
//           <Signup onSignUp={handleSignUp} />
//           <p className="text-center mt-4">
//             Already have an account?{" "}
//             <button
//               onClick={() => setPage("login")}
//               className="text-blue-500 hover:underline"
//             >
//               Login
//             </button>
//           </p>
//         </div>
//       )}

//       {page === "dashboard" && (
//         <div className="p-6">
//           <div className="flex justify-between items-center mb-6">
//             <h1 className="text-2xl font-bold">Welcome, {user?.name || "User"}!</h1>
//             <button
//               onClick={handleLogout}
//               className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
//             >
//               Logout
//             </button>
//           </div>

//           {/* Create new note */}
//           <CreateNote />

//           {/* Show all notes */}
//           <div className="mt-8">
//             <Note />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import Login from "./components/login";
import Signup from "./components/signup";
import CreateNote from "./components/createnote";
import Note from "./components/note";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("login"); // "login" | "signup" | "dashboard"
  const [notes, setNotes] = useState([]);

  // ✅ Fetch notes
  const fetchNotes = async () => {
    try {
      const response = await fetch("http://localhost:5151/data/getnote", {
        method: "GET",
        credentials: "include",
      });
      const data = await response.json();
      if (response.ok) {
        setNotes(data);
      }
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  // ✅ Check login status
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const response = await fetch("http://localhost:5151/check-auth", {
          method: "GET",
          credentials: "include",
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
          setPage("dashboard");
          fetchNotes();
        } else {
          setUser(null);
          setPage("login");
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        setPage("login");
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
  }, []);

  const handleLogin = (data) => {
    setUser(data.user);
    setPage("dashboard");
    fetchNotes();
  };

  const handleSignUp = (data) => {
    setUser(data.user);
    setPage("dashboard");
    fetchNotes();
  };

  const handleLogout = async () => {
    await fetch("http://localhost:5151/logout", {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
    setPage("login");
    setNotes([]);
  };

  if (loading) {
    return <p className="text-center mt-6 text-blue-500">Checking login status...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {page === "login" && (
        <div>
          <Login onLogin={handleLogin} />
          <p className="text-center mt-4">
            Don't have an account?{" "}
            <button
              onClick={() => setPage("signup")}
              className="text-blue-500 hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      )}

      {page === "signup" && (
        <div>
          <Signup onSignUp={handleSignUp} />
          <p className="text-center mt-4">
            Already have an account?{" "}
            <button
              onClick={() => setPage("login")}
              className="text-blue-500 hover:underline"
            >
              Login
            </button>
          </p>
        </div>
      )}

      {page === "dashboard" && (
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Welcome, {user?.name || "User"}!</h1>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>

          {/* Create new note */}
          <CreateNote onNoteCreated={fetchNotes} />

          {/* Show all notes */}
          <div className="mt-8">
            <Note notes={notes} fetchNotes={fetchNotes} />
          </div>
        </div>
      )}
    </div>
  );
}
