import { useState, useEffect } from "react";
import {
  Button,
  Heading,
  Flex,
  View,
  Grid,
  Divider,
  TextField,
  Text
} from "@aws-amplify/ui-react";
import { useAuthenticator } from "@aws-amplify/ui-react";
import { Amplify } from "aws-amplify";
import "@aws-amplify/ui-react/styles.css";
import { generateClient } from "aws-amplify/data";
import outputs from "../amplify_outputs.json";

Amplify.configure(outputs);
const client = generateClient({
  authMode: "userPool",
});

export default function App() {
  const [userprofiles, setUserProfiles] = useState([]);

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  // Mantenemos la función para cerrar sesión activa
  const { signOut } = useAuthenticator((context) => [context.user]);

  /* 
  useEffect(() => {
    fetchUserProfile();
  }, []);

  async function fetchUserProfile() {
    const { data: profiles } = await client.models.UserProfile.list();
    setUserProfiles(profiles);
  }
  */

  const handleCalculate = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResult("Ingresa números válidos");
      return;
    }

    setResult(n1 + n2);
  };  

  return (
    <Flex 
      className="App"
      justifyContent="center"
      alignItems="center"
      direction="column"
      width="70%"
      margin="0 auto"
    >
      <Heading level={1}>Calculator</Heading>
      <Divider/>
      
      <Flex 
        direction="column" 
        gap="1rem" 
        margin="2rem 0" 
        width="100%" 
        maxWidth="300px"
        border="1px solid #ccc"
        padding="1.5rem"
        borderRadius="8px"
      >
        <TextField
          label="Número 1"
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <TextField
          label="Número 2"
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
        <Button variation="primary" onClick={handleCalculate}>
          Calcular
        </Button>

        {result !== null && (
          <Text fontSize="1.2rem" fontWeight="bold" textAlign="center">
            Resultado: {result}
          </Text>
        )}
      </Flex>

      <Divider />

      {/* Bloque de tarjetas de perfiles comentado */}
      {/* 
      <Grid
        margin="3rem 0"
        autoFlow="column"
        justifyContent="center"
        gap="2rem"
        alignContent="center"
      >
        {userprofiles.map((userprofile) => (
          <Flex
            key={userprofile.id || userprofile.email}
            direction="column"
            justifyContent="center"
            alignItems="center"
            gap="2rem"
            border="1px solid #ccc"
            padding="2rem"
            borderRadius="5%"
            className="box"
          >
            <View>
              <Heading level="3">{userprofile.email}</Heading>
            </View>
          </Flex>
        ))}
      </Grid>
      */}

      {/* Botón de cerrar sesión visible fuera del comentario */}
      <Button onClick={signOut} margin="1rem 0">Sign Out</Button>
    </Flex>
  );
}