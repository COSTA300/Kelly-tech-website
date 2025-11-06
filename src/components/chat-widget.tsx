"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, Send, X, Bot, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

type Message = {
  sender: 'user' | 'bot' | 'agent';
  text: string;
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    ai: [
      { sender: 'bot', text: 'Hello! I am the KellyTech AI assistant. How can I help you today?' },
    ],
    human: [
        { sender: 'agent', text: 'Hello! A sales specialist will be with you shortly. How can I help you get started?' },
    ]
  });
  const [inputValue, setInputValue] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = (e: React.FormEvent, tab: 'ai' | 'human') => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newMessages: Message[] = [...messages[tab], { sender: 'user', text: inputValue }];
    setMessages({...messages, [tab]: newMessages});
    setInputValue('');

    setTimeout(() => {
        const responseText = tab === 'ai'
            ? 'Thank you for your message. I am analyzing your request...'
            : 'Our team has been notified. Someone will respond to you soon.';
        const sender = tab === 'ai' ? 'bot' : 'agent';
        setMessages(prev => ({...prev, [tab]: [...newMessages, { sender, text: responseText }]}));
    }, 1500);
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const ChatWindow = ({ tab }: { tab: 'ai' | 'human' }) => (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
        {messages[tab].map((msg, index) => (
          <div
            key={index}
            className={cn('flex items-start gap-3', { 'justify-end': msg.sender === 'user' })}
          >
            {msg.sender !== 'user' && (
              <Avatar className="w-8 h-8">
                <AvatarFallback>{msg.sender === 'bot' ? <Bot size={20}/> : <User size={20} />}</AvatarFallback>
              </Avatar>
            )}
            <div
              className={cn('max-w-[75%] rounded-lg px-3 py-2 text-sm shadow-sm', {
                'bg-primary text-primary-foreground': msg.sender === 'user',
                'bg-muted': msg.sender !== 'user',
              })}
            >
              {msg.text}
            </div>
             {msg.sender === 'user' && (
              <Avatar className="w-8 h-8">
                <AvatarFallback><User size={20} /></AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t bg-background">
        <form onSubmit={(e) => handleSendMessage(e, tab)} className="flex items-center gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message..."
            autoComplete="off"
          />
          <Button type="submit" size="icon" disabled={!inputValue.trim()} aria-label="Send Message">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div className={cn(
        "fixed bottom-4 right-4 z-50 transition-all duration-300",
        isOpen ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100"
      )}>
        <Button size="lg" className="rounded-full w-16 h-16 shadow-lg" onClick={() => setIsOpen(true)}>
          <MessageSquare className="h-8 w-8" />
          <span className="sr-only">Open Chat</span>
        </Button>
      </div>
      <div className={cn(
        "fixed bottom-4 right-4 z-[60] w-[calc(100vw-32px)] h-[70vh] max-w-md transition-all duration-300 origin-bottom-right",
        isOpen ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
      )}>
        <Card className="h-full flex flex-col shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
            <CardTitle className="text-lg">How can we help?</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-5 w-5" />
              <span className="sr-only">Close chat</span>
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex-grow">
            <Tabs defaultValue="ai" className="h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-2 rounded-none border-b">
                <TabsTrigger value="ai">AI Assistant</TabsTrigger>
                <TabsTrigger value="human">Sales & Support</TabsTrigger>
              </TabsList>
              <TabsContent value="ai" className="mt-0 flex-grow">
                <ChatWindow tab="ai" />
              </TabsContent>
              <TabsContent value="human" className="mt-0 flex-grow">
                <ChatWindow tab="human" />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
