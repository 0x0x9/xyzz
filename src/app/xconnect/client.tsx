
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, Hash, Users, Radio, Send, Video, Settings, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import imageData from '@/lib/placeholder-images.json';

const servers = [
    { id: 'xyzz', name: 'Serveur (X)yzz.ai', img: '/logo.svg' },
    { id: 'nebula', name: 'Projet Nébuleuse', img: imageData.account.project_nebula.src },
    { id: 'nova', name: 'Identité Nova', img: imageData.account.nova_design.src },
];

const serverData = {
    xyzz: {
        channels: [
            { id: 'general', name: 'général', unread: 2 },
            { id: 'brainstorming-ia', name: 'brainstorming-ia', unread: 0 },
            { id: 'design-review', name: 'revue-design', unread: 5 },
            { id: 'dev-log', name: 'dev-log', unread: 0 },
        ],
        members: [
            { name: 'Vous', status: 'online', avatar: imageData.auth.mock_user.src },
            { name: 'Alice Martin', status: 'online', avatar: imageData.collaborations.alice.src },
            { name: 'Bob Dupont', status: 'idle', avatar: imageData.collaborations.bob.src },
            { name: 'Clara Garcia', status: 'offline', avatar: imageData.collaborations.clara.src },
            { name: 'Oria', status: 'online', isBot: true },
        ],
    },
    nebula: {
        channels: [
            { id: 'scenario', name: 'scénario', unread: 1 },
            { id: 'storyboard', name: 'storyboard', unread: 3 },
            { id: 'casting', name: 'casting', unread: 0 },
        ],
        members: [
            { name: 'Vous', status: 'online', avatar: imageData.auth.mock_user.src },
            { name: 'Réalisateur', status: 'online', avatar: imageData.general.user_avatar.src },
            { name: 'Oria', status: 'online', isBot: true },
        ],
    },
    nova: {
        channels: [
            { id: 'moodboard', name: 'moodboard', unread: 0 },
            { id: 'logo-iterations', name: 'itérations-logo', unread: 8 },
        ],
        members: [
            { name: 'Vous', status: 'online', avatar: imageData.auth.mock_user.src },
            { name: 'Client Nova', status: 'idle', avatar: imageData.general.user_avatar.src },
             { name: 'Oria', status: 'online', isBot: true },
        ],
    }
}

const initialMessages = {
    general: [
        { author: 'Alice Martin', avatar: imageData.collaborations.alice.src, timestamp: '14:32', text: 'Hey tout le monde ! Je viens de pusher la nouvelle version de la landing page. Des retours ?' },
        { author: 'Vous', avatar: imageData.auth.mock_user.src, timestamp: '14:33', text: 'Super ! Je regarde ça tout de suite. Le design est top.' },
        { author: 'Oria', avatar: '', timestamp: '14:34', text: "J'ai analysé le nouveau code. Les performances de chargement sont en hausse de 15%. Excellent travail sur l'optimisation des images.", isBot: true },
    ],
    'design-review': [
         { author: 'Clara Garcia', avatar: imageData.collaborations.clara.src, timestamp: '11:15', text: 'Voici ma proposition pour le nouveau header. Qu\'en pensez-vous ?' },
    ],
    scenario: [
        { author: 'Réalisateur', avatar: imageData.general.user_avatar.src, timestamp: 'Hier', text: 'J\'ai un doute sur la motivation du personnage principal dans la scène 3. On peut en discuter ?' },
    ]
}


