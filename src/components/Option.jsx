import { useTabsContext } from '../contexto/Context';

export const Option = ({ value, children }) => {
  const { activeTab, setActiveTab } = useTabsContext(); //se establece el contexto
  
  const isActive = activeTab === value; //se valida que la pestania activa sea igual al valor recibido

  return (
    <button onClick={() => setActiveTab(value)}
      style={{
        padding: "12px 20px",
        cursor: "pointer",
        background: "transparent",
        border: "none",
        color: isActive ? "#3b82f6" : "#64748b",
        fontWeight: isActive ? "600" : "500",
        fontSize: "16px"
      }}
    >
      {children}
    </button>
  );
};