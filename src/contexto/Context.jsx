import { createContext, useState, useContext } from 'react';

const TabsContext = createContext();

export const ContextProvider = ({ children, initialValue }) => {
  const [activeTab, setActiveTab] = useState(initialValue); //se establece el valor inicial recibido desde la App

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div style={{ 
            background: "#ffffff",
            borderRadius: "16px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
            padding: "30px",
            width: "400px",
            maxWidth: "90%"
        }}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

export const useTabsContext = () => useContext(TabsContext); //hook para llamar facilmente al contexto