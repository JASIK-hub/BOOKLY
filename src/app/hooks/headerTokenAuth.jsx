'use client'
import { useQuery } from "@tanstack/react-query";
import { useEffect,useState } from "react";
import axios from "axios";

export function useHeaderTokenAuth() {
const [token, setToken] = useState(null);
const [userName, setUserName] = useState(null);

  useEffect(() => {
    let storedToken = localStorage.getItem("userData");
    if (storedToken) {
      storedToken = JSON.parse(storedToken);
      setUserName(storedToken.userName || null);
      setToken(storedToken.token || null);
    }
  }, []);
  
  const { error } = useQuery({
      queryKey: ["userValidation"],
      queryFn: async () => {
          const res = await axios.get("http://localhost:5000/user/me", {
              headers: {
                  Authorization: `Bearer ${token}`,
                },
            });
            return res.data;
        },
        enabled: !!token,
    });
    useEffect(() => {
      if (error && error.response.status === 401) {
        localStorage.removeItem("userData");
        window.location.reload();
      }
    }, [error]);
    return { userName};
}
