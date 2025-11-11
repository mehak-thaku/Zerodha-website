// import React from "react";
// import  {useState} from "react";
// export default function Signup() {
//   const[email,setEmail] = useState("");
//   const[password,setpassword] = useState("");

//   // handle user input
//   const handleSignup = async (e) => {
//     e.preventDefault();

   
//   }
    
//   return (
//     <div className="container">
//       <div className="row m-5 text-center card shadow-lg  pt-5 p-5">
//         <form action="/signup" onsubmit={handleSignup}>
//           <div classname="p-4">
//             <lable className="me-2" for="email">Email:</lable>
//             <input
//               className="m-3"
//               style={{
//                 border: "1px solid gray",
//                 borderTop: 0,
//                 borderRight: 0,
//                 borderLeft: 0,
//                 outline: "none",
//                 background: "transparent",
//                 color: "black",
//               }}
//               type="text"
//               name="email"
//               placeholder="Enter email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value) }
//               required
//             />
//           </div>
//           <div className="">
//             <lable for="password">Password:</lable>
//             <input
//               className="m-3"
//               style={{
//                 border: "1px solid gray",
//                 borderTop: 0,
//                 borderRight: 0,
//                 borderLeft: 0,
//                 outline: "none",
//                 background: "transparent",
//                 color: "black",
//               }}
//               type="password"
//               name="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setpassword(e.target.value)}
//               required
//             />
//           </div>
//            <button
//             type="submit"
//             className="btn btn-primary px-4 me-5 mt-4 fs-6 fw-semibold rounded-pills">
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

import React from "react";
import { useState } from "react";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // To display success or error messages
  const [isLoading, setIsLoading] = useState(false); // New state for loading

  // handle user input
  const handleSignup = async (e) => {
    e.preventDefault(); // Prevents the browser's default form submission

    // Clear previous messages
       setMessage("Submit sucessfully");
    setIsLoading(true);
    // 1. Define the backend endpoint
    const backendUrl = "http://localhost:5000/signup"; // <<< CHANGE THIS to your actual backend URL

    try {
      // 2. Send the data using fetch API
      const response = await fetch(backendUrl, {
        method: "POST", // Use POST for submitting form data
        headers: {
          "Content-Type": "application/json", // Tell the server the body format is JSON
        },
        // 3. Stringify the state data into a JSON body
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      
    // Parse the JSON response body
      // NOTE: This must be done whether the response is OK or not.
      const data = await response.json(); 

      // 4. Handle the response from the server
      if (response.ok) {
        // HTTP status 200-299 (Success)
        setMessage("Signup successful! You can now log in.");
        // Optionally clear the form:
        setEmail("");
        setPassword("");
        console.log("Success:", data);
      } else {
        // HTTP status 400, 500, etc. (Error)
        // Use the 'message' field from the backend data if available, otherwise default to 'Server error'.
        setMessage(`Signup failed: ${data.message || 'Server error. Please try again.'}`);
        console.error("Error:", data);
      }
    } catch (error) {
      // Handle network errors (e.g., server is offline, CORS issues)
      setMessage("Network error: Could not reach the server. Check if the backend is running.");
      console.error("Fetch failed:", error);
    } finally {
        // Always run this block, regardless of success or error
        setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row m-5 text-center card shadow-lg pt-5 p-5">
        {/* CORRECTED: changed onsubmit to onSubmit */}
        <form onSubmit={handleSignup}> 
          <div classNameName="p-4"> 
            <label className="me-2" htmlFor="email">
              Email:
            </label>
            <input
              className="m-3"
              style={{
                border: "1px solid gray",
                borderTop: 0,
                borderRight: 0,
                borderLeft: 0,
                outline: "none",
                background: "transparent",
                color: "black",
              }}
              type="email" /* Changed type to 'email' for better validation */
              name="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="">
            <label htmlFor="password">Password:</label>
            <input
              className="m-3"
              style={{
                border: "1px solid gray",
                borderTop: 0,
                borderRight: 0,
                borderLeft: 0,
                outline: "none",
                background: "transparent",
                color: "black",
              }}
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)} /* Corrected typo: setpassword -> setPassword */
              required
            />
          </div>

          {/* Display the message to the user */}
          {message && <p style={{ color: message.includes('failed') || message.includes('error') ? 'red' : 'green', marginTop: '15px' }}>{message}</p>}

         <button
            type="submit"
            className="btn btn-primary px-4 me-5 mt-4 fs-6 fw-semibold rounded-pills"
            disabled={isLoading} // Disable button while loading
          >
            {isLoading ? 'Signing Up...' : 'Signup'}
          </button>
        </form>
      </div>
    </div>
  );
}
