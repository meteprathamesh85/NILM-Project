import { ApplianceContext } from "../context/ApplainceContext";
import { useContext } from "react";

export const useApplianceContext = () => {
    const context = useContext(ApplianceContext);
    if (!context) {
        throw new Error("useApplianceContext must be used within an ApplianceContextProvider");
    }
    return context;
};

export default useApplianceContext;