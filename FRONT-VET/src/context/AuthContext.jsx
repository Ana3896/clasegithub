import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext ();

export function AuthProvider ({ children }){

    const [user, setUser ] = useState (null);

    useEffect(() => {
        const storedUser = localStorage.getItem ('user');
        if (storedUser){
            setUser(JSON.parse (storedUser));
        }
    }, []);

    return (
        <AuthContext.Provider value= {[ user ]}>
            {children}
        </AuthContext.Provider>
    );
}

