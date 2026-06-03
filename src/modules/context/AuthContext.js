import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { checkAuthStatus, forget_password, loginUser, logoutUser, signupUser } from "../../services/api_services";



const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({email:"",name:"",userId:""});
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // fetch if the user's cookies are valid then skip login
    async function checkStatus() {
      try {
        const data = await checkAuthStatus();
        if (data) {
          setUser({
            email: data.email,
            name: data.name,
            userId:data.userId
          });

          setIsLoggedIn(true);
        }
      } catch (error) {
        console.log(error);
      }
    }

    checkStatus();
  }, []);

  const login = async (email, password) => {
    const data = await loginUser(email, password);

    if (data) {
      setUser({
        email: data.email,
        name: data.name,
        userId:data.userId
      });

      setIsLoggedIn(true);
    }
  };

  const signup = async (name, email, password) => {
    const data = await signupUser(name, email, password);
    if (data) {
      setUser({
        email: data.email,
        name: data.name,
        userId:data.userId
      });

      setIsLoggedIn(true);
    }
  };
  
  const forgetPassword = async (email, password) => {
    const data = await forget_password(email, password);
  }
  

  const logout = async () => {
    await logoutUser();

    setIsLoggedIn(false);
    setUser(null);

    window.location.reload();
  };

  const value = {
    user,
    isLoggedIn,
    login,
    logout,
    signup,
    forgetPassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);