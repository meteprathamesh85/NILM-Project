import { createContext , useReducer} from "react";

export const ApplianceContext = createContext();

export const applianceReducer = (state, action) => {
    switch (action.type) {
        case 'SET_APPLIANCES':
            return {
                ...state,
                appliances: action.payload
            };  

            case 'CREATE_APPLIANCE':
                return {
                    ...state,
                    appliances: [action.payload, ...state.appliances]
                };
                case 'UPDATE_APPLIANCE':
                  const exists = state.appliances.find(a => a._id === action.payload._id);

                     if (exists) {
                        return {
                          ...state,
                         appliances: state.appliances.map(a =>
                           a._id === action.payload._id ? action.payload : a
                             )
                           };
                         } else {
                          return {
                           ...state,
                            appliances: [action.payload, ...state.appliances]
                           };
                      }

        default:
            return state;
    }
};



export const ApplianceContextProvider = ({children}) => {

    const [state, dispatch] = useReducer(applianceReducer, {
        appliances: []
    });
    return (
        <ApplianceContext.Provider value={{ ...state, dispatch }}>
            {children}
        </ApplianceContext.Provider>
    )
}