
'use client';

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
  FileText,
  PlusCircle,
  MoreVertical,
  CheckCircle,
  Clock,
  Loader2,
  AlertCircle,
  BarChart,
  Download,
  Send,
  Sparkles,
  TrendingUp,
  Link as LinkIcon,
  X,
  Save,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Area } from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { isBefore, parseISO, startOfToday, format, isValid } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type TransactionStatus = 'payé' | 'en attente' | 'en retard';

type Transaction = {
    id: string;
    client: string;
    date: string; // ISO format YYYY-MM-DD
    dueDate?: string; // ISO format YYYY-MM-DD
    amount: number;
    type: 'revenu' | 'dépense';
    status: TransactionStatus;
    collaborationId?: string;
    description?: string;
};

const initialTransactions: Transaction[] = [
    { id: 'INV-001', client: 'Studio Nebula', date: '2024-07-28', dueDate: '2024-08-27', amount: 2500, type: 'revenu', status: 'payé', collaborationId: '3', description: "Prestation de motion design pour le projet 'Cosmos'." },
    { id: 'EXP-001', client: 'Abonnement Cloud Pro', date: '2024-07-27', amount: -49.99, type: 'dépense', status: 'payé', description: "Abonnement mensuel au stockage cloud." },
    { id: 'INV-002', client: 'Alice Martin', date: '2024-07-26', dueDate: '2024-08-25', amount: 1200, type: 'revenu', status: 'en attente', collaborationId: '1', description: "Création de l'identité visuelle." },
    { id: 'EXP-002', client: 'Licence Logiciel 3D', date: '2024-07-25', amount: -250, type: 'dépense', status: 'payé', description: "Abonnement annuel au logiciel de modélisation." },
    { id: 'INV-003', client: 'E-commerce Vision', date: '2024-06-15', dueDate: '2024-07-15', amount: 3500, type: 'revenu', status: 'en retard', collaborationId: '6', description: "Développement du site e-commerce." },
    { id: 'INV-004', client: 'Freelance Design', date: '2024-06-20', dueDate: '2024-07-20', amount: 800, type: 'revenu', status: 'payé', description: "Conception de bannières publicitaires." },
    { id: 'EXP-003', client: 'Matériel Informatique', date: '2024-06-18', amount: -899, type: 'dépense', status: 'payé', description: "Achat d'un nouvel écran." },
];

const monthlyData = [
    { name: 'Fév', revenus: 2400, depenses: 1400 },
    { name: 'Mar', revenus: 1398, depenses: 1200 },
    { name: 'Avr', revenus: 9800, depenses: 2000 },
    { name: 'Mai', revenus: 3908, depenses: 2500 },
    { name: 'Juin', revenus: 4800, depenses: 1100 },
    { name: 'Juil', revenus: 3800, depenses: 500 },
];

const StatCard = ({ title, value, percentage, icon, isCurrency = true, className }: { title: string, value: string, percentage?: number, icon: React.ReactNode, isCurrency?: boolean, className?: string }) => (
    <Card className={cn("glass-card", className)}>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            {percentage !== undefined && (
                <p className={cn("text-xs text-muted-foreground", percentage >= 0 ? "text-green-400" : "text-red-400")}>
                    {percentage >= 0 ? '+' : ''}{percentage.toFixed(1)}% vs. mois dernier
                </p>
            )}
        </CardContent>
    </Card>
);

const getStatusBadge = (status: TransactionStatus) => {
    switch (status) {
        case 'payé':
            return <Badge className="bg-green-500/10 text-green-400 border-green-500/20"><CheckCircle className="mr-1 h-3 w-3" />Payé</Badge>;
        case 'en attente':
            return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20"><Clock className="mr-1 h-3 w-3" />En attente</Badge>;
        case 'en retard':
            return <Badge variant="destructive"><AlertCircle className="mr-1 h-3 w-3" />En retard</Badge>;
        default:
            return <Badge variant="secondary">{status}</Badge>;
    }
}

