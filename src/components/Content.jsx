import { useTabsContext } from '../contexto/Context';

export const Content = ({ value, children }) => {
  const { activeTab } = useTabsContext(); //se extrae la pestania activa

  if (value !== activeTab) return null; //controla que el valor sea igual a la pestania activa

  return (
    <div style={{ 
        marginTop: "20px", 
        animation: "fadeIn 0.3s ease-in-out",
        color: "#334155",
        lineHeight: "1.6"
        }}>
      {children}
    </div>
  );
};