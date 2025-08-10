"use client";
import { useQuery } from "@tanstack/react-query";
import { SearchApiFetch } from "../../api/searchApifetch";
import { useEffect, useState } from "react";
import { SearchForm } from "./searchForm";
import { useSearchStore } from "@/app/store/searchStore";

export default function SearchProducts({ setSearchedBooks }) {
  const [query, setQuery] = useState("");
  const { setData, setIsFetching } = useSearchStore();
  const [page, setPage] = useState(1);

  const { data, refetch, isFetching } = useQuery({
    queryKey: ["searchData", page, query],
    queryFn: () =>
      SearchApiFetch(
        `https://openlibrary.org/search.json?q=${query}&page=${page}`
      ),
    enabled: false,
  });
  useEffect(() => {
    setIsFetching(isFetching);

    setData(data);
  }, [data]);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchedBooks(true);
    refetch();
  };
  return (
    <SearchForm
      setPage={setPage}
      handleSubmit={handleSubmit}
      setQuery={setQuery}
      query={query}
    />
  );
}
