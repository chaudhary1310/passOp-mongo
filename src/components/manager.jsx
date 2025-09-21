import React, { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", userName: "", Password: "" });
  const [passwordsArray, setpasswordsArray] = useState([]);

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/");
    let passwords = await req.json();
    console.log(passwords)
    setpasswordsArray(passwords)
  };

  useEffect(() => {
    getPasswords();
  }, []);

  const copyText = (text) => {
    toast("🦄 Copied!", {
      position: "top-right",
      autoClose: 3000,
      theme: "light",
    });
    navigator.clipboard.writeText(text);
  };

  const showPassword = () => {
    if (passwordRef.current.type === "password") {
      passwordRef.current.type = "text";
    } else {
      passwordRef.current.type = "password";
    }
  };

  const savePassword = async () => {
  if (form.site.length > 3 && form.userName.length > 3 && form.Password.length > 3) {
    let res = await fetch("http://localhost:3000/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, id: uuidv4() }),
    });

    let data = await res.json();
    console.log("Saved:", data);

    // refresh list from backend
    getPasswords();

    setform({ site: "", userName: "", Password: "" });

    toast("🦄 Password Saved", {
      position: "top-right",
      autoClose: 3000,
      theme: "light",
    });
  }
};

  const editPassword = async (id) => {
  let newPass = prompt("Enter new password:");
  if (newPass) {
    let res = await fetch(`http://localhost:3000/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Password: newPass }),
    });

    let data = await res.json();
    console.log("Updated:", data);

    getPasswords();

    toast("🦄 Password Edited!", {
      position: "top-right",
      autoClose: 3000,
      theme: "light",
    });
  }
};

  const deletePassword = async (id) => {
  let c = confirm("Do you really want to delete this password?");
  if (c) {
    let res = await fetch(`http://localhost:3000/${id}`, { method: "DELETE" });
    let data = await res.json();
    console.log("Deleted:", data);

    getPasswords();

    toast("🦄 Password Deleted!", {
      position: "top-right",
      autoClose: 3000,
      theme: "light",
    });
  }
};

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ToastContainer />
      {/* Background */}
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]" />

      <div className="mycontainer px-4 sm:px-8 max-w-5xl mx-auto">
        {/* Title */}
        <h1 className="text-2xl sm:text-4xl text-center font-bold mt-6">
          <span className="text-green-700">&lt;</span>
          <span className="text-white">Pass</span>
          <span className="text-green-700"> Op /&gt;</span>
        </h1>
        <p className="text-green-900 text-center text-sm sm:text-lg">
          your own password
        </p>

        {/* Form */}
        <div className="flex flex-col p-4 text-black gap-6 items-center">
          <input
            placeholder="Enter Website URL"
            value={form.site}
            onChange={handleChange}
            className="rounded-full text-white border border-green-500 w-full py-2 px-4 bg-transparent"
            type="text"
            name="site"
          />

          <div className="flex flex-col md:flex-row w-full justify-between gap-4">
            <input
              placeholder="Enter UserName"
              value={form.userName}
              onChange={handleChange}
              className="rounded-full border text-white border-green-500 w-full py-2 px-4 bg-transparent"
              type="text"
              name="userName"
            />
            <div className="relative w-full md:w-auto">
              <input
                ref={passwordRef}
                placeholder="Enter Password"
                value={form.Password}
                onChange={handleChange}
                className="rounded-full border text-white border-green-500 w-full py-2 px-4 bg-transparent"
                type="password"
                name="Password"
              />
              <span
                className="absolute right-3 top-2 cursor-pointer"
                onClick={showPassword}
              >
                <lord-icon
                  ref={ref}
                  src="https://cdn.lordicon.com/dicvhxpz.json"
                  trigger="hover"
                  colors="primary:#e8308c,secondary:#08a88a"
                  state=" "
                ></lord-icon>
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="flex justify-center items-center gap-2 hover:bg-green-200 bg-green-500 rounded-full px-6 py-2 w-fit text-white font-medium"
          >
            <lord-icon
              src="https://cdn.lordicon.com/vjgknpfx.json"
              trigger="hover"
            ></lord-icon>
            Save
          </button>
        </div>

        {/* Passwords List */}
        <div className="passwords text-white mt-6">
          <h2 className="font-bold py-4 text-xl sm:text-2xl">Your Passwords</h2>
          {passwordsArray.length === 0 && <div>No passwords to show</div>}

          {passwordsArray.length !== 0 && (
            <div className="overflow-x-auto">
              <table className="table-auto w-full rounded-xl text-white text-sm sm:text-base">
                <thead className="bg-green-800">
                  <tr>
                    <th className="py-2 px-2">Site</th>
                    <th className="py-2 px-2">User</th>
                    <th className="py-2 px-2">Password</th>
                    <th className="py-2 px-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-green-400">
                  {passwordsArray.map((item, index) => (
                    <tr key={index}>
                      <td className="border text-black border-white py-2 px-2 text-center">
                        <div className="flex justify-center items-center gap-2">
                          <a href={item.site} target="_blank" rel="noreferrer">
                            <span className="break-all">{item.site}</span>
                          </a>
                          <div
                            className="cursor-pointer"
                            onClick={() => copyText(item.site)}
                          >
                            <lord-icon
                              style={{ width: "20px", height: "20px" }}
                              src="https://cdn.lordicon.com/xuoapdes.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>

                      <td className="border text-black border-white py-2 px-2 text-center">
                        <div className="flex justify-center items-center gap-2">
                          <span>{item.userName}</span>
                          <div
                            className="cursor-pointer"
                            onClick={() => copyText(item.userName)}
                          >
                            <lord-icon
                              style={{ width: "20px", height: "20px" }}
                              src="https://cdn.lordicon.com/xuoapdes.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>

                      <td className="border text-black border-white py-2 px-2 text-center">
                        <div className="flex justify-center items-center gap-2">
                          <span>{item.Password}</span>
                          <div
                            className="cursor-pointer"
                            onClick={() => copyText(item.Password)}
                          >
                            <lord-icon
                              style={{ width: "20px", height: "20px" }}
                              src="https://cdn.lordicon.com/xuoapdes.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>

                      <td className="border text-black border-white py-2 px-2 text-center">
                        <div className="flex justify-center gap-3 items-center">
                          <div className="w-5 h-5 cursor-pointer">
                            <img
                              src="/edit.gif"
                              alt="Edit"
                              onClick={() => editPassword(item.id)}
                            />
                          </div>
                          <span
                            className="cursor-pointer"
                            onClick={() => deletePassword(item.id)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/xyfswyxf.json"
                              trigger="hover"
                              style={{ width: "20px", height: "20px" }}
                            ></lord-icon>
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
