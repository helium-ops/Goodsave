import React, { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    try{
      const targettedUsers = JSON.parse(localStorage.getItem('users'));
      if(targettedUsers === null)return [];
      return targettedUsers;
    } catch{
      const targettedUsers = [];
      return targettedUsers;
    }
  });
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const targettedUser = users.find(
        (user) => user.email === localStorage.getItem("currentUser")
      );
      if(!targettedUser) return null;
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
        budgets: [],
        balance: null
    }
    const updatedUsers = [...users, newUser];
    setCurrentUser(newUser);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('currentUser', email)
    toast.success(`Welcome to Goodwise, ${email}`);
    
  }
  function login(email, password){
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
