import React, { createContext, useContext, useState } from 'react';

// Create Context
const FormContext = createContext();

// Create a provider component
export const FormProvider = ({ children }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <FormContext.Provider value={{ email, setEmail, password, setPassword }}>
            {children}
        </FormContext.Provider>
    );
};

// Custom hook to use the FormContext
export const useForm = () => {
    return useContext(FormContext);
};