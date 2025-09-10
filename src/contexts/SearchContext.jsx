import { createContext, useContext, useState } from "react";

// creo il contesto
const SearchContext = createContext();

// definisco la funzione per il provider
const SearchProvider = ({ children }) => {
  // parte custom: dipende da quello che devo fare
  const [search, setSearch] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  return (
    <SearchContext.Provider
      value={{ search, setSearch, isSearching, setIsSearching }}
    >
      {children}
    </SearchContext.Provider>
  );
};

// creo il mio custom hook per usare il contesto appena creato
const useSearch = () => {
  const context = useContext(SearchContext);
  return context;
};

// esporto il provider e l'hook
export { SearchProvider, useSearch };
