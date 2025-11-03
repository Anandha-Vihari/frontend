import React, { useEffect, useRef, useState } from 'react';
import { Container, TextField, Button, Paper, Box, List, ListItem, ListItemText, Divider, Stack } from '@mui/material';
import { FaPaperPlane, FaTrash } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import img1 from "../../assets/tp.png";
import { generateWithHistory } from "../../utils/gemini";

const GeminiChat = () => {
    const [userInput, setUserInput] = useState('');
    const [chatHistory, setChatHistory] = useState(() => {
        const savedHistory = localStorage.getItem('chatHistory');
        return savedHistory ? JSON.parse(savedHistory) : [];
    });
    const chatContainerRef = useRef(null);

    useEffect(() => {
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [chatHistory]);

    const formatMessage = (htmlContent) => <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmedInput = userInput.trim();
        if (!trimmedInput) {
            return;
        }

        const userMessage = { sender: "User", text: trimmedInput };
        setChatHistory((prev) => [...prev, userMessage]);
        setUserInput("");

        const historyForGemini = chatHistory.map((msg) => ({
            role: msg.sender === "Gemini AI" ? "assistant" : "user",
            text: msg.text,
        }));

        try {
            const prompt = `Respond in HTML (body tags only, no head section). Maintain context and provide concise, actionable information.\n\nUser query: ${trimmedInput}`;
            const generated = await generateWithHistory(prompt, historyForGemini);

            if (!generated?.trim()) {
                throw new Error('Gemini returned an empty response');
            }

            const botMessage = { sender: "Gemini AI", text: generated };
            setChatHistory((prev) => [...prev, botMessage]);
        } catch (error) {
            console.error('Gemini chat error:', error);
            toast.error(error.message || 'Failed to contact Gemini');
            setChatHistory((prev) => prev.slice(0, -1));
        }
    };

    const handleClearChat = () => {
        setChatHistory([]);
        localStorage.removeItem('chatHistory');
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center p-6 mt-14 relative"
            style={{
                backgroundImage: `url(${img1})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <div className="absolute inset-0 bg-black opacity-40 pointer-events-none"></div>
            <Container style={{ zIndex: 1, marginBottom: '2rem' }}>
                <Paper elevation={3} style={{ padding: '1.5rem', borderRadius: '8px', background:"#05B913" }}>
                    <h1 className="m-2 text-5xl text-center font-extrabold text-white">
                        Gemini AI Chat
                    </h1>
                    <Box
                        ref={chatContainerRef}
                        style={{
                            height: '60vh',
                            overflowY: 'auto',
                            padding: '1rem',
                            backgroundColor: '#f1f1f1',
                            borderRadius: '8px',
                            marginBottom: '1rem',
                        }}
                    >
                        <List>
                            {chatHistory.map((msg, index) => (
                                <div key={index} style={{ marginBottom: '0.5rem' }}>
                                    <ListItem
                                        alignItems="flex-start"
                                        style={{
                                            display: 'flex',
                                            justifyContent: msg.sender === "User" ? 'flex-end' : 'flex-start',
                                        }}
                                    >
                                        <Paper
                                            elevation={1}
                                            style={{
                                                padding: '0.01rem 1rem',
                                                borderRadius: '5px',
                                                backgroundColor: msg.sender === "User" ? '#05B913' : 'white',
                                                color: msg.sender === "User" ? 'white' : 'black',
                                                maxWidth: '70%',
                                            }}
                                        >
                                            <ListItemText
                                                primary={msg.sender === "User" ? msg.text : formatMessage(msg.text)}
                                                secondary={msg.sender === "User" ? "" : msg.sender}
                                                secondaryTypographyProps={{
                                                    style: { color: msg.sender === "User" ? '#bbdefb' : '#757575' },
                                                }}
                                            />
                                        </Paper>
                                    </ListItem>
                                </div>
                            ))}
                        </List>
                    </Box>
                    <Divider />
                    <Stack direction="row" spacing={2} style={{ marginTop: '1rem' }}>
                        <TextField
                            fullWidth
                            variant="outlined"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            placeholder="Type a message..."
                            style={{ backgroundColor: 'white', borderRadius: '4px' }}
                        />
                        <Button
                            type="submit"
                            variant="contained"
                            style={{ background: "white", color: "black" }}
                            endIcon={<FaPaperPlane />}
                            onClick={handleSubmit}
                        >
                            Send
                        </Button>
                        <Button
                            variant="contained"
                            style={{ background: "white", color: "black" }}
                            startIcon={<FaTrash />}
                            onClick={handleClearChat}
                        >
                            Clear
                        </Button>
                    </Stack>
                </Paper>
                <ToastContainer />
            </Container>
        </div>
    );
};

export default GeminiChat;


