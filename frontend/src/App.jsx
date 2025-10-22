import { Routes, Route } from "react-router-dom";
import Login from "./componets/login";
import Dashboard from "./componets/Dashboard";


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard/>} />
    </Routes>
  );
};

export default App;