function EditTransactionModal({
    transaction,
    open,
    onOpenChange,
    onSave,
}: {
    transaction: Transaction | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSave: (t: Transaction) => void;
}) {
    const [edited, setEdited] = useState<Transaction | null>(transaction);

    useEffect(() => {
        setEdited(transaction);
    }, [transaction]);

    if (!edited) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setEdited(prev => (prev ? { ...prev, [e.target.name]: e.target.value } : null));
    };

    const handleSelectChange = (name: 'status' | 'type', value: string) => {
        setEdited(prev => (prev ? { ...prev, [name]: value } : null));
    };

    const handleSave = () => {
        if (edited) {
            onSave(edited);
        }
    };
    
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="glass-card">
                <DialogHeader>
                    <DialogTitle>Modifier la transaction</DialogTitle>
                    <DialogDescription>
                        Ajustez les détails de la transaction ci-dessous.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-6 space-y-4 max-h-[60vh] overflow-y-auto pr-2 -mr-2">
                    <div className="space-y-2">
                        <Label htmlFor="edit-client">Client / Fournisseur</Label>
                        <Input id="edit-client" name="client" value={edited.client} onChange={handleChange} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="edit-amount">Montant (€)</Label>
                            <Input id="edit-amount" name="amount" type="number" value={edited.amount} onChange={handleChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="edit-status">Statut</Label>
                            <Select name="status" value={edited.status} onValueChange={(v) => handleSelectChange('status', v)}>
                                <SelectTrigger><SelectValue/></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="payé">Payé</SelectItem>
                                    <SelectItem value="en attente">En attente</SelectItem>
                                    <SelectItem value="en retard">En retard</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="edit-date">Date d'émission</Label>
                            <Input id="edit-date" name="date" type="date" value={edited.date} onChange={handleChange} />
                        </div>
                         {edited.type === 'revenu' && (
                             <div className="space-y-2">
                                <Label htmlFor="edit-dueDate">Date d'échéance</Label>
                                <Input id="edit-dueDate" name="dueDate" type="date" value={edited.dueDate || ''} onChange={handleChange} />
                            </div>
                         )}
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="edit-description">Description</Label>
                        <Input id="edit-description" name="description" value={edited.description || ''} onChange={handleChange} />
                    </div>
                     {edited.collaborationId && (
                        <div className="space-y-2">
                            <Label>Projet (X)collaborate</Label>
                            <div className="p-3 rounded-lg bg-muted flex items-center gap-2">
                                <LinkIcon className="h-4 w-4 text-muted-foreground"/>
                                <p className="text-sm font-medium">{edited.collaborationId}</p>
                            </div>
                        </div>
                     )}
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="ghost">Annuler</Button>
                    </DialogClose>
                    <Button onClick={handleSave}><Save className="mr-2 h-4 w-4"/> Enregistrer</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function AccountingClient() {
    const searchParams = useSearchParams();
    const clientFromUrl = searchParams.get('client');
    const collabIdFromUrl = searchParams.get('collaborationId');

    const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
    const [isInvoiceDialogOpen, setIsInvoiceDialogOpen] = useState(false);
    const [isExpenseDialogOpen, setIsExpenseDialogOpen] = useState(false);
    const [isSmartAddPending, setIsSmartAddPending] = useState(false);
    const [smartAddPrompt, setSmartAddPrompt] = useState("");
    const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        setIsInvoiceDialogOpen(!!clientFromUrl);
    }, [clientFromUrl]);

    const addTransaction = (newTransaction: Omit<Transaction, 'id' | 'status'>, type: 'revenu' | 'dépense') => {
        const finalTransaction: Transaction = {
            ...newTransaction,
            id: `TRANS-${Date.now()}`,
            status: type === 'revenu' ? 'en attente' : 'payé',
        };
        setTransactions(prev => [finalTransaction, ...prev]);
    }
    
    const handleSaveTransaction = (e: React.FormEvent, type: 'revenu' | 'dépense') => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget as HTMLFormElement);
        const client = formData.get('client') as string;
        const amount = parseFloat(formData.get('amount') as string);
        const date = formData.get('date') as string;
        const dueDate = formData.get('dueDate') as string | undefined;
        const description = formData.get('description') as string | undefined;
        const collaborationId = formData.get('collaborationId') as string | undefined;

        if (!client || isNaN(amount) || !date) {
            toast({ variant: 'destructive', title: 'Erreur', description: 'Veuillez remplir tous les champs correctement.' });
            return;
        }

        addTransaction({
            client,
            amount: type === 'revenu' ? amount : -Math.abs(amount),
            date,
            dueDate: type === 'revenu' ? dueDate : undefined,
            type,
            description,
            collaborationId
        }, type);
        
        toast({ title: `${type === 'revenu' ? 'Facture' : 'Dépense'} enregistrée` });
        
        if (type === 'revenu') setIsInvoiceDialogOpen(false);
        else setIsExpenseDialogOpen(false);
    }
    
    const handleSmartAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!smartAddPrompt.trim()) return;
        setIsSmartAddPending(true);
        await new Promise(res => setTimeout(res, 1500));
        addTransaction({
            client: "Client Facturé par IA",
            amount: 1500,
            date: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            type: 'revenu',
            description: `Facture générée par l'IA pour : "${smartAddPrompt}"`
        }, 'revenu');
        toast({ title: "Transaction ajoutée par l'IA", description: `Facture pour "Client Facturé par IA" ajoutée.` });
        setSmartAddPrompt("");
        setIsSmartAddPending(false);
    }
    
    const handleUpdateTransaction = (updatedTransaction: Transaction) => {
        setTransactions(prev => prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
        setEditingTransaction(null);
        toast({ title: 'Transaction mise à jour', description: 'Vos modifications ont été enregistrées.' });
    };

    const processedTransactions = useMemo(() => transactions.map(t => {
        if (t.type === 'revenu' && t.status !== 'payé' && t.dueDate) {
            const today = startOfToday();
            const dueDate = parseISO(t.dueDate);
            if (isValid(dueDate) && isBefore(dueDate, today)) {
                return { ...t, status: 'en retard' as TransactionStatus };
            }
        }
        return t;
    }).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()), [transactions]);
    
    const summary = useMemo(() => processedTransactions.reduce((acc, t) => {
        if (t.type === 'revenu') {
            acc.revenus += t.amount;
            if (t.status === 'en attente') acc.enAttente += t.amount;
            if (t.status === 'en retard') acc.enRetard += t.amount;
        }
        else acc.depenses += t.amount;
        return acc;
    }, { revenus: 0, depenses: 0, enAttente: 0, enRetard: 0 }), [processedTransactions]);
    
    const balance = summary.revenus + summary.depenses;

    const revenues = processedTransactions.filter(t => t.type === 'revenu');
    const expenses = processedTransactions.filter(t => t.type === 'dépense');

    return (
        <div className="relative w-full max-w-7xl mx-auto space-y-8">
             <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold">Tableau de bord financier</h1>
                    <p className="text-muted-foreground mt-2">
                        Une vue d'ensemble de vos finances, propulsée par (X)count.
                    </p>
                </div>
                 <div className="flex gap-2 w-full sm:w-auto">
                    <Button onClick={() => setIsInvoiceDialogOpen(true)} className="w-full sm:w-auto"><PlusCircle className="mr-2 h-4 w-4" /> Facture</Button>
                    <Button onClick={() => setIsExpenseDialogOpen(true)} variant="outline" className="w-full sm:w-auto"><PlusCircle className="mr-2 h-4 w-4" /> Dépense</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Solde Actuel" value={balance.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })} percentage={3.1} icon={<DollarSign className="text-primary" />} />
                <StatCard title="Total Revenus" value={summary.revenus.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })} percentage={5.2} icon={<ArrowUpRight className="text-green-400" />} />
                <StatCard title="En Attente" value={summary.enAttente.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })} icon={<Clock className="text-yellow-400" />} />
                <StatCard title="En Retard" value={summary.enRetard.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })} icon={<AlertCircle className="text-red-400" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3 space-y-8">
                    <Card className="glass-card">
                        <form onSubmit={handleSmartAdd} className="p-4">
                            <div className="relative">
                                <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                                <Input
                                    placeholder="Ajout intelligent : “Facture de 1200€ pour Alice, échéance dans 3 semaines”"
                                    className="bg-background/50 pl-10 pr-32 h-12 rounded-full"
                                    value={smartAddPrompt}
                                    onChange={(e) => setSmartAddPrompt(e.target.value)}
                                    disabled={isSmartAddPending}
                                />
                                <Button type="submit" disabled={isSmartAddPending} className="absolute top-1/2 right-2 -translate-y-1/2 h-9 rounded-full">
                                    {isSmartAddPending && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                                    Ajouter
                                </Button>
                            </div>
                        </form>
                    </Card>

                     <Card className="glass-card">
                        <CardHeader>
                            <CardTitle>Performance sur 6 mois</CardTitle>
                        </CardHeader>
                        <CardContent className="h-80 -ml-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={monthlyData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <defs>
                                        <linearGradient id="colorRevenus" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                        </linearGradient>
                                        <linearGradient id="colorDepenses" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.4}/>
                                            <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value/1000}k`}/>
                                    <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background) / 0.8)', borderColor: 'hsl(var(--border))' }} />
                                    <Area type="monotone" dataKey="revenus" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRevenus)" name="Revenus" />
                                    <Area type="monotone" dataKey="depenses" stroke="hsl(var(--destructive))" fillOpacity={1} fill="url(#colorDepenses)" name="Dépenses" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Tabs defaultValue="all" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="all">Toutes</TabsTrigger>
                            <TabsTrigger value="revenues">Revenus</TabsTrigger>
                            <TabsTrigger value="expenses">Dépenses</TabsTrigger>
                        </TabsList>
                        <TabsContent value="all" className="mt-4">
                            <TransactionTable transactions={processedTransactions} onTransactionClick={setEditingTransaction} />
                        </TabsContent>
                        <TabsContent value="revenues" className="mt-4">
                            <TransactionTable transactions={revenues} onTransactionClick={setEditingTransaction} />
                        </TabsContent>
                        <TabsContent value="expenses" className="mt-4">
                            <TransactionTable transactions={expenses} onTransactionClick={setEditingTransaction} />
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
           
             <Dialog open={isInvoiceDialogOpen} onOpenChange={setIsInvoiceDialogOpen}>
                <DialogContent className="glass-card">
                    <form onSubmit={(e) => handleSaveTransaction(e, 'revenu')}>
                        <DialogHeader>
                            <DialogTitle>Nouvelle Facture</DialogTitle>
                            <DialogDescription>Enregistrez une nouvelle facture émise à un client.</DialogDescription>
                        </DialogHeader>
                        <div className="py-6 space-y-4">
                            {collabIdFromUrl && (
                                <div className="space-y-2">
                                    <Label htmlFor="inv-collab">Projet (X)collaborate</Label>
                                    <div className="flex items-center gap-2">
                                        <LinkIcon className="h-4 w-4 text-muted-foreground" />
                                        <Input id="inv-collab" name="collaborationId" value={collabIdFromUrl} readOnly className="bg-muted/50" />
                                    </div>
                                </div>
                            )}
                            <div className="space-y-2"><Label htmlFor="inv-client">Client</Label><Input id="inv-client" name="client" placeholder="Nom du client" required defaultValue={clientFromUrl || ''} /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2"><Label htmlFor="inv-amount">Montant (€)</Label><Input id="inv-amount" name="amount" type="number" step="0.01" placeholder="1200" required /></div>
                                <div className="space-y-2"><Label htmlFor="inv-date">Date d'émission</Label><Input id="inv-date" name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} /></div>
                            </div>
                            <div className="space-y-2"><Label htmlFor="inv-dueDate">Date d'échéance</Label><Input id="inv-dueDate" name="dueDate" type="date" /></div>
                            <div className="space-y-2"><Label htmlFor="inv-desc">Description</Label><Input id="inv-desc" name="description" placeholder="Ex: Création de logo" /></div>
                        </div>
                        <DialogFooter><DialogClose asChild><Button type="button" variant="ghost">Annuler</Button></DialogClose><Button type="submit">Enregistrer</Button></DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={isExpenseDialogOpen} onOpenChange={setIsExpenseDialogOpen}>
                <DialogContent className="glass-card">
                    <form onSubmit={(e) => handleSaveTransaction(e, 'dépense')}>
                        <DialogHeader>
                            <DialogTitle>Nouvelle Dépense</DialogTitle>
                            <DialogDescription>Enregistrez une nouvelle dépense professionnelle.</DialogDescription>
                        </DialogHeader>
                        <div className="py-6 space-y-4">
                            <div className="space-y-2"><Label htmlFor="exp-vendor">Fournisseur</Label><Input id="exp-vendor" name="client" placeholder="Nom du fournisseur" required /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2"><Label htmlFor="exp-amount">Montant (€)</Label><Input id="exp-amount" name="amount" type="number" step="0.01" placeholder="49.99" required /></div>
                                <div className="space-y-2"><Label htmlFor="exp-date">Date</Label><Input id="exp-date" name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} /></div>
                            </div>
                            <div className="space-y-2"><Label htmlFor="exp-desc">Description</Label><Input id="exp-desc" name="description" placeholder="Ex: Abonnement logiciel" /></div>
                        </div>
                        <DialogFooter><DialogClose asChild><Button type="button" variant="ghost">Annuler</Button></DialogClose><Button type="submit">Enregistrer</Button></DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <EditTransactionModal 
                transaction={editingTransaction}
                open={!!editingTransaction}
                onOpenChange={() => setEditingTransaction(null)}
                onSave={handleUpdateTransaction}
            />
        </div>
    );
}

interface TransactionTableProps {
    transactions: Transaction[];
    onTransactionClick: (transaction: Transaction) => void;
}

function TransactionTable({ transactions, onTransactionClick }: TransactionTableProps) {
    if (transactions.length === 0) {
        return (
            <Card className="glass-card text-center py-12">
                <CardContent>
                    <p className="text-muted-foreground">Aucune transaction à afficher.</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="glass-card">
            <CardContent className="p-0">
                <div className="max-h-[500px] overflow-y-auto">
                    <Table>
                        <TableHeader className="sticky top-0 bg-muted/50 backdrop-blur-sm">
                            <TableRow className="border-b-border/50">
                                <TableHead>Client / Fournisseur</TableHead>
                                <TableHead className="text-right">Montant</TableHead>
                                <TableHead className="text-center">Statut</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactions.map((t) => (
                                <TableRow key={t.id} onClick={() => onTransactionClick(t)} className="cursor-pointer border-b-border/20">
                                    <TableCell className="font-medium">
                                        <p>{t.client}</p>
                                        <p className="text-xs text-muted-foreground">{t.description}</p>
                                    </TableCell>
                                    <TableCell className={cn("text-right font-semibold", t.type === 'revenu' ? 'text-green-400' : 'text-red-400')}>
                                        {t.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                                    </TableCell>
                                    <TableCell className="text-center">{getStatusBadge(t.status)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
