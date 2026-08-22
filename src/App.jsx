import { useState, useEffect } from "react";
import {
  Button,
  Heading,
  Flex,
  Grid,
  Divider,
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
  const [input, setInput] = useState("");

  const { signOut } = useAuthenticator((context) => [context.user]);

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      const evalResult = eval(input);
      setInput(String(evalResult));
    } catch (error) {
      setInput("Error");
    }
  };

  /* 
  useEffect(() => {
    fetchUserProfile();
  }, []);

  async function fetchUserProfile() {
    const { data: profiles } = await client.models.UserProfile.list();
    setUserProfiles(profiles);
  }
  */ 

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
        borderRadius="12px"
        backgroundColor="#f9f9f9"
      >
        <Flex
          justifyContent="flex-end"
          alignItems="center"
          padding="1rem"
          backgroundColor="#fff"
          border="1px solid #ddd"
          borderRadius="8px"
          minHeight="50px"
        >
          <Text fontSize="1.5rem" fontWeight="bold">
            {input || "0"}
          </Text>
        </Flex>

        <Grid templateColumns="1fr 1fr 1fr 1fr" gap="0.5rem">
          <Button onClick={() => handleClick("7")}>7</Button>
          <Button onClick={() => handleClick("8")}>8</Button>
          <Button onClick={() => handleClick("9")}>9</Button>
          <Button variation="primary" onClick={() => handleClick("/")}>/</Button>

          <Button onClick={() => handleClick("4")}>4</Button>
          <Button onClick={() => handleClick("5")}>5</Button>
          <Button onClick={() => handleClick("6")}>6</Button>
          <Button variation="primary" onClick={() => handleClick("*")}>*</Button>

          <Button onClick={() => handleClick("1")}>1</Button>
          <Button onClick={() => handleClick("2")}>2</Button>
          <Button onClick={() => handleClick("3")}>3</Button>
          <Button variation="primary" onClick={() => handleClick("-")}>-</Button>

          <Button onClick={() => handleClick("0")}>0</Button>
          <Button onClick={() => handleClick(".")}>.</Button>
          <Button variation="warning" onClick={handleClear}>C</Button>
          <Button variation="primary" onClick={() => handleClick("+")}>+</Button>
        </Grid>

        <Button variation="link" backgroundColor="#007bff" color="#fff" onClick={handleCalculate}>
          =
        </Button>
      </Flex>

      <Divider />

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

      <Button onClick={signOut} margin="1rem 0">Sign Out</Button>
    </Flex>
  );
}