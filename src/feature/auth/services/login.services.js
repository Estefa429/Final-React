import axios from "axios"

export const AuthLogin = async (user, password) => {
    const data = await axios.post('http://localhost:3030/login',
        {
            "email": user, 
            "password": password
        }
    )
    return data.data;
}


const handleLogin = () => {
  const fakeToken = "123456";
  localStorage.setItem("token", fakeToken);

  navigate("/app/home");
};