export default function XConnectClient() {
    const [activeServer, setActiveServer] = useState('xyzz');
    const [activeChannel, setActiveChannel] = useState('general');
    const [messages, setMessages] = useState(initialMessages);
    const [inputMessage, setInputMessage] = useState('');

    const currentServerData = serverData[activeServer as keyof typeof serverData] || serverData.xyzz;
    const currentMessages = messages[activeChannel as keyof typeof messages] || [];

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputMessage.trim()) return;

        const newMessage = {
            author: 'Vous',
            avatar: imageData.auth.mock_user.src,
            timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
            text: inputMessage,
        };

        setMessages(prev => ({
            ...prev,
            [activeChannel]: [...(prev[activeChannel as keyof typeof prev] || []), newMessage]
        }));
        setInputMessage('');
    };

    return (
        <Card className="glass-card w-full max-w-7xl mx-auto h-[75vh] flex p-0">
            {/* Server List */}
            <div className="w-20 p-3 bg-black/10 border-r border-white/10 flex flex-col items-center gap-3">
                {servers.map(server => (
                    <button 
                        key={server.id} 
                        onClick={() => {
                            setActiveServer(server.id);
                            const firstChannel = serverData[server.id as keyof typeof serverData]?.channels[0]?.id || 'general';
                            setActiveChannel(firstChannel);
                        }}
                        className="w-14 h-14 rounded-2xl bg-cover bg-center transition-all duration-300 relative group"
                    >
                         <img src={server.img} alt={server.name} className={cn("w-full h-full object-cover rounded-2xl transition-all duration-300", activeServer === server.id ? 'rounded-2xl' : 'group-hover:rounded-3xl rounded-[28px]')} />
                         <div className={cn(
                            "absolute -left-3 top-1/2 -translate-y-1/2 h-0 w-1 bg-white rounded-r-full transition-all duration-300",
                            activeServer === server.id ? "h-10" : "group-hover:h-5 h-0"
                         )} />
                    </button>
                ))}
            </div>

            {/* Main Content */}
            <div className="flex-1 grid grid-cols-12 min-w-0">
                {/* Channel List & User Panel */}
                <div className="col-span-3 bg-black/5 border-r border-white/10 flex flex-col p-3">
                    <h2 className="text-xl font-bold px-2 mb-4 truncate">{servers.find(s=>s.id === activeServer)?.name}</h2>
                    <ScrollArea className="flex-1">
                        <div className="space-y-1">
                            {currentServerData.channels.map(channel => (
                                <button
                                    key={channel.id}
                                    onClick={() => setActiveChannel(channel.id)}
                                    className={cn(
                                        "w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md transition-colors",
                                        activeChannel === channel.id ? 'bg-primary/20 text-foreground' : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                                    )}
                                >
                                    <Hash className="h-4 w-4" />
                                    <span className="flex-1 font-medium text-sm truncate">{channel.name}</span>
                                    {channel.unread > 0 && <div className="text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">{channel.unread}</div>}
                                </button>
                            ))}
                        </div>
                    </ScrollArea>
                    <div className="mt-auto pt-3 border-t border-white/10 flex items-center justify-between">
                         <div className="flex items-center gap-2">
                             <Avatar className="h-9 w-9">
                                 <AvatarImage src={imageData.auth.mock_user.src} />
                                <AvatarFallback>VO</AvatarFallback>
                             </Avatar>
                             <div>
                                <p className="text-sm font-semibold">Vous</p>
                                <p className="text-xs text-green-400">En ligne</p>
                             </div>
                         </div>
                         <Button variant="ghost" size="icon" className="h-8 w-8"><Settings className="h-4 w-4"/></Button>
                    </div>
                </div>

                {/* Chat & Stream Area */}
                <div className="col-span-6 bg-black/10 flex flex-col">
                    <header className="h-14 flex-shrink-0 border-b border-white/10 flex items-center px-4 justify-between">
                        <h3 className="font-semibold flex items-center gap-2"><Hash className="h-5 w-5"/> {activeChannel}</h3>
                        <div className="flex items-center gap-2">
                             <Button variant="ghost" size="sm" className="bg-red-500/80 text-white hover:bg-red-500">
                                <Radio className="mr-2 h-4 w-4"/> En Direct
                            </Button>
                            <Button variant="ghost" className="h-8">
                                <UserPlus className="mr-2 h-4 w-4"/> Inviter
                            </Button>
                        </div>
                    </header>
                    <div className="flex-1 flex flex-col min-h-0">
                         {/* Stream View */}
                         <div className="aspect-video bg-black flex items-center justify-center relative group">
                            <img src={imageData.collaborations.alice.src} alt="Live stream from Alice" className="h-24 w-24 rounded-full object-cover border-4 border-primary/50" />
                            <p className="absolute bottom-4 left-4 text-white text-sm font-semibold bg-black/50 px-2 py-1 rounded-md">Alice Martin partage son écran</p>
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Video className="h-16 w-16 text-white/70" />
                            </div>
                         </div>
                         {/* Chat Messages */}
                        <div className="flex-1 p-4 space-y-4 overflow-y-auto no-scrollbar">
                           <AnimatePresence>
                           {currentMessages.map((msg, i) => (
                               <motion.div 
                                    key={i} 
                                    className="flex items-start gap-3"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                   <Avatar className="h-10 w-10">
                                       {msg.isBot ? (
                                           <div className="w-full h-full rounded-full bg-primary/20 flex items-center justify-center">
                                                <Bot className="h-6 w-6 text-primary"/>
                                           </div>
                                       ) : (
                                            <>
                                                <AvatarImage src={msg.avatar} />
                                                <AvatarFallback>{msg.author.substring(0,2)}</AvatarFallback>
                                            </>
                                       )}
                                   </Avatar>
                                   <div>
                                       <div className="flex items-baseline gap-2">
                                           <p className={cn("font-semibold text-sm", msg.isBot && "text-primary")}>{msg.author}</p>
                                           <p className="text-xs text-muted-foreground">{msg.timestamp}</p>
                                       </div>
                                       <p className="text-foreground/90">{msg.text}</p>
                                   </div>
                               </motion.div>
                           ))}
                           </AnimatePresence>
                        </div>
                         {/* Message Input */}
                        <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10">
                            <div className="relative">
                                <Input 
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                    placeholder={`Message dans #${activeChannel}`} 
                                    className="bg-black/20 pr-10" 
                                />
                                <Button type="submit" size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"><Send className="h-4 w-4"/></Button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Members List */}
                <div className="col-span-3 bg-black/5 border-l border-white/10 p-3">
                     <h3 className="text-sm font-semibold uppercase text-muted-foreground px-2 mb-2">Membres</h3>
                     <div className="space-y-2">
                        {currentServerData.members.map(member => (
                            <div key={member.name} className="flex items-center gap-3 p-2 rounded-md hover:bg-white/5">
                                <Avatar className="h-9 w-9">
                                    {member.isBot ? (
                                        <div className="w-full h-full rounded-full bg-primary/20 flex items-center justify-center"><Bot className="h-5 w-5 text-primary"/></div>
                                    ) : (
                                        <>
                                            <AvatarImage src={member.avatar} />
                                            <AvatarFallback>{member.name.substring(0,2)}</AvatarFallback>
                                        </>
                                    )}
                                    <div className={cn(
                                        "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-background",
                                        member.status === 'online' && 'bg-green-500',
                                        member.status === 'idle' && 'bg-yellow-500',
                                        member.status === 'offline' && 'bg-gray-500',
                                    )}/>
                                </Avatar>
                                <p className={cn("text-sm font-medium", member.isBot && "text-primary")}>{member.name}</p>
                            </div>
                        ))}
                     </div>
                      <Card className="mt-8 bg-purple-600/10 border-purple-500/30">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2"><Bot className="h-5 w-5"/> Pair IA</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm text-muted-foreground mb-4">Invitez le clone d'un coéquipier pour un brainstorming avancé.</p>
                             <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">Inviter un Clone IA</Button>
                        </CardContent>
                     </Card>
                </div>
            </div>
        </Card>
    );
}
