import React, { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem('users') ?? '[]')
  });
  console.log(users)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const targettedUser = users.find(
        (user) => user.email === localStorage.getItem("currentUser"),
      );
      return targettedUser;
    } catch {
      return null;
    }
  });
  function signUp(email, password){
    const newUser = {
        email,
        password,
        id: crypto.randomUUID(),
        financialGoals: [],
        transactions: [],
        budgets: []
    }
    const updatedUsers = [...users, newUser];
    setCurrentUser(newUser);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('currentUser', email)
    toast.success(`Welcome to Goodwise, ${email}`);
    
  }
  function login(email, password){
    if(!users)return;
    const user = users.find((user)=>user.email === email && user.password === password);
    if(!user){
        toast.error('Wrong username or password!')
        return;}
    setCurrentUser(user);
    localStorage.setItem('currentUser', email)
    toast.success(`Welcome back, ${email}`);
  }
  function logout(){
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  }
  return (
    <AuthContext.Provider
      value={{ currentUser, setCurrentUser, users, setUsers, signUp, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export function useAuth() {
  return useContext(AuthContext);
}
