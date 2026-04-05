import {createContext, useContext, useState} from "react";

const StateContext = createContext();

export const ContextProvider = ({children}) => {
    const [main, setMain] = useState("eng");

    return (
        <StateContext.Provider
            value={{
                main, setMain
            }}
        >
            {children}
        </StateContext.Provider>
    );
};

export const useStateContext = () => useContext(StateContext);