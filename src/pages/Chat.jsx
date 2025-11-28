import { useEffect, useState } from 'react';
import { askChat, fetchHistory } from '../services/api';

export default function Chat(){
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(()=>{
    (async()=>{
      const res = await fetchHistory();
      if (res?.messages) setMessages(res.messages.map(m=> ({sender: m.role, text: m.text}))); 
    })();
  },[]);

  async function send(){
    if(!input.trim()) return;
    const userMsg = { sender: 'user', text: input };
    
    setMessages(prev=>[...prev, userMsg]);
    setInput(''); 
    
    const res = await askChat(input);
    
    if(res?.reply) setMessages(prev=>[...prev, { sender: 'bot', text: res.reply }]);
  }

  return (
    <div className="h-screen flex flex-col max-w-3xl mx-auto bg-white shadow-xl">
      <header className="p-4 border-b bg-gray-50">
        <h1 className="text-2xl font-bold text-gray-800">AI Chatbot</h1>
      </header>
      
      {/* Messages Display Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m,i)=> (
          <div 
            key={i} 
            className={`flex ${m.sender==='user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-xs md:max-w-md p-3 rounded-xl shadow-md ${
                m.sender==='user' 
                  ? 'bg-sky-500 text-white rounded-br-sm' 
                  : 'bg-gray-200 text-gray-800 rounded-tl-sm'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        <div id="end-of-messages"></div>
      </div>
      
      {/* Input Area */}
      <div className="p-4 border-t bg-white flex items-center gap-3">
        <input 
          className="flex-1 border border-gray-300 p-3 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500" 
          value={input} 
          onChange={(e)=>setInput(e.target.value)} 
          onKeyDown={(e) => {
            if (e.key === 'Enter') send();
          }}
          placeholder="Ask something..." 
        />
        <button 
          onClick={send} 
          className="bg-sky-600 text-white p-3 rounded-full w-12 h-12 flex items-center justify-center hover:bg-sky-700 transition duration-150 shadow-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
}