import { useEffect, useState } from "react";
import axios from "axios";

function Emergency() {
  const [contacts, setContacts] = useState(null);

  useEffect(() => {
    fetchEmergencyContacts();
  }, []);

  const fetchEmergencyContacts = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/emergency-contact",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setContacts(response.data.contacts);
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  };

  if (!contacts) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>Emergency Numbers</h1>

      <hr />

      <h3>Security Gate</h3>
      <p>{contacts.securityGate}</p>

      <h3>Supervisor</h3>
      <p>{contacts.supervisor}</p>

      <h3>Maintenance</h3>
      <p>{contacts.maintenance}</p>
    </div>
  );
}

export default Emergency;