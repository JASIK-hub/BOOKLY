"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useState } from "react";
export default function SignUp() {
  const router = useRouter();
  const [userExists, setExists] = useState(false);
  const [emptyInputs, setEmptyInputs] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    const userName=formData.get('userName')

    try {
      const res = await axios.post("http://localhost:5000/signUp", {
        email,
        password,
        userName
      });
      if (res.status == 201) router.push("/login");
    } catch (error) {
      if (error.response) {
        if (error.response.status == 409) {
          setExists(true);
          console.log(error);
        } else if (error.response.status == 400) {
          setEmptyInputs(true);
        }
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 flex-col items-center p-10 gap-2 rounded"
    >
      <h2 className="text-3xl font-bold">Sign up</h2>
      <input 
      type="text"
      name='userName'
      className={`border ${
          userExists || emptyInputs ? "border-red-600" : "border-gray-400"
        }  bg-white rounded block w-full p-2 mt-10`}
      placeholder="Name"
      />

      <input
        type="text"
        name="email"
        className={`border ${
          userExists || emptyInputs ? "border-red-600" : "border-gray-400"
        }  bg-white rounded block w-full p-2 mt-10`}
        placeholder="Email"
      />
      {userExists && <p className="text-red-600">User already exists</p>}
      <input
        type="password"
        name="password"
        className={`border ${
          emptyInputs ? "border-red-600" : "border-gray-400"
        }  bg-white rounded w-full p-2 mt-3`}
        placeholder="Password"
      />

      <button
        type="submit"
        className="p-3 bg-blue-300 rounded mt-10 w-full cursor-pointer"
      >
        Submit
      </button>

      <hr className="mt-4" />
      <p className="mt-5">
        Already have an Account?
        <Link
          href="./login"
          className="text-blue-400 font-medium cursor-pointer"
        >
          Login
        </Link>
      </p>
    </form>
  );
}
