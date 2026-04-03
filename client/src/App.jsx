import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import React, { useMemo, useState } from "react";
import { useEffect } from "react";
import { io } from "socket.io-client";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";

const App = () => {
  const socket = useMemo(() => io("http://localhost:3000"), []);

  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("");
  const [socketID, setSocketID] = useState("");
  const [messages, setMessages] = useState([]);

  console.log(messages);

  useEffect(() => {
    socket.on("connect", () => {
      setSocketID(socket.id);

      console.log("connected to server");
    });

    socket.on("recivedMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    socket.emit("message", { message, room });
    setMessage("");
  };
  return (
    <Container>
      <Box sx={{ height: 200 }}>
        <h1>Welcome to socket.io</h1>
        <Typography variant="h5" component={"div"} gutterBottom>
          SocketID: {socketID}
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            id="outlined-basic"
            label="Enter message"
            variant="outlined"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <TextField
            id="outlined-basic"
            label="Enter room id"
            variant="outlined"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
          <Button
            variant="contained"
            color="success"
            type="submit"
            sx={{ m: 2 }}
          >
            Send
          </Button>
        </form>

        <Stack>
          {messages.map((message, index) => {
            return <Typography key={index}>{message}</Typography>;
          })}
        </Stack>
      </Box>
    </Container>
  );
};

export default App;
