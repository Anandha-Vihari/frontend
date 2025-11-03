import { useEffect } from 'react';

// Feature flag: set to true to enable the external chat popup embed
const ENABLE_CHAT_EMBED = false;

const AiChatbot = () => {
    useEffect(() => {
        if (!ENABLE_CHAT_EMBED) {
            // Disabled to prevent unexpected popup chat widget
            return;
        }

        // Set up the configuration for the embedded chatbot
        window.embeddedChatbotConfig = {
            chatbotId: 'gFGhyBh-VR7_Q-8VPs_i6',
            domain: 'www.chatbase.co',
        };

        // Load the chatbot script
        const script = document.createElement('script');
        script.src = 'https://www.chatbase.co/embed.min.js';
        script.async = true;
        script.defer = true;
        script.setAttribute('chatbotId', 'gFGhyBh-VR7_Q-8VPs_i6');
        script.setAttribute('domain', 'www.chatbase.co');
        document.body.appendChild(script);

        // Cleanup script on unmount
        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return null; // No visual component; loads script only when enabled
};

export default AiChatbot;
