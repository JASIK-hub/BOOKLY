"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });
      const userData={
        token:res.data.token,
        userName:res.data.userName
      }
      localStorage.setItem('userData',JSON.stringify(userData))
      if (res.status == 200) {
        router.push("/");
      }
    } catch (error) {
      if (error.response) {
        console.log(error);
        if (error.response.status === 404) {
          setEmailError(true);
          setPasswordError(false);
        } else if (error.response.status === 401) {
          setEmailError(false);
          setPasswordError(true);
        }
      } else {
        console.error("Ошибка при запросе:", error);
      }
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex-col items-center p-10 gap-2 rounded-xl bg-gray-100"
    >
      <h2 className="text-3xl font-bold">Log in</h2>

      <input
        type="text"
        name="email"
        className={`border ${
          emailError ? "border-red-600" : "border-gray-400"
        } bg-white rounded w-full block p-2 mt-10`}
        placeholder="Email"
      />
      {emailError && <p className="text-red-500">Email doesnt exist</p>}

      <input
        type="password"
        name="password"
        className={`border ${
          passwordError ? "border-red-600" : "border-gray-400"
        } bg-white rounded w-full p-2 mt-3`}
        placeholder="Password"
      />
      {passwordError && <p className="text-red-500">Password doesnt matches</p>}
      <button
        type="submit"
        className="p-3 bg-blue-300 rounded mt-10 w-full cursor-pointer"
      >
        Submit
      </button>

      <hr className="mt-4" />
      <p className="mt-5">
        Don't have an Account? Try to
        <Link href="./signup" className="text-blue-400 cursor-pointer">
          Sign Up
        </Link>
      </p>
    </form>
  );
}
