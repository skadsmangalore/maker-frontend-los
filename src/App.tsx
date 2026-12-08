import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./Login";
import MakerLayout from "./components/MakerLayout";

function Dashboard() {
  return <div>Maker Dashboard</div>;
}

function CustomerCreation() {
  return <div>Customer Creation</div>;
}

function CustomerDetails() {
  return <div>Customer Details</div>;
}

function App() {
  return (
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<MakerLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/customers/create" element={<CustomerCreation />} />
          <Route
            path="/customers/customer-details"
            element={<CustomerDetails />}
          />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
  );
}

export default App;
